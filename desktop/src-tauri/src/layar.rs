// Server HTTP kecil (hanya baca) untuk layar antrian di jaringan lokal
use std::io::{BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream, UdpSocket};
use std::sync::Mutex;
use std::time::Duration;

const HALAMAN: &str = include_str!("../../../www/layar.html");
// pin, data, jumlah PIN salah, server sudah jalan
static ISI: Mutex<(String, String, u32, bool)> = Mutex::new((String::new(), String::new(), 0, false));

pub fn mulai(pin: String) -> Result<Vec<String>, String> {
    let mut s = ISI.lock().unwrap();
    if s.0 != pin {
        s.0 = pin;
        s.2 = 0;
    }
    if !s.3 {
        let server = TcpListener::bind("0.0.0.0:8787").map_err(|e| e.to_string())?;
        std::thread::spawn(move || {
            for k in server.incoming().flatten() {
                std::thread::spawn(move || layani(k));
            }
        });
        s.3 = true;
    }
    Ok(alamat())
}

pub fn isi(data: String) {
    ISI.lock().unwrap().1 = data;
}

fn layani(mut k: TcpStream) {
    let _ = k.set_read_timeout(Some(Duration::from_secs(3)));
    let mut baris = String::new();
    {
        let mut r = BufReader::new((&k).take(8192));
        if r.read_line(&mut baris).is_err() {
            return;
        }
        // habiskan header agar Windows tidak memutus sambungan
        let mut h = String::new();
        while r.read_line(&mut h).map_or(false, |n| n > 2) {
            h.clear();
        }
    }
    let Some(url) = baris.strip_prefix("GET ").and_then(|b| b.split(' ').next()) else { return };
    let (jalur, q) = url.split_once('?').unwrap_or((url, ""));
    let (cocok, data) = {
        let mut s = ISI.lock().unwrap();
        // 30 PIN salah: server menolak sampai PIN diacak ulang
        let cocok = s.2 < 30 && q == format!("k={}", s.0);
        if !cocok && !q.is_empty() {
            s.2 += 1;
        }
        (cocok, s.1.clone())
    };
    let (status, jenis, isi) = match (cocok, jalur) {
        (false, _) => ("403 Forbidden", "text/html", "PIN salah"),
        (true, "/data") => ("200 OK", "application/json", data.as_str()),
        _ => ("200 OK", "text/html", HALAMAN),
    };
    let _ = write!(k, "HTTP/1.1 {status}\r\nContent-Type: {jenis}; charset=utf-8\r\nCache-Control: no-store\r\nConnection: close\r\nContent-Length: {}\r\n\r\n{isi}", isi.len());
}

// alamat IPv4 lokal yang dipakai untuk menuju jaringan umum (Wi-Fi/hotspot)
fn alamat() -> Vec<String> {
    let mut a = Vec::new();
    for tujuan in ["192.168.0.1:9", "192.168.1.1:9", "192.168.43.1:9", "192.168.137.2:9", "10.0.0.1:9", "8.8.8.8:9"] {
        let Ok(u) = UdpSocket::bind("0.0.0.0:0") else { continue };
        if u.connect(tujuan).is_err() {
            continue;
        }
        let Ok(l) = u.local_addr() else { continue };
        let teks = format!("http://{}:8787", l.ip());
        if !l.ip().is_loopback() && !a.contains(&teks) {
            a.push(teks);
        }
    }
    a
}
