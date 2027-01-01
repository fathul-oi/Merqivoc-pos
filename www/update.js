// Pemberitahuan pembaruan dari GitHub Releases, dipisah per perangkat (android-v* / windows-v*)
const PERANGKAT=location.hostname=='tauri.localhost'?'windows':window.Capacitor?.isNativePlatform?.()?'android':'';
const angka=v=>String(v).split('.').map(Number);
const baruDari=(a,b)=>{const x=angka(a),y=angka(b);for(let i=0;i<3;i++)if((x[i]||0)!==(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
// Hanya rilis bernomor untuk perangkat ini, terbaru di urutan pertama
function rilisPerangkat(daftar){const pola=new RegExp('^'+(PERANGKAT||'android')+'-v(\\d+\\.\\d+\\.\\d+)$');
 return daftar.filter(j=>!j.draft&&pola.test(j.tag_name)).map(j=>({...j,versi:j.tag_name.match(pola)[1]})).sort((a,b)=>baruDari(a.versi,b.versi)?-1:1)}
// Unduhan dibuka di browser, karena jendela aplikasi tidak bisa mengunduh sendiri
async function bukaUnduhan(url){
 if(PERANGKAT=='windows')return window.__TAURI_INTERNALS__.invoke('buka_unduhan',{url});
 if(PERANGKAT=='android')return Capacitor.Plugins.Merqivoc.buka({url});
 window.open(url,'_blank','noopener')}
async function cekUpdate(manual){
 try{const r=await fetch('https://api.github.com/repos/'+window.REPO+'/releases?per_page=30',{cache:'no-store'});if(!r.ok)throw 0;
  const j=rilisPerangkat(await r.json())[0],nama=PERANGKAT=='windows'?'Merqivoc-Setup.exe':BRAND.apk;
  const berkas=j?.assets.find(a=>a.name==nama)?.browser_download_url;
  if(!berkas||!berkas.startsWith('https://github.com/')||!baruDari(j.versi,window.VERSI)){if(manual)say('Sudah versi terbaru ('+window.VERSI+').');return}
  $('#baru')?.remove();const d=document.createElement('div');d.id='baru';d.innerHTML='<div class="stat"><h2></h2><p style="white-space:pre-line;max-height:45vh;overflow:auto"></p><div class="row"><button>Unduh pembaruan</button><button class="alt">Nanti</button></div></div>';
  d.querySelector('h2').textContent='Versi '+j.versi+' tersedia';d.querySelector('p').textContent=j.body||'';
  const [u,n]=d.querySelectorAll('button');n.onclick=()=>d.remove();
  u.onclick=async()=>{u.disabled=true;u.textContent='Membuka browser...';
   try{await bukaUnduhan(berkas);d.remove();say('Unduhan dibuka di browser. Pasang filenya setelah selesai.')}
   catch{u.disabled=false;u.textContent='Coba lagi';say('Tidak bisa membuka browser. Unduh manual dari halaman GitHub Releases.')}};
  document.body.append(d)}
 catch{if(manual)say('Tidak bisa memeriksa. Cek koneksi internet.')}}
if(window.VERSI&&window.REPO&&PERANGKAT)setTimeout(cekUpdate,2500);
