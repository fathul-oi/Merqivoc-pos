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
