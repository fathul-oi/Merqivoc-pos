<p align="center"><img src="www/logo.png" alt="Merqivoc" width="360"></p>

<h3 align="center">Aplikasi kasir offline untuk Android dan Windows</h3>
<p align="center"><i>Smart Business, Made Easy.</i></p>
<p align="center"><a href="README.md">English</a> • <b>Bahasa Indonesia</b></p>

Merqivoc Cashier adalah aplikasi kasir untuk toko, kafe, dan usaha kecil. Data disimpan di perangkat Anda, tanpa perlu akun. Internet hanya dipakai untuk memeriksa pembaruan.

## Unduh

| Perangkat | Unduh |
|---|---|
| Android | [MERQIVOC.apk](https://github.com/fathul-oi/Merqivoc-pos/releases/download/android-latest/MERQIVOC.apk) |
| Windows 10/11 (64-bit) | [Merqivoc-Setup.exe](https://github.com/fathul-oi/Merqivoc-pos/releases/download/windows-latest/Merqivoc-Setup.exe) |

Di Android, izinkan pemasangan dari sumber ini. Di Windows, jika muncul SmartScreen, pilih **More info**, lalu **Run anyway**. Data tidak tersinkron antarperangkat; gunakan **Cadangkan & Pulihkan** untuk memindahkannya.

## Tangkapan Layar

| Beranda | Mode gelap | Kasir | Antrian |
|---|---|---|---|
| ![Beranda](docs/screenshots/beranda.png) | ![Mode gelap](docs/screenshots/beranda-gelap.png) | ![Kasir](docs/screenshots/kasir.png) | ![Antrian](docs/screenshots/antrian.png) |

| Layar antrian | Meja | Panduan | Pengaturan |
|---|---|---|---|
| ![Layar antrian](docs/screenshots/layar-antrian.png) | ![Meja](docs/screenshots/meja.png) | ![Panduan](docs/screenshots/panduan.png) | ![Pengaturan](docs/screenshots/pengaturan.png) |

## Fitur

- Pembayaran tunai dan QRIS (QRIS dicek manual oleh kasir)
- Kasbon, diskon, promo, dan harga grosir bertingkat
- Kelola produk dan stok, pindai barcode/QR, dan peringatan stok menipis
- Cetak struk (Bluetooth atau cetak sistem di Android, cetak sistem di Windows)
- Nomor antrian, dengan layar pelanggan di TV atau tablet lewat Wi-Fi lokal
- Laporan penjualan dan laba kotor, bisa diekspor ke PDF
- PIN pemilik dan karyawan, serta cadangan data lokal
- Tampilan bahasa Indonesia dan Inggris

## Pengembangan

Dibuat dengan HTML, CSS, JavaScript murni, IndexedDB, Capacitor 8, dan Tauri 2. Jalankan tes dengan:

```bash
node --test tests/*.mjs
```

Rilis dibuat lewat GitHub Actions: `apk.yml` untuk Android dan `windows.yml` untuk Windows.

## Lisensi

[MIT](LICENSE) © 2026 fathul-oi
