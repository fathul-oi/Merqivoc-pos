// Dua bahasa. Teks Indonesia di kode menjadi kunci; data tersimpan tidak diubah
const BHS=(()=>{try{return localStorage.getItem('merqivoc-bahasa')}catch{return null}})();
const EN=Object.fromEntries(`Ringkasan~Overview
Penjualan~Sales
Kasir~Cashier
Meja~Tables
Reservasi~Reservations
Riwayat~Transactions
Produk~Products
Produk & stok~Products & stock
Diskon & promo~Discounts & promos
Tim~Team
Karyawan~Employees
Analitik~Analytics
Kinerja karyawan~Staff performance
Laporan~Reports
Pengaturan~Settings
Toko & keamanan~Store & security
Tampilan~Appearance
Ganti pengguna~Switch user
Ciutkan menu~Collapse menu
Kasir belum diisi~No cashier set
Nama toko belum diisi~Store name not set
Selamat pagi~Good morning
Selamat siang~Good afternoon
Selamat sore~Good afternoon
Selamat malam~Good evening
Lengkapi profil toko di Pengaturan~Complete your store profile in Settings
Penjualan hari ini~Today's sales
Transaksi hari ini~Today's transactions
Total produk~Total products
Buka kasir~Open cashier
Tambah produk~Add product
Laporan pemilik~Owner report
7 hari terakhir~Last 7 days
Stok menipis~Low stock
Semua stok aman.~All stock levels are fine.
Transaksi terbaru~Recent transactions
Belum ada transaksi.~No transactions yet.
Ringkasan periode~Period summary
Sedang bertugas~On duty
Belum ada.~None yet.
Hari ini~Today
Minggu ini~This week
Bulan ini~This month
Rentang tanggal~Date range
Nama kasir (ganti saat pergantian shift)~Cashier name (change at shift handover)
Pilih atau ketik nama~Choose or type a name
Struk terakhir~Last receipt
Scan dengan kamera~Scan with camera
Tutup kamera~Close camera
Cari barang atau ketik kode~Search item or type code
Keranjang~Cart
Scan atau cari barang untuk memulai.~Scan or search for an item to start.
Tunai~Cash
Uang tunai dari pembeli~Cash received
Jenis pesanan (opsional)~Order type (optional)
Lewati~Skip
Makan di Tempat~Dine in
Pesanan Online~Online order
Lainnya~Other
Selesaikan transaksi~Complete sale
Tambah~Add
Habis~Sold out
Semua~All
Mulai shift~Start shift
Akhiri shift~End shift
Yakin akhiri?~Confirm end?
Belum mulai shift~Shift not started
Tekan Mulai shift dulu.~Start a shift first.
Isi nama kasir dulu.~Enter the cashier name first.
Keranjang masih kosong.~The cart is empty.
Uang pembeli kurang.~Not enough cash.
Stok tidak cukup.~Not enough stock.
Cek uang masuk dulu, lalu centang konfirmasinya.~Check the payment arrived, then tick the box.
Uang sudah saya cek masuk di aplikasi bank~I checked the money arrived in my bank app
QRIS belum dipasang. Tambahkan di Pengaturan.~QRIS is not set up. Add it in Settings.
Struk~Receipt
Transaksi baru~New sale
Cetak Bluetooth~Print via Bluetooth
Pilih printer~Choose printer
Cetak lewat sistem~System print
Unduh gambar~Download image
Terima kasih sudah berbelanja~Thank you for shopping
Sampai jumpa kembali~See you again
Bayar~Paid by
Kembali~Back
Total diskon~Total discount
Cari nama atau barcode~Search name or barcode
Belum ada produk yang cocok.~No matching products.
Ubah~Edit
Ubah produk~Edit product
Nama produk~Product name
Kategori (opsional)~Category (optional)
Harga beli~Cost price
Harga jual~Selling price
Stok~Stock
Barcode (opsional)~Barcode (optional)
Buat QR / label~Create QR / label
Tambah foto barcode~Add barcode photo
Tambah foto produk~Add product photo
Foto barcode/QR~Barcode/QR photo
Simpan produk~Save product
Batal~Cancel
Hapus~Delete
Ketuk lagi untuk hapus~Tap again to delete
Kamera~Camera
Galeri~Gallery
Stok masuk~Stock in
Barang~Item
Jumlah datang~Quantity received
Tambah stok~Add stock
Tanggal~Date
Metode bayar~Payment method
Jenis pesanan~Order type
Riwayat transaksi~Transaction history
Tidak ada transaksi.~No transactions.
Detail~Details
Cetak ulang struk~Reprint receipt
Tampilan dan warna~Appearance and colors
Profil toko~Store profile
Nama toko~Store name
Alamat usaha (tercetak di struk)~Business address (printed on receipts)
Logo (opsional)~Logo (optional)
Simpan profil~Save profile
Hapus logo~Remove logo
QRIS toko~Store QRIS
Belum dipasang.~Not set up.
Unggah gambar QRIS milik toko~Upload your store's QRIS image
Simpan QRIS~Save QRIS
Pemilik~Owner
Laporan keuntungan~Profit report
Diskon dan promo~Discounts and promos
Daftar karyawan (satu nama per baris)~Employee list (one name per line)
Keamanan~Security
Aktifkan PIN aplikasi~Enable app PIN
Opsional. Tanpa PIN, siapa pun yang memegang HP bisa membuka menu pemilik.~Optional. Without a PIN, anyone holding the phone can open owner menus.
Ubah PIN~Change PIN
Kunci aplikasi otomatis~Auto-lock
Nonaktif~Off
Cadangan data~Data backup
Unduh cadangan~Download backup
Pulihkan dari file (menimpa data sekarang)~Restore from file (overwrites current data)
Data dipulihkan.~Data restored.
File cadangan tidak valid.~Invalid backup file.
Fitur~Features
Aplikasi Terkunci~App locked
Masukkan PIN untuk membuka.~Enter your PIN to open.
Buat PIN~Create PIN
Buat PIN 4 sampai 6 angka.~Create a 4 to 6 digit PIN.
Konfirmasi PIN~Confirm PIN
Masukkan sekali lagi.~Enter it again.
PIN tidak cocok. Ulangi konfirmasi.~PINs do not match. Try again.
PIN yang kamu masukkan salah.~Wrong PIN.
Lanjut~Continue
Lupa PIN?~Forgot PIN?
Kode pemulihan~Recovery code
Matikan PIN~Turn off PIN
Kode salah.~Wrong code.
Catat kode pemulihan~Write down your recovery code
Dipakai jika lupa PIN. Hanya tampil sekali.~Use it if you forget your PIN. Shown only once.
Sudah saya catat~I have written it down
Umum~General
Tentang~About
Penjualan per hari~Sales per day
Belum ada data.~No data yet.
Paling laris~Best sellers
Keuntungan terbesar~Most profitable
Keuntungan kotor~Gross profit
Omzet~Revenue
Modal terjual~Cost of goods sold
Transaksi~Transactions
7 hari~7 days
30 hari~30 days
Dari~From
Sampai~To
Belum ada promo.~No promos yet.
Buat promo~Create promo
Ubah promo~Edit promo
Nama promo~Promo name
Promo Tahun Baru~New Year promo
Jenis potongan per barang~Discount type per item
Persen (%)~Percent (%)
Besar potongan~Discount amount
Mulai~Start
Berakhir~End
Barang yang didiskon~Discounted items
Tambah produk dulu.~Add a product first.
Simpan promo~Save promo
Promo tersimpan.~Promo saved.
Yakin?~Sure?
Lengkapi nama, potongan, tanggal, dan pilih barang.~Fill in name, discount, dates and items.
Belum ada karyawan. Kalau Anda berjualan sendiri, halaman ini boleh dibiarkan kosong.~No employees yet. If you work alone, leave this page empty.
Tambah karyawan~Add employee
Ubah karyawan~Edit employee
Nama~Name
Peran~Role
Kasir: berjualan dan riwayat sendiri~Cashier: sells and sees own history
Admin: penanggung jawab toko, produk dan stok~Admin: manages store, products and stock
Lanjut buat PIN~Continue to PIN
Simpan (PIN tetap)~Save (keep PIN)
Ganti PIN~New PIN
Aktifkan~Activate
Nonaktifkan~Deactivate
Cari karyawan~Search employee
Karyawan tersimpan.~Employee saved.
Isi nama yang belum dipakai.~Enter a name that is not taken.
Buat PIN dulu: tekan Ubah, lalu Ganti PIN.~Set a PIN first: Edit, then New PIN.
Siapa yang bertugas?~Who is on duty?
Masukkan PIN kamu.~Enter your PIN.
Masukkan PIN pemilik.~Enter the owner PIN.
Jabatan~Position
Nomor telepon~Phone number
Alamat~Address
Tanggal bergabung~Join date
Foto profil~Profile photo
Simpan~Save
Yakin hapus?~Confirm delete?
Detail tersimpan.~Details saved.
Sudah punya riwayat. Nonaktifkan saja, jangan dihapus.~This employee has history. Deactivate instead.
Semua karyawan~All employees
Karyawan aktif~Active employees
Sedang bekerja~Working now
Total jam kerja~Total hours
Status~Status
Durasi~Duration
Bekerja~Working
Tidak~No
Perbandingan omzet~Revenue comparison
Riwayat shift dan kehadiran~Shift and attendance history
Belum ada shift.~No shifts yet.
Denah meja~Floor plan
Belum ada meja.~No tables yet.
Tambah meja~Add table
Ubah meja~Edit table
Nomor meja~Table number
Kapasitas kursi~Seats
Kosong~Free
Terisi~Occupied
Dipesan~Reserved
Perlu dibersihkan~Needs cleaning
Jumlah tamu~Guests
Mulai pesanan~Start order
Sudah bersih~Cleaned
Riwayat kunjungan~Visit history
Buka pesanan di kasir~Open order in cashier
Selesai, meja kosong~Done, table free
Selesai, perlu dibersihkan~Done, needs cleaning
Status bayar: Lunas~Payment: paid
Status bayar: Ada pesanan belum dibayar~Payment: unpaid items
Status bayar: Belum ada pesanan~Payment: no order yet
Masih ada pesanan belum dibayar.~There are unpaid items.
Isi jumlah tamu.~Enter the number of guests.
Isi nomor dan kapasitas.~Enter number and seats.
Nomor meja sudah ada.~Table number already exists.
Meja sedang dipakai.~Table is in use.
Meja sedang terisi.~Table is occupied.
Buat reservasi~New reservation
Ubah reservasi~Edit reservation
Cari nama atau telepon~Search name or phone
Nama pelanggan~Customer name
Telepon~Phone
Tanggal dan jam~Date and time
Jumlah orang~Party size
Catatan~Notes
Simpan reservasi~Save reservation
Tidak ada reservasi.~No reservations.
Menunggu konfirmasi~Pending
Dikonfirmasi~Confirmed
Sudah datang~Arrived
Selesai~Done
Dibatalkan~Cancelled
Tidak hadir~No-show
Reservasi tersimpan.~Reservation saved.
Isi nama, waktu, meja, dan jumlah orang.~Fill in name, time, table and party size.
Jumlah orang melebihi kapasitas meja.~Party exceeds table seats.
Jadwal bentrok: meja ini sudah dipesan dalam rentang 2 jam.~Conflict: table already booked within 2 hours.
Pilih meja~Choose table
Simpan pesanan ke meja~Save order to table
Lepas~Detach
Aktifkan manajemen meja~Enable table management
Untuk kafe dan rumah makan. Menampilkan menu Meja dan Reservasi.~For cafes and restaurants. Shows Tables and Reservations.
Mode~Mode
Terang~Light
Gelap~Dark
Ikuti sistem~Follow system
Pilihan warna~Color presets
Warna sendiri~Custom colors
Utama~Primary
Sekunder~Secondary
Aksen~Accent
Pratinjau~Preview
Tombol utama~Primary button
Tombol kedua~Secondary button
Kembalikan bawaan~Reset to default
Atur foto~Adjust photo
Geser foto dan atur zoom. Bingkai ini adalah hasil akhirnya.~Drag and zoom. This frame is the final result.
Atur ulang~Reset
Foto tidak bisa dibaca.~Cannot read the photo.
Logo tidak bisa dibaca.~Cannot read the logo.
Profil tersimpan.~Profile saved.
Daftar karyawan tersimpan.~Employee list saved.
Pengaturan kunci tersimpan.~Lock setting saved.
Setelah 1 menit~After 1 minute
Setelah 15 menit~After 15 minutes
Setelah 1 jam~After 1 hour
Setelah 8 jam~After 8 hours
Membaca gambar...~Reading image...
Gagal: QR tidak terbaca dari gambar ini.~Failed: no QR found in this image.
Gagal: format gambar tidak didukung. Pakai JPG atau PNG.~Unsupported image. Use JPG or PNG.
✓ QRIS tersimpan.~✓ QRIS saved.
Membaca kode...~Reading code...
Kode tidak terbaca. Foto lebih dekat, terang, dan tidak buram.~Code unreadable. Take a closer, sharper photo.
Isi nama, harga beli, harga jual, dan stok.~Fill in name, cost, price and stock.
Barcode itu sudah dipakai produk lain.~Barcode already used by another product.
Tekan Simpan produk agar kode ini tersimpan.~Press Save product to keep this code.
Ada file yang bukan foto yang didukung.~A file is not a supported photo.
Kamera tidak bisa dibuka. Izinkan akses kamera dan buka lewat alamat https.~Cannot open the camera. Allow camera access.
Mencetak...~Printing...
Data terkirim ke printer.~Sent to printer.
File tersimpan.~File saved.
Sandingkan printer dulu di pengaturan Bluetooth HP.~Pair the printer in phone Bluetooth settings first.
Gagal menyimpan. Penyimpanan mungkin penuh.~Save failed. Storage may be full.
Data tidak bisa dibuka. Jangan hapus aplikasi, tutup lalu buka lagi.~Cannot open data. Do not uninstall; reopen the app.`.split('\n').map(x=>x.split('~')));
const POLA=[[/^Database: IndexedDB, (\d+) produk, (\d+) transaksi$/,'Database: IndexedDB, $1 products, $2 transactions'],[/ dari (\d+) transaksi$/,' from $1 transactions'],[/, (\d+) barang, (\S+) s\.d\. /,', $1 items, $2 to '],[/^(Kasir|Admin), aktif$/,(m,r)=>(r=='Kasir'?'Cashier':r)+', active'],[/^(Kasir|Admin), nonaktif$/,(m,r)=>(r=='Kasir'?'Cashier':r)+', inactive'],[/ \(Kasir\)$/,' (Cashier)'],[/ \(menipis\)$/,' (low)'],[/^Beli (.+), jual /,'Cost $1, price '],[/ sampai sekarang, /,' until now, '],[/ sampai /,' until '],[/, (\d+) transaksi, /,', $1 transactions, '],[/, sejak /,', since '],[/ \(stok (\d+)\)$/,' (stock $1)'],[/ oleh /,' by '],[/^Shift selesai: /,'Shift ended: '],[/^Datang /,'Arrived '],[/^Stok (.+) tidak cukup\.$/,'Not enough stock of $1.'],[/^Kode terbaca: /,'Code read: '],[/^Kode (.+) belum terdaftar\.$/,'Code $1 is not registered.'],[/^Gagal cetak: /,'Print failed: '],[/^File tidak disimpan: /,'File not saved: '],[/^Meja (\S+)/,'Table $1'],[/^Pesanan Meja /,'Order for table '],[/^Halo, /,'Hello, '],[/^Lunas /,'Paid '],[/ \(belum dibayar\)$/,' (unpaid)'],[/ \(lunas\)$/,' (paid)'],[/ tamu\b/,' guests'],[/ kursi\b/,' seats'],[/^Total /,'Total '],[/^Dibayar (.+), kembali /,'Paid $1, change '],[/^Terlalu banyak percobaan\. Coba lagi dalam (\d+) detik\.$/,'Too many attempts. Retry in $1 s.'],[/^Stok (\d+)$/,'Stock $1'],[/^Sisa (\d+)$/,'$1 left'],[/^Kasir: /,'Cashier: '],[/^Pesanan: /,'Order: '],[/^Anda hemat /,'You saved '],[/^( *)Diskon /,'$1Discount '],[/ masuk keranjang\.$/,' added to cart.'],[/^Kembalian /,'Change '],[/^Uang kurang /,'Short by '],[/^Shift berjalan sejak /,'Shift started ']];
function tr(s){if(BHS!='en'||typeof s!='string')return s;const k=s.trim();if(Object.hasOwn(EN,k))return s.replace(k,()=>EN[k]);return POLA.reduce((a,[r,g])=>a.replace(r,g),s)}
function terjemah(n){if(n.nodeType==3){const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}if(n.nodeType!=1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName))return;
 for(const a of ['placeholder','aria-label','title']){const v=n.getAttribute(a);if(v&&tr(v)!==v)n.setAttribute(a,tr(v))}n.childNodes.forEach(terjemah)}
function pakaiBahasa(b){localStorage.setItem('merqivoc-bahasa',b);location.reload()}
if(BHS=='en'){BRAND.locale='en-GB';document.documentElement.lang='en';terjemah(document.body);new MutationObserver(m=>m.forEach(x=>x.type=='characterData'?terjemah(x.target):x.addedNodes.forEach(terjemah))).observe(document.body,{childList:true,subtree:true,characterData:true})}
else document.querySelectorAll('[data-t=beranda] span').forEach(e=>e.textContent='Dasbor');
if(!BHS){const d=document.createElement('div');d.id='bahasa';d.style.cssText='position:fixed;inset:0;z-index:20;background:var(--bg);display:flex;padding:24px';
 d.innerHTML='<div style="margin:auto;width:100%;max-width:340px;text-align:center"><h2>Welcome to Merqivoc</h2><p>Choose your preferred language.</p><button data-b="en" style="width:100%;margin-top:12px">English<br><small style="color:inherit">Continue in English.</small></button><button data-b="id" style="width:100%;margin-top:12px">Bahasa Indonesia<br><small style="color:inherit">Lanjutkan menggunakan Bahasa Indonesia.</small></button></div>';
 document.body.append(d);d.querySelectorAll('button').forEach(b=>b.onclick=()=>pakaiBahasa(b.dataset.b))}
const aturBhs=settings;settings=()=>{aturBhs();view.insertAdjacentHTML('beforeend',`<section class="kartu"><h2>Bahasa / Language</h2><select id="bh" aria-label="Language"><option value="id">Bahasa Indonesia</option><option value="en">English</option></select></section>`);$('#bh').value=BHS||'id';$('#bh').onchange=e=>pakaiBahasa(e.target.value)};
