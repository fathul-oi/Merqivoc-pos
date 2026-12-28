// Pemberitahuan pembaruan dari GitHub Releases
const baruDari=(a,b)=>a.localeCompare(b,undefined,{numeric:true})>0;
async function cekUpdate(manual){
 try{const r=await fetch('https://api.github.com/repos/'+window.REPO+'/releases/latest',{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json(),v=j.tag_name.replace(/^v/,'');
  const apk=j.assets.find(a=>a.name==(location.hostname=='tauri.localhost'?'Merqivoc-Setup.exe':BRAND.apk))?.browser_download_url;
  if(!apk||!apk.startsWith('https://github.com/')||!baruDari(v,window.VERSI)){if(manual)say('Sudah versi terbaru ('+window.VERSI+').');return}
  $('#baru')?.remove();const d=document.createElement('div');d.id='baru';d.innerHTML='<div class="stat"><h2></h2><p style="white-space:pre-line;max-height:45vh;overflow:auto"></p><div class="row"><button>Unduh pembaruan</button><button class="alt">Nanti</button></div></div>';
  d.querySelector('h2').textContent='Versi '+v+' tersedia';d.querySelector('p').textContent=j.body||'';
  const [u,n]=d.querySelectorAll('button');u.onclick=()=>{location.href=apk;d.remove()};n.onclick=()=>d.remove();document.body.append(d)}
 catch{if(manual)say('Tidak bisa memeriksa. Cek koneksi internet.')}}
if(window.VERSI&&window.REPO)setTimeout(cekUpdate,2500);
