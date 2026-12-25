// Tombol kembali Android: true = sudah ditangani, false = boleh ke latar belakang
window.tombolKembali=()=>{
 const tutup=$('#potong button.del')||$('#baru button.alt');if(tutup){tutup.click();return true}
 // Layar PIN: mundur jika ada tombol kembali; login wajib tetap di tempat
 if($('#kunci')){$('#kunci .balik')?.click();return true}
 if(document.body.classList.contains('laci')){aturMenu(false);return true}
 const awal=boleh('beranda')?'beranda':'kasir',diAwal=view.querySelector(awal=='beranda'?'#gk':'#pay');
 if(diAwal)return false;
 show(awal);return true};
