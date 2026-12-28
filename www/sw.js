// Naikkan angka versi setiap kali ada file yang diubah
const V='kasir-v39';
const F=['./','index.html','manifest.webmanifest','html5-qrcode.min.js','qrcode.min.js','jsQR.js','keamanan.js','fitur.js','db.js','menu.js','staf.js','kembali.js','shift.js','meja.js','logo.png','logo.svg','icon.svg','brand.js','v2.js','ui.js','ux.js','fase3.js','tema.js','palet.js','lanjut.js','antrian.js','i18n.js','native.js','versi.js','update.js','pesan.js','perf.js','grosir.js','laporan-pdf.js','qivo.js','layar.html','versi-a.css','assets/qivo-wave.png','assets/qivo-bubble.png','assets/qivo-point.png','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kasir-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
