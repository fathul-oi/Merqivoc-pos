package id.merqivoc.cashier;

import java.io.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

/** Server HTTP kecil (hanya baca) untuk layar antrian di jaringan lokal. */
public class LayarServer {
    private final String halaman;
    private volatile String pin = "", data = "{}";
    private volatile int salah = 0;
    private ServerSocket server;

    public LayarServer(String halaman) { this.halaman = halaman; }

    public synchronized int mulai(String pinBaru) throws IOException {
        if (!pinBaru.equals(pin)) salah = 0;
        pin = pinBaru;
        if (server != null && !server.isClosed()) return server.getLocalPort();
        server = new ServerSocket(8787);
        final ServerSocket s = server;
        new Thread(() -> {
            while (!s.isClosed()) {
                try {
                    Socket k = s.accept();
                    new Thread(() -> layani(k)).start();
                } catch (IOException e) { break; }
            }
        }).start();
        return s.getLocalPort();
    }

    public void isi(String json) { data = json; }

    private void layani(Socket k) {
        try (Socket x = k) {
            x.setSoTimeout(3000);
            String baris = new BufferedReader(new InputStreamReader(x.getInputStream())).readLine();
            if (baris == null || !baris.startsWith("GET ")) return;
            String[] u = baris.split(" ")[1].split("\\?", 2);
            // 30 PIN salah: server menolak sampai PIN diacak ulang
            boolean cocok = salah < 30 && u.length == 2 && u[1].equals("k=" + pin);
            if (!cocok && u.length == 2) salah++;
            String isi = !cocok ? "PIN salah" : u[0].equals("/data") ? data : halaman;
            String jenis = cocok && u[0].equals("/data") ? "application/json" : "text/html";
            byte[] b = isi.getBytes(StandardCharsets.UTF_8);
            OutputStream o = x.getOutputStream();
            o.write(("HTTP/1.1 " + (cocok ? "200 OK" : "403 Forbidden") + "\r\nContent-Type: " + jenis + "; charset=utf-8\r\nCache-Control: no-store\r\nConnection: close\r\nContent-Length: " + b.length + "\r\n\r\n").getBytes());
            o.write(b);
            o.flush();
        } catch (Exception ignored) { }
    }

    public static List<String> alamat() throws SocketException {
        List<String> a = new ArrayList<>();
        for (NetworkInterface n : Collections.list(NetworkInterface.getNetworkInterfaces()))
            for (InetAddress i : Collections.list(n.getInetAddresses()))
                if (i instanceof Inet4Address && i.isSiteLocalAddress()) a.add(i.getHostAddress());
        return a;
    }
}
