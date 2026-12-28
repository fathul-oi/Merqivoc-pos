// Tahap C (Fitur 3): Ekspor laporan PDF siap cetak/bagikan (100% offline via print-to-PDF)
(() => {
  function ringkasLaporanPDF(trxList = [], produkList = []) {
    const aktif = trxList.filter(t => !t.batal && t.antriStatus !== 'batal');
    const petaHargaBeli = new Map(produkList.map(p => [p.id, +p.beli || 0]));
    const petaNama = new Map(produkList.map(p => [p.id, p.nama || p.id]));
    let omzet = 0, kasbon = 0, terjual = 0, modal = 0;
    const metode = { Tunai: 0, QRIS: 0, Kasbon: 0 };
    const laris = new Map();

    for (const t of aktif) {
      const tot = +t.total || 0;
      const utg = +t.utang || 0;
      omzet += tot;
      kasbon += utg;
      if (utg > 0) metode.Kasbon += utg;
      const dibayar = Math.max(0, tot - utg);
      if (String(t.metode || '').toLowerCase().includes('qris')) metode.QRIS += dibayar;
      else metode.Tunai += dibayar;

      for (const it of (t.items || [])) {
        const q = +it.n || 0;
        terjual += q;
        modal += (it.beli !== undefined ? +it.beli : (petaHargaBeli.get(it.id) || 0)) * q;
        const nm = it.nama || petaNama.get(it.id) || 'Produk';
        laris.set(nm, (laris.get(nm) || 0) + q);
      }
    }
    const topProduk = [...laris.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([nama, qty]) => ({ nama, qty }));
    return {
      jumlahTrx: aktif.length,
      omzet,
      modal,
      labaKotor: omzet - modal,
      terjual,
      kasbon,
      metode,
      topProduk
    };
  }

  function bukaLaporanPDF() {
    document.querySelector('#pdf-preview')?.remove();
    const r = ringkasLaporanPDF(window.data?.trx || [], window.data?.produk || []);
    const toko = window.data?.toko || {};
    const fmt = n => typeof window.rp === 'function' ? window.rp(n) : 'Rp' + Number(n || 0).toLocaleString('id-ID');
    const tgl = new Date().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });

    const el = document.createElement('div');
    el.id = 'pdf-preview';
    el.style.cssText = 'position:fixed;inset:0;z-index:80;background:#F6F2EB;color:#0F3D3E;overflow:auto;padding:20px;';
    el.innerHTML = `
      <div class="pdf-sheet" style="max-width:720px;margin:0 auto;background:#FFFFFF;border:1px solid rgba(15,61,62,.14);border-radius:18px;padding:24px;box-shadow:0 8px 24px rgba(15,61,62,.1)">
        <div class="no-print" style="display:flex;gap:8px;justify-content:flex-end;margin-bottom:14px">
          <button type="button" id="pdf-cetak" style="background:#E06D2B;color:#fff">Cetak / Simpan PDF</button>
          <button type="button" class="alt" id="pdf-tutup">Tutup</button>
        </div>
        <div style="border-bottom:2px solid #0F3D3E;padding-bottom:12px;margin-bottom:16px">
          <h1 style="margin:0;font-size:22px;color:#0F3D3E">${esc(toko.nama || 'Merqivoc Cashier')}</h1>
          <small style="color:#4B6B6C">${esc(toko.alamat || 'Laporan Ringkasan Penjualan')} • Dicetak: ${esc(tgl)}</small>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;margin-bottom:16px">
          <div style="background:#F6F2EB;padding:12px;border-radius:12px"><small>Total Omzet</small><div style="font-size:18px;font-weight:800">${fmt(r.omzet)}</div></div>
          <div style="background:#F6F2EB;padding:12px;border-radius:12px"><small>Laba Kotor</small><div style="font-size:18px;font-weight:800;color:#1E8E5A">${fmt(r.labaKotor)}</div></div>
          <div style="background:#F6F2EB;padding:12px;border-radius:12px"><small>Transaksi</small><div style="font-size:18px;font-weight:800">${r.jumlahTrx}</div></div>
          <div style="background:#F6F2EB;padding:12px;border-radius:12px"><small>Barang Terjual</small><div style="font-size:18px;font-weight:800">${r.terjual}</div></div>
        </div>
        <h3 style="margin:12px 0 6px">Metode Pembayaran</h3>
        <table style="width:100%;border-collapse:collapse;margin-bottom:14px">
          <tr><td style="padding:6px;border-bottom:1px solid #e5e7eb">Tunai</td><td style="padding:6px;text-align:right;border-bottom:1px solid #e5e7eb"><b>${fmt(r.metode.Tunai)}</b></td></tr>
          <tr><td style="padding:6px;border-bottom:1px solid #e5e7eb">QRIS</td><td style="padding:6px;text-align:right;border-bottom:1px solid #e5e7eb"><b>${fmt(r.metode.QRIS)}</b></td></tr>
          <tr><td style="padding:6px">Kasbon (belum lunas)</td><td style="padding:6px;text-align:right;color:#C0392B"><b>${fmt(r.kasbon)}</b></td></tr>
        </table>
        <h3 style="margin:12px 0 6px">Produk Terlaris</h3>
        <table style="width:100%;border-collapse:collapse">
          ${r.topProduk.length ? r.topProduk.map((p, i) => `<tr><td style="padding:6px;border-bottom:1px solid #e5e7eb">${i + 1}. ${esc(p.nama)}</td><td style="padding:6px;text-align:right;border-bottom:1px solid #e5e7eb"><b>${p.qty} pcs</b></td></tr>`).join('') : '<tr><td colspan="2" style="padding:6px;color:#4B6B6C">Belum ada data penjualan.</td></tr>'}
        </table>
      </div>`;
    document.body.append(el);
    window.qivoSegar?.();
    el.querySelector('#pdf-cetak').onclick = () => window.print();
    el.querySelector('#pdf-tutup').onclick = () => { el.remove(); window.qivoSegar?.(); };
  }

  window.ringkasLaporanPDF = ringkasLaporanPDF;
  window.bukaLaporanPDF = bukaLaporanPDF;

  // Tambah tombol Ekspor PDF saat berada di tab Laporan
  const pasangTombol = () => {
    if (typeof window.tab === 'undefined' || window.tab !== 'laporan') return;
    const h = document.querySelector('#view h2, main h2');
    if (!h || document.querySelector('#btn-ekspor-pdf')) return;
    const b = document.createElement('button');
    b.id = 'btn-ekspor-pdf';
    b.type = 'button';
    b.className = 'alt';
    b.style.marginBottom = '10px';
    b.textContent = 'Ekspor Laporan PDF';
    b.onclick = bukaLaporanPDF;
    h.after(b);
  };

  addEventListener('DOMContentLoaded', () => {
    const v = document.querySelector('#view, main');
    if (v) new MutationObserver(pasangTombol).observe(v, { childList: true });
    document.head.insertAdjacentHTML('beforeend', `<style>@media print{body>*:not(#pdf-preview){display:none!important}#pdf-preview{position:static!important;background:#fff!important;padding:0!important}.no-print{display:none!important}.pdf-sheet{border:0!important;box-shadow:none!important;padding:0!important}}</style>`);
  });
})();
