// Pengingat cadangan: hanya di Beranda dan Pengaturan, tidak menyela transaksi
addEventListener('load',()=>{
 const T=(i,e)=>localStorage.getItem('merqivoc-bahasa')=='en'?e:i,baca=k=>localStorage.getItem('merqivoc-'+k),tulis=(k,v)=>localStorage.setItem('merqivoc-'+k,v),HARI=864e5;
 function banner(){$('#ingat')?.remove();const f=baca('frekuensi')||'7';if(f=='0'||!data.trx?.length||Date.now()<+baca('tunda')||Date.now()-+baca('cadang')<f*HARI)return;
  view.insertAdjacentHTML('afterbegin',`<div id="ingat" class="kartu">${T('Waktunya mencadangkan data.','Time to back up your data.')} <button id="ic">${T('Cadangkan','Backup Now')}</button> <button id="it">${T('Nanti','Remind Later')}</button></div>`);
  $('#ic').onclick=()=>{cadangkan();banner()};$('#it').onclick=()=>{tulis('tunda',Date.now()+2*HARI);banner()};}
 const b=beranda;beranda=(...a)=>{const r=b(...a);Promise.resolve(r).then(banner);return r};
 const s=settings;settings=()=>{s();view.insertAdjacentHTML('beforeend',`<section class="kartu"><h2>${T('Pengingat Cadangan','Backup Reminder')}</h2><select id="fr"><option value="7">${T('Mingguan (disarankan)','Weekly (recommended)')}</option><option value="30">${T('Bulanan','Monthly')}</option><option value="0">${T('Mati','Off')}</option></select></section>`);$('#fr').value=baca('frekuensi')||'7';$('#fr').onchange=e=>tulis('frekuensi',e.target.value)};
 if($('nav [data-t=beranda][aria-current]'))banner();
});
