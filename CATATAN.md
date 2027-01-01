VERSI 1.4.0

Perbaikan
• Tombol "Unduh pembaruan" sekarang membuka unduhan di browser
• Nomor versi pembaruan tidak lagi tertukar antara Android dan Windows

Tampilan
• Warna hijau yang lebih serasi, tanpa latar oranye
• Pilihan model bisnis lebih besar dan rapi
• Gambar Qivo di pencarian fitur sudah diperbaiki
• Ikon model bisnis diganti dan kartu Perangkat & Printer dirapikan

---
VERSI 1.3.0 — Tahap C: Harga Grosir Bertingkat & Ekspor Laporan PDF

Fitur Baru
• Harga grosir bertingkat (www/grosir.js): atur harga khusus berdasarkan jumlah minimal pembelian per produk lewat Pengaturan → Kasir & Fitur (opsional, backup lama tetap kompatibel)
• Ekspor laporan PDF (www/laporan-pdf.js): ringkasan 1 halaman siap cetak/Simpan PDF berisi omzet, laba kotor, transaksi, barang terjual, metode pembayaran (Tunai/QRIS/Kasbon), dan 10 produk terlaris — 100% offline tanpa library berat
• Panduan Pengguna diperbarui untuk Harga Grosir Bertingkat dan Ekspor Laporan PDF

Pengujian
• Menambahkan tests/tahap-c.test.mjs (uji perhitungan tier grosir, agregasi ringkasan laporan PDF, kompatibilitas produk lama tanpa field grosir, dan sintaks JS)

---
VERSI 1.2.0 — Tahap B: Kecepatan Kasir, Pesan Ramah Pemula, Panduan & Aksesibilitas

Performa
• Menambahkan www/perf.js dengan indeks pencarian ter-cache dan debounce halus untuk menjaga kecepatan saat daftar produk mencapai ribuan item

Pengalaman Pemula & Panduan
• Menambahkan www/pesan.js yang mengubah pesan error teknis (penyimpanan penuh, printer putus, izin Bluetooth, kamera QR) menjadi penjelasan masalah + cara memperbaiki
• Memperbarui Panduan Pengguna di www/lanjut.js agar mencakup Asisten Qivo dan Koneksi Layar Antrian Toko (Wi-Fi Lokal & Bluetooth Terkunci)
• Menghubungkan tombol "Mulai tur aplikasi" di Panduan langsung ke tour interaktif Qivo

Aksesibilitas & Keyboard
• Menambahkan pintasan keyboard desktop: Esc untuk menutup popup/modal, Ctrl+K atau '/' untuk membuka pencari fitur Qivo
• Menambahkan atribut aria-live/status pada pesan aplikasi dan memperbesar target sentuh navigasi minimal 48px

Pengujian
• Menambahkan tests/tahap-b.test.mjs (uji kecepatan 3.000 produk, terjemahan pesan error, cakupan panduan, sintaks JS)

---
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
