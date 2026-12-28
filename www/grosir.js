// Tahap C (Fitur 2): Harga grosir bertingkat (opsional per produk, aman untuk backup lama)
(() => {
  function normalisasiTier(tiers) {
    if (!Array.isArray(tiers)) return [];
    return tiers
      .map(t => ({ min: Math.max(2, Math.floor(+t.min || 0)), harga: Math.max(0, Math.round(+t.harga || 0)) }))
      .filter(t => t.min >= 2 && t.harga >= 0)
      .sort((a, b) => a.min - b.min);
  }

  function hargaGrosir(produk, qty) {
    const dasar = Math.max(0, +produk?.harga || 0);
    const n = Math.max(0, +qty || 0);
    const tiers = normalisasiTier(produk?.grosir);
    let terpilih = dasar;
    for (const t of tiers) {
      if (n >= t.min) terpilih = t.harga;
    }
    return terpilih;
  }

  function bukaKelolaGrosir() {
    document.querySelector('#grosir-modal')?.remove();
    const daftar = (window.data?.produk || []);
    const m = document.createElement('div');
    m.id = 'qpair-modal';
    m.dataset.grosir = '1';
    m.innerHTML = `
      <div class="qpair-box" role="dialog" aria-label="Harga Grosir Bertingkat">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <h2 style="margin:0">Harga Grosir Bertingkat</h2>
          <button type="button" class="alt" id="gr-tutup" style="min-height:38px;padding:6px 12px">Tutup</button>
        </div>
        <small style="color:var(--mut);display:block;margin-top:4px">Beri harga lebih murah otomatis saat pembeli membeli jumlah tertentu. Bersifat opsional &amp; aman untuk backup lama.</small>
        <label for="gr-prod">Pilih produk</label>
        <select id="gr-prod">${daftar.map(p => `<option value="${esc(p.id)}">${esc(p.nama)} (Eceran: ${rp(p.harga)})</option>`).join('') || '<option value="">Belum ada produk</option>'}</select>
        <div id="gr-tiers" style="margin:12px 0"></div>
        <div class="row">
          <input id="gr-min" type="number" min="2" placeholder="Min. beli (mis. 10)" style="flex:1;min-width:120px">
          <input id="gr-hrg" type="number" min="0" placeholder="Harga satuan (Rp)" style="flex:1;min-width:130px">
        </div>
        <div class="row">
          <button type="button" id="gr-add" style="background:#0F3D3E;color:#F6F2EB">Tambah tingkat</button>
          <button type="button" class="alt" id="gr-simpan">Simpan perubahan</button>
        </div>
        <div id="gr-info" style="margin-top:10px;font-size:13px;color:var(--mut)"></div>
      </div>`;
    document.body.append(m);
    window.qivoSegar?.();

    const sel = m.querySelector('#gr-prod');
    const box = m.querySelector('#gr-tiers');
    const info = m.querySelector('#gr-info');
    let lokal = [];

    const muat = () => {
      const p = daftar.find(x => x.id === sel.value);
      lokal = normalisasiTier(p?.grosir);
      gambar();
    };
    const gambar = () => {
      const p = daftar.find(x => x.id === sel.value);
      if (!p) { box.innerHTML = '<small>Tambahkan produk dulu di menu Produk.</small>'; return; }
      box.innerHTML = lokal.length
        ? lokal.map((t, i) => `<div class="item" style="margin-top:6px"><div><b>Min. ${t.min} pcs</b><br><small>${rp(t.harga)} / pcs (hemat ${rp(Math.max(0, p.harga - t.harga))})</small></div><button type="button" class="del" data-i="${i}" style="min-height:36px;padding:4px 10px">Hapus</button></div>`).join('')
        : '<small>Belum ada harga grosir untuk produk ini.</small>';
      box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { lokal.splice(+b.dataset.i, 1); gambar(); });
    };

    sel.onchange = muat;
    m.querySelector('#gr-add').onclick = () => {
      const min = Math.floor(+m.querySelector('#gr-min').value || 0);
      const harga = Math.round(+m.querySelector('#gr-hrg').value || 0);
      if (min < 2 || harga < 0) { info.textContent = 'Isi jumlah minimal minimal 2 dan harga satuan 0 atau lebih.'; return; }
      lokal = normalisasiTier([...lokal.filter(t => t.min !== min), { min, harga }]);
      m.querySelector('#gr-min').value = '';
      m.querySelector('#gr-hrg').value = '';
      info.textContent = 'Tingkat ditambahkan. Tekan Simpan perubahan agar tersimpan permanen.';
      gambar();
    };
    m.querySelector('#gr-simpan').onclick = async () => {
      const p = daftar.find(x => x.id === sel.value);
      if (!p) return;
      p.grosir = normalisasiTier(lokal);
      if (!p.grosir.length) delete p.grosir;
      try { await save(); info.textContent = 'Harga grosir tersimpan untuk ' + p.nama + '.'; window.say?.('Harga grosir tersimpan.'); }
      catch { info.textContent = 'Gagal menyimpan. Cek ruang penyimpanan.'; }
    };
    m.querySelector('#gr-tutup').onclick = () => { m.remove(); window.qivoSegar?.(); };
    m.onclick = e => { if (e.target === m) { m.remove(); window.qivoSegar?.(); } };
    muat();
  }

  window.normalisasiTierGrosir = normalisasiTier;
  window.hargaGrosir = hargaGrosir;
  window.bukaKelolaGrosir = bukaKelolaGrosir;

  // Tambah pintasan rapi di Pengaturan → Kasir & Fitur tanpa memperberat menu utama
  const tambahTombol = () => {
    const k = document.querySelector('[data-kat="kasir"]');
    if (!k || k.querySelector('#btn-grosir')) return;
    const b = document.createElement('button');
    b.id = 'btn-grosir';
    b.type = 'button';
    b.className = 'alt';
    b.style.marginTop = '10px';
    b.textContent = 'Atur Harga Grosir Bertingkat';
    b.onclick = bukaKelolaGrosir;
    k.append(b);
  };
  addEventListener('DOMContentLoaded', () => {
    const v = document.querySelector('#view, main');
    if (v) new MutationObserver(tambahTombol).observe(v, { childList: true, subtree: true });
    tambahTombol();
  });
})();
