import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Tahap B: perf.js cepat untuk 3.000 produk', () => {
  const code = read('www/perf.js');
  const ctx = {
    window: {},
    document: { querySelector: () => null },
    addEventListener: () => {},
    MutationObserver: class { observe() {} },
    setTimeout,
    clearTimeout
  };
  vm.runInNewContext(code, ctx);
  const daftar = Array.from({ length: 3000 }, (_, i) => ({
    id: 'p' + i,
    nama: i === 2500 ? 'Matcha Latte Spesial' : 'Produk Toko ' + i,
    kode: 'BRG' + i,
    kat: i % 2 === 0 ? 'Minuman' : 'Makanan'
  }));
  const t0 = Date.now();
  const hasil = ctx.window.cariProdukCepat(daftar, 'matcha', 'Minuman', 50);
  const dur = Date.now() - t0;
  assert.equal(hasil.length, 1);
  assert.equal(hasil[0].id, 'p2500');
  assert.ok(dur < 100, `Pencarian terlalu lambat: ${dur}ms`);
});

test('Tahap B: pesan.js menerjemahkan pesan error teknis ke panduan ramah pemula', () => {
  const code = read('www/pesan.js');
  const ctx = {
    window: {},
    document: { addEventListener: () => {}, querySelector: () => null },
    addEventListener: () => {}
  };
  vm.runInNewContext(code, ctx);
  const err1 = ctx.window.pesanRamah('Gagal menyimpan. Penyimpanan mungkin penuh.');
  const err2 = ctx.window.pesanRamah('Printer tidak tersambung. Pastikan menyala dan sudah disandingkan.');
  const ok = ctx.window.pesanRamah('Transaksi selesai.');
  assert.match(err1, /Hapus foto produk|backup/i);
  assert.match(err2, /Nyalakan printer/i);
  assert.equal(ok, 'Transaksi selesai.');
});

test('Tahap B: Panduan mencakup Asisten Qivo & Layar Antrian Toko tanpa Firebase', () => {
  const lan = read('www/lanjut.js');
  assert.match(lan, /Asisten Qivo/);
  assert.match(lan, /Wi-Fi Lokal/);
  assert.match(lan, /Bluetooth Terkunci/);
  assert.doesNotMatch(lan, /firebase|pemantauan jarak jauh/i);
});

test('Tahap B: sintaks pesan.js dan perf.js valid & tercantum di sw.js + index.html', () => {
  for (const f of ['www/pesan.js', 'www/perf.js']) {
    assert.doesNotThrow(() => new vm.Script(read(f), { filename: f }));
  }
  assert.match(read('www/index.html'), /pesan\.js/);
  assert.match(read('www/index.html'), /perf\.js/);
  assert.match(read('www/sw.js'), /'pesan\.js'/);
  assert.match(read('www/sw.js'), /'perf\.js'/);
});
