// Asisten Qivo: maskot panduan awal & pencari fitur 100% offline (bisa dimatikan di Pengaturan)
(() => {
  const FITUR = [
    { judul: 'Mulai transaksi di Kasir', kata: 'kasir jual transaksi bayar keranjang tunai qris', tab: 'kasir', sel: 'nav [data-t="kasir"]', info: 'Ketuk produk, lalu tekan Bayar.' },
    { judul: 'Antrian & Layar Toko', kata: 'antrian antri layar tv wifi bluetooth panggil nomor', tab: 'antrian', sel: '#qpair', info: 'Panggil nomor & sambungkan ke layar pelanggan via Wi-Fi / Bluetooth Terkunci.' },
    { judul: 'Tambah / edit Produk', kata: 'produk barang harga stok foto kategori diskon', tab: 'produk', sel: 'nav [data-t="produk"]', info: 'Kelola daftar menu, stok, dan harga jual.' },
    { judul: 'Catat & lunasi Kasbon', kata: 'kasbon hutang piutang pelanggan belum lunas riwayat', tab: 'riwayat', sel: 'nav [data-t="riwayat"]', info: 'Buka Riwayat untuk cek transaksi kasbon & pelunasan.' },
    { judul: 'Lihat Laporan & Laba', kata: 'laporan omzet penjualan untung laba grafik', tab: 'laporan', sel: 'nav [data-t="laporan"]', info: 'Pantau omzet harian, transaksi, dan keuntungan kotor.' },
    { judul: 'Cetak struk / Printer', kata: 'struk cetak print bluetooth printer thermal', tab: 'atur', sel: '[data-k="perangkat"]', info: 'Atur printer Bluetooth dan lakukan tes cetak struk.' },
    { judul: 'Backup & Restore data', kata: 'backup cadangan restore pulihkan data offline', tab: 'atur', sel: '[data-k="data"]', info: 'Simpan cadangan data rutin ke perangkat Anda.' },
    { judul: 'Atur PIN & Keamanan', kata: 'pin kunci keamanan lupa pemulihan password', tab: 'atur', sel: '[data-k="keamanan"]', info: 'Aktifkan PIN pemilik & kode pemulihan darurat.' },
    { judul: 'Matikan / Ulangi Qivo', kata: 'qivo maskot tour panduan bantuan matikan nonaktif', tab: 'atur', sel: '[data-k="qivo"]', info: 'Atur tampilan gelembung Qivo di Pengaturan.' }
  ];

  const TOUR = [
    { judul: 'Halo! Aku Qivo', teks: 'Aku bantu kamu cepat paham Merqivoc Cashier — 100% offline tanpa ribet. Yuk lihat 3 menu utama!', sel: 'nav [data-t="beranda"]', img: 'assets/qivo-wave.png' },
    { judul: 'Kasir Cepat', teks: 'Ketuk Kasir untuk pilih menu, scan barcode, dan terima pembayaran tunai, QRIS, atau kasbon.', sel: 'nav [data-t="kasir"]', img: 'assets/qivo-point.png' },
    { judul: 'Antrian & Layar Toko', teks: 'Di sini kamu bisa panggil nomor dan sambungkan ke TV/tablet toko pakai Wi-Fi Lokal atau Bluetooth Terkunci.', sel: 'nav [data-t="antrian"]', img: 'assets/qivo-point.png' },
    { judul: 'Butuh bantuan kapan saja?', teks: 'Ketuk gelembung kecilku di pojok bawah untuk cari fitur. Bisa dimatikan kapan saja di Pengaturan → Asisten Qivo.', sel: '#qivo-fab', img: 'assets/qivo-wave.png' }
  ];

  const aktif = () => (window.data?.qivo?.aktif !== false);
  const tersembunyi = () => !!document.querySelector('#kunci, #layar, #qpair-modal, #qivo-tour, #qivo-sheet');

  function sorot(sel) {
    document.querySelectorAll('.qv-spotlight').forEach(e => e.classList.remove('qv-spotlight'));
    if (!sel) return;
    const el = document.querySelector(sel);
    if (!el) return;
    el.classList.add('qv-spotlight');
    el.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    setTimeout(() => el.classList.remove('qv-spotlight'), 2800);
  }

  function buatFab() {
    if (document.querySelector('#qivo-fab')) return document.querySelector('#qivo-fab');
    const b = document.createElement('button');
    b.id = 'qivo-fab';
    b.type = 'button';
    b.setAttribute('aria-label', 'Buka asisten Qivo');
    b.innerHTML = `<img src="assets/qivo-bubble.png" alt="Qivo"><span class="qv-badge" aria-hidden="true">?</span>`;
    b.onclick = bukaCari;
    document.body.append(b);
    return b;
  }

  function segar() {
    const fab = buatFab();
    fab.style.display = aktif() && !tersembunyi() ? '' : 'none';
  }

  function bukaCari() {
    document.querySelector('#qivo-sheet')?.remove();
    const wrap = document.createElement('div');
    wrap.id = 'qivo-sheet';
    wrap.innerHTML = `
      <div class="qv-card" role="dialog" aria-label="Cari fitur bersama Qivo">
        <div class="qv-point-wrap"><img class="qv-point-img" src="assets/qivo-point.png" alt="Qivo menunjuk kolom pencarian"></div>
        <div class="qv-search-pill">
          <div class="qv-icon" aria-hidden="true">Q</div>
          <input id="qv-q" type="search" placeholder="Ada yang ingin Anda cari?" autocomplete="off">
        </div>
        <div class="qv-chips">
          <button type="button" class="qv-chip" data-c="kasir">Kasir</button>
          <button type="button" class="qv-chip" data-c="layar">Layar antrian</button>
          <button type="button" class="qv-chip" data-c="struk">Cetak struk</button>
          <button type="button" class="qv-chip" data-c="kasbon">Kasbon</button>
          <button type="button" class="qv-chip" data-c="backup">Backup</button>
        </div>
        <div class="qv-list" id="qv-res"></div>
        <div class="row" style="justify-content:space-between;margin-top:8px">
          <button type="button" class="alt" id="qv-t">Ulangi Tour</button>
          <button type="button" class="alt" id="qv-x">Tutup</button>
        </div>
      </div>`;
    document.body.append(wrap);
    segar();

    const input = wrap.querySelector('#qv-q');
    const res = wrap.querySelector('#qv-res');
    const render = (q = '') => {
      const k = q.trim().toLowerCase();
      const hasil = !k ? FITUR.slice(0, 4) : FITUR.filter(f => (f.judul + ' ' + f.kata + ' ' + f.info).toLowerCase().includes(k));
      res.innerHTML = hasil.length
        ? hasil.map((f, i) => `<button type="button" data-i="${FITUR.indexOf(f)}"><div><b>${esc(f.judul)}</b><br><small style="opacity:.75">${esc(f.info)}</small></div><span>›</span></button>`).join('')
        : '<small>Belum ketemu. Coba kata: kasir, antrian, struk, kasbon, backup.</small>';
      res.querySelectorAll('button').forEach(btn => {
        btn.onclick = () => {
          const item = FITUR[+btn.dataset.i];
          wrap.remove();
          segar();
          if (typeof window.show === 'function') window.show(item.tab);
          setTimeout(() => sorot(item.sel), 120);
        };
      });
    };
    render('');
    input.oninput = () => render(input.value);
    wrap.querySelectorAll('[data-c]').forEach(ch => ch.onclick = () => { input.value = ch.dataset.c; render(input.value); });
    wrap.querySelector('#qv-x').onclick = () => { wrap.remove(); segar(); };
    wrap.querySelector('#qv-t').onclick = () => { wrap.remove(); mulaiTour(); };
    wrap.onclick = e => { if (e.target === wrap) { wrap.remove(); segar(); } };
    setTimeout(() => input.focus(), 80);
  }

  function mulaiTour(langkah = 0) {
    document.querySelector('#qivo-tour')?.remove();
    document.querySelectorAll('.qv-spotlight').forEach(e => e.classList.remove('qv-spotlight'));
    const item = TOUR[langkah];
    if (!item) {
      if (window.data) {
        data.qivo = { ...(data.qivo || {}), aktif: true, turSelesai: true };
        window.save?.().catch?.(() => {});
      }
      segar();
      return;
    }
    const target = item.sel ? document.querySelector(item.sel) : null;
    if (target) target.classList.add('qv-spotlight');

    const el = document.createElement('div');
    el.id = 'qivo-tour';
    el.innerHTML = `
      <div class="qv-tour-card" role="dialog" aria-label="Tour Qivo">
        <img src="${item.img}" alt="Qivo">
        <h2 style="margin:4px 0 6px">${esc(item.judul)}</h2>
        <p style="margin:0 0 16px;color:var(--mut)">${esc(item.teks)}</p>
        <small style="display:block;margin-bottom:10px;opacity:.7">Langkah ${langkah + 1} dari ${TOUR.length}</small>
        <div class="row" style="justify-content:center">
          <button type="button" class="alt" id="qt-skip">Lewati</button>
          <button type="button" id="qt-next" style="background:#E06D2B;color:#fff">${langkah === TOUR.length - 1 ? 'Mulai pakai' : 'Lanjut →'}</button>
        </div>
      </div>`;
    document.body.append(el);
    segar();

    const tutup = () => {
      el.remove();
      document.querySelectorAll('.qv-spotlight').forEach(e => e.classList.remove('qv-spotlight'));
    };
    el.querySelector('#qt-skip').onclick = () => {
      tutup();
      if (window.data) {
        data.qivo = { ...(data.qivo || {}), turSelesai: true };
        window.save?.().catch?.(() => {});
      }
      segar();
    };
    el.querySelector('#qt-next').onclick = () => {
      tutup();
      mulaiTour(langkah + 1);
    };
  }

  window.qivoSegar = segar;
  window.qivoMulaiTour = () => mulaiTour(0);
  window.qivoCari = bukaCari;

  // Pantau perubahan DOM agar Qivo otomatis sembunyi di layar PIN / Layar Antrian TV
  const obs = new MutationObserver(() => {
    if (document.querySelector('#qivo-fab')) segar();
  });
  addEventListener('DOMContentLoaded', () => {
    buatFab();
    segar();
    obs.observe(document.body, { childList: true });
    // Mulai tour otomatis sekali saja saat pertama kali buka (jika belum pernah selesai & bukan terkunci PIN)
    setTimeout(() => {
      if (window.data && aktif() && !data.qivo?.turSelesai && !tersembunyi()) {
        mulaiTour(0);
      }
    }, 900);
  });
})();
