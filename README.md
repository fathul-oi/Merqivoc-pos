<p align="center"><img src="www/logo.png" alt="Merqivoc" width="360"></p>

<h3 align="center">Aplikasi kasir Android dan Windows untuk toko, kafe, dan warung</h3>
<p align="center"><i>Smart Business, Made Easy.</i></p>

Merqivoc Cashier adalah aplikasi point of sale (POS) yang **mengutamakan offline**: penjualan, stok, dan laporan berjalan di perangkat tanpa akun dan tanpa internet. Internet hanya dipakai untuk memeriksa pembaruan dan pemantauan jarak jauh (opsional).

## Unduh

Buka halaman [Releases](https://github.com/fathul-oi/Merqivoc-pos/releases), lalu pilih berkas sesuai perangkat:

| Perangkat | Berkas | Cara pasang |
|---|---|---|
| **Android** (HP atau tablet) | `MERQIVOC.apk` | Buka berkas, lalu izinkan pemasangan dari sumber tersebut |
| **Windows** 10/11 64-bit (PC atau laptop) | `Merqivoc-Setup.exe` | Jalankan; jika muncul SmartScreen, pilih *More info* lalu *Run anyway* |

| Kemampuan | Android | Windows |
|---|---|---|
| Cetak struk | Printer Bluetooth atau cetak sistem | Cetak sistem (printer yang terpasang di Windows) |
| Scan barcode | Kamera atau alat scan | Alat scan USB atau webcam |

Data Android dan Windows **tidak tersinkron**. Pindahkan lewat backup lalu restore.

## Tampilan

| Beranda | Mode gelap | Kasir | Antrian |
|---|---|---|---|
| ![Beranda](docs/screenshots/beranda.png) | ![Mode gelap](docs/screenshots/beranda-gelap.png) | ![Kasir](docs/screenshots/kasir.png) | ![Antrian](docs/screenshots/antrian.png) |

| Layar antrian | Denah meja | Panduan | Pengaturan |
|---|---|---|---|
| ![Layar antrian](docs/screenshots/layar-antrian.png) | ![Denah meja](docs/screenshots/meja.png) | ![Panduan](docs/screenshots/panduan.png) | ![Pengaturan](docs/screenshots/pengaturan.png) |

> Screenshot diambil di browser dengan data contoh. Tampilan di perangkat Android bisa sedikit berbeda.

## Fitur

### Penjualan
- Pembayaran tunai dan QRIS (pembayaran QRIS dicek manual oleh kasir)
- Kasbon (belum lunas) dengan data pelanggan, dan pelunasan dari Riwayat
- Diskon dan promo per barang
- Struk, cetak ke printer Bluetooth thermal, atau unduh sebagai gambar
- Scan barcode/QR dengan kamera atau alat scan USB/Bluetooth

### Antrian
- Nomor otomatis 001, 002, dan seterusnya, dengan jam reset yang bisa diatur
- Tiket antrian, panel enam status, dan layar panggilan dengan suara

### Produk dan stok
- Foto produk, kategori berikon, label QR, stok masuk, dan peringatan stok menipis
- Harga beli hanya terlihat oleh pemilik

### Laporan
- Penjualan, keuntungan kotor, produk terlaris, dan metode pembayaran

### Tim dan tempat
- Peran pemilik, admin, dan kasir dengan PIN, shift, serta kinerja karyawan
- Denah meja (persegi, persegi panjang, lingkaran) dan reservasi, bisa dimatikan

### Pemantauan jarak jauh (opsional)
- Pantau penjualan, stok, kasbon, dan shift dari HP pemilik
- Pairing dengan kode yang berlaku 5 menit; data dikirim terenkripsi

### Lainnya
- Mode terang dan gelap, Bahasa Indonesia dan English (sebagian teks baru belum diterjemahkan)
- Logo toko dengan hapus latar, pilihan mata uang (tanpa konversi nilai)
- Panduan pengguna dengan pencarian, riwayat pembaruan, backup dan restore

## Palet warna

`#0A0F14` · `#0F3D3E` · `#2E6F73` · `#7FB3B8` · `#EADCC8` · `#C6601F`

## Teknologi

HTML, CSS, JavaScript vanilla, Capacitor 8 dan plugin Android (Java), Tauri 2 (Windows), IndexedDB, html5-qrcode, qrcode.js, jsQR, Firebase Authentication dan Realtime Database (hanya untuk pemantauan).

## Menjalankan untuk pengembangan

Butuh Node.js 22. Build Android juga butuh JDK 21, Android SDK, dan Python 3 dengan Pillow.

```bash
npm install
python3 -m http.server -d www 8000   # buka http://localhost:8000
```

## Build Android (APK)

Lewat GitHub Actions (disarankan):

1. Isi repository secrets `KUNCI_BASE64` (keystore PKCS12 dalam base64) dan `KUNCI_SANDI`.
2. Tulis catatan rilis di `CATATAN.md`.
3. Jalankan workflow **Buat APK Merqivoc Cashier** dan isi nomor versi.

Build lokal (hasilnya belum ditandatangani):

```bash
npx cap add android
python3 tools/siapkan.py 1.0.0 1
npx cap sync android
cd android && ./gradlew assembleRelease
```

## Build Windows (installer)

Versi Windows memakai [Tauri 2](https://tauri.app) dengan WebView2.

Jalankan workflow **Buat aplikasi Windows** di GitHub Actions dan isi nomor versi yang sama dengan APK. Hasilnya `Merqivoc-Setup.exe` di halaman rilis.

## Menyiapkan pemantauan jarak jauh

1. Buat proyek Firebase, aktifkan **Realtime Database** dan login **Anonim**.
2. Tempel isi `database.rules.json` ke tab **Rules**, lalu **Publish**.
3. Jika memakai proyek sendiri, ganti `key` dan `db` di `www/pantau.js`.
4. Di kedua perangkat: Pengaturan → Pemantauan jarak jauh → aktifkan, lalu pasangkan dengan kode.

Tablet toko harus menyala dengan aplikasi terbuka agar data terbaru terkirim.

## Struktur proyek

```
www/       aplikasi web (index.html dan modul JavaScript)
native/    kode Android: cetak Bluetooth dan simpan berkas
desktop/   pembungkus Windows (Tauri)
tools/     skrip persiapan Android
docs/      screenshot
```

Modul dimuat sebagai script biasa dan modul yang belakangan memperluas fungsi sebelumnya, jadi **urutan `<script>` di `index.html` penting**.

## Data dan keamanan

- Data usaha disimpan di IndexedDB `kasir`; preferensi di localStorage.
- PIN bersifat opsional dan disimpan sebagai hash PBKDF2. PIN pendek tetap bisa ditebak jika penyimpanan perangkat diambil.
- Tanpa PIN, siapa pun yang memegang perangkat bisa membuka menu pemilik.
- Berkas backup **tidak dienkripsi** dan tidak memuat PIN karyawan. Simpan di tempat aman.

## Keterbatasan

- Data tidak tersinkron antarperangkat; antrian hanya ada di satu perangkat.
- Membatalkan antrian tidak membatalkan transaksi atau mengembalikan stok.
- Belum ada tes otomatis.

## Pemecahan masalah

- Kamera tidak terbuka: izinkan akses kamera.
- Printer tidak muncul: pasangkan dulu di Bluetooth Android.
- "Gagal masuk ke server (400)": aktifkan login Anonim di Firebase.
- "Server menolak (401)": pasang aturan database.

## Kontribusi

Buka issue lebih dulu, buat perubahan kecil, dan uji penjualan, backup, serta restore sebelum mengirim pull request.

## Lisensi

Belum ada lisensi yang dipilih, sehingga seluruh hak dipegang oleh pembuat.

Dikembangkan oleh [fathul-oi](https://github.com/fathul-oi).
