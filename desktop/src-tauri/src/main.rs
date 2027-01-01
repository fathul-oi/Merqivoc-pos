// Versi Windows: menampilkan folder www lewat WebView2
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod layar;
use tauri::Manager;

#[tauri::command]
fn layar_mulai(pin: String) -> Result<Vec<String>, String> {
    layar::mulai(pin)
}

#[tauri::command]
fn layar_kirim(data: String) {
    layar::isi(data)
}

#[tauri::command]
fn buka_unduhan(url: String) -> Result<(), String> {
    if !url.starts_with("https://github.com/") {
        return Err("Alamat tidak diizinkan.".into());
    }
    std::process::Command::new("rundll32")
        .args(["url.dll,FileProtocolHandler", url.as_str()])
        .spawn()
        .map(|_| ())
        .map_err(|e| e.to_string())
}

fn main() {
    tauri::Builder::default()
        // satu jendela saja, supaya dua proses tidak menulis data yang sama
        .plugin(tauri_plugin_single_instance::init(|app, _, _| {
            if let Some(w) = app.get_webview_window("main") {
                let _ = w.unminimize();
                let _ = w.set_focus();
            }
        }))
        .invoke_handler(tauri::generate_handler![layar_mulai, layar_kirim, buka_unduhan])
        .run(tauri::generate_context!())
        .expect("aplikasi gagal dijalankan");
}
