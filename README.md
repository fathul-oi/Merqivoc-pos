# Merqivoc Cashier

## Introduction
Merqivoc Cashier is an offline-first point of sale (POS) app for Android, made for small shops, cafes and food stalls.

## Overview
It handles sales, products, stock and reports on a single device, with no account or server.

## Features
- Cashier with cash and QRIS payments (QRIS payments are verified manually)
- Products, categories, photos, stock, barcode scanning and QR labels
- Receipts, Bluetooth printing, discounts
- Transaction history, sales and gross profit reports
- Staff roles and shifts, optional tables and reservations
- English and Indonesian interface, optional app PIN
- File backup and restore

## Screenshots
| Dashboard | Cashier | Settings |
|---|---|---|
| ![Dashboard](docs/dashboard.png) | ![Cashier](docs/cashier.png) | ![Settings](docs/settings.png) |

## Technology Stack
HTML, CSS and vanilla JavaScript, Capacitor 8, Java (Android plugin), IndexedDB, html5-qrcode, qrcode.js, jsQR.

## Architecture
The web app in `www/` runs inside a Capacitor WebView. Modules are loaded as plain scripts, and later modules extend earlier functions, so script order matters. `native/` provides Bluetooth printing and file saving.

## Database and Local Storage
Business data lives in the IndexedDB database `kasir` (stores: `meta`, `produk`, `foto`, `trx`). Theme, language and printer preferences use localStorage.

## Offline Capabilities
Selling and reporting work without a connection. The network is only used to check GitHub for updates.

## Requirements
Node.js 22, JDK 21, Android SDK, Python 3 with Pillow.

## Development Setup
```bash
npm install
```

## Running
```bash
python3 -m http.server -d www 8000
```
Then open http://localhost:8000.

## Android Build
```bash
npx cap add android
python3 tools/siapkan.py 1.0.0 1
npx cap sync android
cd android && ./gradlew assembleRelease
```
The result is unsigned. The GitHub Actions workflow (run manually) builds, signs and publishes the APK.

## Configuration
- `capacitor.config.json`: application ID and name
- `www/brand.js`: name, tagline, currency symbol
- Repository secrets: `KUNCI_BASE64` (base64 PKCS12 keystore), `KUNCI_SANDI` (password)

## Project Structure
```
www/       web application
native/    Android sources
tools/     Android preparation script
.github/   build workflow
docs/      screenshots
```

## Security
- The PIN is optional and stored as a salted PBKDF2 hash. A one-time recovery code turns it off without deleting data.
- Short PINs cannot resist offline guessing if device storage is extracted.
- Without a PIN, anyone holding the device can open owner menus.

## Backup and Restore
Use Settings, Data. Backup files are unencrypted. Staff PINs are excluded; set them again on a new device.

## Troubleshooting
- Camera does not open: allow the camera permission.
- Printer not listed: pair it in Android Bluetooth settings first.
- Build fails at key check: add both repository secrets.

## Contributing
Open an issue first, keep changes small, and test a sale, backup and restore before sending a pull request.

## License
No license has been chosen yet, so all rights are reserved by the author.
