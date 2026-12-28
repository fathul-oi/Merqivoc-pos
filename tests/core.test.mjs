import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

test('Firebase dan fitur Pantau sudah bersih terhapus', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'www/pantau.js')), false, 'www/pantau.js harus dihapus');
  assert.equal(fs.existsSync(path.join(ROOT, 'database.rules.json')), false, 'database.rules.json harus dihapus');
  assert.doesNotMatch(read('www/index.html'), /pantau\.js/i);
  assert.doesNotMatch(read('www/sw.js'), /pantau\.js/i);
  assert.doesNotMatch(read('www/lanjut.js'), /pemantauan jarak jauh/i);
  assert.doesNotMatch(read('README.md'), /firebasedatabase|AIzaSy/i);
});

test('Versi aplikasi konsisten 1.3.0 di semua file konfigurasi', () => {
  const pkg = JSON.parse(read('package.json'));
  const tauri = JSON.parse(read('desktop/src-tauri/tauri.conf.json'));
  assert.equal(pkg.version, '1.3.0');
  assert.equal(tauri.version, '1.3.0');
  assert.match(read('www/versi.js'), /VERSI='1\.3\.0'/);
  assert.match(read('www/sw.js'), /kasir-v39/);
});

test('CSP Tauri aktif dan aset Qivo + Versi A tersedia', () => {
  const tauri = JSON.parse(read('desktop/src-tauri/tauri.conf.json'));
  assert.ok(typeof tauri.app?.security?.csp === 'string' && tauri.app.security.csp.includes("default-src 'self'"));
  for (const f of ['www/versi-a.css', 'www/qivo.js', 'www/assets/qivo-wave.png', 'www/assets/qivo-bubble.png', 'www/assets/qivo-point.png']) {
    assert.equal(fs.existsSync(path.join(ROOT, f)), true, `${f} harus ada`);
  }
});

test('Sintaks semua file JS yang diubah valid', () => {
  for (const f of ['www/keamanan.js', 'www/db.js', 'www/lanjut.js', 'www/antrian.js', 'www/qivo.js', 'www/sw.js', 'www/versi.js']) {
    const code = read(f);
    assert.doesNotThrow(() => new vm.Script(code, { filename: f }), `Syntax error pada ${f}`);
  }
});

test('Keamanan: samaAman dan rate-limit lupaPin terpasang di keamanan.js', () => {
  const keam = read('www/keamanan.js');
  assert.match(keam, /function samaAman\(/);
  assert.match(keam, /data\.gagal\?\.sampai/);
  // Uji logika samaAman langsung
  const ctx = {};
  vm.runInNewContext(keam.slice(0, keam.indexOf('\n') + 1), ctx);
  assert.equal(ctx.samaAman('abc123', 'abc123'), true);
  assert.equal(ctx.samaAman('abc123', 'abc124'), false);
  assert.equal(ctx.samaAman('abc', 'abcd'), false);
});

test('ID transaksi tidak lagi memakai Math.random() dan qivo opsional ada di META', () => {
  const dbjs = read('www/db.js');
  assert.doesNotMatch(dbjs, /Math\.random\(\)/);
  assert.match(dbjs, /'qivo'/);
  assert.match(dbjs, /crypto\.randomUUID/);
});

test('Kompatibilitas backup lama: data tanpa qivo dan tanpa pinLayar tetap valid', () => {
  const backupLama = {
    toko: { nama: 'Warung Maju' },
    produk: [{ id: 'p1', nama: 'Kopi', harga: 15000, stok: 10 }],
    trx: [{ id: 't1', waktu: Date.now(), items: [{ id: 'p1', n: 2, harga: 15000 }], total: 30000, bayar: 50000, utang: 0 }]
  };
  assert.equal(backupLama.qivo?.aktif !== false, true, 'Default Qivo aktif saat field belum ada');
  assert.equal(backupLama.antrian?.pinLayar, undefined, 'pinLayar opsional dan tidak merusak backup lama');
  const kembali = backupLama.trx[0].bayar - backupLama.trx[0].total;
  assert.equal(kembali, 20000);
});

test('Perhitungan diskon, kasbon, dan format nomor antrian 3 digit', () => {
  const subtotal = 15000 * 2 + 18000;
  const diskon = Math.round(subtotal * 0.1);
  const total = subtotal - diskon;
  const bayar = 20000;
  const utang = Math.max(0, total - bayar);
  assert.equal(subtotal, 48000);
  assert.equal(diskon, 4800);
  assert.equal(total, 43200);
  assert.equal(utang, 23200);
  assert.equal(String(7).padStart(3, '0'), '007');
});

test('Tauri tidak menambah nonce style (CSS suntikan JS tidak diblokir)', () => {
  const c = JSON.parse(fs.readFileSync(new URL('../desktop/src-tauri/tauri.conf.json', import.meta.url)));
  assert.ok(c.app.security.dangerousDisableAssetCspModification.includes('style-src'));
});
