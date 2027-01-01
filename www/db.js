// Penyimpanan skema 2: tabel terpisah, hanya menulis yang berubah, semua dalam satu transaksi
const TABEL=['meta','produk','foto','trx'],META=['toko','pin','mode','pemulihan','gagal','kunci','kasirAktif','karyawan','diskon','staf','sesi','stokLog','shift','meja','kunjungan','reservasi','fitur','antrian','uang','ikonKat','denahKasir','qivo','servis','laundry','tiket'];
let tercatat={meta:new Map,produk:new Map,foto:new Map,trx:new Map},tulisUlang=true;
const sama=(a,b)=>a&&a.length===b.length&&a.every((v,i)=>v===b[i]);
function beriId(){const ada=new Set;(data.trx||[]).forEach((t,i)=>{if(!t.id||ada.has(t.id))t.id=(globalThis.crypto?.randomUUID?crypto.randomUUID().slice(0,13):t.waktu.toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>b.toString(16).padStart(2,'0')).join(''));ada.add(t.id);
 t.no||='MQV-'+new Date(t.waktu).toLocaleDateString('sv').replace(/-/g,'')+'-'+String(i+1).padStart(4,'0')})}
function save(){return new Promise((ok,no)=>{const gagal=()=>{tulisUlang=true;say('Gagal menyimpan. Penyimpanan mungkin penuh.');no(Error('simpan'))};try{
 beriId();const tx=db.transaction(TABEL,'readwrite');tx.oncomplete=()=>ok();tx.onabort=gagal;
 if(tulisUlang){TABEL.forEach(n=>tx.objectStore(n).clear());Object.values(tercatat).forEach(m=>m.clear());tulisUlang=false}
 const tulis=(nama,isi,beda,nilai,taruh)=>{const s=tx.objectStore(nama),m=tercatat[nama];for(const [k,v] of isi){const baru=nilai(v);if(beda(m.get(k),baru)){taruh(s,k,v);m.set(k,baru)}}for(const k of [...m.keys()])if(!isi.has(k)){s.delete(k);m.delete(k)}};
 const lain=(a,b)=>a!==b,produk=new Map(data.produk.map(p=>[p.id,p]));
 tulis('meta',new Map([['skema',2],...META.filter(k=>data[k]!==undefined).map(k=>[k,data[k]])]),lain,v=>JSON.stringify(v),(s,k,v)=>s.put(v,k));
 tulis('produk',produk,lain,({foto,fotoKode,...p})=>JSON.stringify(p),(s,k,{foto,fotoKode,...p})=>s.put(p,k));
 tulis('foto',produk,(a,b)=>!sama(a,b),p=>[...p.foto,p.fotoKode||''],(s,k,p)=>s.put({foto:p.foto,fotoKode:p.fotoKode||''},k));
 tulis('trx',new Map((data.trx||[]).map(t=>[t.id,t])),lain,t=>t,(s,k,t)=>s.put(t,k))
 }catch{gagal()}})}
const minta=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function muat(){try{
 const rq=indexedDB.open('kasir',2);rq.onupgradeneeded=()=>{for(const n of ['s',...TABEL])if(!rq.result.objectStoreNames.contains(n))rq.result.createObjectStore(n)};
 const basis=await minta(rq),tx=basis.transaction(['s',...TABEL]),semua=n=>Promise.all([minta(tx.objectStore(n).getAllKeys()),minta(tx.objectStore(n).getAll())]).then(([k,v])=>new Map(k.map((x,i)=>[x,v[i]])));
 const [lama,meta,produk,foto,trx]=await Promise.all([minta(tx.objectStore('s').get('d')),...TABEL.map(semua)]);
 if(meta.has('skema')){for(const k of META)if(meta.has(k))data[k]=meta.get(k);
  data.produk=[...produk].map(([k,p])=>({...p,...(foto.get(k)||{foto:[],fotoKode:''})}));data.trx=[...trx.values()].sort((a,b)=>a.waktu-b.waktu);
  // catat isi yang sudah tersimpan agar tidak ditulis ulang
  for(const [k,v] of meta)tercatat.meta.set(k,JSON.stringify(v));for(const p of data.produk){const {foto:f,fotoKode,...x}=p;tercatat.produk.set(p.id,JSON.stringify(x));tercatat.foto.set(p.id,[...f,fotoKode||''])}for(const t of data.trx)tercatat.trx.set(t.id,t);
  tulisUlang=false;db=basis}
 else{db=basis;if(lama){data=lama;await save()}} // data lama di tabel 's' dibiarkan utuh sebagai salinan
 show('beranda');mulai()
}catch(e){db=null;document.querySelectorAll('nav,main').forEach(x=>x.inert=true);say('Data tidak bisa dibuka. Jangan hapus aplikasi, tutup lalu buka lagi.');clearTimeout(jeda)}}
