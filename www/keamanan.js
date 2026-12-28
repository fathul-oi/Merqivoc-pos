function samaAman(a,b){if(typeof a!='string'||typeof b!='string'||a.length!=b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0}
// PIN MERQIVOC: PBKDF2 + salt, jeda bertahap, keypad. Hash SHA-256 lama dimigrasi saat login berhasil.
const b64=u=>btoa(String.fromCharCode(...u)),unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function turunan(pin,salt,it){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);return b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},k,256)))}
async function buatRekaman(pin){const salt=crypto.getRandomValues(new Uint8Array(16)),it=310000;return{v:2,it,len:pin.length,salt:b64(salt),hash:await turunan(pin,salt,it)}}
async function cocok(pin){const r=data.pin;return typeof r=='string'?samaAman(await hash(pin),r):samaAman(await turunan(pin,unb(r.salt),r.it),r.hash)}
function layar(isi){let k=$('#kunci');if(!k){k=document.createElement('div');k.id='kunci';document.body.append(k)}k.innerHTML=isi;document.querySelectorAll('header,main,nav').forEach(e=>e.inert=true);return k}
function tutupLayar(){$('#kunci')?.remove();document.onkeydown=null;document.querySelectorAll('header,main,nav').forEach(e=>e.inert=false)}
// Mengembalikan PIN yang diketik, atau null jika tombol kembali ditekan
function pad({judul,desk,len,kembali,pesan='',jeda=0}){return new Promise(ok=>{let p='',tunggu;
 const k=layar(`<div class="pin">${kembali?'<button class="balik" aria-label="Kembali">‹ Kembali</button>':''}<img src="icon-192.png" alt=""><b>${BRAND.nama}</b><small>${BRAND.tagline}</small><h2>${judul}</h2><p>${desk}</p><div class="titik" aria-hidden="true">${'<i></i>'.repeat(6)}</div><p class="salah" role="alert">${pesan}</p><div class="tombol">${[1,2,3,4,5,6,7,8,9,'C',0,'⌫'].map(x=>`<button data-k="${x}" aria-label="${x=='C'?'Hapus semua':x=='⌫'?'Hapus satu digit':x}">${x}</button>`).join('')}</div><button class="lanjut" ${len?'hidden':''} disabled>Lanjut</button></div>`);
 const q=s=>k.querySelector(s),selesai=v=>{clearInterval(tunggu);document.onkeydown=null;ok(v)};
 const gambar=()=>{k.querySelectorAll('.titik i').forEach((d,i)=>d.className=i<p.length?'isi':'');q('.lanjut').disabled=p.length<4||jeda>Date.now()};
 const tekan=x=>{if(jeda>Date.now())return;if(x=='C')p='';else if(x=='⌫')p=p.slice(0,-1);else if(p.length<(len||6)){p+=x;q('.salah').textContent=''}gambar();if(p.length==(len||6))setTimeout(()=>selesai(p),120)};
 k.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>tekan(b.dataset.k));
 q('.lanjut').onclick=()=>{if(p.length>=4)selesai(p)};if(kembali)q('.balik').onclick=()=>selesai(null);
 document.onkeydown=e=>{if(/^\d$/.test(e.key))tekan(e.key);else if(e.key=='Backspace')tekan('⌫')};
 if(pesan)q('.titik').classList.add('goyang');
 if(jeda>Date.now()){const hitung=()=>{const s=Math.ceil((jeda-Date.now())/1000);if(s>0)q('.salah').textContent=`Terlalu banyak percobaan. Coba lagi dalam ${s} detik.`;else{clearInterval(tunggu);q('.salah').textContent='';gambar()}};hitung();tunggu=setInterval(hitung,500)}})}
async function verifikasi(judul,desk,kembali){if(!data.pin)return true;let pesan='';for(;;){
 const tunggu=pad({judul,desk,kembali,pesan,len:data.pin.len,jeda:data.gagal?.sampai||0});lupaPin();const pin=await tunggu;if(pin===null){tutupLayar();return false}
 // Dicatat sebelum diperiksa agar memuat ulang tidak menghapus hitungan
 const n=(data.gagal?.n||0)+1;data.gagal={n,sampai:n<3?0:Date.now()+[5,15,30,60,300][Math.min(n-3,4)]*1000};
 try{await save();if(await cocok(pin)){delete data.gagal;if(typeof data.pin=='string')data.pin=await buatRekaman(pin);await save();tutupLayar();return true}pesan='PIN yang kamu masukkan salah.'}catch{pesan='Gagal memeriksa PIN. Coba lagi.'}}}
async function pinBaru(judul,desk,judul2,desk2,kembali){let pesan='';for(;;){
 const a=await pad({judul,desk,kembali,pesan});if(a===null){tutupLayar();return null}pesan='';let salah='';
 for(;;){const b=await pad({judul:judul2,desk:desk2,kembali:true,len:a.length,pesan:salah});if(b===null)break;if(b===a)return a;salah='PIN tidak cocok. Ulangi konfirmasi.'}}}
// PIN bersifat opsional. Jika aktif, diminta setiap aplikasi dibuka
async function mulai(){if(!data.pin||adaStaf())return;if(!crypto.subtle){layar('<div class="pin"><h2>Buka lewat https</h2></div>');return new Promise(()=>{})}
 await verifikasi('Aplikasi Terkunci','Masukkan PIN untuk membuka.');tandai()}
// Kode pemulihan: mematikan PIN tanpa menghapus data
async function kodeBaru(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',kode=[...crypto.getRandomValues(new Uint8Array(8))].map(n=>a[n%32]).join('');data.pemulihan=await buatRekaman(kode);return kode}
function tampilKode(kode){layar(`<div class="pin"><h2>Catat kode pemulihan</h2><p>Dipakai jika lupa PIN. Hanya tampil sekali.</p><h2>${kode}</h2><button class="lanjut">Sudah saya catat</button></div>`).querySelector('button').onclick=tutupLayar}
function lupaPin(){const box=$('#kunci .pin');if(!box||!data.pemulihan)return;const b=document.createElement('button');b.className='balik';b.textContent='Lupa PIN?';box.append(b);
 b.onclick=()=>{document.onkeydown=null;box.innerHTML='<h2>Kode pemulihan</h2><input aria-label="Kode pemulihan" autocapitalize="characters"><p class="salah"></p><button class="lanjut">Matikan PIN</button><button class="alt lanjut">Batal</button>';const [ya,batal]=box.querySelectorAll('button');batal.onclick=()=>location.reload();
 ya.onclick=async()=>{const sErr=box.querySelector('.salah'),jeda=data.gagal?.sampai||0;if(jeda>Date.now()){const d=Math.ceil((jeda-Date.now())/1000);sErr.textContent=`Terlalu banyak percobaan. Coba lagi dalam ${d} detik.`;return}
 const r=data.pemulihan,n=(data.gagal?.n||0)+1;data.gagal={n,sampai:n<3?0:Date.now()+[5,15,30,60,300][Math.min(n-3,4)]*1000};
 try{await save()}catch{}
 if(!samaAman(await turunan(box.querySelector('input').value.trim().toUpperCase(),unb(r.salt),r.it),r.hash)){sErr.textContent=data.gagal.sampai?`Kode salah. Tunggu ${Math.ceil((data.gagal.sampai-Date.now())/1000)} detik.`:'Kode salah.';return}
 delete data.pin;delete data.gagal;delete data.pemulihan;await save();location.reload()}}}
async function aktifkanPin(){const p=await pinBaru('Buat PIN','Buat PIN 4 sampai 6 angka.','Konfirmasi PIN','Masukkan sekali lagi.',true);if(p===null)return settings();
 data.pin=await buatRekaman(p);const kode=await kodeBaru();await save();tandai();settings();tampilKode(kode)}
async function matikanPin(){if(await verifikasi('Matikan PIN','Masukkan PIN saat ini.',true)){delete data.pin;delete data.gagal;delete data.pemulihan;await save()}settings()}
async function ubahPin(){
 if(!await verifikasi('Verifikasi PIN Lama','Masukkan PIN saat ini untuk memastikan bahwa kamu adalah pemilik akun.',true))return;
 const p=await pinBaru('Buat PIN Baru','Masukkan PIN baru yang ingin kamu gunakan.','Konfirmasi PIN Baru','Masukkan kembali PIN baru untuk memastikan tidak ada kesalahan.',true);if(p===null)return;
 const lama=data.pin;try{data.pin=await buatRekaman(p);const kode=await kodeBaru();await save();tampilKode(kode)}catch{data.pin=lama;tutupLayar();say('PIN gagal diubah. PIN lama masih berlaku.')}}

