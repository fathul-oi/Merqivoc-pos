IK.pensil||='M4 20h4L20 8l-4-4L4 16zM14 6l4 4';IK.kubus||='M12 3l9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8';
const lembar=(isi)=>{const d=document.createElement('div');d.id='pilihan';d.innerHTML=`<div role="dialog" aria-modal="true">${isi}<button type="button" class="alt tutup">Batal</button></div>`;document.body.append(d);return d};

// Lunas / Belum lunas (kasbon)
function statusBayar(tot,bayar){return new Promise(ok=>{const d=lembar(`<h2>Total ${rp(tot)}</h2><p>${bayar<tot?'Kurang '+rp(tot-bayar):'Kembalian '+rp(bayar-tot)}</p><button class="lunas" ${bayar<tot?'disabled':''}>Lunas</button><button class="belum" ${bayar<tot?'':'disabled'}>Belum lunas</button><div id="hu" hidden><label for="hn">Nama</label><input id="hn"><label for="hh">No. HP</label><input id="hh" type="tel"><label for="ha">Alamat</label><input id="ha"><button class="belum" id="hs">Simpan kasbon</button></div>`),selesai=v=>{d.remove();ok(v)};
 d.onclick=e=>{if(e.target==d||e.target.closest('.tutup'))selesai(null)};d.querySelector('.lunas').onclick=()=>selesai({tunai:bayar,kembali:bayar-tot});d.querySelector('.belum').onclick=()=>$('#hu').hidden=false;
 d.querySelector('#hs').onclick=()=>{const [nama,hp,alamat]=['hn','hh','ha'].map(i=>$('#'+i).value.trim());if(!nama||!hp||!alamat)return say('Isi nama, No. HP, dan alamat.');selesai({tunai:bayar,kembali:0,utang:tot-bayar,hutang:{nama,hp,alamat}})}})}
let tabRiwayat=0;const riwayatL=riwayat;riwayat=()=>{riwayatL();const bar=document.createElement('div');bar.className='row dua';view.querySelector('h2').after(bar);
 const saring=()=>{view.querySelectorAll('#rw .item').forEach(el=>{const t=data.trx[el.querySelector('[data-i]').dataset.i];el.classList.toggle('sembunyi',!!t.utang!=!!tabRiwayat)});[...bar.children].forEach((b,i)=>b.className=i==tabRiwayat?'':'alt')};
 ['Lunas','Belum lunas'].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{tabRiwayat=i;saring()};bar.append(b)});new MutationObserver(saring).observe($('#rw'),{childList:true});saring()};
const detailL=detail;detail=i=>{detailL(i);const t=data.trx[i];if(!t.utang)return;view.querySelector('.total').insertAdjacentHTML('afterend',`<div class="kartu"><b>Belum lunas: ${rp(t.utang)}</b><p>${esc(t.hutang.nama)}, ${esc(t.hutang.hp)}<br>${esc(t.hutang.alamat)}</p><button class="lunas" id="ln">Tandai lunas</button></div>`);
 $('#ln').onclick=async e=>{if(!e.target.dataset.ya){e.target.dataset.ya=1;return e.target.textContent='Ketuk lagi: uang '+rp(t.utang)+' diterima'}t.tunai+=t.utang;delete t.utang;delete t.hutang;t.lunasPada=Date.now();await save();detail(i)}};

// Pengaturan: Profil tersendiri, QRIS ke Keamanan, Tentang di bawah Umum
const UANG={IDR:['Rp','id-ID'],USD:['$','en-US'],EUR:['€','de-DE'],MYR:['RM','ms-MY'],SGD:['S$','en-SG'],JPY:['¥','ja-JP'],SAR:['SR ','en-US']};
const pakaiUang=()=>{[BRAND.simbol,BRAND.locale]=UANG[data.uang]||UANG.IDR};
function aturUlang(){const kartuDari=s=>$(s)?.closest('.kartu'),kat=[...view.querySelectorAll(':scope>.kat')];if(kat.length<4)return;const [umum,aman,,tentang]=kat;
 const profil=kartuDari('#t'),tampil=kartuDari('#tp'),qris=kartuDari('#qf'),baru=$('#tp')?.nextElementSibling;
 const kp=umum.cloneNode(true);kp.querySelector('span').textContent='Profil';kp.querySelector('svg').innerHTML='<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>';aman.before(kp,profil);
 aman.after(qris);kartuDari('#lp')?.remove();
 const mu=document.createElement('section');mu.className='kartu';mu.innerHTML=`<h2>Mata uang</h2><select id="mu" aria-label="Mata uang">${Object.keys(UANG).map(k=>`<option value="${k}">${k} (${UANG[k][0].trim()})</option>`).join('')}</select>`;kp.before(mu);
 let el=tentang.nextElementSibling;const sisa=[];while(el){sisa.push(el);el=el.nextElementSibling}if(baru&&baru.tagName=='BUTTON')sisa.push(baru);kp.before(...sisa);tentang.remove();tampil?.remove();
 $('#mu').value=data.uang||'IDR';$('#mu').onchange=async e=>{data.uang=e.target.value;pakaiUang();await save()};
 const p=[...view.querySelectorAll('button')].find(b=>/petunjuk|app tour/i.test(b.textContent));if(p)p.innerHTML='<b class="tanya">?</b> Panduan Aplikasi'}

// Dashboard, promo, kategori berikon
const ikonKat=k=>data.ikonKat?.[k]?`<img class="ik-kat" src="${esc(data.ikonKat[k])}" alt="">`:'';
const chipsL=chips;chips=p=>{chipsL(p);const hias=()=>$('#ch')?.querySelectorAll('[data-k]').forEach(b=>{if(!b.querySelector('img,.ik'))b.insertAdjacentHTML('afterbegin',ikonKat(b.dataset.k)||svg(b.dataset.k?'kubus':'semua'))});hias();$('#ch')?.addEventListener('click',hias)};
const formL=form;form=p=>{formL(p);if(peranKini()&&peranKini()!='owner'){const b=$('#b');b.value=b.value||0;b.hidden=true;view.querySelector('label[for=b]').hidden=true}
 $('#kt').insertAdjacentHTML('afterend','<label for="ik">Ikon kategori (dari galeri, opsional)</label><button type="button" class="alt" id="ikb">Pilih ikon</button><input id="ik" type="file" accept="image/*" hidden>');
 $('#ikb').onclick=()=>$('#ik').click();$('#ik').onchange=async e=>{const f=e.target.files[0],k=$('#kt').value.trim();e.target.value='';if(!f)return;if(!k)return say('Isi nama kategori dulu.');const g=await potong(f);if(g){(data.ikonKat||={})[k]=g;await save();say('Ikon kategori tersimpan.')}}};
const listL=list;list=()=>{listL();const hias=()=>$('#l').querySelectorAll('.item').forEach(el=>{const p=data.produk.find(p=>p.id==el.querySelector('[data-id]')?.dataset.id),s=el.querySelector('small');if(!p||el.dataset.h)return;el.dataset.h=1;if(peranKini()&&peranKini()!='owner')s.firstChild.textContent='Jual '+rp(p.jual);if(p.oleh)s.append(', didata '+p.oleh);if(peranKini()=='kasir')el.querySelector('[data-id]').remove()});
 if(peranKini()=='kasir')$('#add').parentElement.remove();new MutationObserver(hias).observe($('#l'),{childList:true});hias()};
IZIN.kasir.push('produk');
const promoL=promo;promo=e=>{promoL(e);const kotak=[...view.querySelectorAll('input[type=checkbox]')].map(c=>c.closest('label'));if(!kotak.length)return;
 const wadah=document.createElement('div');kotak[0].before(wadah);const grup={};kotak.forEach(l=>{const nama=l.querySelector('b')?.textContent,pr=data.produk.find(p=>p.id==l.querySelector('input').value)||data.produk.find(p=>p.nama==nama);if(pr?.foto[0])l.querySelector('input').insertAdjacentHTML('afterend',`<img src="${esc(pr.foto[0])}" alt="">`);(grup[pr?.kat||'Tanpa kategori']||=[]).push(l)});
 wadah.innerHTML='<input id="cp" placeholder="Cari barang atau kategori">';for(const [k,a] of Object.entries(grup)){const g=document.createElement('details');g.className='kartu';g.open=true;g.innerHTML=`<summary>${ikonKat(k)||svg('kubus')} <b>${esc(k)}</b> (${a.length})</summary>`;g.append(...a);wadah.append(g)}
 $('#cp').oninput=e=>{const q=e.target.value.toLowerCase();wadah.querySelectorAll('details').forEach(g=>{const k=g.querySelector('b').textContent.toLowerCase().includes(q);let n=0;g.querySelectorAll('label').forEach(l=>{const c=k||l.textContent.toLowerCase().includes(q);n+=c;l.classList.toggle('sembunyi',!c)});g.classList.toggle('sembunyi',!n);g.open=true})}};

// Reservasi: daftar saja, formulir lewat tombol +
const reservasiL=reservasi;reservasi=(edit,hari,buat)=>{reservasiL(edit,hari);const form=$('#rv').closest('.kartu');
 if(edit||buat){[...view.children].forEach(el=>{if(el!=form&&el.tagName!='H2')el.classList.add('sembunyi')});form.querySelector('.row').insertAdjacentHTML('beforeend','<button class="alt" id="rk">Kembali</button>');$('#rk').onclick=()=>reservasi()}
 else{form.classList.add('sembunyi');const b=document.createElement('button');b.className='fab';b.textContent='+';b.setAttribute('aria-label','Buat reservasi');b.onclick=()=>reservasi(null,'',true);view.append(b)}};

// Kasir: ubin ikon, tutup kamera saat perlu, alat scan USB/Bluetooth
let adaAlat=false,ketik='',waktuKetik=0;
const kasirL=kasir;kasir=()=>{kasirL();const sc=$('#sc'),st=$('#st'),last=$('#last');sc.parentElement.className='ubin';view.querySelector('h2').className='judul';
 last.innerHTML=ubin('struk','Struk terakhir');sc.innerHTML=ubin('kamera','Scan');st.innerHTML=ubin('x','Tutup kamera');last.className=sc.className=st.className='';st.classList.add('sembunyi');
 const buka=sc.onclick;sc.onclick=()=>{if(adaAlat){$('#q').focus();return say('Alat scan terdeteksi. Silakan scan barang.')}buka();if(scanner)st.classList.remove('sembunyi')};st.onclick=()=>{stopScan();st.classList.add('sembunyi')}};
addEventListener('keydown',e=>{if(tab!='kasir'||$('#pilihan'))return;const n=Date.now();if(n-waktuKetik>60)ketik='';waktuKetik=n;if(e.key.length==1)ketik+=e.key;else if(e.key=='Enter'&&ketik.length>3){const p=data.produk.find(x=>x.kode==ketik);adaAlat=true;e.preventDefault();if(p){if((cart[p.id]||0)<p.stok){cart[p.id]=(cart[p.id]||0)+1;kasir();say(p.nama+' masuk keranjang.')}else say('Stok tidak cukup.')}else say('Kode '+ketik+' belum terdaftar.');ketik=''}},true);

// Denah: bisa digeser dan di-zoom; edit hanya pemilik/admin
const BENTUK={persegi:['Persegi',13,13],panjang:['Persegi panjang',22,11],lingkaran:['Lingkaran',13,13]};
let ubahDenah=false,mejaEdit='',zoom=1.6,cubit=false,geserD=[0,0];
denah=()=>{const meja=(data.meja||[]).slice().sort((a,b)=>a.no-b.no),kp=data.denahKasir||{x:1,y:1},dp=meja.find(m=>m.id==mejaEdit),lama=$('.kanvas');if(lama)geserD=[lama.scrollLeft,lama.scrollTop];
 const gaya=(x,y,w,h)=>`left:${Math.min(x,100-w)}%;top:${Math.min(y,100-h)}%;width:${w}%;height:${h}%`;
 view.innerHTML=`<h2>Denah meja</h2><div class="kartu"><div class="alat"><button id="ed">${svg('pensil')} ${ubahDenah?'Selesai edit':'Edit'}</button>${ubahDenah?'<span></span><button class="alt" data-z="-1">−</button><button class="alt" data-z="0">Netral</button><button class="alt" data-z="1">+</button>':''}</div>
 ${ubahDenah&&dp?`<div class="row">${Object.entries(BENTUK).map(([k,v])=>`<button class="${(dp.bentuk||'persegi')==k?'':'alt'}" data-b="${k}">${v[0]}</button>`).join('')}<button class="del" id="hm">Hapus Meja ${esc(dp.no)}</button></div>`:''}
 <div class="bingkai">${ubahDenah?`<button id="tm" class="fab-meja" aria-label="Tambah meja">${svg('mejaplus')}</button>`:''}<div class="kanvas"><div class="lantai${ubahDenah?' atur':''}" style="width:${zoom*100}%"><button class="meja kasirnya" data-kasir style="${gaya(kp.x,kp.y,22,8)}"><b>Kasir</b></button>${meja.map((m,i)=>{const u=BENTUK[m.bentuk]||BENTUK.persegi,[l,w]=status(m);return `<button class="meja ${m.bentuk||''}${ubahDenah&&m.id==mejaEdit?' pilihan':''}" data-m="${esc(m.id)}" style="${gaya(m.x??1+(i%4)*15,m.y??12+Math.floor(i/4)*16,u[1],u[2])};background:${w}"><b>Meja ${esc(m.no)}</b><small>${l}</small></button>`}).join('')}</div></div></div></div>`;
 const kv=$('.kanvas');let awalCubit;const jarak=e=>Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
 kv.ontouchstart=e=>{if(e.touches.length==2){cubit=true;awalCubit=[jarak(e),zoom]}};
 kv.ontouchmove=e=>{if(e.touches.length!=2||!awalCubit)return;e.preventDefault();const z=Math.max(1,Math.min(3.2,awalCubit[1]*jarak(e)/awalCubit[0])),k=z/zoom,r=kv.getBoundingClientRect(),cx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,cy=(e.touches[0].clientY+e.touches[1].clientY)/2-r.top,x=(kv.scrollLeft+cx)*k-cx,y=(kv.scrollTop+cy)*k-cy;zoom=z;$('.lantai').style.width=z*100+'%';kv.scrollTo(x,y)};
 kv.ontouchend=e=>{if(!e.touches.length){awalCubit=null;setTimeout(()=>cubit=false,50)}};kv.scrollLeft=geserD[0];kv.scrollTop=geserD[1];
 $('#ed').onclick=async()=>{if(!ubahDenah&&!await kelola())return say('Hanya pemilik dan admin yang bisa mengubah denah.');ubahDenah=!ubahDenah;mejaEdit='';denah()};
 if($('#tm'))$('#tm').onclick=()=>formMeja();
 view.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=+b.dataset.z;zoom=z?Math.max(1,Math.min(3.2,zoom+z*.3)):1.6;if(!z){kv.scrollTo(0,0)}denah()});
 view.querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{dp.bentuk=b.dataset.b;await save();denah()});
 if($('#hm'))$('#hm').onclick=async e=>{if(kunjungan(dp.id))return say('Meja sedang dipakai.');if(!e.target.dataset.ya){e.target.dataset.ya=1;return e.target.textContent='Ketuk lagi untuk hapus'}data.meja=data.meja.filter(x=>x!=dp);await save();denah()};
 const lantai=$('.lantai');lantai.querySelectorAll('.meja').forEach(el=>{const m=meja.find(x=>x.id==el.dataset.m);if(!ubahDenah){el.onclick=()=>cubit?0:m?detailMeja(m.id):show('kasir');return}
  let a;el.onpointerdown=e=>{a=[e.clientX,e.clientY,el.offsetLeft,el.offsetTop,false];el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(!a||cubit)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];a[4]||=Math.hypot(dx,dy)>6;if(!a[4])return;el.style.left=Math.max(0,Math.min(a[2]+dx,lantai.clientWidth-el.offsetWidth))/lantai.clientWidth*100+'%';el.style.top=Math.max(0,Math.min(a[3]+dy,lantai.clientHeight-el.offsetHeight))/lantai.clientHeight*100+'%'};
  el.onpointercancel=()=>a=null;el.onpointerup=async()=>{if(!a)return;if(a[4]&&!cubit){const p={x:parseFloat(el.style.left),y:parseFloat(el.style.top)};if(m)Object.assign(m,p);else data.denahKasir=p;await save()}a=null;if(m)mejaEdit=m.id;denah()}})};

// Warna ikon bisa diatur di Tampilan
const pakaiT3=pakaiTema;pakaiTema=()=>{pakaiT3();const w=tema.ikon||tema.aks,s=document.documentElement.style;s.setProperty('--ikon',w);s.setProperty('--onikon',teks(w))};gelap.onchange=pakaiTema;pakaiTema();
const tampilanL=tampilan;tampilan=()=>{tampilanL();$('#aks').insertAdjacentHTML('afterend',`<label for="wi">Warna ikon menu</label><input type="color" id="wi" value="${tema.ikon||tema.aks}">`);$('#wi').oninput=e=>{tema.ikon=e.target.value;pakaiTema()}};
const mulaiU=mulai;mulai=async()=>{await mulaiU();pakaiUang();if(tab=='beranda')beranda()};
addEventListener('load',()=>setTimeout(pakaiUang,800));

document.head.insertAdjacentHTML('beforeend',`<style>
:root[data-mode]{--line:color-mix(in srgb,var(--ink) 28%,transparent)}
#tutup{display:none!important}
.ubin .ik,.ubin [aria-pressed] .ik{background:var(--ikon);color:var(--onikon)}
#view>h2.judul,#view>h2:first-child{font-size:24px}
#view>h2.sapa{font-size:30px}#view>.toko img{width:88px;height:88px;object-fit:contain;background:#fff;border-radius:14px}#view>.toko b{font-size:22px}
button.lunas{background:#15803d!important;color:#fff}button.belum{background:#b91c1c!important;color:#fff}button.lunas:disabled,button.belum:disabled{opacity:.3}
#pilihan>div>button,#hu>button{display:block;width:100%;margin-top:10px}
.dua>button{flex:1}.tanya{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--ikon);color:var(--onikon)}
.fab{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom));width:58px;height:58px;border-radius:50%;font-size:30px;padding:0;z-index:4}
.ik-kat{width:22px;height:22px;border-radius:6px;object-fit:cover;vertical-align:middle;margin-right:6px}
#view>.kartu>.row>b{width:100%;font-size:18px;border-left:4px solid var(--ikon);padding-left:10px}
.ph>div{display:flex;flex-direction:column;gap:6px;align-items:center;padding:8px;border:1px solid var(--line);border-radius:14px}.ph .ik{display:none}
#sv,#st3{flex:1}
.kanvas{overflow:auto;height:62vh;margin-top:12px;border:1px solid var(--line);border-radius:16px}
.kanvas .lantai{max-width:none;margin:0;aspect-ratio:1;border:0;border-radius:0;background:radial-gradient(var(--line) 1px,transparent 1.5px) 0 0/24px 24px,var(--card)!important}
#ikb{display:block}
.alat{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.alat button{margin:0;min-width:48px}.alat span{flex:1}
#view>.ringkas{padding:10px 12px;margin:8px 0}.ringkas>h2{margin:0 0 8px}
.ringkas .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0}.ringkas .row>*{margin:0}
.ringkas .row>button{flex:1 1 0;min-width:0}.ringkas .row>:not(button){flex:2 1 160px}
</style>`);

const berandaZ3=beranda;beranda=()=>{berandaZ3();const h=view.querySelector('h2');h.className='sapa';h.nextElementSibling?.classList.add('toko')};
const kasirZ3=kasir;kasir=()=>{kasirZ3();view.querySelectorAll(':scope>.kartu').forEach(k=>k.classList.add('ringkas'))};
const listZ3=list;list=()=>{listZ3();const k=$('#sp')?.closest('.kartu');if(k)view.append(k)};

IK.jam||='M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18';IK.semua||='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z';IK.mejaplus||='M2 10h14M4 10v10M14 10v10M19 3v8M15 7h8';
// Kasir: meja dan shift jadi ubin ikon, sebaris dengan Struk dan Scan
const kasirZ4=kasir;kasir=()=>{kasirZ4();const baris=$('#sc').parentElement,ket=[],depan=[];
 view.querySelectorAll(':scope>.ringkas').forEach(k=>{k.querySelectorAll('button').forEach(b=>{const t=b.textContent.trim();b.className='';b.innerHTML=ubin(/shift/i.test(t)?'jam':/lepas/i.test(t)?'x':'mejaplus',esc(t));depan.push(b);b.remove()});
  const sisa=k.textContent.trim();if(sisa)ket.push(sisa);k.classList.add('sembunyi')});
 baris.prepend(...depan);if(ket.length)baris.insertAdjacentHTML('afterend',`<small class="ket">${esc(ket.join(' • '))}</small>`)};
document.head.insertAdjacentHTML('beforeend',`<style>
.ubin{grid-auto-columns:minmax(0,1fr)}.ket{display:block;margin-top:6px;opacity:.8}
#ch{display:flex;gap:8px;overflow-x:auto;padding:4px 0}#ch button{flex:0 0 84px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;font-size:12px}
#ch .ik,#ch .ik-kat{width:24px;height:24px;margin:0;box-sizing:content-box;padding:8px;border-radius:12px;background:var(--ikon);color:var(--onikon)}
details label img{width:52px;height:52px;flex:none;object-fit:cover;border-radius:10px}
.bingkai{position:relative}.kanvas{touch-action:pan-x pan-y}
.fab-meja{position:absolute;right:14px;bottom:14px;z-index:2;width:60px;height:60px;padding:0;border-radius:50%;display:grid;place-items:center;background:var(--ikon);color:var(--onikon);box-shadow:0 6px 16px #0007}
.fab-meja .ik{width:30px;height:30px;margin:0}
:root[data-kaca]{--a:color-mix(in srgb,var(--pri),#ff5c8a 35%);--b:color-mix(in srgb,var(--aks),#ffb347 25%);--c:color-mix(in srgb,var(--pri),#5b6cff 45%)}
:root[data-kaca] body{background:var(--bg)}
:root[data-kaca] body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 12% 18%,var(--a) 0 12%,transparent 38%),radial-gradient(circle at 92% 34%,var(--b) 0 8%,transparent 34%),radial-gradient(circle at 25% 68%,var(--c) 0 12%,transparent 40%),radial-gradient(circle at 85% 90%,var(--a) 0 10%,transparent 36%),var(--bg)}
:root[data-kaca] :is(header,nav,.kartu,.item,.stat,.ubin button,#ch button,.balon,#pilihan>div,.seg label,input:not([type=checkbox],[type=radio],[type=color]),textarea,button.alt,button.pilih){background:linear-gradient(135deg,#ffffff30,#ffffff0a 55%,#ffffff18)!important;-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);border:1px solid #ffffff4d!important;box-shadow:inset 0 1px 0 #ffffff66,inset 0 -1px 0 #ffffff1a,0 8px 24px #0003}
:root[data-kaca][data-mode=light] :is(header,nav,.kartu,.item,.stat,.ubin button,#ch button,#pilihan>div,input,textarea,button.alt,button.pilih){background:linear-gradient(135deg,#ffffffb0,#ffffff55)!important}
:root[data-kaca] #ch button:not(.alt){border:2px solid #fff!important}
:root[data-kaca] :is(nav,#pilihan>div,.balon){backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%)}
</style>`);
