// Ortak köyün kuralları ve veritabanı işleri. q(sql, değerler) -> satırlar
import { createHash, randomBytes, randomInt } from 'node:crypto';
import { readFileSync } from 'node:fs';
const SINIR = JSON.parse(readFileSync(new URL('./sinir.json', import.meta.url), 'utf8'));
const EVLER = new Set(SINIR.ev);

export const SEMA = [
  `create table if not exists koy (kod text primary key, t0 timestamptz not null default now(), gun0 real not null default 69, gun_sn int not null default 180)`,
  `create table if not exists oyuncu (id serial primary key, koy text not null references koy(kod), ad text not null, ev int not null,
    anahtar text not null, s text, rev int not null default 0, son text, gorunum jsonb not null default '{}', katildi timestamptz not null default now(),
    gor timestamptz not null default now(), constraint oyuncu_ev unique (koy, ev))`,
  `create table if not exists tarla (koy text not null, i int not null, oyuncu int not null references oyuncu(id) on delete cascade, constraint tarla_tek primary key (koy, i))`,
  `create index if not exists tarla_oyuncu on tarla (oyuncu)`,
];

export class Hata extends Error { constructor(kod, neden, ek) { super(neden); this.kod = kod; this.ek = ek; } }
const ozet = a => createHash('sha256').update(String(a)).digest('hex');
const HARF = 'abcdefghjkmnpqrstuvwxyz23456789';
const yeniAnahtar = () => Array.from({ length: 14 }, () => HARF[randomInt(HARF.length)]).join('');
const tam = (n, en) => Number.isInteger(n) && n >= 0 && n < en;
const sayi = (n, a, b, y) => typeof n === 'number' && isFinite(n) ? Math.max(a, Math.min(b, Math.round(n * 1000) / 1000)) : y;

/** Kayıttan komşuların göreceği kadarını çıkarır. */
export function gorunum(s) {
  const r = {}, gun = sayi(s.gun, 0, 1e7, 0) + sayi(s.t, 0, 1, 0);
  for (const [i, t] of Object.entries(s.tar)) {
    if (t?.o !== 'ben' || !tam(+i, SINIR.alan.length)) continue;
    const st = ['bos', 'surulu', 'ekili', 'bahce'].includes(t.st) ? t.st : 'bos';
    if (st === 'ekili' && SINIR.urun.includes(t.c)) r[i] = { st, c: t.c, g: sayi(t.g, 0, 1, 0), gun };
    else if (st === 'bahce' && SINIR.meyve.includes(t.m)) r[i] = { st, m: t.m, dik: sayi(t.dik, -1e7, 1e7, 0) };
    else r[i] = { st: st === 'surulu' ? st : 'bos' };
  }
  return r;
}

export function Depo(q, { kod: anaKod = null, gunSn = 180 } = {}) {
  const oku = async kod => {
    if (typeof kod !== 'string' || !/^[a-z0-9-]{4,40}$/.test(kod)) throw new Hata(404, 'koy_yok');
    const sor = () => q(`select k.gun0, k.gun_sn, (extract(epoch from k.t0)*1000)::float8 t0, (extract(epoch from now())*1000)::float8 simdi,
      coalesce((select json_agg(json_build_object('id',o.id,'ad',o.ad,'ev',o.ev,'g',o.gorunum,'gor',(extract(epoch from o.gor)*1000)::float8) order by o.id) from oyuncu o where o.koy=k.kod),'[]') oyn,
      coalesce((select json_object_agg(t.i,t.oyuncu) from tarla t where t.koy=k.kod),'{}') tar from koy k where k.kod=$1`, [kod]);
    let r = await sor();
    if (!r.length && anaKod && kod === anaKod) { await q(`insert into koy (kod, gun_sn) values ($1,$2) on conflict do nothing`, [kod, gunSn]); r = await sor(); }
    if (!r.length) throw new Hata(404, 'koy_yok');
    const k = r[0];
    return { simdi: +k.simdi, t0: +k.t0, gun0: +k.gun0, gunSn: k.gun_sn, oyn: k.oyn, tar: k.tar };
  };
  const kimlik = b => { if (!tam(b.id, 2 ** 31) || typeof b.anahtar !== 'string') throw new Hata(401, 'giris_yok'); return [b.id, b.koy, ozet(b.anahtar)]; };

  const IS = {
    async katil(b) {
      const ad = typeof b.ad === 'string' ? b.ad.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, 24) : '';
      const tar = Array.isArray(b.tar) ? [...new Set(b.tar)] : [];
      if (!ad || !EVLER.has(b.ev)) throw new Hata(400, 'ev_olmaz');
      if (!tar.length || tar.length > 5 || !tar.every(i => tam(i, SINIR.alan.length)) || tar.reduce((a, i) => a + SINIR.alan[i], 0) > 45.1) throw new Hata(400, 'tarla_olmaz');
      await oku(b.koy);
      const anahtar = yeniAnahtar();
      try {
        const r = await q(`with o as (insert into oyuncu (koy, ad, ev, anahtar) values ($1,$2,$3,$4) returning id),
          t as (insert into tarla (koy, i, oyuncu) select $1, x, o.id from o, unnest($5::int[]) x returning i) select id from o`, [b.koy, ad, b.ev, ozet(anahtar), tar]);
        return { id: r[0].id, anahtar, rev: 0, koy: await oku(b.koy) };
      } catch (e) {
        if (e.code !== '23505') throw e;
        throw new Hata(409, String(e.constraint || e.message).includes('oyuncu_ev') ? 'ev_dolu' : 'tarla_dolu', { koy: await oku(b.koy) });
      }
    },
    // Önbelleğe takılmadan köyün son hali: ev ve tarla seçilirken kullanılır
    async bak(b) { return { koy: await oku(b.koy) }; },
    async giris(b) {
      const r = await q(`update oyuncu set gor=now() where id=$1 and koy=$2 and anahtar=$3 returning id, ad, ev, s, rev, son`, kimlik(b));
      if (!r.length) throw new Hata(401, 'giris_yok');
      return { ...r[0], koy: await oku(b.koy) };
    },
    // Toplu kayıt. rev tutmazsa başka cihaz daha yeni kayıt atmıştır. Kayıtta olmayan tarlalar boşa çıkar.
    async kayit(b) {
      const k = kimlik(b); let s;
      if (typeof b.s !== 'string' || b.s.length > 400000) throw new Hata(400, 'kayit_bozuk');
      try { s = JSON.parse(b.s); } catch { }
      if (!s || typeof s.tar !== 'object' || !s.tar || !tam(b.rev, 2 ** 31)) throw new Hata(400, 'kayit_bozuk');
      const g = gorunum(s);
      const r = await q(`with o as (update oyuncu set s=$4, rev=rev+1, son=$5, gorunum=$6::jsonb, gor=now() where id=$1 and koy=$2 and anahtar=$3 and rev=$7 returning id, rev),
        d as (delete from tarla t using o where t.oyuncu=o.id and not (t.i = any($8::int[])) returning t.i) select rev from o`,
        [...k, b.s, String(b.son || '').slice(0, 40), JSON.stringify(g), b.rev, Object.keys(g).map(Number)]);
      if (!r.length) {
        const v = await q(`select rev, son from oyuncu where id=$1 and koy=$2 and anahtar=$3`, k);
        if (!v.length) throw new Hata(401, 'giris_yok');
        throw new Hata(409, 'eski_kayit', v[0]);
      }
      return { rev: r[0].rev, koy: await oku(b.koy) };
    },
    async tarla(b) {
      const k = kimlik(b); if (!tam(b.i, SINIR.alan.length)) throw new Hata(400, 'tarla_olmaz');
      const r = await q(`with o as (select id, koy, (select count(*) from tarla t where t.oyuncu=oyuncu.id) n from oyuncu where id=$1 and koy=$2 and anahtar=$3),
        y as (insert into tarla (koy, i, oyuncu) select koy, $4::int, id from o where n<60 on conflict do nothing returning i)
        select n::int, (select count(*) from y)::int alindi, (select oyuncu from tarla where koy=$2 and i=$4::int) sahip from o`, [...k, b.i]);
      if (!r.length) throw new Hata(401, 'giris_yok');
      if (!r[0].alindi && r[0].sahip !== b.id) throw new Hata(409, r[0].n >= 60 ? 'cok_tarla' : 'tarla_dolu', { koy: await oku(b.koy) });
      return { koy: await oku(b.koy) };
    },
    async ayril(b) {
      const r = await q(`delete from oyuncu where id=$1 and koy=$2 and anahtar=$3 returning id`, kimlik(b));
      if (!r.length) throw new Hata(401, 'giris_yok');
      return { tamam: 1 };
    },
  };
  // Tablolar yoksa ilk istekte kurulur
  const kurarak = async f => { try { return await f(); } catch (e) { if (e.code !== '42P01') throw e; for (const s of SEMA) await q(s); return f(); } };
  return {
    oku: kod => kurarak(() => oku(kod)),
    yap: b => { if (!b || !Object.hasOwn(IS, b.is)) throw new Hata(400, 'is_yok'); return kurarak(() => IS[b.is](b)); },
  };
}
