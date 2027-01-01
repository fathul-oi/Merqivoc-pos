// Naikkan angka versi setiap kali ada file yang diubah
const V='kasir-v40';
const F=['./','index.html','manifest.webmanifest','qrcode.min.js','keamanan.js','fitur.js','db.js','menu.js','staf.js','kembali.js','shift.js','logo.png','logo.svg','icon.svg','brand.js','module-loader.js','v2.js','ui.js','ux.js','fase3.js','tema.js','palet.js','lanjut.js','i18n.js','native.js','versi.js','update.js','pesan.js','perf.js','laporan-pdf.js','qivo.js','layar.html','versi-a.css','assets/qivo-wave.png','assets/qivo-bubble.png','assets/qivo-point.png','icon-192.png','icon-512.png','icon-maskable.png'];
// Modul dan pemindai tidak di-precache; yang sudah pernah diunduh dibawa ke versi baru
const OPSI=['grosir.js','meja.js','antrian.js','html5-qrcode.min.js','jsQR.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{await c.addAll(F);for(const f of OPSI)if(await caches.match(f))await c.add(f);await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kasir-')&&n!==V&&n!=='kasir-modul').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(async n=>{if(n.ok&&new URL(e.request.url).origin===location.origin)await(await caches.open(V)).put(e.request,n.clone());return n})))});
