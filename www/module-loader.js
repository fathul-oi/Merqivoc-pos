// Memuat hanya skrip yang dibutuhkan model bisnis. Ganti satu baris ini bila pindah hosting.
const MODULE_BASE_URL='https://fathul-oi.github.io/Merqivoc-pos/www/modules/';
(()=>{
const MODE={retail:['Toko & Ritel','Retail & Store',['grosir.js']],
 fnb_dinein:['Kafe & Resto','Cafe & Restaurant',['meja.js','antrian.js']],
 fnb_qsr:['Saji Cepat & Stan','Quick Service & Booth',['antrian.js']],
 service:['Jasa & Perawatan','Service & Care',['modules/bersama.js','modules/service.js']],
 laundry:['Laundry & Cetak','Laundry & Print',['modules/bersama.js','modules/laundry.js']],
 ticketing:['Tiket & Wahana','Ticketing & Venue',['modules/bersama.js','modules/ticketing.js']],
 wholesale:['Grosir & Agen','Wholesale & Agent',['grosir.js']]};
const baca=k=>{try{return localStorage.getItem(k)}catch{return null}};
const mode=baca('merqivoc-mode'),en=baca('merqivoc-bahasa')=='en',T=(id,e)=>en?e:id;
// Belum memilih: muat semua seperti perilaku lama
const berkas=MODE[mode]?.[2]??['meja.js','antrian.js','grosir.js'];
if(!berkas.includes('meja.js')){
 // Pengganti kecil untuk fungsi meja.js yang dipanggil kode inti
 window.mejaPilih='';window.uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 window.taut=()=>({shift:shiftAktif(data.kasirAktif)?.id});
 document.head.insertAdjacentHTML('beforeend','<style>[data-t=meja],[data-t=denah]{display:none!important}</style>');
}
// document.write menjaga urutan muat: skrip sesudahnya membungkus fungsi modul
for(const f of berkas)document.write(`<script src="${f}"><\/script>`);

const web=!window.Capacitor&&!window.__TAURI__&&location.hostname!='tauri.localhost'&&location.protocol.startsWith('http');
async function unduh(f){
 if(!web||!window.caches)return; // APK/EXE: berkas sudah ada di dalam aplikasi
 const lokal=new URL(f,location.href).href;
 if(await caches.match(lokal))return;
 let r;try{r=await fetch(new URL('../'+f,MODULE_BASE_URL));if(!r.ok)throw 0}catch{r=await fetch(lokal)}
 if(!r.ok)throw Error(f);
 await(await caches.open('kasir-modul')).put(lokal,r);
}
const muat={};
window.pindai=async()=>{
 const pasang=(f,nama)=>window[nama]?true:muat[f]||=unduh(f).then(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=f;s.onload=()=>ok(true);s.onerror=()=>{s.remove();no()};document.head.append(s)})).catch(()=>{delete muat[f];return false});
 const h=await Promise.all([pasang('html5-qrcode.min.js','Html5Qrcode'),pasang('jsQR.js','jsQR')]);return h[0];
};
window.pilihModel=()=>{
 const d=document.createElement('div');d.id='model';
 d.innerHTML=`<style>#model{position:fixed;inset:0;z-index:9999;overflow:auto;display:flex;padding:24px;color:#fff;background:linear-gradient(160deg,#175759,#0F3D3E 55%,#0A2B2C)}
#model>div{width:100%;max-width:760px;margin:auto;display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}#model h2,#model p{grid-column:1/-1;margin:0;color:inherit;text-align:center}
#model button{display:flex;align-items:center;gap:16px;min-height:96px;text-align:left;padding:18px 20px;border-radius:18px;color:#fff;background:#ffffff1a;border:1px solid #ffffff38;transition:transform .15s,background .15s}
#model button:last-child:nth-of-type(odd){grid-column:1/-1}#model img{flex:none;box-sizing:border-box;width:56px;height:56px;padding:12px;border-radius:16px;background:#2E6F73;box-shadow:inset 0 1px #ffffff30}#model b{font-size:17px}
@media(max-width:520px){#model>div{grid-template-columns:1fr}}
#model button:hover{background:#ffffff2e}#model button:focus-visible{outline:3px solid #7FB3B8}#model button:active{transform:scale(.97)}</style><div role="dialog" aria-modal="true"><h2>${T('Pilih model bisnis','Choose your business model')}</h2><p aria-live="polite">${T('Data lama tidak dihapus.','Your data is kept.')}</p>${Object.entries(MODE).map(([k,m])=>`<button data-m="${k}"><img src="assets/icons/mode-${k}.svg" alt="" width="40" height="40"><b>${en?m[1]:m[0]}</b></button>`).join('')}</div>`;
 d.onclick=async e=>{const k=e.target.closest('[data-m]')?.dataset.m;if(!k)return;
  if(mode&&k!=mode&&!confirm(T('Ganti model bisnis dan muat ulang?','Switch business model and reload?')))return d.remove();
  const p=d.querySelector('p');p.textContent=T('Mengunduh modul…','Downloading module…');
  try{await Promise.all(MODE[k][2].map(unduh));localStorage.setItem('merqivoc-mode',k);location.reload()}
  catch{p.textContent=T('Gagal mengunduh. Sambungkan internet lalu coba lagi.','Download failed. Connect to the internet and retry.')}};
 document.body.append(d);
};
addEventListener('load',()=>{
 if(!mode&&baca('merqivoc-bahasa'))pilihModel();
 const asli=settings;settings=()=>{asli();view.insertAdjacentHTML('beforeend',`<section class="kartu"><h2>${T('Model Bisnis','Business Model')}</h2><button id="gantiModel">${MODE[mode]?.[en?1:0]??T('Pilih','Choose')}</button></section>`);$('#gantiModel').onclick=pilihModel};
});
})();
