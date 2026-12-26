// Yerel deneme: gerçek Postgres (PGlite) ile aynı sunucu kodu. node test/yerel.mjs [port] [gün saniyesi]
import http from 'node:http'; import { readFile } from 'node:fs/promises'; import { extname, join, normalize } from 'node:path';
import { PGlite } from '@electric-sql/pglite'; import { Depo } from '../lib/depo.mjs'; import { istek } from '../lib/istek.mjs';
const pg = new PGlite(), kok = new URL('../public/', import.meta.url).pathname;
const d = Depo(async (m, v) => (await pg.query(m, v)).rows, { kod: 'deneme-koyu', gunSn: +process.argv[3] || 180 }), I = istek(() => d);
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
export const say = { GET: 0, POST: 0 };
http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x');
  if (u.pathname === '/sayac') return r.end(JSON.stringify(say));
  if (u.pathname === '/api/koy') {
    say[q.method]++; let g = ''; for await (const c of q) g += c;
    const y = await I[q.method](new Request('http://x' + q.url, { method: q.method, body: g || undefined }));
    r.writeHead(y.status, Object.fromEntries(y.headers)); return r.end(await y.text());
  }
  try { const p = join(kok, normalize(u.pathname === '/' ? 'index.html' : u.pathname)); const b = await readFile(p); r.writeHead(200, { 'content-type': T[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(+process.argv[2] || 8130, () => console.log('hazır'));
