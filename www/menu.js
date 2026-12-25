// Sidebar (tablet/laptop) dan laci menu (HP)
const lebar=matchMedia('(min-width:760px)'),B=document.body,tombolMenu=$('#burger');
let ciut=innerWidth<1000;try{const s=localStorage.getItem('merqivoc-ciut');if(s!==null)ciut=s=='1'}catch{}
function aturMenu(buka){B.classList.toggle('laci',buka);B.classList.toggle('ciut',ciut&&lebar.matches);tombolMenu.setAttribute('aria-expanded',buka);
 $('#siapa').textContent=data.kasirAktif?'Kasir: '+data.kasirAktif:'Kasir belum diisi'}
tombolMenu.onclick=()=>aturMenu(true);$('#tutup').onclick=$('#tirai').onclick=()=>aturMenu(false);
$('#ciutkan').onclick=()=>{ciut=!ciut;try{localStorage.setItem('merqivoc-ciut',ciut?'1':'0')}catch{}aturMenu(false)};
document.addEventListener('keydown',e=>{if(e.key=='Escape')aturMenu(false)});
document.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('[data-t]'))aturMenu(false)});
lebar.onchange=()=>aturMenu(false);
// Tiap judul di Pengaturan menjadi satu kartu
const aturAsli=settings;settings=()=>{aturAsli();let kartu;for(const el of [...view.children]){if(el.tagName=='H2'){kartu=document.createElement('section');kartu.className='kartu';el.before(kartu)}kartu?.append(el)}};
const showAsli=show;show=t=>{const r=showAsli(t);aturMenu(false);return r};
aturMenu(false);
