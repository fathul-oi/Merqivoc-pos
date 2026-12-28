// Manajemen antrian. Sumber data tunggal: transaksi (data.trx), disimpan di perangkat ini.
(()=>{
const ST={menunggu:'Menunggu',dipanggil:'Dipanggil',diproses:'Diproses',siap:'Siap Diambil',selesai:'Selesai',batal:'Dibatalkan'};
// status akhir (selesai, batal) tidak punya lanjutan, jadi tidak bisa aktif kembali
const LANJUT={menunggu:['dipanggil','diproses','batal'],dipanggil:['dipanggil','diproses','siap','batal'],diproses:['dipanggil','siap','batal'],siap:['dipanggil','selesai','batal'],selesai:[],batal:[]};
const AKSI={dipanggil:'Panggil',diproses:'Proses',siap:'Siap diambil',selesai:'Selesaikan',batal:'Batalkan'};
const atur=()=>data.antrian||={jam:0,suara:true,nama:false};
const hari=w=>new Date(w-atur().jam*36e5).toDateString(),no=n=>String(n).padStart(3,'0');
const daftar=()=>(data.trx||[]).filter(t=>t.antri&&hari(t.waktu)==hari(Date.now())).sort((a,b)=>a.antri-b.antri),st=t=>t.antriStatus||'menunggu';
window.antriBerikut=()=>Math.max(0,atur().hari==hari(Date.now())?atur().terakhir:0,...daftar().map(t=>t.antri))+1;
const tautQ=taut;taut=()=>{const x=tautQ();if(x.antri){x.antriStatus='menunggu';Object.assign(atur(),{hari:hari(Date.now()),terakhir:x.antri})}return x};

let tabQ='menunggu',sibuk=false,audio;
function bunyi(n){if(!atur().suara)return;try{audio||=new AudioContext();audio.resume();[880,660].forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),s=audio.currentTime+i*.28;o.frequency.value=f;g.gain.setValueAtTime(.3,s);g.gain.exponentialRampToValueAtTime(.001,s+.5);o.connect(g).connect(audio.destination);o.start(s);o.stop(s+.5)});
 if(window.speechSynthesis){const u=new SpeechSynthesisUtterance('Nomor antrian '+n);u.lang='id-ID';setTimeout(()=>speechSynthesis.speak(u),700)}}catch{}}
async function ubah(id,ke){if(sibuk)return;const i=data.trx.findIndex(t=>t.id==id),t=data.trx[i];if(!t||!LANJUT[st(t)].includes(ke))return say('Status sudah berubah.');sibuk=true;
 // objek baru agar save() menulis ulang transaksi ini
 data.trx[i]={...t,antriStatus:ke,...(ke=='dipanggil'?{dipanggil:Date.now()}:{})};
 try{await save();if(ke=='dipanggil'){bunyi(t.antri);say('Memanggil nomor '+no(t.antri))}}catch{data.trx[i]=t}sibuk=false;segar()}
const berikut=()=>{const t=daftar().find(t=>st(t)=='menunggu');t?ubah(t.id,'dipanggil'):say('Tidak ada antrian menunggu.')};
const segar=()=>{if($('#layar'))layar();if(tab=='antrian')panel()};

function panel(){const a=daftar(),isi=a.filter(t=>st(t)==tabQ),s=atur(),pemilik=!['admin','kasir','tamu'].includes(peranKini());
 view.innerHTML=`<h2>Manajemen Antrian</h2>${data.mode=='antrian'?'':'<p class="kartu">Aktifkan dulu: Pengaturan, Model kasir, Antrian dan nama pelanggan.</p>'}
 <button id="qn" class="q-utama">Panggil Berikutnya</button><div class="row"><button class="alt" id="ql">Layar Antrian</button></div>
 <div class="q-tab">${Object.entries(ST).map(([k,v])=>`<button data-s="${k}" class="${k==tabQ?'':'alt'}">${v} (${a.filter(t=>st(t)==k).length})</button>`).join('')}</div>
 ${isi.map(t=>`<div class="kartu q-kartu"><div class="q-no">${no(t.antri)}</div><div><b>${esc(t.pelanggan||'Tanpa nama')}</b><br><small>${t.items.reduce((n,i)=>n+i.n,0)} barang, ${rp(t.total)}${t.utang?', belum lunas':''}</small></div>
  <div class="row">${LANJUT[st(t)].map(k=>`<button class="${k=='batal'?'del':'alt'}" data-id="${esc(t.id)}" data-ke="${k}">${k=='dipanggil'&&t.dipanggil?'Panggil ulang':AKSI[k]}</button>`).join('')}</div></div>`).join('')||'<small>Tidak ada antrian.</small>'}
 ${pemilik?`<details class="kartu"><summary>Pengaturan antrian</summary><label class="item"><input type="checkbox" id="qs" ${s.suara?'checked':''}><div>Suara panggilan</div></label><label class="item"><input type="checkbox" id="qm" ${s.nama?'checked':''}><div>Tampilkan nama di layar publik</div></label><label for="qj">Nomor kembali ke 001 pada jam (0-23)</label><input id="qj" type="number" min="0" max="23" value="${s.jam}"></details>`:''}`;
 $('#qn').onclick=berikut;$('#ql').onclick=()=>{try{audio||=new AudioContext();audio.resume()}catch{}layar()};
 view.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{tabQ=b.dataset.s;panel()});
 view.querySelectorAll('[data-ke]').forEach(b=>b.onclick=()=>{if(['batal','selesai'].includes(b.dataset.ke)&&!b.dataset.ya){b.dataset.ya=1;return b.textContent='Ketuk lagi: '+AKSI[b.dataset.ke]}ubah(b.dataset.id,b.dataset.ke)});
 if($('#qs')){$('#qs').onchange=e=>{s.suara=e.target.checked;save()};$('#qm').onchange=e=>{s.nama=e.target.checked;save()};$('#qj').onchange=e=>{s.jam=Math.max(0,Math.min(23,+e.target.value||0));save().then(panel)}}}

let terakhir='';
function layar(){let el=$('#layar');if(!el){el=document.createElement('div');el.id='layar';document.body.append(el);terakhir=''}
 const a=daftar(),kini=a.filter(t=>t.dipanggil&&['dipanggil','diproses','siap'].includes(st(t))).sort((x,y)=>y.dipanggil-x.dipanggil)[0],tunggu=a.filter(t=>st(t)=='menunggu').slice(0,5),siap=a.filter(t=>st(t)=='siap'),tanda=kini?kini.id+kini.dipanggil:'',baru=tanda!=terakhir;terakhir=tanda;
 el.innerHTML=`<div class="q-kepala">${data.toko.logo?`<img src="${esc(data.toko.logo)}" alt="">`:''}<b>${esc(data.toko.nama||BRAND.nama)}</b></div>
 <div class="q-besar"><span>NOMOR SEDANG DIPANGGIL</span><strong class="${baru?'baru':''}">${kini?no(kini.antri):'---'}</strong>${kini&&atur().nama&&kini.pelanggan?`<em>${esc(kini.pelanggan)}</em>`:''}<span>${kini?ST[st(kini)]:''}</span></div>
 <div class="q-bawah"><div><span>Berikutnya</span><b>${tunggu.map(t=>no(t.antri)).join('  ')||'-'}</b></div><div><span>Siap diambil</span><b>${siap.map(t=>no(t.antri)).join('  ')||'-'}</b></div></div>
 <footer>${esc(data.toko.alamat||BRAND.tagline)}</footer><nav2><button data-a="n">Panggil berikutnya</button><button data-a="f">Layar penuh</button><button data-a="x">Tutup</button></nav2>`;
 el.querySelector('nav2').onclick=e=>{const k=e.target.dataset.a;if(k=='n')berikut();if(k=='f')document.fullscreenElement?document.exitFullscreen():el.requestFullscreen?.().catch(()=>{});if(k=='x'){if(document.fullscreenElement)document.exitFullscreen();el.remove()}}}

function tiket(t,box,logo){printPanel(kertas([[data.toko.nama||BRAND.nama,'',1,1],['NOMOR ANTRIAN','',1],[no(t.antri),'',1,3],...(t.pelanggan?[[t.pelanggan,'',1,2]]:[]),['-'],[new Date(t.waktu).toLocaleString(BRAND.locale),'',1],['Jumlah barang',String(t.items.reduce((n,i)=>n+i.n,0))],['Total',rp(t.total)],['Status',ST[st(t)]],['-'],['Mohon tunggu nomor Anda dipanggil','',1]],logo),box)}
async function tombolTiket(t,wadah){if(!t?.antri||!wadah)return;const b=document.createElement('button');b.type='button';b.textContent='Tiket antrian '+no(t.antri);wadah.prepend(b);
 b.onclick=async()=>{let logo;if(data.toko.logo){logo=new Image();logo.src=data.toko.logo;try{await logo.decode()}catch{logo=null}}view.innerHTML='<h2>Tiket Antrian</h2><div id="tk"></div><div class="row"><button class="alt" id="tb">Transaksi baru</button></div>';$('#tk').textContent='';tiket(data.trx.find(x=>x.id==t.id)||t,$('#tk'),logo);$('#tb').onclick=()=>show('kasir')}}
const doneQ=done;done=async t=>{await doneQ(t);await tombolTiket(data.trx.at(-1),$('#new')?.parentElement)};
const detailQ=detail;detail=i=>{detailQ(i);tombolTiket(data.trx[i],$('#bk')?.parentElement)};

IZIN.admin.push('antrian');IZIN.kasir.push('antrian');
const acuan=document.querySelector('nav [data-t="riwayat"]'),m=acuan.cloneNode(true);m.dataset.t='antrian';m.title='Antrian';m.querySelector('span').textContent='Antrian';m.querySelector('svg').innerHTML='<path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4zM14 5v14"/>';acuan.after(m);m.onclick=()=>show('antrian');
const showQ=show;show=t=>{if(t!='antrian')return showQ(t);stopScan();tab=t;say('');head();document.querySelectorAll('nav [data-t]').forEach(b=>b.dataset.t==t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));aturMenu(false);panel()};
addEventListener('DOMContentLoaded',()=>{const asli=window.tombolKembali;window.tombolKembali=()=>{const l=$('#layar');if(l){l.remove();return true}return asli?.()}});
document.head.insertAdjacentHTML('beforeend',`<style>
.q-utama{width:100%;min-height:68px;font-size:20px}.q-tab{display:flex;gap:6px;overflow-x:auto;margin:14px 0}.q-tab button{white-space:nowrap}
.q-kartu{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;align-items:center;padding:14px!important}.q-kartu .row{grid-column:1/-1}.q-no{font-size:34px;font-weight:800;font-variant-numeric:tabular-nums}
#layar{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;gap:2vh;padding:3vh 4vw;overflow:auto;color:#EADCC8;text-align:center;background:radial-gradient(circle at 50% 35%,color-mix(in srgb,var(--pri),#EADCC8 20%),var(--pri) 45%,#0A0F14)}
#layar .q-kepala{display:flex;gap:12px;align-items:center;font-size:3.5vmin}#layar .q-kepala img{height:7vmin}
.q-besar,.q-bawah>div{background:#EADCC81a;border:1px solid #EADCC840;border-radius:28px;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
.q-besar{flex:1;width:100%;display:flex;flex-direction:column;justify-content:center;font-size:3.5vmin;letter-spacing:.12em}.q-besar strong{font-size:34vmin;line-height:1.05;letter-spacing:0;font-variant-numeric:tabular-nums}.q-besar em{font-size:6vmin;font-style:normal}
.q-besar strong.baru{animation:qb 1s cubic-bezier(.2,.9,.2,1.2)}@keyframes qb{from{opacity:0;transform:scale(.5)}}
.q-bawah{display:flex;gap:2vw;width:100%}.q-bawah>div{flex:1;padding:2vh 2vw;font-size:2.6vmin}.q-bawah b{display:block;font-size:5.5vmin;white-space:pre-wrap}
#layar footer{font-size:2.4vmin;opacity:.75}nav2{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}nav2 button{background:#EADCC826}
@media(prefers-reduced-motion:reduce){.q-besar strong.baru{animation:none}}
</style>`);

// --- Koneksi Layar Toko (server lokal di jaringan Wi-Fi) ---
const kanalLayar = typeof BroadcastChannel != 'undefined' ? new BroadcastChannel('merqivoc-antrian-lokal') : null;
if (kanalLayar) {
  kanalLayar.onmessage = e => {
    if (e.data?.tipe === 'segar' && $('#layar')) layar();
  };
}
const pinLayarAktif = () => {
  const s = atur();
  if (!s.pinLayar || !/^\d{6}$/.test(s.pinLayar)) {
    const arr = crypto.getRandomValues(new Uint32Array(1));
    s.pinLayar = String(100000 + (arr[0] % 900000));
    save?.().catch?.(() => {});
  }
  return s.pinLayar;
};
const putarPinLayar = async () => {
  const arr = crypto.getRandomValues(new Uint32Array(1));
  atur().pinLayar = String(100000 + (arr[0] % 900000));
  await save();
  return atur().pinLayar;
};
const _ubahAsli = ubah;
ubah = async (id, ke) => {
  await _ubahAsli(id, ke);
  kanalLayar?.postMessage({ tipe: 'segar', waktu: Date.now() });
};

// Jembatan ke server layar di aplikasi Android atau Windows (tidak ada di browser)
const serverLayar = () => {
  const P = window.Capacitor?.isNativePlatform?.() && Capacitor.Plugins?.Merqivoc;
  if (P) return { mulai: async pin => (await P.layarMulai({ pin })).alamat, kirim: data => P.layarKirim({ data }) };
  const T = window.__TAURI_INTERNALS__;
  if (T) return { mulai: pin => T.invoke('layar_mulai', { pin }), kirim: data => T.invoke('layar_kirim', { data }) };
  return null;
};
const keadaanLayar = () => {
  const hari = new Date().toDateString();
  const t = (data.trx || []).filter(x => x.antri && x.dipanggil && new Date(x.waktu).toDateString() == hari)
    .sort((a, b) => a.dipanggil - b.dipanggil).at(-1);
  return JSON.stringify({ toko: data.toko.nama || '', nomor: t ? String(t.antri).padStart(3, '0') : '', nama: t && atur().nama ? t.pelanggan || '' : '' });
};
let jedaLayar;
async function nyalakanLayar() {
  const srv = serverLayar();
  const alamat = await srv.mulai(pinLayarAktif());
  clearInterval(jedaLayar);
  const kirim = () => srv.kirim(keadaanLayar());
  await kirim();
  jedaLayar = setInterval(kirim, 1000);
  return alamat;
}

async function bukaPairingLayar() {
  $('#qpair-modal')?.remove();
  const pin = pinLayarAktif();
  const m = document.createElement('div');
  m.id = 'qpair-modal';
  m.innerHTML = `<div class="qpair-box" role="dialog" aria-label="Hubungkan Layar Toko">
    <h2 style="margin:0">Hubungkan Layar Toko</h2>
    <p>Sambungkan TV atau tablet ke Wi-Fi/hotspot yang sama, lalu buka alamat ini di browsernya.</p>
    <div class="qpair-qr" id="qp-qr"></div><div id="qp-info">Menyalakan...</div>
    <div class="row"><button type="button" class="alt" id="qp-acak">Acak PIN baru</button><button type="button" id="qp-buka-layar">Buka di perangkat ini</button><button type="button" class="alt" id="qp-tutup">Tutup</button></div></div>`;
  document.body.append(m);
  window.qivoSegar?.();
  const tutup = () => { m.remove(); window.qivoSegar?.(); };
  m.querySelector('#qp-tutup').onclick = tutup;
  m.querySelector('#qp-acak').onclick = async () => { await putarPinLayar(); bukaPairingLayar(); };
  m.querySelector('#qp-buka-layar').onclick = () => { tutup(); layar(); };
  const info = m.querySelector('#qp-info');
  if (!serverLayar()) { info.textContent = 'Menyambung ke perangkat lain hanya bisa di aplikasi Android atau Windows.'; return; }
  try {
    const url = (await nyalakanLayar()).map(a => a + '/?k=' + pin);
    if (!url.length) { info.textContent = 'Belum tersambung ke Wi-Fi atau hotspot.'; return; }
    info.innerHTML = url.map(u => `<p><b>${esc(u)}</b></p>`).join('');
    if (window.QRCode) new QRCode(m.querySelector('#qp-qr'), { text: url[0], width: 160, height: 160 });
  } catch (e) {
    info.textContent = 'Layar toko tidak bisa dinyalakan: ' + (e.message || e);
  }
}

// Perluas panel() dengan status & tombol Hubungkan Layar Toko
const _panelAsli = panel;
panel = () => {
  _panelAsli();
  const btnLayar = view.querySelector('#ql');
  if (btnLayar) {
    const bPair = document.createElement('button');
    bPair.id = 'qpair';
    bPair.className = 'alt';
    bPair.textContent = 'Hubungkan Layar Toko';
    bPair.onclick = bukaPairingLayar;
    btnLayar.parentElement.append(bPair);
  }
};

})();
