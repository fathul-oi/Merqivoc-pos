// Pemantauan jarak jauh: tablet toko mengirim ringkasan terenkripsi hanya saat HP bos meminta
(()=>{
const FB={key:'AIzaSyAslyDa-4RyRaqSbn-BV_13wyTFxnFq-7U',db:'https://server-merqivoc-default-rtdb.asia-southeast1.firebasedatabase.app'};
const PT=(()=>{try{return JSON.parse(localStorage.getItem('merqivoc-pantau'))||{}}catch{return {}}})();PT.toko||=[];
const simpanPT=()=>localStorage.setItem('merqivoc-pantau',JSON.stringify(PT));
const keB64PT=a=>{let s='';new Uint8Array(a).forEach(x=>s+=String.fromCharCode(x));return btoa(s)},dariB64PT=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let token='',habis=0,sedangMasuk=null;
async function masukFB(){if(token&&Date.now()<habis)return token;return sedangMasuk||=(async()=>{try{
 const url=PT.rt?'https://securetoken.googleapis.com/v1/token?key='+FB.key:'https://identitytoolkit.googleapis.com/v1/accounts:signUp?key='+FB.key;
 const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(PT.rt?{grant_type:'refresh_token',refresh_token:PT.rt}:{returnSecureToken:true})});
 if(!r.ok)throw Error('Gagal masuk ke server ('+r.status+').');const j=await r.json();token=j.id_token||j.idToken;PT.rt=j.refresh_token||j.refreshToken;PT.uid=j.user_id||j.localId;habis=Date.now()+50*60000;simpanPT();return token}finally{sedangMasuk=null}})()}
async function db(path,method='GET',isi){const t=await masukFB(),r=await fetch(`${FB.db}/${path}.json?auth=${t}`,{method,body:isi===undefined?undefined:JSON.stringify(isi)});if(!r.ok)throw Error('Server menolak ('+r.status+'). Cek aturan database.');return r.json()}
const EC={name:'ECDH',namedCurve:'P-256'};
const buatPasangan=()=>crypto.subtle.generateKey(EC,false,['deriveKey']);
const publik=async k=>keB64PT(await crypto.subtle.exportKey('raw',k.publicKey));
async function kunciBersama(k,pub){const p=await crypto.subtle.importKey('raw',dariB64PT(pub),EC,false,[]);const a=await crypto.subtle.deriveKey({name:'ECDH',public:p},k.privateKey,{name:'AES-GCM',length:256},true,['encrypt','decrypt']);return keB64PT(await crypto.subtle.exportKey('raw',a))}
const aes=k=>crypto.subtle.importKey('raw',dariB64PT(k),'AES-GCM',false,['encrypt','decrypt']);
async function sandi(k,o){const iv=crypto.getRandomValues(new Uint8Array(12));return {iv:keB64PT(iv),c:keB64PT(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(k),new TextEncoder().encode(JSON.stringify(o))))}}
const buka=async(k,d)=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:dariB64PT(d.iv)},await aes(k),dariB64PT(d.c))));

// Sisi toko
function ringkasan(){const hari=new Date().toDateString(),trx=data.trx||[],ini=trx.filter(t=>new Date(t.waktu).toDateString()==hari);
 return {nama:data.toko?.nama||'Toko',waktu:Date.now(),uang:data.uang||'IDR',omzet:ini.reduce((a,t)=>a+t.total,0),jumlah:ini.length,
  trx:trx.slice(-30).reverse().map(t=>({no:t.no,waktu:t.waktu,total:t.total,kasir:t.kasir,utang:t.utang||0})),
  kasbon:trx.filter(t=>t.utang).map(t=>({nama:t.hutang.nama,hp:t.hutang.hp,utang:t.utang})),
  stok:(data.produk||[]).map(p=>({nama:p.nama,stok:p.stok})).sort((a,b)=>a.stok-b.stok),
  shift:(data.shift||[]).filter(s=>!s.selesai).map(s=>({nama:s.nama,mulai:s.mulai}))}}
let kodeAktif=null,terakhirMinta=0,sibuk=false,galat='';
async function munculkanKode(){const huruf='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',kode=[...crypto.getRandomValues(new Uint8Array(8))].map(x=>huruf[x%32]).join(''),k=await buatPasangan();await masukFB();
 const exp=Date.now()+5*60000;await db('pair/'+kode,'PUT',{uid:PT.uid,pub:await publik(k),exp});kodeAktif={kode,k,exp}}
async function detakToko(){if(sibuk||!PT.aktif||document.hidden)return;sibuk=true;try{
 if(kodeAktif){if(Date.now()>kodeAktif.exp){db('pair/'+kodeAktif.kode,'DELETE').catch(()=>{});kodeAktif=null;gambarToko()}
  else{const p=await db('pair/'+kodeAktif.kode);if(p?.bos){const key=await kunciBersama(kodeAktif.k,p.bos.pub);await db(`toko/${PT.uid}/bos`,'PUT',p.bos.uid);PT.bos={uid:p.bos.uid,key};simpanPT();await db('pair/'+kodeAktif.kode,'DELETE');kodeAktif=null;say('HP bos terhubung.');gambarToko()}}}
 if(PT.bos){const m=await db(`toko/${PT.uid}/minta`);if(m&&m!=terakhirMinta){await db(`toko/${PT.uid}/data`,'PUT',await sandi(PT.bos.key,ringkasan()));terakhirMinta=m}}galat=''}catch(e){galat=e.message}finally{sibuk=false}}
setInterval(detakToko,5000);
let kunciLayar=null;const jagaLayar=async()=>{try{if(PT.aktif&&PT.bos&&!document.hidden&&(!kunciLayar||kunciLayar.released))kunciLayar=await navigator.wakeLock?.request('screen')}catch{}};
document.addEventListener('visibilitychange',jagaLayar);setInterval(jagaLayar,30000);

// Halaman
const jam=t=>new Date(t).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
let layarPT='';
function halamanPantau(){layarPT='utama';view.innerHTML=`<h2>Pemantauan jarak jauh</h2>
 <label class="item"><input type="checkbox" id="pn_pa" ${PT.aktif?'checked':''}><div>Aktifkan pemantauan<br><small>Butuh internet.</small></div></label>
 ${PT.aktif?`<div class="kartu"><h2>Perangkat ini di toko</h2><div id="pn_ptk"></div></div>
 <div class="kartu"><h2>Pantau toko lain</h2><div id="pn_pdf">${PT.toko.map((t,i)=>`<div class="item"><div><b>${esc(t.nama)}</b><br><small>${t.last?'Terakhir '+jam(t.last.waktu):'Belum ada data'}</small></div><button data-buka="${i}">Lihat</button></div>`).join('')||'<p>Belum ada perangkat.</p>'}</div><button id="pn_pt">Pantau perangkat baru</button></div>`:''}
 <button class="alt" id="pn_pk">Kembali</button>`;
 $('#pn_pk').onclick=()=>{layarPT='';show('atur')};$('#pn_pa').onchange=e=>{PT.aktif=e.target.checked;simpanPT();if(!PT.aktif)kodeAktif=null;halamanPantau()};
 if(!PT.aktif)return;gambarToko();$('#pn_pt').onclick=halamanKode;view.querySelectorAll('[data-buka]').forEach(b=>b.onclick=()=>lihatToko(PT.toko[+b.dataset.buka]))}
function gambarToko(){const el=$('#pn_ptk');if(!el)return;
 el.innerHTML=PT.bos?`<p>Terhubung dengan satu HP bos. Biarkan aplikasi terbuka agar bisa dipantau.</p><button class="del" id="pn_pu">Putuskan</button>`
  :kodeAktif?`<p class="kode">${kodeAktif.kode}</p><p>Berlaku sampai ${jam(kodeAktif.exp)}. Ketik kode ini di HP bos.</p>`:`<button id="pn_pm">Munculkan kode</button>`;
 if($('#pn_pm'))$('#pn_pm').onclick=async()=>{try{await munculkanKode();gambarToko()}catch(e){say(e.message)}};
 if($('#pn_pu'))$('#pn_pu').onclick=async()=>{try{await db(`toko/${PT.uid}`,'DELETE');delete PT.bos;simpanPT();gambarToko()}catch(e){say(e.message)}}}

// Sisi bos
function halamanKode(){layarPT='kode';view.innerHTML=`<h2>Masukkan kode</h2><div class="kartu"><label for="pi">Kode dari tablet toko</label><input id="pn_pi" class="kode" maxlength="8" autocomplete="off" autocapitalize="characters"><div class="row"><button id="pn_ph">Hubungkan</button><button class="alt" id="pn_pk">Batal</button></div><p id="pn_ps2"></p></div>`;
 $('#pn_pk').onclick=halamanPantau;$('#pn_ph').onclick=async()=>{const kode=$('#pn_pi').value.trim().toUpperCase(),info=$('#pn_ps2');if(!/^[A-Z2-9]{8}$/.test(kode))return say('Kode terdiri dari 8 huruf/angka.');$('#pn_ph').disabled=true;info.textContent='Menghubungkan...';
  try{const p=await db('pair/'+kode);if(!p||p.exp<Date.now())throw Error('Kode salah atau kedaluwarsa.');const k=await buatPasangan(),key=await kunciBersama(k,p.pub);await db(`pair/${kode}/bos`,'PUT',{uid:PT.uid,pub:await publik(k)});
   for(let i=0;i<20;i++){await new Promise(r=>setTimeout(r,3000));if(layarPT!='kode')return;const ok=await db(`toko/${p.uid}/bos`).catch(()=>null);
    if(ok==PT.uid){PT.toko=PT.toko.filter(t=>t.id!=p.uid);PT.toko.push({id:p.uid,nama:'Toko '+(PT.toko.length+1),key});simpanPT();say('Berhasil terhubung.');return lihatToko(PT.toko.at(-1))}}
   throw Error('Tablet toko tidak menjawab. Pastikan aplikasinya terbuka.')}catch(e){info.textContent=e.message;if($('#pn_ph'))$('#pn_ph').disabled=false}}}
async function lihatToko(t){layarPT=t.id;const gambar=status=>{if(layarPT!=t.id)return;const d=t.last,u=n=>{const [s,l]=UANG[d.uang]||UANG.IDR;return s+Number(n).toLocaleString(l)},daftar=(judul,a,f)=>`<div class="kartu"><h2>${judul}</h2>${a.map(x=>`<div class="item"><div>${f(x)}</div></div>`).join('')||'<p>Tidak ada.</p>'}</div>`;
  view.innerHTML=`<h2>${esc(t.nama)}</h2><p>${esc(status)}</p><div class="row"><button id="pn_pr">Segarkan</button><button class="alt" id="pn_pk">Kembali</button></div>${d?`<div class="kartu"><small>Penjualan ${jam(d.waktu)}</small><h2>${u(d.omzet)}</h2><p>${d.jumlah} transaksi hari itu</p></div>
  ${daftar('Sedang bertugas',d.shift,s=>`<b>${esc(s.nama)}</b><br><small>Sejak ${jam(s.mulai)}</small>`)}${daftar('Kasbon',d.kasbon,k=>`<b>${esc(k.nama)}</b> ${u(k.utang)}<br><small>${esc(k.hp)}</small>`)}${daftar('Transaksi terbaru',d.trx,x=>`<b>${u(x.total)}</b> ${x.utang?'(belum lunas)':''}<br><small>${esc(x.no)}, ${jam(x.waktu)}, ${esc(x.kasir)}</small>`)}${daftar('Stok',d.stok,p=>`<b>${esc(p.nama)}</b><br><small>Stok ${Number(p.stok)}</small>`)}`:''}<button class="del" id="pn_px">Hapus perangkat ini</button>`;
  $('#pn_pr').onclick=()=>lihatToko(t);$('#pn_pk').onclick=halamanPantau;
  $('#pn_px').onclick=async e=>{if(!e.currentTarget.dataset.ya){e.currentTarget.dataset.ya=1;return e.currentTarget.textContent='Ketuk lagi untuk hapus'}await db(`toko/${t.id}/bos`,'DELETE').catch(()=>{});PT.toko=PT.toko.filter(x=>x!=t);simpanPT();halamanPantau()}};
 gambar('Meminta data terbaru...');
 try{await db(`toko/${t.id}/minta`,'PUT',Date.now());for(let i=0;i<10;i++){await new Promise(r=>setTimeout(r,2500));if(layarPT!=t.id||!$('#pn_pr'))return;const d=await db(`toko/${t.id}/data`);if(d){t.last=await buka(t.key,d);t.nama=t.last.nama;simpanPT();await db(`toko/${t.id}/data`,'DELETE');return gambar('Data terbaru.')}}
  gambar('Toko sedang offline. Menampilkan data terakhir.')}catch(e){gambar(e.message)}}

const settingsPT=settings;settings=()=>{settingsPT();const bar=view.querySelector('.ubin.tab');if(!bar)return;const b=document.createElement('button');b.type='button';b.innerHTML=ubin('pantau','Pantau');b.onclick=halamanPantau;bar.append(b)};
IK.pantau||='M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6';
document.head.insertAdjacentHTML('beforeend',`<style>.kode{font-size:28px;font-weight:700;letter-spacing:.2em;text-align:center;text-transform:uppercase}</style>`);
window.PT=PT;
})();
