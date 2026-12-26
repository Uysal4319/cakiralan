// Ortak köyün kuralları ve veritabanı işleri. q(sql, değerler) -> satırlar
import { createHash, randomInt } from 'node:crypto';
import { readFileSync } from 'node:fs';
const SINIR = JSON.parse(readFileSync(new URL('./sinir.json', import.meta.url), 'utf8'));
const EVLER = new Set(SINIR.ev), MAL = new Set(SINIR.mal);

// Hepsi yeniden çalıştırılabilir: eksik tablo ya da sütun görülünce baştan sona uygulanır
export const SEMA = [
  `create table if not exists koy (kod text primary key, t0 timestamptz not null default now(), gun0 float8 not null default 69, gun_sn int not null default 180)`,
  `alter table koy alter column gun0 type float8`,
  `alter table koy add column if not exists no serial`,
  `alter table koy add column if not exists davet text`,
  `alter table koy add column if not exists giris text not null default 'acik'`,
  `alter table koy add column if not exists harita jsonb`,
  `create unique index if not exists koy_davet on koy (coalesce(davet, kod))`,
  `create table if not exists oyuncu (id serial primary key, koy text not null references koy(kod), ad text not null, ev int not null,
    anahtar text not null, s text, rev int not null default 0, son text, gorunum jsonb not null default '{}', katildi timestamptz not null default now(),
    gor timestamptz not null default now(), constraint oyuncu_ev unique (koy, ev))`,
  `alter table oyuncu add column if not exists bekliyor boolean not null default false`,
  `create table if not exists tarla (koy text not null, i int not null, oyuncu int not null references oyuncu(id) on delete cascade, constraint tarla_tek primary key (koy, i))`,
  `create index if not exists tarla_oyuncu on tarla (oyuncu)`,
  // ilan: satıştaki mal. Satılınca ya da geri çekilince satır silinir
  `create table if not exists ilan (id serial primary key, koy text not null, oyuncu int not null references oyuncu(id) on delete cascade, mal text not null, n int not null, fiyat int not null, t timestamptz not null default now())`,
  `create index if not exists ilan_koy on ilan (koy)`,
  // imece çağrısı bir gün açık kalır, en çok 3 kişi gelir
  `create table if not exists imece (id serial primary key, koy text not null, oyuncu int not null references oyuncu(id) on delete cascade, t timestamptz not null default now(), gelen int[] not null default '{}', kapali boolean not null default false)`,
  `create index if not exists imece_koy on imece (koy, t)`,
  // hareket: oyuncunun kaydına işlenecek para ve mal. Oyun, işlediğini kaydıyla birlikte bildirir, satır ancak o zaman silinir
  `create table if not exists hareket (id serial primary key, oyuncu int not null references oyuncu(id) on delete cascade, d jsonb not null)`,
  `create index if not exists hareket_oyuncu on hareket (oyuncu)`,
];

export class Hata extends Error { constructor(kod, neden, ek) { super(neden); this.kod = kod; this.ek = ek; } }
const ozet = a => createHash('sha256').update(String(a)).digest('hex');
const HARF = 'abcdefghjkmnpqrstuvwxyz23456789';
const rastgele = n => Array.from({ length: n }, () => HARF[randomInt(HARF.length)]).join('');
const tam = (n, en) => Number.isInteger(n) && n >= 0 && n < en;
const sayi = (n, a, b, y) => typeof n === 'number' && isFinite(n) ? Math.max(a, Math.min(b, Math.round(n * 1000) / 1000)) : y;
const yazi = (s, en) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, en) : '';
export const HIZLAR = [60, 120, 180, 300, 600];

/** Kayıttan komşuların göreceği kadarını çıkarır. */
export function gorunum(s) {
  const r = {}, gun = sayi(s.gun, 0, 1e7, 0) + sayi(s.t, 0, 1, 0);
  for (const [i, t] of Object.entries(s.tar)) {
    if (t?.o !== 'ben' || !tam(+i, SINIR.alan.length)) continue;
    const st = ['bos', 'surulu', 'ekili', 'bahce'].includes(t.st) ? t.st : 'bos', ad = yazi(s.ad2?.[i], 28);
    if (st === 'ekili' && SINIR.urun.includes(t.c)) r[i] = { st, c: t.c, g: sayi(t.g, 0, 1, 0), gun };
    else if (st === 'bahce' && SINIR.meyve.includes(t.m)) r[i] = { st, m: t.m, dik: sayi(t.dik, -1e7, 1e7, 0) };
    else r[i] = { st: st === 'surulu' ? st : 'bos' };
    if (ad) r[i].ad = ad;
  }
  return r;
}

/** Yöneticinin yazdığı adlar: mevkiler, bina adları ve ev olmayan binalar. */
export function haritaTemizle(h) {
  const r = { mevki: [], evAd: {}, degil: {} }, kisi = (o, f) => { if (o && typeof o === 'object') for (const [i, v] of Object.entries(o)) if (/^\d+$/.test(i) && +i < SINIR.bina) f(i, v); };
  for (const m of Array.isArray(h?.mevki) ? h.mevki.slice(0, 300) : []) {
    const ad = yazi(m?.ad, 28); if (ad && Number.isFinite(m.x) && Number.isFinite(m.z) && Math.abs(m.x) < 2e4 && Math.abs(m.z) < 2e4) r.mevki.push({ x: Math.round(m.x), z: Math.round(m.z), ad });
  }
  kisi(h?.evAd, (i, v) => { const ad = yazi(v, 28); if (ad) r.evAd[i] = ad; });
  kisi(h?.degil, (i, v) => { if (v) r.degil[i] = 1; });
  return r;
}

export function Depo(q, { kod: anaKod = null, gunSn = 180, yonetici = 0 } = {}) {
  const yon = koy => koy === anaKod ? yonetici : 0;
  const DAVET = /^[a-z0-9-]{4,40}$/;
  const SOR = `select k.kod, coalesce(k.davet, k.kod) davet, k.no, k.giris, k.harita, k.gun0, k.gun_sn, (extract(epoch from k.t0)*1000)::float8 t0, (extract(epoch from now())*1000)::float8 simdi,
    coalesce((select json_agg(json_build_object('id',o.id,'ad',o.ad,'ev',o.ev,'g',o.gorunum,'gor',(extract(epoch from o.gor)*1000)::float8,'b',o.bekliyor,'h',(select count(*) from hareket h where h.oyuncu=o.id)) order by o.id) from oyuncu o where o.koy=k.kod),'[]') oyn,
    coalesce((select json_object_agg(t.i,t.oyuncu) from tarla t where t.koy=k.kod),'{}') tar,
    coalesce((select json_agg(json_build_object('id',i.id,'kim',i.oyuncu,'mal',i.mal,'n',i.n,'fiyat',i.fiyat) order by i.id desc) from ilan i where i.koy=k.kod),'[]') ilan,
    coalesce((select json_agg(json_build_object('id',m.id,'kim',m.oyuncu,'gelen',m.gelen) order by m.id desc) from imece m where m.koy=k.kod and not m.kapali and m.t>now()-interval '1 day'),'[]') imece from koy k`;
  const cevir = async k => {
    // yöneticinin kendi kaydına yazdığı adlar ilk okumada ortak haritaya geçer
    if (!k.harita && yon(k.kod)) {
      const s = (await q(`select s from oyuncu where id=$1 and koy=$2`, [yon(k.kod), k.kod]))[0]?.s;
      if (s) { k.harita = { ...haritaTemizle(JSON.parse(s)), v: 1 }; await q(`update koy set harita=$2::jsonb where kod=$1 and harita is null`, [k.kod, JSON.stringify(k.harita)]); }
    }
    return { simdi: +k.simdi, t0: +k.t0, gun0: +k.gun0, gunSn: k.gun_sn, no: k.no, davet: k.davet, giris: k.giris, harita: k.harita || { mevki: [], evAd: {}, degil: {}, v: 0 }, yon: yon(k.kod), oyn: k.oyn, tar: k.tar, ilan: k.ilan, imece: k.imece };
  };
  const satir = async davet => {
    if (typeof davet !== 'string' || !DAVET.test(davet)) throw new Hata(404, 'koy_yok');
    const sor = () => q(SOR + ` where coalesce(k.davet, k.kod)=$1`, [davet]);
    let r = await sor();
    if (!r.length && anaKod && davet === anaKod) { await q(`insert into koy (kod, gun_sn) values ($1,$2) on conflict do nothing`, [davet, gunSn]); r = await sor(); }
    if (!r.length) throw new Hata(404, 'koy_yok');
    return r[0];
  };
  const oku = async davet => cevir(await satir(davet));
  const oz = async kod => cevir((await q(SOR + ` where k.kod=$1`, [kod]))[0]);

  // Oyuncu numara ve anahtarıyla tanınır; davet kodu yenilense de girişi sürer
  const kim = async (b, { bekleyen = false } = {}) => {
    const r = tam(b.id, 2 ** 31) && typeof b.anahtar === 'string' ? await q(`select id, koy, ad, bekliyor from oyuncu where id=$1 and anahtar=$2`, [b.id, ozet(b.anahtar)]) : [];
    if (!r.length) throw new Hata(401, 'giris_yok');
    if (r[0].bekliyor && !bekleyen) throw new Hata(403, 'onay_bekliyor');
    return r[0];
  };
  const yonet = async b => { const k = await kim(b); if (!yon(k.koy) || k.id !== yon(k.koy)) throw new Hata(403, 'yonetici_degil'); return k; };
  const gelen = async id => (await q(`select id, d from hareket where oyuncu=$1 order by id limit 100`, [id])).map(h => ({ ...h.d, id: h.id }));
  const cevap = async (k, ek = {}) => ({ ...ek, gelen: await gelen(k.id), koy: await oz(k.koy) });

  const YONET = {
    onay: (k, b) => q(`update oyuncu set bekliyor=false where id=$1 and koy=$2`, [b.kim, k.koy]),
    cikar: (k, b) => { if (b.kim === k.id) throw new Hata(400, 'kendin'); return q(`delete from oyuncu where id=$1 and koy=$2`, [b.kim, k.koy]); },
    giris: (k, b) => { if (!['acik', 'onay', 'kapali'].includes(b.deger)) throw new Hata(400, 'is_yok'); return q(`update koy set giris=$2 where kod=$1`, [k.koy, b.deger]); },
    davet: k => q(`update koy set davet=$2 where kod=$1`, [k.koy, 'cakiralan-' + rastgele(10)]),
    // takvim olduğu günden yeni hızla devam eder
    hiz: (k, b) => { if (!HIZLAR.includes(b.deger)) throw new Hata(400, 'is_yok'); return q(`update koy set gun0=gun0+extract(epoch from now()-t0)/gun_sn, t0=now(), gun_sn=$2 where kod=$1`, [k.koy, b.deger]); },
    // v tutmazsa adlar bu arada başka bir ekrandan değişmiştir, üstüne yazılmaz
    harita: async (k, b) => {
      if (!tam(b.v, 2 ** 31)) throw new Hata(400, 'kayit_bozuk');
      const r = await q(`update koy set harita=$2::jsonb where kod=$1 and coalesce((harita->>'v')::int,0)=$3 returning kod`, [k.koy, JSON.stringify({ ...haritaTemizle(b.harita), v: b.v + 1 }), b.v]);
      if (!r.length) throw new Hata(409, 'harita_eski', { koy: await oz(k.koy) });
    },
  };

  const IS = {
    async katil(b) {
      const ad = yazi(b.ad, 24), tar = Array.isArray(b.tar) ? [...new Set(b.tar)] : [];
      if (!ad || !EVLER.has(b.ev)) throw new Hata(400, 'ev_olmaz');
      if (!tar.length || tar.length > 5 || !tar.every(i => tam(i, SINIR.alan.length)) || tar.reduce((a, i) => a + SINIR.alan[i], 0) > 45.1) throw new Hata(400, 'tarla_olmaz');
      const k = await satir(b.koy);
      if (k.harita?.degil?.[b.ev]) throw new Hata(400, 'ev_olmaz');
      if (k.giris === 'kapali') throw new Hata(403, 'koy_kapali');
      const bekle = k.giris === 'onay';
      if (bekle && k.oyn.filter(o => o.b).length >= 20) throw new Hata(403, 'koy_kapali');
      const anahtar = rastgele(14);
      try {
        const r = await q(`with o as (insert into oyuncu (koy, ad, ev, anahtar, bekliyor) values ($1,$2,$3,$4,$6) returning id),
          t as (insert into tarla (koy, i, oyuncu) select $1, x, o.id from o, unnest($5::int[]) x returning i) select id from o`, [k.kod, ad, b.ev, ozet(anahtar), tar, bekle]);
        return { id: r[0].id, anahtar, rev: 0, bekliyor: bekle, koy: await oz(k.kod) };
      } catch (e) {
        if (e.code !== '23505') throw e;
        throw new Hata(409, String(e.constraint || e.message).includes('oyuncu_ev') ? 'ev_dolu' : 'tarla_dolu', { koy: await oz(k.kod) });
      }
    },
    // Önbelleğe takılmadan köyün son hali. Girişi olan, bekleyen para ve malını da alır
    async bak(b) { return b.id ? cevap(await kim(b, { bekleyen: true })) : { koy: await oku(b.koy) }; },
    async giris(b) {
      const k = await kim(b, { bekleyen: true });
      const r = await q(`update oyuncu set gor=now() where id=$1 returning id, ad, ev, s, rev, son, bekliyor`, [k.id]);
      return cevap(k, r[0]);
    },
    // Toplu kayıt. rev tutmazsa başka cihaz daha yeni kayıt atmıştır. Kayıtta olmayan tarlalar boşa çıkar.
    async kayit(b) {
      const k = await kim(b); let s;
      if (typeof b.s !== 'string' || b.s.length > 400000) throw new Hata(400, 'kayit_bozuk');
      try { s = JSON.parse(b.s); } catch { }
      if (!s || typeof s.tar !== 'object' || !s.tar || !tam(b.rev, 2 ** 31)) throw new Hata(400, 'kayit_bozuk');
      const g = gorunum(s), islenen = (Array.isArray(s.hl) ? s.hl : []).filter(i => tam(i, 2 ** 31)).slice(0, 500);
      const r = await q(`with o as (update oyuncu set s=$2, rev=rev+1, son=$3, gorunum=$4::jsonb, gor=now() where id=$1 and rev=$5 returning id, rev),
        d as (delete from tarla t using o where t.oyuncu=o.id and not (t.i = any($6::int[])) returning t.i),
        h as (delete from hareket h using o where h.oyuncu=o.id and h.id = any($7::int[]) returning h.id) select rev from o`,
        [k.id, b.s, String(b.son || '').slice(0, 40), JSON.stringify(g), b.rev, Object.keys(g).map(Number), islenen]);
      if (!r.length) throw new Hata(409, 'eski_kayit', (await q(`select rev, son from oyuncu where id=$1`, [k.id]))[0]);
      return cevap(k, { rev: r[0].rev });
    },
    async tarla(b) {
      const k = await kim(b); if (!tam(b.i, SINIR.alan.length)) throw new Hata(400, 'tarla_olmaz');
      const r = await q(`with o as (select count(*)::int n from tarla where oyuncu=$1),
        y as (insert into tarla (koy, i, oyuncu) select $2, $3::int, $1::int from o where n<60 on conflict do nothing returning i)
        select n, (select count(*) from y)::int alindi, (select oyuncu from tarla where koy=$2 and i=$3::int) sahip from o`, [k.id, k.koy, b.i]);
      if (!r[0].alindi && r[0].sahip !== k.id) throw new Hata(409, r[0].n >= 60 ? 'cok_tarla' : 'tarla_dolu', { koy: await oz(k.koy) });
      return cevap(k);
    },
    async ayril(b) {
      const k = await kim(b, { bekleyen: true });
      if (k.id === yon(k.koy)) throw new Hata(403, 'yonetici_ayrilmaz');
      await q(`delete from oyuncu where id=$1`, [k.id]);
      return { tamam: 1 };
    },
    // --- alışveriş: mal ilana girince satıcıdan düşer, satılınca para ve mal aynı anda iki tarafa yazılır
    async sat(b) {
      const k = await kim(b);
      if (!MAL.has(b.mal) || !tam(b.n, 1e6) || !b.n || !tam(b.fiyat, 1e8) || !b.fiyat) throw new Hata(400, 'ilan_olmaz');
      const r = await q(`with i as (insert into ilan (koy, oyuncu, mal, n, fiyat) select $2, $1::int, $3, $4::int, $5::int where (select count(*) from ilan where oyuncu=$1)<6 returning id),
        h as (insert into hareket (oyuncu, d) select $1::int, $6::jsonb from i returning id) select id from i`, [k.id, k.koy, b.mal, b.n, b.fiyat, JSON.stringify({ tip: 'ilan', mal: b.mal, n: -b.n })]);
      if (!r.length) throw new Hata(409, 'cok_ilan');
      return cevap(k);
    },
    async satinal(b) {
      const k = await kim(b); if (!tam(b.ilan, 2 ** 31)) throw new Hata(400, 'ilan_yok');
      const r = await q(`with i as (delete from ilan where id=$2::int and koy=$3 and oyuncu<>$1 returning *),
        h as (insert into hareket (oyuncu, d)
          select $1::int, jsonb_build_object('tip','aldin','kim',o.ad,'mal',i.mal,'n',i.n,'para',-i.fiyat) from i join oyuncu o on o.id=i.oyuncu
          union all select i.oyuncu, jsonb_build_object('tip','sattin','kim',$4::text,'mal',i.mal,'m',i.n,'para',i.fiyat) from i returning id) select id from i`, [k.id, b.ilan, k.koy, k.ad]);
      if (!r.length) throw new Hata(409, 'ilan_yok', { koy: await oz(k.koy) });
      return cevap(k);
    },
    async ilancek(b) {
      const k = await kim(b); if (!tam(b.ilan, 2 ** 31)) throw new Hata(400, 'ilan_yok');
      const r = await q(`with i as (delete from ilan where id=$2::int and oyuncu=$1 returning *),
        h as (insert into hareket (oyuncu, d) select i.oyuncu, jsonb_build_object('tip','geri','mal',i.mal,'n',i.n) from i returning id) select id from i`, [k.id, b.ilan]);
      if (!r.length) throw new Hata(409, 'ilan_yok', { koy: await oz(k.koy) });
      return cevap(k);
    },
    // --- imece: çağıran yemek parasını verir, gelen her komşu işleri 4 gün hızlandırır ve itibar kazanır
    async imece(b) {
      const k = await kim(b);
      const r = await q(`with m as (insert into imece (koy, oyuncu) select $2, $1::int where not exists (select 1 from imece where oyuncu=$1 and (t>now()-interval '1 hour' or not kapali and t>now()-interval '1 day')) returning id),
        h as (insert into hareket (oyuncu, d) select $1::int, '{"tip":"imece","para":-2000}'::jsonb from m returning id) select id from m`, [k.id, k.koy]);
      if (!r.length) throw new Hata(409, 'imece_erken');
      return cevap(k);
    },
    async yardim(b) {
      const k = await kim(b); if (!tam(b.imece, 2 ** 31)) throw new Hata(400, 'imece_yok');
      const r = await q(`with m as (update imece set gelen=gelen||$1::int, kapali=cardinality(gelen)>=2 where id=$2::int and koy=$3 and oyuncu<>$1 and not kapali and not ($1=any(gelen)) and t>now()-interval '1 day' returning oyuncu),
        h as (insert into hareket (oyuncu, d)
          select $1::int, jsonb_build_object('tip','gittin','kim',o.ad,'itibar',5) from m join oyuncu o on o.id=m.oyuncu
          union all select m.oyuncu, jsonb_build_object('tip','geldi','kim',$4::text,'imece',4) from m returning id) select oyuncu from m`, [k.id, b.imece, k.koy, k.ad]);
      if (!r.length) throw new Hata(409, 'imece_yok', { koy: await oz(k.koy) });
      return cevap(k);
    },
    async yonet(b) {
      const k = await yonet(b);
      if (!Object.hasOwn(YONET, b.ne) || (b.ne === 'onay' || b.ne === 'cikar') && !tam(b.kim, 2 ** 31)) throw new Hata(400, 'is_yok');
      await YONET[b.ne](k, b);
      return cevap(k);
    },
  };
  // Eksik tablo ya da sütun ilk istekte tamamlanır
  const kurarak = async f => { try { return await f(); } catch (e) { if (e.code !== '42P01' && e.code !== '42703') throw e; for (const s of SEMA) await q(s); return f(); } };
  return {
    oku: davet => kurarak(() => oku(davet)),
    yap: b => { if (!b || !Object.hasOwn(IS, b.is)) throw new Hata(400, 'is_yok'); return kurarak(() => IS[b.is](b)); },
  };
}
