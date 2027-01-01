// Palet resmi, ringkasan bisnis di dasbor, dan riwayat pembaruan
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--navy:#0A0F14;--deep:#0F3D3E;--teal:#2E6F73;--aqua:#7FB3B8;--cream:#EADCC8;--warn:#A33A2A}
:root[data-mode=light]{--bg:#EADCC8;--card:color-mix(in srgb,#EADCC8 80%,#7FB3B8);--ink:#0F3D3E;--mut:color-mix(in srgb,#2E6F73 55%,#0F3D3E);--line:#2E6F7340;--acc:#2E6F73}
:root[data-mode=dark]{--bg:#0F3D3E;--card:color-mix(in srgb,#0F3D3E 68%,#2E6F73);--ink:#EADCC8;--mut:color-mix(in srgb,#7FB3B8 60%,#EADCC8);--line:#7FB3B855;--acc:#7FB3B8}
:root[data-mode] :is(#pay,#bayarbar button,.q-utama,.fab){background:#2E6F73!important;color:#EADCC8!important}
:root[data-mode] #bn [aria-current]{background:#2E6F73;color:#EADCC8}
:root[data-mode] .ubin .ik{background:#2E6F73;color:#EADCC8}
input::placeholder{color:var(--mut)}
:root[data-mode] .del{color:var(--warn)}
:root[data-mode] #splash{background:radial-gradient(90% 60% at 50% 38%,var(--teal),var(--deep) 75%)}
#view .stats+.stats{margin-top:12px}.laris .item{justify-content:space-between}.peringatan{border-left:4px solid var(--warn)!important}
</style>`);
// pindahkan warna bawaan lama ke palet baru satu kali; warna pilihan sendiri tidak diubah
try{if(!localStorage.getItem('merqivoc-palet2')){if(/^#6a2931$/i.test(tema.pri))Object.assign(tema,{pri:'#2E6F73',sec:'#0F3D3E',aks:'#7FB3B8',ikon:''});localStorage.setItem('merqivoc-palet2','1')}}catch{}
pakaiTema();

const berandaP=beranda;beranda=()=>{berandaP();
 const pemilik=!['admin','kasir','tamu'].includes(peranKini()),kini=new Date().toDateString(),trx=(data.trx||[]).filter(t=>new Date(t.waktu).toDateString()==kini&&(pemilik||t.kasir==data.kasirAktif));
 let terjual=0,laba=0;const per={},bayar={};
 for(const t of trx){bayar[t.metode||'Tunai']=(bayar[t.metode||'Tunai']||0)+t.total;for(const x of t.items){terjual+=x.n;if(Number.isFinite(x.beli))laba+=(x.jual-x.beli)*x.n;per[x.nama]=(per[x.nama]||0)+x.n}}
 const ubinAksi=view.querySelector('.ubin');if(!ubinAksi)return;
 const gk=ubinAksi.querySelector('#gk span');if(gk)gk.textContent='Transaksi baru';
 if(boleh('produk')){const b=document.createElement('button');b.innerHTML=ubin('kubus','Kelola stok');b.onclick=()=>show('produk');ubinAksi.append(b)}
 const kotak=(j,v)=>`<div class="stat"><small>${j}</small><br><b>${v}</b></div>`,baris=(a,b)=>`<div class="item"><span>${esc(a)}</span><b>${b}</b></div>`,top=Object.entries(per).sort((a,b)=>b[1]-a[1]).slice(0,5);
 ubinAksi.insertAdjacentHTML('beforebegin',`<div class="stats">${kotak('Produk terjual',terjual)}${pemilik?kotak('Keuntungan kotor',rp(laba)):''}</div>`);
 ubinAksi.insertAdjacentHTML('afterend',`<h2>Metode pembayaran</h2><div class="laris">${Object.entries(bayar).map(([k,v])=>baris(k,rp(v))).join('')||'<small>Belum ada pembayaran hari ini.</small>'}</div>
  <h2>Produk terlaris hari ini</h2><div class="laris">${top.map(([k,n])=>baris(k,n+' terjual')).join('')||'<small>Belum ada penjualan hari ini.</small>'}</div>`)};

// Riwayat pembaruan diambil dari GitHub Releases, sumber yang sama dengan notifikasi update
async function riwayatVersi(){view.innerHTML='<h2>Riwayat pembaruan</h2><div id="rv2"><small>Memuat...</small></div><div class="row"><button id="cu">Periksa pembaruan</button><button class="alt" id="kb">Kembali</button></div>';
 $('#kb').onclick=()=>show('atur');$('#cu').onclick=()=>navigator.onLine?cekUpdate(true):say('Pemeriksaan pembaruan memerlukan internet.');
 let daftar,offline=false;try{const r=await fetch('https://api.github.com/repos/'+window.REPO+'/releases?per_page=30');if(!r.ok)throw 0;daftar=rilisPerangkat(await r.json()).map(j=>({v:'Versi '+j.versi,t:j.published_at,isi:j.body||''}));localStorage.setItem('merqivoc-rilis2',JSON.stringify(daftar))}
 catch{offline=true;try{daftar=JSON.parse(localStorage.getItem('merqivoc-rilis2'))}catch{}}
 const el=$('#rv2');if(!el)return;el.innerHTML=(offline?'<p class="kartu peringatan">Tidak bisa memuat. Riwayat terbaru memerlukan internet.</p>':'')+(daftar||[]).map(d=>`<div class="kartu"><h2>${esc(d.v)}</h2><small>${new Date(d.t).toLocaleDateString(BRAND.locale,{day:'numeric',month:'long',year:'numeric'})}</small><p style="white-space:pre-line">${esc(d.isi)}</p></div>`).join('')}
const settingsP=settings;settings=()=>{settingsP();const acuan=$('#mu')?.closest('.kartu');if(!acuan)return;const s=document.createElement('section');s.className=acuan.className;
 s.innerHTML=`<h2>Pembaruan aplikasi</h2><p><small>Versi ${esc(window.VERSI||'pengembangan')}. Lihat apa yang baru di setiap versi.</small></p><button type="button">Riwayat pembaruan</button>`;s.querySelector('button').onclick=riwayatVersi;acuan.after(s)};
})();
