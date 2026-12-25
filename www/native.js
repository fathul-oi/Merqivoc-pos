// Khusus APK: cetak Bluetooth (SPP) dan simpan file lewat Android
if(window.Capacitor?.isNativePlatform()){
 const P=Capacitor.Plugins.Merqivoc;
 const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
 const klikAsli=HTMLAnchorElement.prototype.click;
 HTMLAnchorElement.prototype.click=function(){if(!this.download)return klikAsli.call(this);const nama=this.download;fetch(this.href).then(r=>r.blob()).then(async x=>{await P.simpan({nama,mime:x.type||'application/octet-stream',data:b64(new Uint8Array(await x.arrayBuffer()))});say('File tersimpan.')}).catch(e=>say('File tidak disimpan: '+e.message))};
 printPanel=(c,box)=>{box.innerHTML='';box.append(c);const row=document.createElement('div');row.className='row';box.append(row);
  const tombol=(t,fn,kelas='')=>{const x=document.createElement('button');x.type='button';x.textContent=t;x.className=kelas;x.onclick=fn;row.append(x)};
  const pilih=async()=>{try{const {perangkat}=await P.daftar();const d=document.createElement('div');if(!perangkat.length)return say('Sandingkan printer dulu di pengaturan Bluetooth HP.');for(const p of perangkat){const x=document.createElement('button');x.type='button';x.className='alt';x.textContent=p.nama;x.onclick=()=>{localStorage.setItem('merqivoc-printer',p.alamat);d.remove();cetak()};d.append(x)}d.className='row';box.append(d)}catch(e){say(e.message)}};
  let sibuk=false;const cetak=async()=>{const alamat=localStorage.getItem('merqivoc-printer');if(!alamat)return pilih();if(sibuk)return;sibuk=true;say('Mencetak...');try{await P.cetak({alamat,data:b64(escpos(c))});say('Data terkirim ke printer.')}catch(e){say('Gagal cetak: '+e.message)}sibuk=false};
  tombol('Cetak Bluetooth',cetak);tombol('Pilih printer',pilih,'alt');tombol('Unduh gambar',()=>{const a=document.createElement('a');a.href=c.toDataURL();a.download='merqivoc.png';a.click()},'alt')};
}
