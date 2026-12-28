&lt;p align=&quot;center&quot;&gt;&lt;img src=&quot;www/logo.png&quot; alt=&quot;Merqivoc&quot; width=&quot;360&quot;&gt;&lt;/p&gt;

&lt;h3 align=&quot;center&quot;&gt;Offline-first Point of Sale (POS) app for Android and Windows&lt;/h3&gt;
&lt;p align=&quot;center&quot;&gt;&lt;i&gt;Smart Business, Made Easy.&lt;/i&gt;&lt;/p&gt;

&lt;p align=&quot;center&quot;&gt;
  &lt;a href=&quot;README.md&quot;&gt;Bahasa Indonesia&lt;/a&gt; • &lt;b&gt;English&lt;/b&gt;
&lt;/p&gt;

Merqivoc Cashier is an **offline-first** point of sale (POS) application built for shops, cafes, and small businesses. Sales, inventory, queue management, and reports run locally on your device with no account and no internet required. Internet is only used optionally to check for app updates.

## Download

Choose the installer for your device (each platform uses its own independent version tag):

| Device | Direct Download | How to install |
|---|---|---|
| **Android** (phone or tablet) | [Download MERQIVOC.apk](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Ffathul-oi%2FMerqivoc-pos%2Freleases%2Fdownload%2Fandroid-latest%2FMERQIVOC.apk) | Tap the downloaded file and allow installation from this source |
| **Windows** 10/11 64-bit (PC or laptop) | [Download Merqivoc-Setup.exe](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Ffathul-oi%2FMerqivoc-pos%2Freleases%2Fdownload%2Fwindows-latest%2FMerqivoc-Setup.exe) | Run the `.exe` installer; if SmartScreen appears, click *More info* then *Run anyway* |

| Capability | Android | Windows |
|---|---|---|
| Receipt printing | Bluetooth printer or system print | System print (printers installed in Windows) |
| Barcode scanning | Camera or USB/Bluetooth scanner | USB scanner or webcam |

Data on Android and Windows is **not automatically synced**. Transfer data between devices using **Backup & Restore**.

## Screenshots

| Home | Dark Mode | Cashier | Queue |
|---|---|---|---|
|  |  |  |  |

| Queue Display | Table Layout | User Guide | Settings |
|---|---|---|---|
|  |  |  |  |

> Screenshots were captured in a browser using sample data. Appearance on Android devices may vary slightly.

## Features

### Sales & Cashier
- Cash and QRIS payments (QRIS payments are verified manually by the cashier)
- Store credit / tabs (*kasbon*) with customer details and repayment tracking in History
- Product discounts, promotions, and **tiered wholesale pricing**
- Receipts printable via Bluetooth thermal printer, system print, or downloadable image
- Camera and USB/Bluetooth barcode & QR scanning
- Fast cached search and debounced filtering for large product catalogs

### Queue & Store Display
- Automatic sequential ticket numbers (`001`, `002`, ...) with configurable daily reset time
- Queue tickets, six-status management panel, and voice announcements
- **Local Store Display Pairing**: Local Wi-Fi (QR code + 6-digit PIN) and Locked Bluetooth options so customers can watch a dedicated TV/tablet screen without flipping the cashier's device

### Products & Inventory
- Product photos, categorized icons, QR labels, stock-in tracking, and low-stock alerts
- Cost price visible only to the owner role

### Reports & Assistant
- Sales, gross profit, payment method breakdown, top-selling products, and **1-page PDF export** (offline print-to-PDF)
- **Qivo Offline Assistant**: interactive first-time tour, compact floating mini bubble, and instant offline feature finder (can be turned off anytime in **Settings → Asisten Qivo**)
- Beginner-friendly error messages explaining both the issue and how to fix it

### Security & Offline Data
- Local **IndexedDB** storage with backup & restore confirmation
- Owner & staff PIN protection using **PBKDF2-SHA256** (random salt, 310,000 iterations), constant-time hash comparison, and escalating lockout for repeated failed attempts
- Recovery code protection with rate limiting
- Strict Content Security Policy (CSP) enabled for the Windows desktop build

## Build & Release Workflows

Android and Windows releases are versioned independently using GitHub Actions:

- **Android APK (`.github/workflows/apk.yml`):** creates archive release `android-v<VERSION>` and updates rolling tag `android-latest` with `MERQIVOC.apk`.
- **Windows EXE (`.github/workflows/windows.yml`):** creates archive release `windows-v<VERSION>` and updates rolling tag `windows-latest` with `Merqivoc-Setup.exe`.

## Tech Stack

HTML, CSS, vanilla JavaScript, IndexedDB, Service Worker (PWA), Capacitor 8 + custom Android Java plugin (`MerqivocPlugin.java`), Tauri 2 (Windows), `html5-qrcode`, `qrcode.js`, and `jsQR`.

## Testing

Run the automated test suite locally with Node.js:

```bash
node --test tests/
```
