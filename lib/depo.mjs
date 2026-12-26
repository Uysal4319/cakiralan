// Ortak köyün kuralları ve veritabanı işleri. q(sql, değerler) -> satırlar
import { createHash, randomInt, scrypt, timingSafeEqual } from 'node:crypto';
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
  // hesap: kullanıcı adı ve şifre ya da Google. onayla: köyden çıkarılan kişi, yeniden gelirse yöneticiye sorulur
  `create table if not exists hesap (id serial primary key, koy text not null references koy(kod), ad text not null, ad_k text unique, sifre text, google text unique,
    onayla boolean not null default false, yanlis int not null default 0, yanlis_t timestamptz not null default now(), katildi timestamptz not null default now(), gor timestamptz not null default now())`,
  `create table if not exists oturum (ozet text primary key, hesap int not null references hesap(id) on delete cascade, gor timestamptz not null default now())`,
  `create index if not exists oturum_hesap on oturum (hesap)`,
  `alter table oyuncu add column if not exists hesap int references hesap(id) on delete set null`,
  `create unique index if not exists oyuncu_hesap on oyuncu (hesap)`,
];

export class Hata extends Error { constructor(kod, neden, ek) { super(neden); this.kod = kod; this.ek = ek; } }
const ozet = a => createHash('sha256').update(String(a)).digest('hex');
const HARF = 'abcdefghjkmnpqrstuvwxyz23456789';
const rastgele = n => Array.from({ length: n }, () => HARF[randomInt(HARF.length)]).join('');
const tam = (n, en) => Number.isInteger(n) && n >= 0 && n < en;
const sayi = (n, a, b, y) => typeof n === 'number' && isFinite(n) ? Math.max(a, Math.min(b, Math.round(n * 1000) / 1000)) : y;
const yazi = (s, en) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, en) : '';
// Kullanıcı adında büyük küçük harf ve Türkçe harf farkı sayılmaz: İlker, ilker ve ılker aynı addır
export const adKok = s => s.toLocaleLowerCase('tr').replace(/[ığüşöçâîû]/g, c => 'igusocaiu'['ığüşöçâîû'.indexOf(c)]);
const karma = (sifre, tuz) => new Promise((ok, no) => scrypt(sifre.normalize('NFKC'), tuz, 32, { N: 16384, r: 8, p: 1 }, (e, k) => e ? no(e) : ok(k)));
const sifrele = async s => { const tuz = rastgele(20); return tuz + ':' + (await karma(s, tuz)).toString('hex'); };
const sifreTutar = async (s, kayit) => { const [tuz, k] = (kayit || 'yok:' + '0'.repeat(64)).split(':'); return timingSafeEqual(await karma(s, tuz), Buffer.from(k, 'hex')) && !!kayit; };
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

export function Depo(q, { kod: anaKod = null, gunSn = 180, yonetici = 0, googleCoz = async () => null } = {}) {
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

  // Hesabı olan oturumuyla, hesaptan önce gelen oyuncu numara ve anahtarıyla tanınır
  const hesapBul = async b => {
    const r = typeof b.oturum === 'string' ? await q(`select h.id, h.koy, h.ad, h.ad_k, h.sifre, h.google, h.onayla, o.id oyuncu from oturum t join hesap h on h.id=t.hesap left join oyuncu o on o.hesap=h.id where t.ozet=$1 and t.gor>now()-interval '180 days'`, [ozet(b.oturum)]) : [];
    if (!r.length) throw new Hata(401, 'giris_yok');
    return r[0];
  };
  const kim = async (b, { bekleyen = false } = {}) => {
    const r = b.oturum ? await q(`select id, koy, ad, bekliyor, hesap from oyuncu where hesap=$1`, [(await hesapBul(b)).id])
      : tam(b.id, 2 ** 31) && typeof b.anahtar === 'string' ? await q(`select id, koy, ad, bekliyor, hesap from oyuncu where id=$1 and anahtar=$2 and hesap is null`, [b.id, ozet(b.anahtar)]) : [];
    if (!r.length) throw new Hata(401, b.oturum ? 'oyuncu_yok' : 'giris_yok');
    if (r[0].bekliyor && !bekleyen) throw new Hata(403, 'onay_bekliyor');
    return r[0];
  };
  const oturumAc = async h => { const oturum = rastgele(32); await q(`with s as (delete from oturum where gor<now()-interval '180 days') insert into oturum (ozet, hesap) values ($1,$2)`, [ozet(oturum), h]); return oturum; };
  const hesapCevap = async (id, ek = {}) => {
    const h = (await q(`update hesap set gor=now() where id=$1 returning id, koy, ad, ad_k is not null sifreli, google is not null google, (select o.id from oyuncu o where o.hesap=hesap.id) oyuncu`, [id]))[0];
    return { ...ek, ad: h.ad, sifreli: h.sifreli, google: h.google, oyuncu: h.oyuncu, koy: await oz(h.koy) };
  };
  // Yeni hesap ya davetle açılır ya da eski girişi olan çiftliğe bağlanır. Bağlanınca eski giriş kodu geçersiz olur
  const hesapAc = async (b, { ad, ad_k = null, sifre = null, google = null }) => {
    const eski = b.id ? await kim(b, { bekleyen: true }) : null, k = eski ? null : await satir(b.koy);
    if (k) {
      if (k.giris === 'kapali') throw new Hata(403, 'koy_kapali');
      if ((await q(`select count(*)::int n from hesap h where koy=$1 and not exists (select 1 from oyuncu o where o.hesap=h.id)`, [k.kod]))[0].n >= 300) throw new Hata(403, 'koy_kapali');
    }
    try {
      const r = await q(`with h as (insert into hesap (koy, ad, ad_k, sifre, google) values ($1,$2,$3,$4,$5) returning id),
        o as (update oyuncu set hesap=h.id, anahtar=$7 from h where oyuncu.id=$6::int and oyuncu.hesap is null returning oyuncu.id) select id from h`, [eski ? eski.koy : k.kod, ad, ad_k, sifre, google, eski ? eski.id : null, ozet(rastgele(32))]);
      return r[0].id;
    } catch (e) { if (e.code === '23505') throw new Hata(409, google ? 'google_dolu' : 'ad_dolu'); throw e; }
  };
  // Şifre denemesi sınırlıdır: 10 yanlıştan sonra 10 dakika beklenir. Sayaç denemeden önce artar, aynı anda gelen istekler sınırı aşamaz
  const sifreDene = async (kosul, deger, sifre) => {
    const h = (await q(`update hesap set yanlis=case when yanlis_t<now()-interval '10 minutes' then 1 else yanlis+1 end, yanlis_t=case when yanlis_t<now()-interval '10 minutes' or yanlis<10 then now() else yanlis_t end where ${kosul}=$1 and sifre is not null returning id, sifre, yanlis`, [deger]))[0];
    if (h && h.yanlis > 10) throw new Hata(429, 'cok_deneme');
    if (!await sifreTutar(String(sifre ?? '').slice(0, 200), h?.sifre)) throw new Hata(401, 'sifre_yanlis');
    await q(`update hesap set yanlis=0 where id=$1`, [h.id]); return h.id;
  };
  const sifreUygun = s => { if (typeof s !== 'string' || s.length < 6 || s.length > 200) throw new Hata(400, 'sifre_kisa'); return s; };
  const yonet = async b => { const k = await kim(b); if (!yon(k.koy) || k.id !== yon(k.koy)) throw new Hata(403, 'yonetici_degil'); return k; };
  const gelen = async id => (await q(`select id, d from hareket where oyuncu=$1 order by id limit 100`, [id])).map(h => ({ ...h.d, id: h.id }));
  const cevap = async (k, ek = {}) => ({ ...ek, gelen: await gelen(k.id), koy: await oz(k.koy) });

  const YONET = {
    onay: (k, b) => q(`with o as (update oyuncu set bekliyor=false where id=$1 and koy=$2 returning hesap) update hesap set onayla=false from o where hesap.id=o.hesap`, [b.kim, k.koy]),
    cikar: (k, b) => { if (b.kim === k.id) throw new Hata(400, 'kendin'); return q(`with o as (delete from oyuncu where id=$1 and koy=$2 returning hesap) update hesap set onayla=true from o where hesap.id=o.hesap`, [b.kim, k.koy]); },
    hesaplar: async k => ({ hesaplar: await q(`select h.id, h.ad, h.ad_k is not null sifreli, h.google is not null google, o.id oyuncu, (extract(epoch from h.katildi)*1000)::float8 katildi, (extract(epoch from h.gor)*1000)::float8 gor from hesap h left join oyuncu o on o.hesap=h.id where h.koy=$1 order by h.id desc limit 500`, [k.koy]) }),
    // şifresini unutana geçici şifre verilir, açık oturumları kapanır
    sifre: async (k, b) => {
      if (!tam(b.hesap, 2 ** 31) || b.hesap === k.hesap) throw new Hata(400, 'is_yok');
      const yeniSifre = rastgele(8), r = await q(`with h as (update hesap set sifre=$3, yanlis=0 where id=$1 and koy=$2 and ad_k is not null returning id), t as (delete from oturum where hesap in (select id from h)) select id from h`, [b.hesap, k.koy, await sifrele(yeniSifre)]);
      if (!r.length) throw new Hata(404, 'hesap_yok');
      return { yeniSifre };
    },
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
    // --- hesap
    async kayitol(b) {
      const ad = yazi(b.kad, 20), ad_k = adKok(ad); sifreUygun(b.sifre);
      if (!/^[a-z0-9_.-]{3,20}$/.test(ad_k)) throw new Hata(400, 'ad_olmaz');
      const id = await hesapAc(b, { ad, ad_k, sifre: await sifrele(b.sifre) });
      return hesapCevap(id, { oturum: await oturumAc(id) });
    },
    async oturum(b) { const id = await sifreDene('ad_k', adKok(yazi(b.kad, 20)), b.sifre); return hesapCevap(id, { oturum: await oturumAc(id) }); },
    // Google: bilinen hesap girer; oturum açıkken gelirse o hesaba eklenir; yoksa yeni hesap açılır
    async google(b) {
      const g = await googleCoz(b.jeton); if (!g) throw new Hata(401, 'google_olmadi');
      const var_ = (await q(`select id from hesap where google=$1`, [g.sub]))[0];
      if (b.oturum) {
        const h = await hesapBul(b);
        if (var_ ? var_.id !== h.id : h.google) throw new Hata(409, 'google_dolu');
        if (!var_) await q(`update hesap set google=$2 where id=$1 and google is null`, [h.id, g.sub]);
        return hesapCevap(h.id);
      }
      if (var_ && b.id) throw new Hata(409, 'google_dolu');
      const id = var_ ? var_.id : await hesapAc(b, { ad: yazi(g.ad, 24) || 'Google hesabı', google: g.sub });
      return hesapCevap(id, { oturum: await oturumAc(id) });
    },
    async durum(b) { return hesapCevap((await hesapBul(b)).id); },
    async cikis(b) { if (typeof b.oturum === 'string') await q(`delete from oturum where ozet=$1`, [ozet(b.oturum)]); return { tamam: 1 }; },
    // hesabı ve varsa köydeki evini siler
    async hesapsil(b) {
      const h = await hesapBul(b); if (h.oyuncu && h.oyuncu === yon(h.koy)) throw new Hata(403, 'yonetici_ayrilmaz');
      await q(`with o as (delete from oyuncu where hesap=$1) delete from hesap where id=$1`, [h.id]); return { tamam: 1 };
    },
    async sifre(b) {
      const h = await hesapBul(b); sifreUygun(b.yeni); await sifreDene('id', h.id, b.eski);
      await q(`with t as (delete from oturum where hesap=$1 and ozet<>$3) update hesap set sifre=$2 where id=$1`, [h.id, await sifrele(b.yeni), ozet(b.oturum)]);
      return { tamam: 1 };
    },
    async katil(b) {
      const ad = yazi(b.ad, 24), tar = Array.isArray(b.tar) ? [...new Set(b.tar)] : [];
      if (!ad || !EVLER.has(b.ev)) throw new Hata(400, 'ev_olmaz');
      if (!tar.length || tar.length > 5 || !tar.every(i => tam(i, SINIR.alan.length)) || tar.reduce((a, i) => a + SINIR.alan[i], 0) > 45.1) throw new Hata(400, 'tarla_olmaz');
      const h = await hesapBul(b), k = await satir((await oz(h.koy)).davet);
      if (h.oyuncu) throw new Hata(409, 'zaten_var');
      if (k.harita?.degil?.[b.ev]) throw new Hata(400, 'ev_olmaz');
      if (k.giris === 'kapali') throw new Hata(403, 'koy_kapali');
      const bekle = k.giris === 'onay' || h.onayla;
      if (bekle && k.oyn.filter(o => o.b).length >= 20) throw new Hata(403, 'koy_kapali');
      try {
        const r = await q(`with o as (insert into oyuncu (koy, ad, ev, anahtar, bekliyor, hesap) values ($1,$2,$3,$4,$6,$7) returning id),
          t as (insert into tarla (koy, i, oyuncu) select $1, x, o.id from o, unnest($5::int[]) x returning i) select id from o`, [k.kod, ad, b.ev, ozet(rastgele(32)), tar, bekle, h.id]);
        return { id: r[0].id, rev: 0, bekliyor: bekle, koy: await oz(k.kod) };
      } catch (e) {
        if (e.code !== '23505') throw e;
        const kisit = String(e.constraint || e.message);
        if (kisit.includes('oyuncu_hesap')) throw new Hata(409, 'zaten_var');
        throw new Hata(409, kisit.includes('oyuncu_ev') ? 'ev_dolu' : 'tarla_dolu', { koy: await oz(k.kod) });
      }
    },
    // Önbelleğe takılmadan köyün son hali. Girişi olan, bekleyen para ve malını da alır
    async bak(b) { if (!b.id && !b.oturum) return { koy: await oku(b.koy) }; if (b.oturum) { const h = await hesapBul(b); if (!h.oyuncu) return { koy: await oz(h.koy) }; } return cevap(await kim(b, { bekleyen: true })); },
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
    // oyuncunun köyde görünen adı, evi de bu adla anılır
    async ad(b) { const k = await kim(b), ad = yazi(b.ad, 24); if (!ad) throw new Hata(400, 'ad_bos'); await q(`update oyuncu set ad=$2 where id=$1`, [k.id, ad]); return cevap(k, { ad }); },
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
      const r = await YONET[b.ne](k, b);
      return cevap(k, Array.isArray(r) ? {} : r);
    },
  };
  // Eksik tablo ya da sütun ilk istekte tamamlanır
  const kurarak = async f => { try { return await f(); } catch (e) { if (e.code !== '42P01' && e.code !== '42703') throw e; for (const s of SEMA) await q(s); return f(); } };
  return {
    oku: davet => kurarak(() => oku(davet)),
    yap: b => { if (!b || !Object.hasOwn(IS, b.is)) throw new Hata(400, 'is_yok'); return kurarak(() => IS[b.is](b)); },
  };
}
