// Tahap B: Pesan error ramah pemula (masalah + solusi) & pintasan keyboard desktop
(() => {
  const ATURAN = [
    [/gagal menyimpan|penyimpanan mungkin penuh|quota/i, 'Penyimpanan perangkat hampir penuh. Hapus foto produk yang tidak perlu atau buat backup lalu bersihkan transaksi lama.'],
    [/printer tidak tersambung|belum disandingkan/i, 'Printer Bluetooth belum tersambung. Nyalakan printer, pastikan sudah disandingkan di pengaturan Bluetooth HP, lalu coba cetak lagi.'],
    [/izin bluetooth ditolak/i, 'Izin Bluetooth belum diizinkan. Buka Pengaturan HP → Aplikasi → Merqivoc Cashier → Izin → aktifkan Bluetooth.'],
    [/nyalakan bluetooth dulu/i, 'Bluetooth masih mati. Nyalakan Bluetooth di perangkat Anda lalu ulangi langkah ini.'],
    [/tidak bisa memeriksa\. cek koneksi/i, 'Tidak dapat memeriksa pembaruan sekarang. Pastikan perangkat terhubung ke internet lalu coba lagi nanti (aplikasi tetap bisa dipakai offline).'],
    [/pembaca barcode belum termuat|pembuat qr belum termuat/i, 'Komponen kamera/QR belum siap. Muat ulang aplikasi sekali saat ada internet agar tersimpan di perangkat.'],
    [/file tidak disimpan/i, 'File gagal disimpan. Pastikan ruang penyimpanan cukup dan pilih folder tujuan yang bisa ditulis.'],
    [/gagal memeriksa pin/i, 'PIN gagal diperiksa karena gangguan penyimpanan sementara. Tutup lalu buka kembali aplikasi.']
  ];

  function terjemahkanPesan(teks) {
    if (typeof teks !== 'string' || !teks) return teks;
    for (const [re, solusi] of ATURAN) {
      if (re.test(teks)) return solusi;
    }
    return teks;
  }

  window.pesanRamah = terjemahkanPesan;

  // Bungkus fungsi say() global agar pesan teknis otomatis diubah menjadi ramah pemula
  addEventListener('DOMContentLoaded', () => {
    if (typeof window.say === 'function') {
      const sayAsli = window.say;
      window.say = msg => sayAsli(terjemahkanPesan(msg));
    }
    const statusEl = document.querySelector('#msg, .msg, [role="alert"]');
    if (statusEl) {
      statusEl.setAttribute('aria-live', 'polite');
      statusEl.setAttribute('role', 'status');
    }
  });

  // Navigasi keyboard desktop: Esc tutup popup, Ctrl+K / '/' buka pencari fitur Qivo
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const modal = document.querySelector('#qivo-sheet, #qivo-tour, #qpair-modal');
      if (modal) {
        modal.remove();
        document.querySelectorAll('.qv-spotlight').forEach(el => el.classList.remove('qv-spotlight'));
        window.qivoSegar?.();
        e.preventDefault();
      }
      return;
    }
    const dalamInput = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '');
    if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !dalamInput)) {
      if (typeof window.qivoCari === 'function' && !document.querySelector('#kunci, #layar')) {
        e.preventDefault();
        window.qivoCari();
      }
    }
  });
})();
