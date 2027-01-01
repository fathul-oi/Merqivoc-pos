// Kerangka halaman modul: tombol menu, formulir, dan daftar
window.modulUsaha=({judul,ikon,gambar})=>addEventListener('load',()=>{
 document.querySelector('nav [data-t=kasir]').insertAdjacentHTML('afterend',`<button data-t="usaha" title="${judul}"><img src="assets/icons/mode-${ikon}.svg" alt="" width="24" height="24"><span>${judul}</span></button>`);
 const asli=show;show=t=>{if(t!='usaha')return asli(t);asli('beranda');tab='usaha';gambar()};
 document.querySelector('nav [data-t=usaha]').onclick=()=>{show('usaha');aturMenu(false)};
});
window.T2=(id,en)=>localStorage.getItem('merqivoc-bahasa')=='en'?en:id;
window.simpanLalu=async f=>{try{await save();f()}catch{}};
