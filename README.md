# MERQIVOC Cashier

An offline-first point of sale app for small businesses, built with plain HTML/JavaScript and Capacitor. Main screens are available in English and Indonesian; some secondary screens are still Indonesian only.

[Download the latest APK](../../releases/latest/download/MERQIVOC.apk)

## Features
Cash and QRIS (manually verified) payments, products and stock, barcode scanning, receipts, discounts, sales and profit reports, staff and shifts, optional table management, backup and restore.

## Data and security
- Data is stored on the device in IndexedDB. There is no cloud sync.
- The app PIN is optional and stored as a salted PBKDF2 hash. A one-time recovery code turns it off without deleting data.
- Backups are unencrypted. Staff PINs are not included; set new ones after restoring on a new device.

## Build
Run the APK workflow from the GitHub Actions tab. It needs the `KUNCI_BASE64` (PKCS12 keystore) and `KUNCI_SANDI` (password) secrets.

## License
No license has been chosen yet.
