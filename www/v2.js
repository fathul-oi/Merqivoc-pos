// Karyawan ber-PIN di kasir & stok, mode antrian, dan tur pengenalan
const petugas=()=>(data.staf||[]).filter(s=>s.aktif&&s.pin),label2=s=>esc(s.nama+(s.jabatan?' · '+s.jabatan:''));
const opsiStaf=pilih=>'<option value="">Pilih karyawan</option>'+petugas().map(s=>`<option value="${esc(s.id)}" ${s.nama==pilih?'selected':''}>${label2(s)}</option>`).join('');
async function pinStaf(id){const s=petugas().find(x=>x.id==id);if(!s)return null;const ok=await masukStaf(s);tutupLayar();if(ok)await save();return ok?s:null}
const antriBaru=()=>Math.max(0,...(data.trx||[]).filter(t=>tgl(t.waktu)==tgl(Date.now())).map(t=>t.antri||0))+1;
const tautLama=taut;taut=()=>{const x=tautLama();if(data.mode=='antrian'){x.antri=antriBaru();const n=$('#pl')?.value.trim();if(n)x.pelanggan=n}return x};
const kasirV=kasir;kasir=()=>{kasirV();
 if(petugas().length){const lama=$('#ks'),s=document.createElement('select');s.id='ks';s.innerHTML=opsiStaf(data.kasirAktif);
  if(data.sesi=='owner')s.insertAdjacentHTML('beforeend',`<option value="owner" ${data.kasirAktif=='Pemilik'?'selected':''}>Pemilik</option>`);
  // nilai yang dibaca bagian lain adalah nama, bukan id
  for(const o of s.options){o.dataset.id=o.value;o.value=o.value=='owner'?'Pemilik':petugas().find(p=>p.id==o.value)?.nama||''}
  lama.replaceWith(s);view.querySelector('label[for=ks]').textContent='Kasir yang melayani';
  s.onchange=async()=>{const id=s.selectedOptions[0].dataset.id;let nama='Pemilik';
   if(id!='owner'){const p=await pinStaf(id);if(!p)return kasir();nama=p.nama;data.sesi=p.id;if(!shiftAktif(nama))(data.shift||=[]).push({id:'s'+Date.now().toString(36),nama,mulai:Date.now(),selesai:0})}
   data.kasirAktif=nama;await save();terapkan();kasir()}}
 const by=$('#bayar');by.insertAdjacentHTML('afterend',`<div class="cepat">${[500,1000,2000,5000,10000,20000,50000,100000].map(n=>`<button type="button" class="alt" data-u="${n}">+${n<1000?n:n/1000+'k'}</button>`).join('')}<button type="button" class="alt" data-u="pas">Uang pas</button><button type="button" class="del" data-u="0">Reset</button></div>`);
 view.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const u=b.dataset.u,total=Object.entries(cart).reduce((a,[id,n])=>a+hargaPromo(data.produk.find(p=>p.id==id)).h*n,0);by.value=u=='pas'?total:u=='0'?'':+by.value+ +u;by.dispatchEvent(new Event('input'))});
 if(data.mode=='antrian')$('#pay').parentElement.insertAdjacentHTML('beforebegin',`<div class="kartu"><b>Antrian berikutnya: ${antriBaru()}</b><label for="pl">Nama pelanggan (opsional)</label><input id="pl" maxlength="30"></div>`)};
const listV=list;list=()=>{listV();const b=$('#st3');if(!b||!petugas().length)return;
 b.parentElement.insertAdjacentHTML('beforebegin',`<label for="so">Petugas stok</label><select id="so">${opsiStaf()}</select>`);
 b.onclick=async()=>{const p=data.produk.find(p=>p.id==$('#sp').value),n=+$('#sn').value,id=$('#so').value;if(!p||!Number.isInteger(n)||n<1)return say('Pilih barang dan isi jumlahnya.');if(!id)return say('Pilih petugas stok dulu.');
  const s=await pinStaf(id);if(!s)return;p.stok+=n;(data.stokLog||=[]).push({waktu:Date.now(),nama:p.nama,n,oleh:s.nama+(s.jabatan?' · '+s.jabatan:'')});await save();list();say('Stok '+p.nama+' bertambah '+n+'.')}};
const formV=form;form=p=>{formV(p);if(p&&petugas().length&&peranKini()!='owner')$('#s').readOnly=true};
const F2=[['jabatan','Peran / pekerjaan','Contoh: Barista, Kasir, Gudang','text'],['telp','Nomor telepon','Contoh: 0812 3456 7890','tel'],['alamat','Alamat','Contoh: Jl. Melati No. 5','text']];
const karyawanV=karyawan;karyawan=e=>{karyawanV(e);const simpan=$('#ks2');if(!simpan)return;
 view.querySelectorAll('.item').forEach(el=>{const s=data.staf.find(x=>x.id==el.querySelector('[data-e]')?.dataset.e);if(!s)return;el.classList.add('staf');if(s.jabatan)el.querySelector('small').insertAdjacentHTML('beforebegin',`<span>${esc(s.jabatan)}</span><br>`)});
 simpan.parentElement.insertAdjacentHTML('beforebegin',F2.map(([k,l,c,t])=>`<label for="f_${k}">${l}</label><input id="f_${k}" type="${t}" placeholder="${c}" value="${esc(e?.[k]||'')}">`).join(''));
 const kp=$('#kp'),lk=view.querySelector('label[for=kp]');lk.before($('label[for=f_jabatan]'),$('#f_jabatan'));lk.hidden=true;kp.style.display='none';
 kp.insertAdjacentHTML('afterend',`<label class="item"><input type="checkbox" id="akses" ${kp.value=='admin'?'checked':''}><div>Boleh kelola produk dan stok</div></label>`);$('#akses').onchange=x=>kp.value=x.target.checked?'admin':'kasir';
 view.querySelectorAll('.item.staf').forEach(el=>{const s=data.staf.find(x=>x.id==el.querySelector('[data-e]').dataset.e);if(s.jabatan)el.querySelector('small').textContent=s.aktif?'aktif':'nonaktif'});
 for(const b of [simpan,$('#kr')].filter(Boolean)){const asli=b.onclick;b.onclick=async()=>{const nama=$('#kn').value.trim(),isi=Object.fromEntries(F2.map(([k])=>[k,$('#f_'+k).value.trim()])),sebelum=data.staf;await asli();
  if(data.staf===sebelum)return;Object.assign(data.staf.find(x=>x.nama==nama)||{},isi);await save();karyawan()}}};
const settingsV=settings;settings=()=>{settingsV();view.querySelector('.kat').insertAdjacentHTML('afterend',`<section class="kartu"><h2>Model kasir</h2><select id="mk2" aria-label="Model kasir"><option value="">Supermarket (tanpa antrian)</option><option value="antrian">Antrian dan nama pelanggan</option></select><div class="row"><button class="alt" id="tur">Lihat petunjuk aplikasi</button></div></section>`);
 $('#mk2').value=data.mode||'';$('#mk2').onchange=async e=>{data.mode=e.target.value;await save();say('Pengaturan tersimpan.')};$('#tur').onclick=tur};
const berandaV=beranda;beranda=()=>{berandaV();if(data.mode=='antrian')view.querySelector('.stats').insertAdjacentHTML('beforeend',`<div class="stat"><small>Antrian hari ini</small><b>${antriBaru()-1}</b></div>`)};
Object.assign(EN,Object.fromEntries(`Pilih karyawan~Choose employee
Kasir yang melayani~Serving cashier
Nama pelanggan (opsional)~Customer name (optional)
Petugas stok~Stock staff
Pilih petugas stok dulu.~Choose the stock staff first.
Contoh: Barista, Kasir, Gudang~e.g. Barista, Cashier, Warehouse
Contoh: 0812 3456 7890~e.g. 0812 3456 7890
Contoh: Jl. Melati No. 5~e.g. 5 Melati Street
Model kasir~Cashier mode
Supermarket (tanpa antrian)~Supermarket (no queue)
Antrian dan nama pelanggan~Queue and customer name
Lihat petunjuk aplikasi~Show app tour
Pengaturan tersimpan.~Settings saved.
Antrian hari ini~Queue today
Peran / pekerjaan~Role / job
Boleh kelola produk dan stok~Can manage products and stock
aktif~active
nonaktif~inactive
Uang pas~Exact amount`.split('\n').map(x=>x.split('~'))));
POLA.push([/^Antrian berikutnya: /,'Next queue number: '],[/^ANTRIAN /,'QUEUE '],[/^Pelanggan: /,'Customer: ']);
function tur(){const L=BHS=='en'?[['Welcome','A short tour of the main features.'],['Menu ☰','Open every page from here.'],['Cashier','Pick products, take cash or QRIS, print the receipt.'],['Products & stock','Add items, prices, barcodes and incoming stock.'],['Employees','Add staff with a PIN so sales and stock are recorded by name.'],['Reports','See sales and profit.'],['Settings','Store profile, cashier mode, PIN, language and backup. Back up regularly.']]
 :[['Selamat datang','Kenali fitur utama secara singkat.'],['Menu ☰','Semua halaman dibuka dari sini.'],['Kasir','Pilih barang, terima tunai atau QRIS, lalu cetak struk.'],['Produk & stok','Tambah barang, harga, barcode, dan stok masuk.'],['Karyawan','Daftarkan karyawan dengan PIN agar penjualan dan stok tercatat atas namanya.'],['Laporan','Lihat penjualan dan keuntungan.'],['Pengaturan','Profil toko, model kasir, PIN, bahasa, dan cadangan. Cadangkan data secara rutin.']];
 // sasaran tiap langkah; null = tanpa penunjuk
 const T=[null,matchMedia('(min-width:760px)').matches?null:'#lainnya','kasir','produk','karyawan','laporan','atur'];
 const hp=()=>!matchMedia('(min-width:760px)').matches,elemen=t=>!t?null:t[0]=='#'?$(t):$(`nav [data-t="${t}"]`);
 // lewati menu yang disembunyikan karena peran
 const S=L.map((x,n)=>({x,t:T[n]})).filter(s=>!s.t||s.t[0]=='#'||elemen(s.t).style.display!='none');
 let i=0,jeda;const d=document.createElement('div');d.id='baru';d.className='tur';document.body.append(d);
 const taruh=()=>{const s=S[i],el=elemen(s.t),sorot=d.querySelector('.sorot'),k=d.querySelector('.balon');if(!sorot)return;
  const r=el&&el.getClientRects().length?el.getBoundingClientRect():null,W=innerWidth,H=innerHeight,w=k.offsetWidth,h=k.offsetHeight,batas=(v,max)=>Math.max(12,Math.min(v,max-12));
  k.dataset.arah='';
  if(!r){Object.assign(sorot.style,{left:W/2+'px',top:H/2+'px',width:'0px',height:'0px',borderWidth:'0'});Object.assign(k.style,{left:(W-w)/2+'px',top:(H-h)/2+'px'});return}
  Object.assign(sorot.style,{left:r.left-4+'px',top:r.top-4+'px',width:r.width+8+'px',height:r.height+8+'px',borderWidth:''});
  let x,y,arah;
  if(r.right+w+28<W&&r.width<W/2&&!hp()){arah='kiri';x=r.right+18;y=batas(r.top+r.height/2-h/2,H-h)}
  else{arah=r.bottom+h+30<H?'atas':'bawah';x=batas(r.left+r.width/2-w/2,W-w);y=arah=='atas'?r.bottom+18:r.top-h-18}
  k.dataset.arah=arah;Object.assign(k.style,{left:x+'px',top:y+'px'});
  k.style.setProperty('--px',Math.max(18,Math.min(r.left+r.width/2-x,w-18))+'px');k.style.setProperty('--py',Math.max(18,Math.min(r.top+r.height/2-y,h-18))+'px')};
 const selesai=()=>{clearTimeout(jeda);removeEventListener('resize',taruh);d.remove();aturMenu(false);localStorage.setItem('merqivoc-tur','1')};
 const gambar=()=>{const en=BHS=='en',s=S[i];
  d.innerHTML=`<div class="sorot"></div><div class="balon" role="dialog" aria-label="${s.x[0]}"><small>${i+1}/${S.length}</small><h2>${s.x[0]}</h2><p>${s.x[1]}</p><div class="row"><button id="tl">${i<S.length-1?(en?'Next':'Lanjut'):(en?'Start':'Mulai')}</button><button class="alt" id="tx">${en?'Skip':'Lewati'}</button></div></div>`;
  $('#tl').onclick=()=>++i<S.length?gambar():selesai();$('#tx').onclick=selesai;
  const laci=!!s.t&&s.t[0]!='#'&&hp();aturMenu(laci);elemen(s.t)?.scrollIntoView({block:'nearest'});
  taruh();clearTimeout(jeda);jeda=setTimeout(taruh,280)};
 addEventListener('resize',taruh);gambar()}
document.head.insertAdjacentHTML('beforeend','<style>#balik{display:none!important}button{overflow-wrap:normal}.cepat{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}.cepat button{padding:8px 4px}.item.staf{flex-wrap:wrap}.item.staf>div{flex-basis:100%}.item.staf button{flex:1;white-space:nowrap;padding:8px}</style>');
// Dipanggil terakhir; tur hanya muncul sekali setelah bahasa dipilih
muat().then(()=>{if(db&&BHS&&!localStorage.getItem('merqivoc-tur'))tur()});
