// HTTP kısmı: GET köyü okur (kısa süre önbellekte durur), POST iş yapar.
import { Hata } from './depo.mjs';
const json = (v, durum = 200, bas = {}) => new Response(JSON.stringify(v), { status: durum, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...bas } });
const sar = async f => {
  try { return await f(); } catch (e) {
    if (e instanceof Hata) return json({ hata: e.message, ...e.ek }, e.kod);
    console.error('koy hatası', e); return json({ hata: 'sunucu' }, 500);
  }
};
export const istek = (depo, ayar = { google: null }) => ({
  GET: r => sar(async () => !new URL(r.url, 'http://x').searchParams.has('koy') ? json(ayar, 200, { 'cache-control': 'public, max-age=0, s-maxage=60' }) : json(await depo().oku(new URL(r.url, 'http://x').searchParams.get('koy')), 200, { 'cache-control': 'public, max-age=0, s-maxage=10, stale-while-revalidate=20' })),
  POST: r => sar(async () => { const m = await r.text(); if (m.length > 900000) throw new Hata(413, 'cok_buyuk'); let b; try { b = JSON.parse(m); } catch { throw new Hata(400, 'kayit_bozuk'); } return json(await depo().yap(b)); }),
});
