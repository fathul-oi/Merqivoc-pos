// Tahap B: Optimasi pencarian & render ribuan produk di Kasir / Produk
(() => {
  let cacheDaftar = null;
  let cacheIndeks = [];

  function bangunIndeks(daftar) {
    if (daftar === cacheDaftar && cacheIndeks.length === (daftar?.length || 0)) return cacheIndeks;
    cacheDaftar = daftar;
    cacheIndeks = (daftar || []).map(p => ({
      produk: p,
      teks: ((p.nama || '') + ' ' + (p.kode || '') + ' ' + (p.kat || '')).toLowerCase()
    }));
    return cacheIndeks;
  }

  function cariProdukCepat(daftar, query = '', kategori = '', batas = 0) {
    const idx = bangunIndeks(daftar);
    const q = String(query || '').trim().toLowerCase();
    const k = String(kategori || '').trim();
    const hasil = [];
    for (let i = 0; i < idx.length; i++) {
      const item = idx[i];
      if (k && item.produk.kat !== k) continue;
      if (q && !item.teks.includes(q)) continue;
      hasil.push(item.produk);
      if (batas > 0 && hasil.length >= batas) break;
    }
    return hasil;
  }

  function debounce(fn, jeda = 120) {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), jeda);
    };
  }

  window.cariProdukCepat = cariProdukCepat;
  window.debounceCepat = debounce;

  // Pasang debounce halus pada kolom pencarian produk (#q) saat jumlah produk >= 200
  const terpasang = new WeakSet();
  function pasangDebounce() {
    const q = document.querySelector('#q');
    if (!q || terpasang.has(q) || typeof q.oninput !== 'function') return;
    if ((window.data?.produk?.length || 0) < 200) return;
    const asli = q.oninput;
    q.oninput = debounce(ev => asli.call(q, ev), 120);
    terpasang.add(q);
  }

  addEventListener('DOMContentLoaded', () => {
    const v = document.querySelector('#view, main');
    if (v) new MutationObserver(pasangDebounce).observe(v, { childList: true, subtree: true });
    pasangDebounce();
  });
})();
