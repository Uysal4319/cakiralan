import test from 'node:test'; import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite'; import { Depo } from '../lib/depo.mjs';
const kur = () => { const pg = new PGlite(); return Depo(async (m, v) => (await pg.query(m, v)).rows, { kod: 'koyum' }); };
const kay = (tar, x = {}) => JSON.stringify({ gun: 80, t: .5, tar: Object.fromEntries(tar.map(i => [i, { o: 'ben', st: 'ekili', c: 'nohut', g: .3, ...x }])) });
const hata = (p, kod, m) => assert.rejects(p, e => (assert.equal(e.kod, kod), assert.equal(e.message, m), true));
test('köy ilk istekte kurulur, bilinmeyen kod reddedilir', async () => { const d = kur(); const k = await d.oku('koyum'); assert.equal(k.gunSn, 180); assert.deepEqual(k.oyn, []); await hata(d.oku('baska'), 404, 'koy_yok'); await hata(d.yap({ is: 'katil', koy: 'baska', ad: 'a', ev: 141, tar: [1] }), 404, 'koy_yok'); });
test('aynı ev ve aynı tarla iki kişiye gitmez, yarım kayıt kalmaz', async () => {
  const d = kur(); const a = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Ali', ev: 141, tar: [1, 2] });
  await hata(d.yap({ is: 'katil', koy: 'koyum', ad: 'B', ev: 141, tar: [3] }), 409, 'ev_dolu');
  await hata(d.yap({ is: 'katil', koy: 'koyum', ad: 'B', ev: 143, tar: [3, 2] }), 409, 'tarla_dolu');
  const k = await d.oku('koyum'); assert.equal(k.oyn.length, 1); assert.deepEqual(k.tar, { 1: a.id, 2: a.id });
});
test('aynı anda gelen iki kişiden yalnız biri evi alır', async () => { const d = kur(); await d.oku('koyum'); const r = await Promise.allSettled(['A', 'B'].map((ad, n) => d.yap({ is: 'katil', koy: 'koyum', ad, ev: 141, tar: [n + 1] }))); assert.equal(r.filter(x => x.status == 'fulfilled').length, 1); });
test('kayıt, sıra numarası, görünüm ve bırakılan tarla', async () => {
  const d = kur(); const a = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Ali', ev: 141, tar: [1, 2] }), b = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Can', ev: 143, tar: [3] }); const A = { koy: 'koyum', id: a.id, anahtar: a.anahtar };
  const r = await d.yap({ is: 'kayit', ...A, rev: 0, son: 'x', s: kay([1, 3]) }); assert.equal(r.rev, 1);
  assert.deepEqual(r.koy.tar, { 1: a.id, 3: b.id }, 'başkasının tarlası alınamaz, 2 boşa çıkar');
  assert.deepEqual(r.koy.oyn[0].g[1], { st: 'ekili', c: 'nohut', g: .3, gun: 80.5 });
  await assert.rejects(d.yap({ is: 'kayit', ...A, rev: 0, s: kay([1]) }), e => e.kod == 409 && e.ek.rev == 1 && e.ek.son == 'x');
  const g = await d.yap({ is: 'giris', ...A }); assert.equal(g.s, kay([1, 3]));
  await hata(d.yap({ is: 'kayit', ...A, anahtar: 'yanlis', rev: 1, s: kay([1]) }), 401, 'giris_yok');
  await hata(d.yap({ is: 'giris', ...A, id: b.id }), 401, 'giris_yok');
});
test('tarla alma ve köyden ayrılma', async () => {
  const d = kur(); const a = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Ali', ev: 141, tar: [1] }), b = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Can', ev: 143, tar: [3] }); const A = { koy: 'koyum', id: a.id, anahtar: a.anahtar }, B = { koy: 'koyum', id: b.id, anahtar: b.anahtar };
  await d.yap({ is: 'tarla', ...A, i: 9 }); await d.yap({ is: 'tarla', ...A, i: 9 }); await hata(d.yap({ is: 'tarla', ...B, i: 9 }), 409, 'tarla_dolu');
  await d.yap({ is: 'ayril', ...A }); const k = await d.oku('koyum'); assert.deepEqual(k.tar, { 3: b.id }); await d.yap({ is: 'tarla', ...B, i: 9 });
});
test('bozuk veri reddedilir', async () => { const d = kur(); for (const x of [{ ev: 85 }, { ev: 1e9 }, { ev: '141' }, { tar: [] }, { tar: [1, 2, 3, 4, 5, 6] }, { tar: [99999] }, { ad: ' ' }]) await assert.rejects(d.yap({ is: 'katil', koy: 'koyum', ad: 'A', ev: 141, tar: [1], ...x }), e => e.kod == 400); assert.throws(() => d.yap({ is: 'constructor' })); });
