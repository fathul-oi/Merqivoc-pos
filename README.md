<p align="center"><img src="www/logo.png" alt="Merqivoc" width="360"></p>

<h3 align="center">Offline-first Point of Sale app for Android and Windows</h3>
<p align="center"><i>Smart Business, Made Easy.</i></p>
<p align="center"><b>English</b> • <a href="README.id.md">Bahasa Indonesia</a></p>

Merqivoc Cashier is a point of sale app for shops, cafes, and small businesses. Data is stored on your device, with no account required. Internet is only used to check for updates.

## Download

| Device | Download |
|---|---|
| Android | [MERQIVOC.apk](https://github.com/fathul-oi/Merqivoc-pos/releases/download/android-latest/MERQIVOC.apk) |
| Windows 10/11 (64-bit) | [Merqivoc-Setup.exe](https://github.com/fathul-oi/Merqivoc-pos/releases/download/windows-latest/Merqivoc-Setup.exe) |

On Android, allow installation from this source. On Windows, if SmartScreen appears, choose **More info**, then **Run anyway**. Data is not synced between devices; use **Backup & Restore** to move it.

## Screenshots

| Home | Dark mode | Cashier | Queue |
|---|---|---|---|
| ![Home](docs/screenshots/beranda.png) | ![Dark mode](docs/screenshots/beranda-gelap.png) | ![Cashier](docs/screenshots/kasir.png) | ![Queue](docs/screenshots/antrian.png) |

| Queue display | Tables | Guide | Settings |
|---|---|---|---|
| ![Queue display](docs/screenshots/layar-antrian.png) | ![Tables](docs/screenshots/meja.png) | ![Guide](docs/screenshots/panduan.png) | ![Settings](docs/screenshots/pengaturan.png) |

## Features

- Cash and QRIS payments (QRIS is verified manually by the cashier)
- Store credit (*kasbon*), discounts, promotions, and tiered wholesale pricing
- Product and stock management, barcode/QR scanning, and low-stock alerts
- Receipt printing (Bluetooth or system print on Android, system print on Windows)
- Queue numbers, with a customer display on a TV or tablet over local Wi-Fi
- Sales and gross profit reports with PDF export
- Owner and staff PINs, plus local backup and restore
- Indonesian and English interface

## Development

Built with HTML, CSS, vanilla JavaScript, IndexedDB, Capacitor 8, and Tauri 2. Run the tests with:

```bash
node --test tests/*.mjs
```

Releases are built with GitHub Actions: `apk.yml` for Android and `windows.yml` for Windows.

## License

[MIT](LICENSE) © 2026 fathul-oi
