// Yerel deneme: gerçek Postgres (PGlite) ile aynı sunucu kodu. node test/yerel.mjs [port] [gün saniyesi]
import http from 'node:http'; import { createHash } from 'node:crypto'; import { readFile } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path';
import { PGlite } from '@electric-sql/pglite'; import { Depo } from '../lib/depo.mjs'; import { istek } from '../lib/istek.mjs';
const pg = new PGlite(), kok = new URL('../public/', import.meta.url).pathname;
const d = Depo(async (m, v) => (await pg.query(m, v)).rows, { kod: 'deneme-koyu', gunSn: +process.argv[3] || 180, yonetici: 1,
  googleCoz: async j => { const m = /^deneme:(\w+):(.*)$/.exec(j); return m && { sub: m[1], ad: m[2] }; } }), I = istek(() => d, { google: 'deneme-istemci' });
// Vercel'in önbelleği gibi: 10 saniye taze, sonraki 20 saniyede bir kez daha eskisi döner
const onb = new Map();
const onbellek = async url => { const o = onb.get(url), yas = o ? Date.now() - o.t : 1e9, al = async () => { const y = await I.GET(new Request('http://x' + url)), v = { t: Date.now(), d: y.status, b: Object.fromEntries(y.headers), m: await y.text() }; if (y.status === 200) onb.set(url, v); return v; }; if (yas < 10000) return o; if (yas < 30000) { al(); return o; } return al(); };
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
export const say = { GET: 0, POST: 0 };
http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x');
  if (u.pathname === '/sayac') return r.end(JSON.stringify(say));
  // hesaplardan önceki sürümden kalmış bir oyuncu: numara ve anahtarla girer
  if (u.pathname === '/eski') {
    await d.oku('deneme-koyu'); const s = { mevki: [{ x: 300, z: -100, ad: 'Kuzluk' }], evAd: {}, degil: {} };
    const o = (await pg.query(`insert into oyuncu (koy, ad, ev, anahtar) values ('deneme-koyu','Eski Ağa',141,$1) returning id`, [createHash('sha256').update('eskianahtar123').digest('hex')])).rows[0];
    await pg.query(`insert into tarla values ('deneme-koyu',716,$1)`, [o.id]); await pg.query(`update koy set harita=$1`, [JSON.stringify({ ...s, v: 1 })]); return r.end(JSON.stringify(o));
  }
  if (u.pathname === '/api/koy') {
    say[q.method]++; if (q.method === 'GET') { const o = await onbellek(q.url); r.writeHead(o.d, o.b); return r.end(o.m); } let g = ''; for await (const c of q) g += c;
    const y = await I[q.method](new Request('http://x' + q.url, { method: q.method, body: g || undefined }));
    r.writeHead(y.status, Object.fromEntries(y.headers)); return r.end(await y.text());
  }
  try { const p = join(kok, normalize(u.pathname === '/' ? 'index.html' : u.pathname)); const b = await readFile(p); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(+process.argv[2] || 8130, () => console.log('hazır'));
