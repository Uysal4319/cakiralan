import test from 'node:test'; import assert from 'node:assert/strict';
import { PGlite } from '@electric-sql/pglite'; import { Depo } from '../lib/depo.mjs'; import { GoogleCoz } from '../lib/google.mjs';
let sira = 0;
// denemelerde köye yerleşen herkes önce kayıt olur
const kur = (yonetici = 0, pg = new PGlite(), googleCoz) => {
  const d = Depo(async (m, v) => (await pg.query(m, v)).rows, { kod: 'koyum', yonetici, googleCoz });
  return { oku: d.oku, ham: d.yap, yap: b => b?.is !== 'katil' || b.oturum ? d.yap(b) : (async () => { const { oturum } = await d.yap({ is: 'kayitol', koy: b.koy, kad: 'oyuncu' + ++sira, sifre: 'gizli123' }); return { ...await d.yap({ ...b, oturum }), oturum }; })() };
};
const kay = (tar, x = {}) => JSON.stringify({ gun: 80, t: .5, tar: Object.fromEntries(tar.map(i => [i, { o: 'ben', st: 'ekili', c: 'nohut', g: .3, ...x }])) });
const [EV2, EV3, EV4, EV5] = [143, 144, 145, 146];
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
  const d = kur(); const a = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Ali', ev: 141, tar: [1, 2] }), b = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Can', ev: 143, tar: [3] }); const A = { koy: 'koyum', oturum: a.oturum };
  const r = await d.yap({ is: 'kayit', ...A, rev: 0, son: 'x', s: kay([1, 3]) }); assert.equal(r.rev, 1);
  assert.deepEqual(r.koy.tar, { 1: a.id, 3: b.id }, 'başkasının tarlası alınamaz, 2 boşa çıkar');
  assert.deepEqual(r.koy.oyn[0].g[1], { st: 'ekili', c: 'nohut', g: .3, gun: 80.5 });
  await assert.rejects(d.yap({ is: 'kayit', ...A, rev: 0, s: kay([1]) }), e => e.kod == 409 && e.ek.rev == 1 && e.ek.son == 'x');
  const g = await d.yap({ is: 'giris', ...A }); assert.equal(g.s, kay([1, 3]));
  await hata(d.yap({ is: 'kayit', ...A, oturum: 'yanlis', rev: 1, s: kay([1]) }), 401, 'giris_yok');
  assert.equal((await d.yap({ is: 'giris', ...A, id: b.id })).id, a.id, 'oturum varken numara sayılmaz');
});
test('tarla alma ve köyden ayrılma', async () => {
  const d = kur(); const a = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Ali', ev: 141, tar: [1] }), b = await d.yap({ is: 'katil', koy: 'koyum', ad: 'Can', ev: 143, tar: [3] }); const A = { koy: 'koyum', oturum: a.oturum }, B = { koy: 'koyum', oturum: b.oturum };
  await d.yap({ is: 'tarla', ...A, i: 9 }); await d.yap({ is: 'tarla', ...A, i: 9 }); await hata(d.yap({ is: 'tarla', ...B, i: 9 }), 409, 'tarla_dolu');
  await d.yap({ is: 'ayril', ...A }); const k = await d.oku('koyum'); assert.deepEqual(k.tar, { 3: b.id }); await d.yap({ is: 'tarla', ...B, i: 9 });
});
test('bozuk veri reddedilir', async () => { const d = kur(); for (const x of [{ ev: 85 }, { ev: 1e9 }, { ev: '141' }, { tar: [] }, { tar: [1, 2, 3, 4, 5, 6] }, { tar: [99999] }, { ad: ' ' }]) await assert.rejects(d.yap({ is: 'katil', koy: 'koyum', ad: 'A', ev: 141, tar: [1], ...x }), e => e.kod == 400); assert.throws(() => d.yap({ is: 'constructor' })); });
const ESKI = [
  `create table if not exists koy (kod text primary key, t0 timestamptz not null default now(), gun0 real not null default 69, gun_sn int not null default 180)`,
  `create table if not exists oyuncu (id serial primary key, koy text not null references koy(kod), ad text not null, ev int not null,
    anahtar text not null, s text, rev int not null default 0, son text, gorunum jsonb not null default '{}', katildi timestamptz not null default now(),
    gor timestamptz not null default now(), constraint oyuncu_ev unique (koy, ev))`,
  `create table if not exists tarla (koy text not null, i int not null, oyuncu int not null references oyuncu(id) on delete cascade, constraint tarla_tek primary key (koy, i))`,
  `create index if not exists tarla_oyuncu on tarla (oyuncu)`,
];

const gir = async (d, ad, ev, tar) => { const r = await d.yap({ is: 'katil', koy: 'koyum', ad, ev, tar }); return { ...r, y: (is, x = {}) => d.yap({ is, oturum: r.oturum, ...x }) }; };
test('eski veritabanı kayıp olmadan yenilenir, yöneticinin adları ortak haritaya geçer', async () => {
  const pg = new PGlite(); for (const m of ESKI) await pg.query(m);
  await pg.query(`insert into koy (kod) values ('koyum')`); const { createHash } = await import('node:crypto');
  await pg.query(`insert into oyuncu (koy, ad, ev, anahtar, s, rev) values ('koyum','Ali',141,$1,$2,3)`, [createHash('sha256').update('gizli').digest('hex'), JSON.stringify({ gun: 80, t: 0, tar: { 1: { o: 'ben', st: 'bos' } }, mevki: [{ x: 10.4, z: -5, ad: 'Kuzluk' }], evAd: { 200: 'Bakkal' }, degil: { 210: 1 } })]);
  await pg.query(`insert into tarla values ('koyum',1,1)`);
  const d = kur(1, pg), k = await d.oku('koyum');
  assert.deepEqual(k.harita, { mevki: [{ x: 10, z: -5, ad: 'Kuzluk' }], evAd: { 200: 'Bakkal' }, degil: { 210: 1 }, v: 1 }); assert.equal(k.yon, 1); assert.deepEqual(k.tar, { 1: 1 });
  assert.equal((await d.yap({ is: 'giris', koy: 'koyum', id: 1, anahtar: 'gizli' })).rev, 3);
});
test('yalnız yönetici yönetir', async () => {
  const d = kur(1), a = await gir(d, 'Ali', 141, [1]), b = await gir(d, 'Can', EV2, [2]);
  for (const x of [{ ne: 'cikar', kim: a.id }, { ne: 'harita', harita: {} }, { ne: 'davet' }, { ne: 'hiz', deger: 60 }, { ne: 'giris', deger: 'kapali' }, { ne: 'onay', kim: b.id }]) await hata(b.y('yonet', x), 403, 'yonetici_degil');
  await hata(a.y('ayril'), 403, 'yonetici_ayrilmaz'); await hata(a.y('yonet', { ne: 'cikar', kim: a.id }), 400, 'kendin'); await hata(a.y('yonet', { ne: 'constructor' }), 400, 'is_yok');
  const h = await a.y('yonet', { ne: 'harita', v: 0, harita: { mevki: [{ x: 1, z: 2, ad: ' Dere\u202e ' }, { x: 'a', z: 1, ad: 'x' }], evAd: { 5: 'Fırın', yok: 'x', 99999: 'y' }, degil: { 200: 1 } } });
  assert.deepEqual(h.koy.harita, { mevki: [{ x: 1, z: 2, ad: 'Dere' }], evAd: { 5: 'Fırın' }, degil: { 200: 1 }, v: 1 }); await hata(a.y('yonet', { ne: 'harita', v: 0, harita: {} }), 409, 'harita_eski');
  await a.y('yonet', { ne: 'cikar', kim: b.id }); await hata(b.y('bak').then(r => { if (!r.gelen) throw Object.assign(Error('oyuncu_yok'), { kod: 401 }); }), 401, 'oyuncu_yok'); assert.deepEqual((await d.oku('koyum')).tar, { 1: a.id });
  const y0 = kur(), z = await gir(y0, 'Z', 141, [1]); await hata(z.y('yonet', { ne: 'davet' }), 403, 'yonetici_degil');
});
test('onay, kapalı köy, davet yenileme, hız', async () => {
  const d = kur(1), a = await gir(d, 'Ali', 141, [1]); await a.y('yonet', { ne: 'giris', deger: 'onay' });
  const b = await gir(d, 'Can', EV2, [2]); assert.equal(b.bekliyor, true); await hata(b.y('kayit', { rev: 0, s: kay([2]) }), 403, 'onay_bekliyor'); await hata(b.y('sat', { mal: 'un', n: 1, fiyat: 1 }), 403, 'onay_bekliyor');
  await a.y('yonet', { ne: 'onay', kim: b.id }); await b.y('kayit', { rev: 0, s: kay([2]) });
  await a.y('yonet', { ne: 'giris', deger: 'kapali' }); await hata(gir(d, 'X', EV3, [3]), 403, 'koy_kapali'); await a.y('yonet', { ne: 'giris', deger: 'acik' });
  const k = (await a.y('yonet', { ne: 'davet' })).koy; assert.notEqual(k.davet, 'koyum'); await hata(d.oku('koyum'), 404, 'koy_yok'); await hata(gir(d, 'X', EV3, [3]), 404, 'koy_yok');
  assert.equal((await d.oku(k.davet)).no, k.no); assert.equal((await b.y('bak', { koy: 'koyum' })).koy.davet, k.davet);
  await d.yap({ is: 'katil', koy: k.davet, ad: 'Yeni', ev: EV3, tar: [3] });
  const g = v => v.gun0 + (v.simdi - v.t0) / 1000 / v.gunSn, h = (await a.y('yonet', { ne: 'hiz', deger: 60 })).koy; assert.equal(h.gunSn, 60); assert.ok(Math.abs(g(h) - g(k)) < .1); await hata(a.y('yonet', { ne: 'hiz', deger: 1 }), 400, 'is_yok');
});
test('alışveriş iki tarafa bir kez işlenir', async () => {
  const d = kur(1), a = await gir(d, 'Ali', 141, [1]), b = await gir(d, 'Can', EV2, [2]), c = await gir(d, 'Naz', EV3, [3]);
  const r = await a.y('sat', { mal: 'bal', n: 5, fiyat: 900 }); assert.deepEqual(r.gelen.map(h => [h.tip, h.n]), [['ilan', -5]]); const il = r.koy.ilan[0].id;
  await hata(a.y('satinal', { ilan: il }), 409, 'ilan_yok');
  const s = await Promise.allSettled([b, c].map(p => p.y('satinal', { ilan: il }))); assert.equal(s.filter(x => x.status == 'fulfilled').length, 1);
  const al = s.find(x => x.status == 'fulfilled').value.gelen; assert.deepEqual([al[0].tip, al[0].kim, al[0].n, al[0].para], ['aldin', 'Ali', 5, -900]);
  let g = (await a.y('bak')).gelen; assert.equal(g.length, 2); assert.equal(g[1].para, 900); assert.equal(g[1].n, undefined);
  const v = await a.y('kayit', { rev: 0, s: JSON.stringify({ ...JSON.parse(kay([1])), hl: g.map(h => h.id) }) }); assert.deepEqual(v.gelen, []); assert.equal(v.koy.oyn[0].h, 0);
  await hata(b.y('ilancek', { ilan: il }), 409, 'ilan_yok'); const t = await b.y('sat', { mal: 'un', n: 3, fiyat: 10 }); await hata(c.y('ilancek', { ilan: t.koy.ilan[0].id }), 409, 'ilan_yok'); const u = await b.y('ilancek', { ilan: t.koy.ilan[0].id }); assert.equal(u.gelen.at(-1).n, 3); assert.equal(u.koy.ilan.length, 0);
  for (const x of [{ mal: 'altin', n: 1, fiyat: 1 }, { mal: 'un', n: 0, fiyat: 1 }, { mal: 'un', n: -5, fiyat: 1 }, { mal: 'un', n: 1.5, fiyat: 1 }, { mal: 'un', n: 1, fiyat: -1 }]) await hata(b.y('sat', x), 400, 'ilan_olmaz');
  for (let i = 0; i < 6; i++) await b.y('sat', { mal: 'un', n: 1, fiyat: 1 }); await hata(b.y('sat', { mal: 'un', n: 1, fiyat: 1 }), 409, 'cok_ilan');
});
test('oyuncu köydeki adını değiştirir', async () => {
  const d = kur(1), a = await gir(d, 'Ali', 141, [1]), b = await gir(d, 'Can', EV2, [2]); const r = await a.y('ad', { ad: '  Seferoğulları ' }); assert.equal(r.ad, 'Seferoğulları'); assert.deepEqual(r.koy.oyn.map(o => o.ad), ['Seferoğulları', 'Can']);
  await hata(a.y('ad', { ad: ' ' }), 400, 'ad_bos'); await hata(d.yap({ is: 'ad', id: b.id, ad: 'x' }), 401, 'giris_yok');
});
test('imece', async () => {
  const d = kur(1), P = []; for (const [i, e] of [141, EV2, EV3, EV4, EV5].entries()) P.push(await gir(d, 'P' + i, e, [i + 1]));
  const r = await P[0].y('imece'); assert.equal(r.gelen[0].para, -2000); await hata(P[0].y('imece'), 409, 'imece_erken'); const m = r.koy.imece[0].id;
  await hata(P[0].y('yardim', { imece: m }), 409, 'imece_yok'); const y = await P[1].y('yardim', { imece: m }); assert.equal(y.gelen[0].itibar, 5); await hata(P[1].y('yardim', { imece: m }), 409, 'imece_yok');
  await P[2].y('yardim', { imece: m }); await P[3].y('yardim', { imece: m }); await hata(P[4].y('yardim', { imece: m }), 409, 'imece_yok');
  const g = (await P[0].y('bak')).gelen; assert.equal(g.filter(h => h.imece == 4).length, 3); assert.equal((await d.oku('koyum')).imece.length, 0);
});
test('kayıt, giriş, çıkış, şifre', async () => {
  const d = kur(), k = x => ({ is: 'kayitol', koy: 'koyum', sifre: 'gizli123', ...x });
  await hata(d.yap(k({ kad: 'ab' })), 400, 'ad_olmaz'); await hata(d.yap(k({ kad: 'a b c' })), 400, 'ad_olmaz'); await hata(d.yap(k({ kad: 'ali', sifre: '123' })), 400, 'sifre_kisa'); await hata(d.yap(k({ kad: 'ali', koy: 'yok-boyle' })), 404, 'koy_yok');
  const a = await d.yap(k({ kad: 'Işıl' })); assert.equal(a.oyuncu, null); assert.equal(a.ad, 'Işıl'); await hata(d.yap(k({ kad: 'ISIL' })), 409, 'ad_dolu');
  await hata(d.ham({ is: 'katil', koy: 'koyum', ad: 'x', ev: 141, tar: [1] }), 401, 'giris_yok'); await hata(d.ham({ is: 'kayit', oturum: a.oturum, rev: 0, s: kay([1]) }), 401, 'oyuncu_yok');
  const o = await d.yap({ is: 'katil', koy: 'koyum', oturum: a.oturum, ad: 'Işıl', ev: 141, tar: [1] }); await hata(d.yap({ is: 'katil', koy: 'koyum', oturum: a.oturum, ad: 'x', ev: EV2, tar: [2] }), 409, 'zaten_var');
  await d.yap({ is: 'kayit', oturum: a.oturum, rev: 0, s: kay([1]) });
  await hata(d.yap({ is: 'oturum', kad: 'ışıl', sifre: 'yanlis' }), 401, 'sifre_yanlis'); await hata(d.yap({ is: 'oturum', kad: 'olmayan', sifre: 'yanlis' }), 401, 'sifre_yanlis'); await hata(d.yap({ is: 'oturum', kad: 'ışıl' }), 401, 'sifre_yanlis');
  const b = await d.yap({ is: 'oturum', kad: ' isil ', sifre: 'gizli123' }); assert.equal(b.oyuncu, o.id); assert.equal((await d.yap({ is: 'giris', oturum: b.oturum })).rev, 1);
  await hata(d.yap({ is: 'sifre', oturum: b.oturum, eski: 'yok', yeni: 'yeni-sifre' }), 401, 'sifre_yanlis'); await d.yap({ is: 'sifre', oturum: b.oturum, eski: 'gizli123', yeni: 'yeni-sifre' });
  await hata(d.yap({ is: 'giris', oturum: a.oturum }), 401, 'giris_yok'); await d.yap({ is: 'giris', oturum: b.oturum }); await d.yap({ is: 'cikis', oturum: b.oturum }); await hata(d.yap({ is: 'giris', oturum: b.oturum }), 401, 'giris_yok');
  const v = await gir(d, 'Veli', EV2, [2]); await v.y('hesapsil', { oturum: v.oturum }); await hata(d.yap({ is: 'giris', oturum: v.oturum }), 401, 'giris_yok'); assert.deepEqual((await d.oku('koyum')).tar, { 1: o.id });
  const g = JSON.stringify(await d.oku('koyum')); assert.ok(!/gizli|oturum|hesap|Işıl_|ad_k/.test(g));
});
test('şifre denemesi sınırlıdır, aynı anda da aşılamaz', async () => {
  const d = kur(); await d.yap({ is: 'kayitol', koy: 'koyum', kad: 'hedef', sifre: 'gizli123' });
  const r = await Promise.allSettled(Array.from({ length: 15 }, () => d.yap({ is: 'oturum', kad: 'hedef', sifre: 'x' }))); assert.equal(r.filter(x => x.reason.message == 'sifre_yanlis').length, 10);
  await hata(d.yap({ is: 'oturum', kad: 'hedef', sifre: 'gizli123' }), 429, 'cok_deneme');
});
test('eski girişli çiftlik hesaba bağlanır, yöneticilik ve kayıt kalır', async () => {
  const pg = new PGlite(); for (const m of ESKI) await pg.query(m); const { createHash } = await import('node:crypto');
  await pg.query(`insert into koy (kod) values ('koyum')`); await pg.query(`insert into oyuncu (koy, ad, ev, anahtar, s, rev) values ('koyum','Ali',141,$1,$2,3)`, [createHash('sha256').update('gizli').digest('hex'), kay([1])]); await pg.query(`insert into tarla values ('koyum',1,1)`);
  const d = kur(1, pg), E = { id: 1, anahtar: 'gizli' }; assert.equal((await d.yap({ is: 'giris', ...E })).rev, 3); await hata(d.yap({ is: 'kayitol', id: 1, anahtar: 'yanlis', kad: 'ali', sifre: 'gizli123' }), 401, 'giris_yok');
  const a = await d.yap({ is: 'kayitol', ...E, kad: 'ali', sifre: 'gizli123' }); assert.equal(a.oyuncu, 1); const g = await d.yap({ is: 'giris', oturum: a.oturum }); assert.equal(g.rev, 3); assert.equal(g.s, kay([1])); await hata(d.yap({ is: 'giris', ...E }), 401, 'giris_yok');
  const b = await gir(d, 'Can', EV2, [2]), L = (await d.yap({ is: 'yonet', ne: 'hesaplar', oturum: a.oturum })).hesaplar; assert.equal(L.length, 2); assert.ok(!JSON.stringify(L).includes(':"' + a.oturum)); assert.equal(L[1].ad, 'ali'); await hata(b.y('yonet', { ne: 'hesaplar' }), 403, 'yonetici_degil'); await hata(b.y('yonet', { ne: 'sifre', hesap: L[1].id }), 403, 'yonetici_degil');
  const s = await d.yap({ is: 'yonet', ne: 'sifre', hesap: L[0].id, oturum: a.oturum }); await hata(b.y('giris'), 401, 'giris_yok'); const c = await d.yap({ is: 'oturum', kad: L[0].ad, sifre: s.yeniSifre }); assert.equal(c.oyuncu, b.id);
  await d.yap({ is: 'yonet', ne: 'cikar', kim: b.id, oturum: a.oturum }); assert.equal((await d.yap({ is: 'katil', koy: 'koyum', oturum: c.oturum, ad: 'Can', ev: EV2, tar: [2] })).bekliyor, true, 'çıkarılan yeniden gelirse sorulur');
});
test('Google hesabı', async () => {
  const { generateKeyPairSync, sign } = await import('node:crypto'), { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 }), kotu = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey;
  const simdi = Math.floor(Date.now() / 1000), b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const jeton = (x = {}, a = privateKey, bas = {}) => { const m = b64({ alg: 'RS256', kid: 'k1', ...bas }) + '.' + b64({ iss: 'https://accounts.google.com', aud: 'istemci', sub: '42', name: 'Ayşe', iat: simdi, exp: simdi + 3600, ...x }); return m + '.' + sign('RSA-SHA256', Buffer.from(m), a).toString('base64url'); };
  const coz = GoogleCoz('istemci', async () => ({ keys: [{ ...publicKey.export({ format: 'jwk' }), kid: 'k1' }] })), d = kur(0, new PGlite(), coz), g = (j, x) => d.yap({ is: 'google', koy: 'koyum', jeton: j, ...x });
  for (const j of [jeton({ aud: 'baska' }), jeton({ exp: simdi - 100 }), jeton({ iss: 'kotu' }), jeton({}, kotu), jeton({}, privateKey, { alg: 'none' }), jeton({}, privateKey, { kid: 'yok' }), 'x.y.z', '', null, jeton().slice(0, -8) + 'AAAAAAAA']) await hata(g(j), 401, 'google_olmadi');
  assert.equal(await GoogleCoz(undefined)(jeton()), null);
  const a = await g(jeton()); assert.equal(a.ad, 'Ayşe'); assert.equal(a.google, true); const o = await d.yap({ is: 'katil', koy: 'koyum', oturum: a.oturum, ad: 'Ayşe', ev: 141, tar: [1] }); assert.equal((await g(jeton())).oyuncu, o.id);
  const b = await d.yap({ is: 'kayitol', koy: 'koyum', kad: 'veli', sifre: 'gizli123' }); await hata(g(jeton(), { oturum: b.oturum }), 409, 'google_dolu'); await g(jeton({ sub: '43' }), { oturum: b.oturum }); assert.equal((await g(jeton({ sub: '43' }))).ad, 'veli');
  await hata(d.yap({ is: 'google', jeton: jeton({ sub: '44' }) }), 404, 'koy_yok');
});
