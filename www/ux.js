// Ubin ikon, tab Pengaturan, pilihan bertema, dan gaya penunjuk tur
const ubin=(ik,teks)=>`${svg(ik)}<span>${teks}</span>`;

// Dashboard: aksi cepat berjajar ke samping
const berandaUx=beranda;beranda=()=>{berandaUx();const gk=$('#gk'),baris=gk.parentElement;baris.className='ubin';
 for(const [id,ik,t] of [['gk','troli','Kasir'],['gp','plus','Tambah produk'],['gl','dompet','Laporan']]){const b=$('#'+id);if(b){b.className='';b.innerHTML=ubin(ik,t)}}
 if(boleh('riwayat')){const b=document.createElement('button');b.innerHTML=ubin('struk','Riwayat');b.onclick=()=>show('riwayat');baris.append(b)}};

// Pengaturan: satu kelompok tampil, dipilih lewat ubin ikon
let tabAtur=0;
const settingsUx=settings;settings=()=>{settingsUx();
 const grup=[];for(const el of [...view.children]){if(el.classList.contains('kat'))grup.push({kepala:el,isi:[]});else grup.at(-1)?.isi.push(el)}
 const bar=document.createElement('div');bar.className='ubin tab';view.prepend(bar);
 const pilih=n=>{tabAtur=n;grup.forEach((g,i)=>g.isi.forEach(el=>el.classList.toggle('sembunyi',i!=n)));[...bar.children].forEach((b,i)=>b.setAttribute('aria-pressed',i==n))};
 grup.forEach((g,i)=>{g.kepala.classList.add('sembunyi');const b=document.createElement('button');b.type='button';b.append(g.kepala.querySelector('svg').cloneNode(true),g.kepala.querySelector('span').cloneNode(true));b.onclick=()=>pilih(i);bar.append(b)});
 $('#lp')?.parentElement.classList.add('menu');
 pilih(Math.min(tabAtur,grup.length-1))};

// Semua <select> memakai lembar pilihan sesuai tema, bukan popup bawaan Android
function bukaPilihan(s,tombol){const d=document.createElement('div');d.id='pilihan';
 const judul=s.getAttribute('aria-label')||document.querySelector(`label[for="${s.id}"]`)?.textContent||'Pilih';
 d.innerHTML=`<div role="dialog" aria-modal="true" aria-label="${esc(judul)}"><h2>${esc(judul)}</h2><div class="opsi">${[...s.options].map((o,i)=>`<button type="button" data-n="${i}" aria-pressed="${i==s.selectedIndex}" ${o.disabled?'disabled':''}><span>${esc(o.textContent)}</span></button>`).join('')}</div><button type="button" class="alt tutup">Batal</button></div>`;
 const tutup=()=>{d.remove();tombol.focus()};
 d.onclick=e=>{const b=e.target.closest('[data-n]');if(b){const n=+b.dataset.n,ubah=n!=s.selectedIndex;s.selectedIndex=n;tombol.firstChild.textContent=s.options[n].textContent;tutup();if(ubah)s.dispatchEvent(new Event('change',{bubbles:true}))}else if(e.target==d||e.target.closest('.tutup'))tutup()};
 document.body.append(d);d.querySelector('[aria-pressed=true]')?.focus()}
function gantiSelect(){view.querySelectorAll('select:not([data-ux])').forEach(s=>{if(s.style.display=='none')return;s.dataset.ux=1;s.hidden=true;
 const b=document.createElement('button');b.type='button';b.className='pilih';b.innerHTML='<span></span>';b.firstChild.textContent=s.selectedOptions[0]?.textContent||'Pilih';
 b.onclick=()=>bukaPilihan(s,b);s.after(b)})}
new MutationObserver(gantiSelect).observe(view,{childList:true,subtree:true});gantiSelect();
const kembaliUx=()=>{const asli=window.tombolKembali;window.tombolKembali=()=>{const p=$('#pilihan');if(p){p.remove();return true}return asli()}};
addEventListener('DOMContentLoaded',kembaliUx);
addEventListener('keydown',e=>{if(e.key=='Escape')$('#pilihan')?.remove()});

document.head.insertAdjacentHTML('beforeend',`<style>
.sembunyi{display:none!important}
.ubin{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-top:12px}
.ubin button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:8px;min-width:0;padding:12px 4px;background:var(--card);color:var(--ink);border:1px solid var(--line);font-size:12px;line-height:1.3;text-align:center;overflow-wrap:anywhere}
.ubin .ik{box-sizing:content-box;width:22px;height:22px;padding:11px;border-radius:14px;background:color-mix(in srgb,var(--pri) 14%,var(--card));color:var(--acc)}
.ubin [aria-pressed=true]{border-color:var(--acc)}.ubin [aria-pressed=true] .ik{background:var(--pri);color:var(--on)}
.kartu{padding:16px}.kartu>h2:first-child{margin:0 0 12px}.kartu .row>button{flex:1 1 140px}
.kartu .row.menu{display:grid;grid-template-columns:1fr 1fr}.kartu .row.menu button{flex-direction:column;min-height:88px}
textarea{width:100%;padding:10px 14px;color:var(--ink);background:var(--bg);border:1px solid var(--line);resize:vertical}
input[type=file]{padding:6px}input[type=file]::file-selector-button{font:inherit;font-weight:600;border:0;border-radius:10px;padding:6px 12px;margin-right:10px;background:var(--pri);color:var(--on)}
button.pilih{display:flex;width:100%;justify-content:space-between;align-items:center;gap:12px;background:var(--bg);color:var(--ink);border:1px solid var(--line);font-weight:400;text-align:left}
button.pilih::after{content:'';width:8px;height:8px;flex:none;border:solid var(--acc);border-width:0 2px 2px 0;transform:rotate(45deg)}
#pilihan{position:fixed;inset:0;z-index:7;display:flex;align-items:flex-end;justify-content:center;background:#0009}
#pilihan>div{width:100%;max-width:480px;max-height:80%;overflow:auto;background:var(--card);border-radius:24px 24px 0 0;padding:4px 16px calc(16px + env(safe-area-inset-bottom))}
#pilihan .opsi button{display:flex;width:100%;justify-content:space-between;align-items:center;gap:12px;margin-bottom:8px;background:var(--bg);color:var(--ink);border:1px solid var(--line);text-align:left}
#pilihan .opsi [aria-pressed=true]{border:2px solid var(--acc);background:color-mix(in srgb,var(--pri) 18%,var(--card))}
#pilihan .opsi [aria-pressed=true]::after{content:'✓';color:var(--acc)}#pilihan .tutup{width:100%}
#baru.tur{display:block;padding:0;background:transparent}
.tur .sorot{position:fixed;border:2px solid var(--aks);border-radius:14px;box-shadow:0 0 0 200vmax #000b;transition:all .25s}
#baru.tur>.balon{position:fixed;width:min(300px,calc(100vw - 24px));max-width:none;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px 16px}
.balon h2{margin:4px 0}.balon p{margin:4px 0}
.balon[data-arah]:not([data-arah=""])::before{content:'';position:absolute;width:14px;height:14px;background:var(--aks);transform:rotate(45deg)}
.balon[data-arah=atas]::before{top:-8px;left:calc(var(--px) - 7px)}.balon[data-arah=bawah]::before{bottom:-8px;left:calc(var(--px) - 7px)}.balon[data-arah=kiri]::before{left:-8px;top:calc(var(--py) - 7px)}
@media(prefers-reduced-motion:reduce){.tur .sorot{transition:none}}
</style>`);

// Logo: bingkai dulu, latar polos dihapus otomatis
function hapusLatar(img,batas){const k=Math.min(1,900/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*k)),h=Math.max(1,Math.round(img.height*k)),c=document.createElement('canvas');c.width=w;c.height=h;
 const x=c.getContext('2d');x.drawImage(img,0,0,w,h);if(!batas)return c;
 const im=x.getImageData(0,0,w,h),d=im.data,lihat=new Uint8Array(w*h),antre=[],latar=[0,w-1,(h-1)*w,h*w-1].map(n=>[d[n*4],d[n*4+1],d[n*4+2]]);
 for(let a=0;a<w;a++)antre.push(a,(h-1)*w+a);for(let a=0;a<h;a++)antre.push(a*w,a*w+w-1);
 while(antre.length){const n=antre.pop();if(lihat[n])continue;lihat[n]=1;const o=n*4;
  if(d[o+3]>10&&!latar.some(([r,g,b])=>Math.hypot(d[o]-r,d[o+1]-g,d[o+2]-b)<=batas))continue;d[o+3]=0;
  const p=n%w;if(p)antre.push(n-1);if(p<w-1)antre.push(n+1);if(n>=w)antre.push(n-w);if(n<w*(h-1))antre.push(n+w)}
 x.putImageData(im,0,0);return c}
function bingkaiLogo(file){return new Promise(ok=>{const i=new Image(),url=URL.createObjectURL(file);i.onerror=()=>{URL.revokeObjectURL(url);say('Logo tidak bisa dibaca.');ok(null)};i.onload=()=>{
 const d=document.createElement('div');d.id='potong';d.innerHTML='<div><h2>Atur logo</h2><p>Geser dan perbesar sampai logo pas di bingkai. Kotak-kotak berarti bagian itu transparan.</p><canvas class="catur" width="400" height="400"></canvas><label>Zoom<input type="range" id="zl" min="0.5" max="5" step="0.01" value="1"></label><label>Kekuatan hapus latar (0 = tidak dihapus)<input type="range" id="hl" min="0" max="140" value="40"></label><div class="row"><button>Simpan</button><button class="del">Batal</button></div></div>';document.body.append(d);
 const c=d.querySelector('canvas'),x=c.getContext('2d'),z=d.querySelector('#zl'),t=d.querySelector('#hl'),[sv,bt]=d.querySelectorAll('button');let bersih=hapusLatar(i,40),px=0,py=0,a;
 const gambar=()=>{const k=400/Math.max(bersih.width,bersih.height)*z.value,w=bersih.width*k,h=bersih.height*k;x.clearRect(0,0,400,400);x.drawImage(bersih,200-w/2+px,200-h/2+py,w,h)};
 c.onpointerdown=e=>{a=e;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!a)return;const s=400/c.clientWidth;px+=(e.clientX-a.clientX)*s;py+=(e.clientY-a.clientY)*s;a=e;gambar()};c.onpointerup=c.onpointercancel=()=>a=null;
 const tutup=v=>{d.remove();URL.revokeObjectURL(url);ok(v)};z.oninput=gambar;t.onchange=()=>{bersih=hapusLatar(i,+t.value);gambar()};sv.onclick=()=>tutup(c.toDataURL('image/png'));bt.onclick=()=>tutup(null);gambar()};i.src=url})}
const settingsLogo=settings;settings=()=>{settingsLogo();const lg=$('#lg');if(!lg)return;
 const lihat=document.createElement('img');lihat.className='catur pratinjau';lihat.alt='Logo toko';const isi=()=>{lihat.hidden=!data.toko.logo;if(data.toko.logo)lihat.src=data.toko.logo};isi();lg.after(lihat);
 lg.onchange=async()=>{const f=lg.files[0];if(!f)return;lg.value='';const hasil=await bingkaiLogo(f);if(!hasil)return;data.toko.logo=hasil;try{await save()}catch{return}isi();head();say('Logo tersimpan.')};
 const hapus=$('#nl').onclick;$('#nl').onclick=async()=>{await hapus();isi()}};

// Mode liquid glass, bisa dipakai di mode terang maupun gelap
const pakaiLama=pakaiTema;pakaiTema=()=>{pakaiLama();document.documentElement.toggleAttribute('data-kaca',!!tema.kaca)};gelap.onchange=pakaiTema;pakaiTema();
const tampilanUx=tampilan;tampilan=()=>{tampilanUx();$('#md').insertAdjacentHTML('afterend','<label class="item"><input type="checkbox" id="kaca"><div>Liquid glass<br><small>Panel tembus pandang dan buram seperti kaca.</small></div></label>');
 $('#kaca').checked=!!tema.kaca;$('#kaca').onchange=e=>{tema.kaca=e.target.checked;pakaiTema()}};

// Denah meja: tiga bentuk, posisi bisa digeser, ada penanda kasir
const BENTUK={persegi:['Persegi',22,22],panjang:['Persegi panjang',36,18],lingkaran:['Lingkaran',22,22]};
let ubahDenah=false,mejaEdit='';
denah=()=>{const meja=(data.meja||[]).slice().sort((a,b)=>a.no-b.no),kp=data.denahKasir||{x:2,y:1};
 const letak=meja.map((m,i)=>({m,x:m.x??Math.min(2+(i%3)*33,98-(BENTUK[m.bentuk]||BENTUK.persegi)[1]),y:m.y??16+Math.floor(i/3)*26,u:BENTUK[m.bentuk]||BENTUK.persegi}));
 for(const l of letak)l.x=Math.min(l.x,100-l.u[1]);
 const T=Math.max(120,...letak.map(l=>l.y+l.u[2]+12)),gaya=(x,y,w,h)=>`left:${x}%;top:${y/T*100}%;width:${w}%;height:${h/T*100}%`,dipilih=meja.find(m=>m.id==mejaEdit);
 view.innerHTML=`<h2>Denah meja</h2><div class="row"><button id="ed" class="${ubahDenah?'':'alt'}">${ubahDenah?'Selesai mengatur':'Edit tata letak'}</button><button class="alt" id="tm">Tambah meja</button></div>
 ${ubahDenah?`<p><small>Geser meja atau kasir ke posisinya. Ketuk meja untuk memilih bentuk.</small></p>${dipilih?`<div class="row">${Object.entries(BENTUK).map(([k,v])=>`<button class="${(dipilih.bentuk||'persegi')==k?'':'alt'}" data-b="${k}">${v[0]}</button>`).join('')}</div>`:''}`:''}
 <div class="lantai${ubahDenah?' atur':''}" style="aspect-ratio:100/${T}"><button class="meja kasirnya" data-kasir style="${gaya(kp.x,kp.y,34,11)}"><b>Kasir</b></button>${letak.map(({m,x,y,u})=>{const [l,w]=status(m);return `<button class="meja ${m.bentuk||'persegi'}${m.id==mejaEdit&&ubahDenah?' pilihan':''}" data-m="${esc(m.id)}" style="${gaya(x,y,u[1],u[2])};background:${w}"><b>Meja ${esc(m.no)}</b><small>${l}</small></button>`}).join('')}</div>`;
 $('#ed').onclick=()=>{ubahDenah=!ubahDenah;mejaEdit='';denah()};$('#tm').onclick=async()=>{if(await kelola())formMeja()};
 view.querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{dipilih.bentuk=b.dataset.b;await save();denah()});
 const lantai=view.querySelector('.lantai');
 lantai.querySelectorAll('.meja').forEach(el=>{const m=meja.find(x=>x.id==el.dataset.m);
  if(!ubahDenah){el.onclick=()=>m?detailMeja(m.id):show('kasir');return}
  let awal;el.onpointerdown=e=>{const r=lantai.getBoundingClientRect();awal={cx:e.clientX,cy:e.clientY,x:el.offsetLeft,y:el.offsetTop,r,geser:false};el.setPointerCapture(e.pointerId)};
  el.onpointermove=e=>{if(!awal)return;const dx=e.clientX-awal.cx,dy=e.clientY-awal.cy;if(Math.hypot(dx,dy)>6)awal.geser=true;if(!awal.geser)return;
   el.style.left=Math.max(0,Math.min(awal.x+dx,awal.r.width-el.offsetWidth))/awal.r.width*100+'%';el.style.top=Math.max(0,Math.min(awal.y+dy,awal.r.height-el.offsetHeight))/awal.r.height*100+'%'};
  el.onpointercancel=()=>{awal=null;denah()};
  el.onpointerup=async()=>{if(!awal)return;const {geser,r}=awal;awal=null;if(geser){const p={x:el.offsetLeft/r.width*100,y:el.offsetTop/r.width*100};if(m)Object.assign(m,p);else data.denahKasir=p;await save()}if(m)mejaEdit=m.id;denah()}})};

document.head.insertAdjacentHTML('beforeend',`<style>
.catur{background:repeating-conic-gradient(#bbb 0 25%,#fff 0 50%) 0 0/20px 20px}#potong input[type=range]{padding:0}
.pratinjau{display:block;width:96px;height:96px;margin-top:8px;border-radius:12px}.pratinjau[hidden]{display:none}
.lantai{position:relative;width:100%;max-width:560px;margin:12px auto 0;border:2px dashed var(--line);border-radius:18px;background:var(--card)}
.lantai .meja{position:absolute;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;min-height:0;padding:2px;border-radius:12px;color:#fff;font-size:12px;line-height:1.2;overflow:hidden}
.lantai .meja small{color:#fff;font-size:10px}.lantai .lingkaran{border-radius:50%}.lantai .kasirnya{background:var(--pri);color:var(--on)}
.lantai.atur .meja{touch-action:none;cursor:move;border:2px dashed #fff9}.lantai.atur .pilihan{outline:3px solid var(--aks);outline-offset:2px}
:root[data-kaca] body{background:radial-gradient(circle at 10% 15%,color-mix(in srgb,var(--pri) 55%,transparent),transparent 45%),radial-gradient(circle at 95% 55%,color-mix(in srgb,var(--aks) 55%,transparent),transparent 45%),radial-gradient(circle at 20% 95%,color-mix(in srgb,var(--pri) 45%,transparent),transparent 45%),var(--bg);background-attachment:fixed;min-height:100vh}
:root[data-kaca] :is(header,nav,.kartu,.item,.stat:not(.utama),.ubin button,.balon,#pilihan>div,#msg,.lantai){background:color-mix(in srgb,var(--card) 48%,transparent);-webkit-backdrop-filter:blur(18px) saturate(160%);backdrop-filter:blur(18px) saturate(160%);border:1px solid color-mix(in srgb,#fff 22%,transparent);box-shadow:inset 0 1px 0 #ffffff33,0 8px 24px #0002}
</style>`);
