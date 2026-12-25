// Karyawan, peran, dan stok masuk. Tanpa akun karyawan aktif, aplikasi bekerja seperti biasa.
const IZIN={admin:['beranda','kasir','riwayat','produk'],kasir:['kasir','riwayat']};
const adaStaf=()=>(data.staf||[]).some(s=>s.aktif);
const peranKini=()=>!adaStaf()?'':data.sesi=='owner'?'owner':(data.staf.find(s=>s.id==data.sesi&&s.aktif)?.peran||'tamu');
const boleh=t=>{const p=peranKini();return !p||p=='owner'||(IZIN[p]||[]).includes(t)};
function terapkan(){document.querySelectorAll('nav [data-t]').forEach(b=>b.style.display=boleh(b.dataset.t)&&(b.dataset.t!='karyawan'||peranKini()!='admin')?'':'none');
 document.querySelectorAll('nav .grup').forEach(g=>{let e=g.nextElementSibling,ada=false;while(e?.dataset.t){ada||=e.style.display!='none';e=e.nextElementSibling}g.style.display=ada?'':'none'});
 $('#ganti').style.display=adaStaf()?'':'none'}
async function masukStaf(s){let pesan='';for(;;){const pin=await pad({judul:'Halo, '+esc(s.nama),desk:'Masukkan PIN kamu.',len:s.pin.len,kembali:true,pesan,jeda:s.gagal?.sampai||0});if(pin===null)return false;
 const n=(s.gagal?.n||0)+1;s.gagal={n,sampai:n<3?0:Date.now()+[5,15,30,60,300][Math.min(n-3,4)]*1000};await save();
 if(await turunan(pin,unb(s.pin.salt),s.pin.it)===s.pin.hash){delete s.gagal;return true}pesan='PIN yang kamu masukkan salah.'}}
let sudahMasuk=false;
async function pilihMasuk(){data.sesi=null;open=false;stopScan();
 const id=await new Promise(ok=>{const k=layar(`<div class="pin"><img src="icon-192.png" alt=""><h2>Siapa yang bertugas?</h2><button class="lanjut" data-s="owner">Pemilik</button>${data.staf.filter(s=>s.aktif).map(s=>`<button class="lanjut alt" data-s="${esc(s.id)}">${esc(s.nama)} (${s.peran=='admin'?'Admin':'Kasir'})</button>`).join('')}</div>`);k.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>ok(b.dataset.s))});
 const s=data.staf.find(s=>s.id==id),lolos=s?await masukStaf(s):await verifikasi('Pemilik','Masukkan PIN pemilik.',true);if(!lolos)return pilihMasuk();
 tutupLayar();sudahMasuk=true;data.sesi=id;data.kasirAktif=s?s.nama:'Pemilik';await save();tandai();terapkan();show(boleh('beranda')?'beranda':'kasir')}
const showLama=show;show=t=>{if(adaStaf()){if(!boleh(t))t=boleh('beranda')?'beranda':'kasir';open=true}const r=showLama(t);terapkan();return r};
const mulaiLama=mulai;mulai=async()=>{sudahMasuk=false;await mulaiLama();terapkan();if(adaStaf()&&!sudahMasuk&&(data.pin||data.sesi=='owner'||peranKini()=='tamu'))await pilihMasuk();else if(adaStaf())show(boleh('beranda')?'beranda':'kasir')};
const kunciLama=cekKunci;cekKunci=async()=>{if(!adaStaf())return kunciLama();if(data.kunci&&!$('#kunci')&&data.sesi&&Date.now()-(+localStorage.getItem('merqivoc-aktif')||0)>data.kunci*60000)await pilihMasuk()};
const kasirLama=kasir;kasir=()=>{kasirLama();if(['admin','kasir'].includes(peranKini())){$('#ks').value=data.kasirAktif;$('#ks').readOnly=true}};
const berandaLama=beranda;beranda=()=>{berandaLama();if(peranKini()=='admin')$('#gl').remove()};
// Stok masuk, tercatat agar bisa dicek pemilik
const listLama=list;list=()=>{listLama();view.insertAdjacentHTML('afterbegin',`<div class="kartu"><h2>Stok masuk</h2><label for="sp">Barang</label><select id="sp">${data.produk.map(p=>`<option value="${esc(p.id)}">${esc(p.nama)} (stok ${p.stok})</option>`).join('')}</select><label for="sn">Jumlah datang</label><input id="sn" type="number" min="1" inputmode="numeric"><div class="row"><button id="st3">Tambah stok</button></div>${(data.stokLog||[]).slice(-5).reverse().map(x=>`<small style="display:block">${new Date(x.waktu).toLocaleString('id-ID')}: ${esc(x.nama)} +${esc(x.n)} oleh ${esc(x.oleh)}</small>`).join('')}</div>`);
 $('#st3').onclick=async()=>{const p=data.produk.find(p=>p.id==$('#sp').value),n=+$('#sn').value;if(!p||!Number.isInteger(n)||n<1)return say('Pilih barang dan isi jumlahnya.');p.stok+=n;(data.stokLog||=[]).push({waktu:Date.now(),nama:p.nama,n,oleh:data.sesi&&adaStaf()?data.kasirAktif:'Pemilik'});await save();list();say('Stok '+p.nama+' bertambah '+n+'.')}};
function karyawan(edit){if(!open||(adaStaf()&&peranKini()!='owner'))return;const s=edit||{nama:'',peran:'kasir'};
 view.innerHTML=`<h2>Karyawan</h2>${(data.staf||[]).map(x=>`<div class="item"><div><b>${esc(x.nama)}</b><br><small>${x.peran=='admin'?'Admin':'Kasir'}, ${x.aktif?'aktif':'nonaktif'}</small></div><button class="alt" data-e="${x.id}">Ubah</button><button class="alt" data-a="${x.id}">${x.aktif?'Nonaktifkan':'Aktifkan'}</button></div>`).join('')||'<p>Belum ada karyawan. Kalau Anda berjualan sendiri, halaman ini boleh dibiarkan kosong.</p>'}<div class="kartu"><h2>${edit?'Ubah':'Tambah'} karyawan</h2><label for="kn">Nama</label><input id="kn" value="${esc(s.nama)}"><label for="kp">Peran</label><select id="kp"><option value="kasir">Kasir: berjualan dan riwayat sendiri</option><option value="admin">Admin: penanggung jawab toko, produk dan stok</option></select><div class="row"><button id="ks2">${edit?'Simpan (PIN tetap)':'Lanjut buat PIN'}</button>${edit?'<button class="alt" id="kr">Ganti PIN</button>':''}</div></div>`;
 $('#kp').value=s.peran;
 const simpan=async baruPin=>{const nama=$('#kn').value.trim(),peran=$('#kp').value;if(!nama||nama.toLowerCase()=='pemilik'||(data.staf||[]).some(x=>x.id!=edit?.id&&x.nama.toLowerCase()==nama.toLowerCase()))return say('Isi nama yang belum dipakai.');
  let pin=edit?.pin;if(baruPin){const p=await pinBaru('PIN '+esc(nama),'Buat PIN 4 sampai 6 angka.','Konfirmasi PIN','Masukkan sekali lagi.',true);if(p===null)return;tutupLayar();pin=await buatRekaman(p)}
  const pertama=!adaStaf();data.staf=[...(data.staf||[]).filter(x=>x.id!=edit?.id),{...edit,id:edit?.id||Date.now().toString(36),nama,peran,aktif:edit?.aktif??true,pin}];if(pertama){data.sesi='owner';data.kasirAktif='Pemilik'}await save();say('Karyawan tersimpan.');terapkan();karyawan()};
 $('#ks2').onclick=()=>simpan(!edit);if(edit)$('#kr').onclick=()=>simpan(true);
 view.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>karyawan(data.staf.find(x=>x.id==b.dataset.e)));
 view.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const x=data.staf.find(x=>x.id==b.dataset.a);if(!x.pin)return say('Buat PIN dulu: tekan Ubah, lalu Ganti PIN.');x.aktif=!x.aktif;await save();terapkan();karyawan()})}
$('#ganti').onclick=()=>{aturMenu(false);pilihMasuk()};
