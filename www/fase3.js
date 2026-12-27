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
 $('#ln').onclick=async e=>{if(!e.target.dataset.ya){e.target.dataset.ya=1;return e.target.textContent='Ketuk lagi: uang '+rp(t.utang)+' diterima'}const {utang,hutang,...sisa}=t;data.trx[i]={...sisa,tunai:t.tunai+utang,lunasPada:Date.now(),lunasJumlah:utang,lunasShift:(data.shift||[]).find(s=>!s.selesai&&s.nama==data.kasirAktif)?.id};await save();detail(i)}};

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
const ikonKat=k=>{const v=data.ikonKat?.[k];return !v?'':v.startsWith('ik:')?svg(v.slice(3)):`<img class="ik-kat" src="${esc(v)}" alt="">`};
const chipsL=chips;chips=p=>{chipsL(p);const hias=()=>$('#ch')?.querySelectorAll('[data-k]').forEach(b=>{if(!b.querySelector('img,.ik'))b.insertAdjacentHTML('afterbegin',ikonKat(b.dataset.k)||svg(b.dataset.k?'kubus':'semua'))});hias();$('#ch')?.addEventListener('click',hias)};
const formL=form;form=p=>{formL(p);if(peranKini()&&peranKini()!='owner'){const b=$('#b');b.value=b.value||0;b.hidden=true;view.querySelector('label[for=b]').hidden=true}
 $('#kt').insertAdjacentHTML('afterend','<label for="ik">Ikon kategori (dari galeri, opsional)</label><button type="button" class="alt" id="ikb">Pilih ikon</button><input id="ik" type="file" accept="image/*" hidden>');
 const tb=$('#ikb'),isi=()=>tb.innerHTML=(ikonKat($('#kt').value.trim())||svg('k_lain'))+' Pilih ikon';isi();$('#kt').addEventListener('input',isi);
 const simpanIkon=async(k,v)=>{(data.ikonKat||={})[k]=v;await save();isi();say('Ikon kategori tersimpan.')};
 tb.onclick=()=>{const k=$('#kt').value.trim();if(!k)return say('Isi nama kategori dulu.');
  const d=lembar(`<h2>Ikon untuk ${esc(k)}</h2><div class="pustaka">${Object.entries(IKON_KAT).map(([id,[nama]])=>`<button type="button" data-ik="${id}" aria-pressed="${data.ikonKat?.[k]=='ik:k_'+id}">${svg('k_'+id)}<span>${nama}</span></button>`).join('')}</div><button type="button" id="galeri">Ambil dari penyimpanan perangkat</button>`);
  d.onclick=e=>{const b=e.target.closest('[data-ik]');if(b){d.remove();simpanIkon(k,'ik:k_'+b.dataset.ik)}else if(e.target.closest('#galeri')){d.remove();$('#ik').click()}else if(e.target==d||e.target.closest('.tutup'))d.remove()}};
 $('#ik').onchange=async e=>{const f=e.target.files[0],k=$('#kt').value.trim();e.target.value='';if(!f||!k)return;const g=await potong(f);if(g)simpanIkon(k,g)}};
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
 last.innerHTML=ubin('struk','Riwayat');last.onclick=()=>show('riwayat');sc.innerHTML=ubin('kamera','Scan');st.innerHTML=ubin('x','Tutup kamera');last.className=sc.className=st.className='';st.classList.add('sembunyi');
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
#view>h2.sapa{font-size:30px}#view>.toko img{width:88px;height:88px;object-fit:contain;background:#EADCC8;border-radius:14px}#view>.toko b{font-size:22px}
button.lunas{background:#0F3D3E!important;color:#EADCC8}button.belum{background:#C6601F!important;color:#EADCC8}button.lunas:disabled,button.belum:disabled{opacity:.3}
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
 view.querySelectorAll(':scope>.ringkas').forEach(k=>{if(k.querySelector('input'))return k.classList.remove('ringkas');if(/shift/i.test(k.querySelector('button')?.textContent)){k.classList.add('shiftbar');baris.before(k);return}k.querySelectorAll('button').forEach(b=>{const t=b.textContent.trim();b.className='';b.innerHTML=ubin(/shift/i.test(t)?'jam':/lepas/i.test(t)?'x':'mejaplus',esc(t));depan.push(b);b.remove()});
  const sisa=k.textContent.trim();if(sisa)ket.push(sisa);k.classList.add('sembunyi')});
 baris.prepend(...depan);if(ket.length)baris.insertAdjacentHTML('afterend',`<small class="ket">${esc(ket.join(' • '))}</small>`)};
document.head.insertAdjacentHTML('beforeend',`<style>
.ubin{grid-auto-columns:minmax(0,1fr)}.ket{display:block;margin-top:6px;opacity:.8}
#ch{display:flex;gap:8px;overflow-x:auto;padding:4px 0}#ch button{flex:0 0 84px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;font-size:12px}
#ch .ik,#ch .ik-kat{width:24px;height:24px;margin:0;box-sizing:content-box;padding:8px;border-radius:12px;background:var(--ikon);color:var(--onikon)}
details label img{width:52px;height:52px;flex:none;object-fit:cover;border-radius:10px}
.bingkai{position:relative}.kanvas{touch-action:pan-x pan-y}
.fab-meja{position:absolute;right:14px;bottom:14px;z-index:2;width:60px;height:60px;padding:0;border-radius:50%;display:grid;place-items:center;background:var(--ikon);color:var(--onikon);box-shadow:0 6px 16px #0A0F1477}
.fab-meja .ik{width:30px;height:30px;margin:0}
:root[data-kaca]{--a:color-mix(in srgb,var(--pri),#C6601F 35%);--b:color-mix(in srgb,var(--aks),#C6601F 25%);--c:color-mix(in srgb,var(--pri),#7FB3B8 45%)}
:root[data-kaca] body{background:var(--bg)}
:root[data-kaca] body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 12% 18%,var(--a) 0 12%,transparent 38%),radial-gradient(circle at 92% 34%,var(--b) 0 8%,transparent 34%),radial-gradient(circle at 25% 68%,var(--c) 0 12%,transparent 40%),radial-gradient(circle at 85% 90%,var(--a) 0 10%,transparent 36%),var(--bg)}
:root[data-kaca] :is(header,nav,.kartu,.item,.stat,.ubin button,#ch button,.balon,#pilihan>div,.seg label,input:not([type=checkbox],[type=radio],[type=color]),textarea,button.alt,button.pilih){background:linear-gradient(135deg,#EADCC830,#EADCC80a 55%,#EADCC818)!important;-webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);border:1px solid #EADCC84d!important;box-shadow:inset 0 1px 0 #EADCC866,inset 0 -1px 0 #EADCC81a,0 8px 24px #0A0F1433}
:root[data-kaca][data-mode=light] :is(header,nav,.kartu,.item,.stat,.ubin button,#ch button,#pilihan>div,input,textarea,button.alt,button.pilih){background:linear-gradient(135deg,#EADCC8b0,#EADCC855)!important}
:root[data-kaca] #ch button:not(.alt){border:2px solid #EADCC8!important}
:root[data-kaca] :is(nav,#pilihan>div,.balon){backdrop-filter:blur(28px) saturate(180%);-webkit-backdrop-filter:blur(28px) saturate(180%)}
</style>`);

IZIN.admin.push('kinerja');IZIN.kasir.push('kinerja');
// shift ganda akibat bug lama ditutup, sisakan yang paling awal
const kasirZ5=kasir;kasir=()=>{const ada=new Set();let ubah=false;for(const x of data.shift||[])if(!x.selesai){if(ada.has(x.nama)){x.selesai=x.mulai;ubah=true}else ada.add(x.nama)}if(ubah)save();kasirZ5()};
// Karyawan: foto, tiga tombol berbentuk ubin, izin bisa diubah di Detail
IK.pensil||='M4 20h4L20 8l-4-4L4 16z';IK.kunci2||='M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4';IK.orang||='M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-4 4-6 8-6s8 2 8 6';
const karyawanZ=karyawan;karyawan=e=>{karyawanZ(e);view.querySelectorAll('.item').forEach(el=>{const s=(data.staf||[]).find(x=>x.id==el.querySelector('[data-e]')?.dataset.e);if(!s)return;el.classList.add('staf');
 el.insertAdjacentHTML('afterbegin',s.foto?`<img class="muka" src="${esc(s.foto)}" alt="">`:`<span class="muka">${esc(s.nama[0].toUpperCase())}</span>`);
 const baris=document.createElement('div');baris.className='ubin';[...el.querySelectorAll(':scope>button')].forEach(b=>{const t=b.textContent.trim();b.className='';b.innerHTML=ubin(/detail/i.test(t)?'orang':/ubah/i.test(t)?'pensil':'kunci2',esc(t));baris.append(b)});el.append(baris)})};
const detailStafZ=detailStaf;detailStaf=id=>{detailStafZ(id);const s=data.staf.find(x=>x.id==id);$('label[for=d_f]').insertAdjacentHTML('beforebegin',`<label class="item"><input type="checkbox" id="d_akses" ${s.peran=='admin'?'checked':''}><div>Boleh kelola produk dan stok</div></label>`);
 const simpan=$('#d_s').onclick;$('#d_s').onclick=async()=>{s.peran=$('#d_akses').checked?'admin':'kasir';await simpan()}};
document.head.insertAdjacentHTML('beforeend',`<style>
#view>.shiftbar{padding:0;border:0;background:none!important;box-shadow:none;margin:12px 0 0}
.shiftbar .row{flex-direction:column;align-items:stretch}.shiftbar .row>*{flex:none!important;text-align:center}.shiftbar button{order:-1;width:100%;min-height:58px;font-size:18px;background:var(--pri)!important;color:var(--on)!important}
.item.staf{flex-wrap:wrap}.item.staf>div:not(.ubin){flex:1;min-width:0}.item.staf>.ubin{flex-basis:100%}
.muka{width:72px;height:72px;flex:none;border-radius:18px;object-fit:cover;display:grid;place-items:center;font-size:30px;font-weight:700;background:var(--ikon);color:var(--onikon)}
/* kaca: hanya warna tema, lembut seperti pemutar musik */
:root[data-kaca]{--a:color-mix(in srgb,var(--pri),#EADCC8 14%);--b:color-mix(in srgb,var(--pri),var(--aks) 45%);--c:var(--pri)}
:root[data-kaca] body::before{background:radial-gradient(ellipse at 15% 5%,var(--a),transparent 55%),radial-gradient(ellipse at 95% 45%,var(--b),transparent 50%),radial-gradient(ellipse at 20% 95%,var(--c),transparent 60%),var(--bg)}
:root[data-kaca][data-mode] :is(header,nav,.kartu,.item,.stat,.ubin button,#ch button,.balon,#pilihan>div,.seg label,input:not([type=checkbox],[type=radio],[type=color]),textarea,button.alt,button.pilih){background:color-mix(in srgb,var(--card) 42%,transparent)!important;border:1px solid color-mix(in srgb,#EADCC8 18%,transparent)!important;box-shadow:inset 0 1px 0 #EADCC82e,0 10px 30px #0A0F1433;-webkit-backdrop-filter:blur(30px) saturate(150%);backdrop-filter:blur(30px) saturate(150%)}
:root[data-kaca][data-mode] #view>.shiftbar{background:none!important;border:0!important;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
</style>`);

// Pustaka ikon kategori bawaan (ikut warna tema)
const IKON_KAT={kopi:['Kopi','M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 11h1a3 3 0 0 1 0 6h-2M8 3v3M12 3v3'],
minuman:['Minuman','M6 7h12l-2 14H8zM5 7h14M12 7l2-5h3M7 12h10'],teh:['Teh','M4 10h13a6.5 6 0 0 1-13 0M17 11h1a2.5 2.5 0 0 1-1 5M3 20h16M11 10V5l3-1'],
botol:['Botol','M10 2h4v4l2 4v12H8V10l2-4zM8 13h8M8 18h8'],makanan:['Makanan','M5 3v5a3 3 0 0 0 6 0V3M8 3v18M19 3c-3 2-4 6-3 10h3zM19 13v8'],
nasi:['Nasi & mi','M3 11h18a9 8 0 0 1-18 0M8 21h8M9 3l-1 5M15 3l5 5M12 4v4'],roti:['Roti','M5 10a4 4 0 0 1 2-7h10a4 4 0 0 1 2 7v10H5z'],
kue:['Kue','M4 21V11h16v10zM2 21h20M4 15c3 3 5-2 8 0s5 2 8 0M12 11V7M12 4v.5'],eskrim:['Es krim','M7 10a5 5 0 0 1 10 0zM7 10l5 12 5-12'],
camilan:['Camilan','M6 3h12l-2 3 2 15H6L8 6zM8 6h8M10 12h4'],buah:['Buah','M12 8c-9-5-11 12-3 13q3-1.5 6 0c8-1 6-18-3-13M12 8c0-3 1-5 4-5'],
sayur:['Sayur','M5 19C4 8 11 3 21 3c0 10-5 17-16 16M3 21l12-12'],daging:['Daging & ayam','M14 3a7 7 0 0 1 3 12c-3 2-6 0-8 2l-2-2c2-2 0-5 2-8a7 7 0 0 1 5-4M8 16l-3 3M3 18l3 3'],
ikan:['Ikan','M3 12c4-8 12-7 15 0-3 7-11 8-15 0M18 12l4-5v10zM8 10v.5'],sembako:['Sembako','M3 9h18l-2 12H5zM8 9l4-7 4 7M9 13v4M15 13v4'],
pakaian:['Pakaian','M8 3l-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4q-4 4-8 0'],sepatu:['Sepatu','M3 7h6l3 5 7 2q3 1 2 5H3zM3 16h18'],
elektronik:['Elektronik','M7 2h10v20H7zM11 18h2'],kecantikan:['Kecantikan','M8 11h8v11H8zM10 11V5l4-3v9M8 15h8'],obat:['Obat','M5 14l9-9a3.5 3.5 0 0 1 5 5l-9 9a3.5 3.5 0 0 1-5-5M9.5 9.5l5 5'],
rumah:['Rumah tangga','M3 11l9-8 9 8v10H3zM9 21v-7h6v7'],atk:['Alat tulis','M4 20l1-5L16 4l4 4L9 19zM14 6l4 4'],mainan:['Mainan','M7 8h10a5 5 0 0 1 3 9q-2 1-4-3H8q-2 4-4 3A5 5 0 0 1 7 8M7 11h3M8.5 9.5v3M16 11v.5'],lain:['Lainnya','M12 3l9 5v8l-9 5-9-5V8zM3 8l9 5 9-5M12 13v8']};
for(const [id,[,d]] of Object.entries(IKON_KAT))IK['k_'+id]=d;
document.head.insertAdjacentHTML('beforeend',`<style>
.pustaka{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}
#pilihan .pustaka button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px 4px;font-size:12px;line-height:1.3;background:var(--bg);color:var(--ink);border:1px solid var(--line)}
#pilihan .pustaka .ik{width:28px;height:28px;margin:0;color:var(--aks)}#pilihan .pustaka [aria-pressed=true]{border:2px solid var(--aks)}
#ikb{display:flex;align-items:center;gap:10px}#ikb .ik,#ikb .ik-kat{width:24px;height:24px;margin:0}
</style>`);
