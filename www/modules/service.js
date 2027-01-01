// Antrean booking, petugas (untuk komisi), catatan pelanggan
(()=>{const ST=[T2('Menunggu','Waiting'),T2('Dikerjakan','In progress'),T2('Selesai','Done')];
function gambar(){const d=data.servis||=[];
 view.innerHTML=`<h2>${T2('Antrean jasa','Service queue')}</h2><input id="sn" placeholder="${T2('Nama pelanggan','Customer name')}"><input id="sw" type="datetime-local"><select id="sp"><option value="">${T2('Petugas','Staff')}</option>${(data.staf||[]).map(s=>`<option>${esc(s.nama)}</option>`).join('')}</select><input id="sc2" placeholder="${T2('Catatan','Notes')}"><button id="st">${T2('Tambah','Add')}</button>`+
 d.map((x,i)=>`<section class="kartu"><b>${esc(x.nama)}</b> · ${ST[x.st]}<br><small>${esc(x.waktu.replace('T',' '))} ${esc(x.petugas)}<br>${esc(x.catatan)}</small>${x.st<2?`<br><button data-i="${i}">${ST[x.st+1]}</button>`:''}</section>`).reverse().join('');
 $('#st').onclick=()=>{const nama=$('#sn').value.trim();if(!nama)return say(T2('Isi nama.','Enter a name.'));d.push({nama,waktu:$('#sw').value,petugas:$('#sp').value,catatan:$('#sc2').value,st:0});simpanLalu(gambar)};
 view.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{d[b.dataset.i].st++;simpanLalu(gambar)});}
modulUsaha({judul:T2('Jasa','Service'),ikon:'service',gambar})})();
