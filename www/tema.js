// Design system, splash, navigasi bawah, dan bilah bayar. Hanya tampilan, tidak menyentuh data.
(()=>{
document.head.insertAdjacentHTML('beforeend',`<style>
:root{--r1:12px;--r2:18px;--r3:26px;--e1:0 1px 2px #0F3D3E08,0 6px 18px #0F3D3E0f;--e2:0 12px 36px #0F3D3E29;--grad:linear-gradient(135deg,var(--pri),color-mix(in srgb,var(--pri),#0A0F14 30%));--kaca:color-mix(in srgb,var(--card) 74%,transparent)}
:root[data-mode=light]{--bg:#EADCC8;--card:#fffdfa;--line:#0F3D3E17}
:root[data-mode=dark]{--bg:#0A0F14;--card:#0F3D3E;--line:#EADCC817;--e1:0 8px 22px #0A0F1455}
:root[data-mode] body{font:15px/1.5 Inter,Roboto,system-ui,sans-serif;background:radial-gradient(120% 60% at 0 0,color-mix(in srgb,var(--pri) 13%,transparent),transparent 60%) fixed,var(--bg);-webkit-tap-highlight-color:transparent}
#view>h2:first-child,#view>h2.judul,#view>h2.sapa{font-size:26px;letter-spacing:-.02em;line-height:1.2;margin:8px 0 14px}
#view h2{letter-spacing:-.01em}#view label{font-size:13px;color:var(--mut)}
:root[data-mode] :is(header,nav,#bn,#bayarbar){background:var(--kaca);-webkit-backdrop-filter:blur(22px) saturate(170%);backdrop-filter:blur(22px) saturate(170%);border:1px solid var(--line);box-shadow:var(--e1)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){:root[data-mode] :is(header,nav,#bn,#bayarbar){background:var(--card)}}
:root[data-mode] header{border-width:0 0 1px}
:root[data-mode] :is(.kartu,.item,.stat){border:1px solid var(--line);border-radius:var(--r2);box-shadow:var(--e1),inset 0 1px 0 #EADCC814}
:root[data-mode] :is(input:not([type=checkbox],[type=radio],[type=color],[type=range]),textarea,button.pilih){min-height:50px;border:1px solid var(--line);border-radius:var(--r1);transition:border-color .2s,box-shadow .2s}
:root[data-mode] :is(input,textarea,select,button):focus-visible{outline:0;box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 45%,transparent)}
button{border-radius:var(--r1);transition:transform .15s,filter .15s,box-shadow .2s}button:active{transform:scale(.97);filter:brightness(1.08)}
.row>button:not([class]),#pay{background:var(--grad)}
:root[data-mode] :is(#pilihan>div,#potong>div,#baru>div,.pin){animation:naik .28s cubic-bezier(.2,.8,.2,1)}
:root[data-mode] #pilihan>div{border-radius:var(--r3) var(--r3) 0 0;box-shadow:var(--e2)}
:root[data-mode] #msg{border:1px solid var(--line);border-left:4px solid var(--acc);box-shadow:var(--e2);text-align:left;animation:naik .25s}
#view.masuk{animation:pudar .3s}@keyframes pudar{from{opacity:0}}@keyframes naik{from{opacity:0;transform:translateY(14px)}}
#view>small:not(.tgl,.ket),#rw>p,#l>p{display:block;text-align:center;padding:18px;border:1px dashed var(--line);border-radius:var(--r2);color:var(--mut)}
/* dasbor */
.tgl{display:block;color:var(--mut);margin:-10px 0 14px}
:root[data-mode] .stat.utama{background:var(--grad);color:var(--on);border:0;border-radius:var(--r3);padding:22px;box-shadow:0 16px 36px color-mix(in srgb,var(--pri) 40%,transparent),inset 0 1px 0 #EADCC833}
.stat b{font-size:24px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.stat.utama b{font-size:42px;line-height:1.15}
.bar i{background:var(--grad);border-radius:8px 8px 3px 3px}
/* kasir */
:root[data-mode] #l.grid .item{padding:10px;gap:8px}#l.grid .item .foto img{border-radius:var(--r1)}.total{font-size:28px;letter-spacing:-.02em}
#bayarbar{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:3;display:flex;align-items:center;gap:12px;padding:10px 10px 10px 18px;border-radius:var(--r3);max-width:640px;margin:auto;animation:naik .25s}
#bayarbar[hidden]{display:none}#bayarbar div{flex:1;line-height:1.25}#bayarbar b{font-size:22px}
/* navigasi bawah (HP) */
#bn{display:none}
@media(max-width:759px){
 body{padding-bottom:calc(110px + env(safe-area-inset-bottom))!important}#burger{display:none}
 #bn{position:fixed;left:10px;right:10px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:3;display:flex;padding:6px;border-radius:var(--r3)}
 #bn button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 0;background:none;color:var(--mut);font-size:11px}
 #bn svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;padding:0}
 #bn [aria-current]{color:var(--acc);background:color-mix(in srgb,var(--acc) 15%,transparent)}
 :root[data-mode] nav{top:auto;right:0;width:100%;max-width:none;max-height:82vh;border-radius:var(--r3) var(--r3) 0 0;transform:translateY(105%);display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-content:start;padding:14px 14px calc(18px + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--card) 92%,transparent)}
 :root[data-mode] body.laci nav{transform:none}
 nav .merek,nav small.grup,nav .profil{grid-column:1/-1}nav small.grup{padding:6px 2px 0}
 nav [data-t]{flex-direction:column;justify-content:center;gap:6px;min-height:76px;padding:8px 4px!important;text-align:center!important;white-space:normal!important;font-size:12px;border:1px solid var(--line)!important}
 .fab{bottom:calc(92px + env(safe-area-inset-bottom))}#msg{bottom:calc(92px + env(safe-area-inset-bottom))}
}
/* splash */
:root[data-mode] #splash,#splash{z-index:99;flex-direction:column;gap:6px;color:#EADCC8;text-align:center;background:radial-gradient(90% 60% at 50% 38%,#2E6F73,#0F3D3E 45%,#0F3D3E);animation:hilang .45s 2s forwards}
#splash .lambang{position:relative;width:132px;height:132px;margin-bottom:22px;animation:masuk .7s cubic-bezier(.2,.9,.2,1.15) both}
#splash .lambang::before,#splash .lambang::after{content:'';position:absolute;inset:-18px;border-radius:50%;border:1.5px solid #7FB3B8;animation:cincin 1.4s .35s ease-out both}
#splash .lambang::after{animation-delay:.65s}
#splash .lambang img{width:100%;border-radius:30px;box-shadow:0 0 60px #7FB3B855,0 18px 40px #0A0F1477}
#splash b{font-size:27px;letter-spacing:.01em;animation:naik .5s .55s both}#splash span{color:#EADCC8;animation:naik .5s .8s both}
@keyframes masuk{from{opacity:0;transform:scale(.7)}}@keyframes cincin{from{opacity:.8;transform:scale(.75)}to{opacity:0;transform:scale(1.6)}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;transition:none!important}#splash{animation:hilang .2s .8s forwards!important}}
</style>`);

// Splash: nama dan tagline dari BRAND
const sp=$('#splash');if(sp){sp.innerHTML=`<div class="lambang"><img src="icon-512.png" alt=""></div><b>${esc(BRAND.nama)}</b><span>${esc(BRAND.tagline)}</span>`;sp.addEventListener('animationend',e=>{if(e.target==sp)sp.remove()})}

// Navigasi bawah memakai ikon dan hak akses dari menu yang sudah ada
const bn=document.createElement('div');bn.id='bn';bn.setAttribute('role','navigation');document.body.append(bn);
const asal=t=>document.querySelector(`nav [data-t="${t}"]`);
[['beranda','Beranda'],['kasir','Kasir'],['produk','Produk'],['laporan','Laporan'],['','Lainnya']].forEach(([t,n])=>{const b=document.createElement('button');b.type='button';b.dataset.ke=t;if(!t)b.id='lainnya';
 b.innerHTML=(t?asal(t)?.querySelector('svg')?.outerHTML||'':'<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>')+`<span>${n}</span>`;
 b.onclick=()=>t?show(t):aturMenu(!document.body.classList.contains('laci'));bn.append(b)});
const tandai=()=>bn.querySelectorAll('button').forEach(b=>{const t=b.dataset.ke;if(t){b.style.display=asal(t)?.style.display||'';t==tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')}});

// Bilah bayar di Kasir
const bar=document.createElement('div');bar.id='bayarbar';bar.hidden=true;bar.innerHTML='<div><small></small><br><b></b></div><button type="button">Bayar</button>';document.body.append(bar);
bar.querySelector('button').onclick=()=>$('#pay')?.scrollIntoView({behavior:'smooth',block:'center'});
let pay=false;const lihat=new IntersectionObserver(e=>{pay=e[0].isIntersecting;hitung()});
function hitung(){const isi=Object.entries(typeof cart=='object'?cart:{}).filter(([,n])=>n>0),jml=isi.reduce((a,[,n])=>a+n,0),total=view.querySelector('.total');
 bar.hidden=!(tab=='kasir'&&jml&&$('#pay')&&total&&!pay);if(!bar.hidden){bar.querySelector('small').textContent=jml+' barang di keranjang';bar.querySelector('b').textContent=total.textContent.replace(/^Total\s*/,'')}}
new MutationObserver(()=>{const p=$('#pay');lihat.disconnect();pay=false;if(p)lihat.observe(p);hitung()}).observe(view,{childList:true,subtree:true});

const showT=show;show=t=>{const r=showT(t);tandai();view.classList.remove('masuk');void view.offsetWidth;view.classList.add('masuk');hitung();return r};
const terapT=terapkan;terapkan=(...a)=>{const r=terapT(...a);tandai();return r};
const berandaT=beranda;beranda=()=>{berandaT();view.querySelector('h2')?.insertAdjacentHTML('afterend',`<small class="tgl">${new Date().toLocaleDateString(BRAND.locale,{weekday:'long',day:'numeric',month:'long'})}</small>`);tandai()};
})();
