// Pengaturan per kategori dan Panduan Pengguna
(()=>{
const KAT={toko:['Toko & Profil','Nama, alamat, telepon, pemilik, dan QRIS'],kasir:['Kasir & Fitur','Model kasir, meja, dan mata uang'],perangkat:['Perangkat & Printer','Tes cetak struk'],tampilan:['Tampilan & Bahasa','Mode terang/gelap, warna, bahasa'],karyawan:['Karyawan & Akses','Data karyawan, hak akses, PIN'],data:['Data & Backup','Cadangkan dan pulihkan data'],keamanan:['Keamanan','PIN dan pemulihan'],layar:['Layar Antrian Toko','Wi-Fi Lokal & Bluetooth Terkunci'],qivo:['Asisten Qivo','Panduan awal & gelembung bantuan'],info:['Informasi Aplikasi','Versi, pembaruan, lisensi']};
let buka='';
const settingsL=settings;settings=()=>{settingsL();const bar=view.querySelector('.ubin.tab');if(!bar)return;bar.classList.add('sembunyi');
 let grup='Umum';const isi=[];
 for(const el of [...view.children]){if(el==bar)continue;if(el.classList.contains('kat')){grup=el.textContent;el.classList.add('sembunyi');continue}el.classList.remove('sembunyi');const h=el.querySelector('h2')?.textContent||'';
  el.dataset.kat=el.querySelector('#t,#qf')?'toko':el.querySelector('#mk2,#mu')||/fitur/i.test(h)?'kasir':/bahasa|language/i.test(h)?'tampilan':/data/i.test(grup)?'data':/keamanan|security/i.test(grup)?'keamanan':'info';isi.push(el)}
 const kartu=(kat,html)=>{const s=document.createElement('section');s.className='kartu';s.dataset.kat=kat;s.innerHTML=html;view.append(s);isi.push(s);return s};
 kartu('perangkat','<h2>Printer struk</h2><p>Nyalakan printer Bluetooth dan pasangkan di pengaturan Android, lalu coba cetak. Pilih cara 1 atau 2 sesuai printer Anda.</p><button type="button">Tes cetak</button><div></div>').querySelector('button').onclick=e=>printPanel(kertas([[data.toko.nama||BRAND.nama,'',1,1],['TES CETAK','',1,2],['-'],[new Date().toLocaleString(BRAND.locale),'',1],['Lebar kertas','58 mm']]),e.target.nextElementSibling);
 kartu('tampilan','<h2>Warna dan mode</h2><button type="button">Atur tampilan</button>').querySelector('button').onclick=()=>tampilan();
 kartu('karyawan','<h2>Karyawan</h2><p>Tambah karyawan, atur izin, dan PIN.</p><button type="button">Kelola karyawan</button>').querySelector('button').onclick=()=>show('karyawan');
 const kl=kartu('layar','<h2>Koneksi Layar Antrian Toko</h2><p>Sambungkan HP/tablet kasir ke TV atau tablet pelanggan lewat Wi-Fi Lokal atau Bluetooth Terkunci — 100% offline-lokal tanpa internet.</p><button type="button">Buka pengaturan layar toko</button>');
 kl.querySelector('button').onclick=()=>{show('antrian');setTimeout(()=>document.querySelector('#qpair')?.click(),60)};
 const kq=kartu('qivo',`<div style="display:flex;gap:12px;align-items:center"><img src="assets/qivo-wave.png" alt="Qivo" style="width:64px;height:64px;border-radius:16px;background:#F6F2EB;object-fit:contain"><div><h2 style="margin:0">Asisten Qivo</h2><small>Panduan awal & gelembung pencarian fitur offline.</small></div></div><label class="item" style="margin-top:12px"><input type="checkbox" id="qv_on" ${(data.qivo?.aktif!==false)?'checked':''}><div>Tampilkan gelembung Qivo</div></label><button type="button" class="alt" id="qv_tour">Ulangi Tour Pertama Kali</button>`);
 kq.querySelector('#qv_on').onchange=async e=>{data.qivo={...(data.qivo||{}),aktif:e.target.checked};await save();window.qivoSegar?.();say(e.target.checked?'Asisten Qivo diaktifkan.':'Asisten Qivo disembunyikan.')};
 kq.querySelector('#qv_tour').onclick=()=>{data.qivo={...(data.qivo||{}),aktif:true,turSelesai:false};save().then(()=>{window.qivoSegar?.();window.qivoMulaiTour?.()})};
 const k=kartu('toko',`<h2>Kontak</h2><label for="tl">Nomor telepon</label><input id="tl" type="tel" value="${esc(data.toko.telp||'')}"><label for="pm">Nama pemilik</label><input id="pm" value="${esc(data.toko.pemilik||'')}"><button type="button">Simpan kontak</button>`);
 k.querySelector('button').onclick=async()=>{data.toko.telp=$('#tl').value.trim();data.toko.pemilik=$('#pm').value.trim();await save();say('Kontak tersimpan.')};
 const menu=document.createElement('div');view.prepend(menu);
 const pilih=id=>{buka=id;isi.forEach(el=>el.classList.toggle('sembunyi',el.dataset.kat!=id));
  menu.innerHTML=id?`<button type="button" class="alt">← Pengaturan</button><h2>${KAT[id][0]}</h2>`:'<h2>Pengaturan</h2>'+Object.entries(KAT).map(([i,[n,d]])=>`<button type="button" class="kategori" data-k="${i}"><b>${n}</b><small>${d}</small></button>`).join('');
  menu.querySelectorAll('button').forEach(b=>b.onclick=()=>pilih(b.dataset.k||''))};
 pilih(buka)};

const P=[['Memulai','Mengenal Beranda','Anda tahu kondisi toko hari ini.','Buka Beranda|Lihat penjualan, transaksi, dan stok menipis|Ketuk tombol pintasan untuk mulai bekerja'],
['Memulai','Mengisi informasi toko','Nama dan alamat tampil di struk.','Buka Pengaturan|Pilih Toko & Profil|Isi data lalu ketuk Simpan profil'],
['Transaksi','Membuat transaksi','Transaksi tercatat dan struk siap.','Buka Kasir|Ketuk Tambah pada produk|Pilih Tunai atau QRIS dan isi uang pembeli|Ketuk Selesaikan transaksi, lalu Lunas'],
['Transaksi','Mencatat kasbon','Utang tersimpan di Riwayat, tab Belum lunas.','Isi uang yang dibayar|Ketuk Selesaikan transaksi lalu Belum lunas|Isi nama, nomor HP, dan alamat'],
['Transaksi','Memberi diskon','Harga diskon berlaku otomatis.','Buka Lainnya, Diskon & promo|Isi potongan dan tanggal|Centang barang lalu simpan'],
['Transaksi','Mencetak struk','Struk tercetak.','Buka Riwayat lalu Detail|Ketuk Cetak Bluetooth'],
['Produk','Menambah atau mengubah produk','Produk tampil di Kasir.','Buka Produk|Ketuk Tambah produk, atau Ubah|Isi nama, kategori, harga, stok|Ketuk Simpan produk'],
['Produk','Menambah stok','Stok bertambah dan tercatat.','Buka Produk|Pada Stok masuk, pilih barang|Isi jumlah lalu ketuk Tambah stok'],
['Laporan','Melihat penjualan dan keuntungan','Anda melihat omzet dan laba.','Buka Laporan|Masukkan PIN pemilik bila diminta|Pilih rentang tanggal|Gunakan tombol ekspor bila perlu'],
['Perangkat','Menghubungkan printer','Printer siap dipakai.','Pasangkan printer di Bluetooth Android|Buka Pengaturan, Perangkat & Printer|Ketuk Tes cetak'],
['Perangkat','Memakai barcode','Barang masuk keranjang otomatis.','Buka Kasir|Ketuk Scan, atau gunakan alat scan|Arahkan ke barcode'],
['Keamanan data','Membuat backup','Anda punya salinan data.','Buka Pengaturan, Data & Backup|Ketuk tombol cadangkan|Simpan berkasnya di luar tablet'],
['Keamanan data','Memulihkan data','Data kembali seperti saat dicadangkan.','Buka Pengaturan, Data & Backup|Pilih berkas cadangan|Setujui konfirmasi'],
['Asisten Qivo','Memakai dan mematikan Qivo','Anda cepat menemukan fitur tanpa bingung.','Ketuk gelembung kecil Qivo di sudut bawah|Ketik kata kunci seperti kasbon, struk, atau layar|Untuk mematikan, buka Pengaturan → Asisten Qivo'],
['Produk','Harga grosir bertingkat','Harga otomatis lebih murah untuk pembelian banyak.','Buka Pengaturan → Kasir & Fitur|Ketuk Atur Harga Grosir Bertingkat|Pilih produk, isi jumlah minimal & harga satuan lalu Simpan'],
['Laporan','Ekspor laporan PDF','Ringkasan omzet & produk terlaris siap dicetak atau disimpan sebagai PDF.','Buka menu Laporan|Ketuk Ekspor Laporan PDF|Tekan Cetak / Simpan PDF'],
['Antrian','Menyambungkan Layar Antrian Toko','Pelanggan melihat nomor di TV/tablet tanpa membalik HP kasir.','Buka menu Antrian|Ketuk Hubungkan Layar Toko|Pilih Wi-Fi Lokal (scan QR + PIN 6 digit) atau Bluetooth Terkunci|Tekan Buka Layar Pelanggan']];
function panduan(){view.innerHTML='<h2>Panduan Pengguna</h2><input id="cg" type="search" placeholder="Cari bantuan, misalnya: struk" aria-label="Cari panduan"><div id="dg"></div><button type="button" class="alt" id="tr">Mulai tur aplikasi</button>';
 const isi=()=>{const q=$('#cg').value.toLowerCase();let g='';$('#dg').innerHTML=P.filter(x=>x.join(' ').toLowerCase().includes(q)).map(([k,j,h,l])=>`${k!=g?`<h2>${g=k}</h2>`:''}<details class="kartu"><summary><b>${j}</b></summary><ol>${l.split('|').map(s=>`<li>${s}</li>`).join('')}</ol><p><small>Hasil: ${h}</small></p></details>`).join('')||'<p>Tidak ditemukan. Coba kata lain.</p>'};
 $('#cg').oninput=isi;$('#tr').onclick=()=>window.qivoMulaiTour?window.qivoMulaiTour():tur();isi()}
// tombol panduan di Pengaturan membuka halaman panduan
view.addEventListener('click',e=>{if(/panduan aplikasi|app tour/i.test(e.target.closest('button')?.textContent||'')){e.stopPropagation();show('panduan')}},true);

IZIN.admin.push('panduan');IZIN.kasir.push('panduan');
const acuan=document.querySelector('nav [data-t="tampilan"]')||document.querySelector('nav [data-t="riwayat"]'),m=acuan.cloneNode(true);m.dataset.t='panduan';m.title='Bantuan';m.querySelector('span').textContent='Bantuan';m.querySelector('svg').innerHTML='<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .8-1 1.7M12 17h.01"/>';m.style.display='';acuan.after(m);m.onclick=()=>show('panduan');
const showL=show;show=t=>{if(t=='panduan'){stopScan();tab=t;say('');aturMenu(false);return panduan()}if(t!='atur'||tab!='atur')buka='';return showL(t)};
addEventListener('DOMContentLoaded',()=>{const asli=window.tombolKembali;window.tombolKembali=()=>{if(tab=='atur'&&buka){buka='';settings();return true}return asli?.()}});
document.head.insertAdjacentHTML('beforeend','<style>.kategori{display:block;width:100%;text-align:left;margin-bottom:10px;padding:14px 16px;background:var(--card);color:var(--ink);border:1px solid var(--line)}.kategori .ik{display:none}.kategori small{display:block;color:var(--mut)}#dg ol{padding-left:20px}#dg summary{cursor:pointer}</style>');
})();
