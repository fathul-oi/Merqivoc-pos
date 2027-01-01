// Pesanan kerja: berat/jumlah, DP dan sisa, status
(()=>{const ST=[T2('Diterima','Received'),T2('Dicuci','Washing'),T2('Siap','Ready'),T2('Selesai','Done')],rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');
function gambar(){const d=data.laundry||=[];
 view.innerHTML=`<h2>Laundry</h2><input id="ln" placeholder="${T2('Nama pelanggan','Customer name')}"><input id="lq" type="number" min="0" step="0.1" placeholder="${T2('Berat (kg) / jumlah','Weight (kg) / qty')}"><input id="lh" type="number" min="0" placeholder="${T2('Harga per satuan','Unit price')}"><input id="ld" type="number" min="0" placeholder="DP"><button id="lt">${T2('Tambah','Add')}</button>`+
 d.map((x,i)=>`<section class="kartu"><b>${esc(x.nama)}</b> · ${ST[x.st]}<br><small>${x.qty} × ${rp(x.harga)} = ${rp(x.total)} · DP ${rp(x.dp)} · ${T2('Sisa','Balance')} ${rp(x.total-x.dp)}</small>${x.st<3?`<br><button data-i="${i}">${ST[x.st+1]}</button>`:''}</section>`).reverse().join('');
 $('#lt').onclick=()=>{const nama=$('#ln').value.trim(),qty=+$('#lq').value,harga=+$('#lh').value,dp=+$('#ld').value,total=Math.round(qty*harga);if(!nama||!(qty>0)||!(harga>0)||dp<0||dp>total)return say(T2('Periksa isian.','Check the fields.'));d.push({nama,qty,harga,total,dp,st:0,waktu:Date.now()});simpanLalu(gambar)};
 view.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const x=d[b.dataset.i];if(x.st==2&&x.dp<x.total){if(!confirm(T2('Sisa sudah dibayar?','Balance paid?')))return;x.dp=x.total}x.st++;simpanLalu(gambar)});}
modulUsaha({judul:'Laundry',ikon:'laundry',gambar})})();
