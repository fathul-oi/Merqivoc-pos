import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Tahap C: hargaGrosir menghitung tingkat jumlah minimal dengan tepat', () => {
  const ctx = { window: {}, document: { querySelector: () => null }, addEventListener: () => {}, MutationObserver: class { observe() {} } };
  vm.runInNewContext(read('www/grosir.js'), ctx);
  const p = { id: 'p1', nama: 'Kopi Sachet', harga: 5000, grosir: [{ min: 50, harga: 4000 }, { min: 10, harga: 4500 }] };
  assert.equal(ctx.window.hargaGrosir(p, 1), 5000);
  assert.equal(ctx.window.hargaGrosir(p, 9), 5000);
  assert.equal(ctx.window.hargaGrosir(p, 10), 4500);
  assert.equal(ctx.window.hargaGrosir(p, 49), 4500);
  assert.equal(ctx.window.hargaGrosir(p, 50), 4000);
  // Kompatibilitas produk lama tanpa field grosir
  assert.equal(ctx.window.hargaGrosir({ id: 'p2', harga: 12000 }, 20), 12000);
});

test('Tahap C: ringkasLaporanPDF menghitung omzet, laba kotor, metode bayar, dan produk terlaris', () => {
  const ctx = { window: {}, document: { querySelector: () => null, head: { insertAdjacentHTML: () => {} } }, addEventListener: () => {}, MutationObserver: class { observe() {} } };
  vm.runInNewContext(read('www/laporan-pdf.js'), ctx);
  const produk = [
    { id: 'a', nama: 'Kopi Susu', beli: 8000 },
    { id: 'b', nama: 'Roti Bakar', beli: 10000 }
  ];
  const trx = [
    { total: 30000, utang: 0, metode: 'Tunai', items: [{ id: 'a', n: 2 }] },
    { total: 20000, utang: 0, metode: 'QRIS', items: [{ id: 'b', n: 1 }] },
    { total: 15000, utang: 10000, metode: 'Tunai', items: [{ id: 'a', n: 1 }] },
    { total: 99000, utang: 0, batal: true, items: [{ id: 'b', n: 5 }] }
  ];
  const r = ctx.window.ringkasLaporanPDF(trx, produk);
  assert.equal(r.jumlahTrx, 3);
  assert.equal(r.omzet, 65000);
  assert.equal(r.modal, 34000);
  assert.equal(r.labaKotor, 31000);
  assert.equal(r.terjual, 4);
  assert.equal(r.kasbon, 10000);
  assert.equal(r.metode.Tunai, 35000);
  assert.equal(r.metode.QRIS, 20000);
  assert.equal(r.metode.Kasbon, 10000);
  assert.equal(r.topProduk[0].nama, 'Kopi Susu');
  assert.equal(r.topProduk[0].qty, 3);
});

test('Tahap C: file grosir.js dan laporan-pdf.js terdaftar di index.html & sw.js', () => {
  for (const f of ['www/grosir.js', 'www/laporan-pdf.js']) {
    assert.doesNotThrow(() => new vm.Script(read(f), { filename: f }));
  }
  assert.match(read('www/index.html'), /grosir\.js/);
  assert.match(read('www/index.html'), /laporan-pdf\.js/);
  assert.match(read('www/sw.js'), /'grosir\.js'/);
  assert.match(read('www/sw.js'), /'laporan-pdf\.js'/);
});
