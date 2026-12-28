VERSI 1.1.0 — Desain Ulang Versi A, Asisten Qivo, & Layar Toko Offline

Tampilan
• Palet Versi A yang lebih bersih: Deep Teal (#0F3D3E), Warm Cream (#F6F2EB), kartu putih bersih, dan aksen Terracotta (#E06D2B) untuk mode terang dan gelap
• Pengaturan model kartu sederhana dengan tanda panah (›) dan fokus keyboard yang lebih jelas
• Layar Antrian Pelanggan (landscape) kontras tinggi berwarna Deep Teal gelap

Fitur
• Asisten Qivo (100% offline): tour awal 4 langkah, gelembung mini Opsi 3 di pojok bawah, animasi menunjuk kolom pencarian fitur, dan saklar matikan/nyalakan + Ulangi Tour di Pengaturan
• Koneksi Layar Toko di Antrian: UI pairing Wi-Fi Lokal (QR + PIN 6 digit) dan Bluetooth Terkunci agar kasir tidak perlu membalik HP ke pelanggan, plus sinkron instan antar-tab lewat BroadcastChannel

Keamanan & Penghapusan
• Menghapus seluruh fitur Pemantauan Jarak Jauh / Firebase (www/pantau.js, database.rules.json, API key & URL RTDB) agar 100% offline-lokal
• Memasang Content Security Policy (CSP) ketat pada desktop/src-tauri/tauri.conf.json
• Menambahkan perbandingan hash waktu-konstan (samaAman) dan rate-limit percobaan gagal pada kode pemulihan Lupa PIN di www/keamanan.js
• Mengganti ID transaksi Math.random() ke CSPRNG (crypto.randomUUID / crypto.getRandomValues) di www/db.js
• Menambahkan unit test di tests/core.test.mjs (node --test tests/)

Catatan Kompatibilitas
• Field baru (data.qivo, data.antrian.pinLayar, modeLayar, namaLayar) bersifat opsional sehingga backup & transaksi lama tetap bisa dibuka dan di-restore.

---
APA YANG BARU?

Tampilan
• Warna baru: navy, teal, aqua, krem, dan oranye untuk mode terang dan gelap
• Navigasi bawah: Beranda, Kasir, Produk, Laporan, Lainnya

Fitur
• Logo dengan warna baru
• Pengaturan per kategori, Panduan dengan pencarian, tes cetak
• Pelunasan kasbon masuk kas shift
• Dasbor: produk terjual, keuntungan kotor, metode pembayaran, produk terlaris
• Halaman Riwayat Pembaruan

Perbaikan
• Mata uang, ikon kategori, dan posisi meja kasir kini tersimpan setelah aplikasi ditutup
