// Google'ın verdiği kimlik jetonunu doğrular (RS256). Yalnız değişmeyen hesap numarası (sub) ve görünen ad alınır, e-posta saklanmaz
import { createPublicKey, verify } from 'node:crypto';
const ADRES = 'https://www.googleapis.com/oauth2/v3/certs', coz = s => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));
export function GoogleCoz(istemci, getir = async () => (await fetch(ADRES)).json()) {
  let anahtarlar = [], alindi = 0;
  const bul = async kid => {
    let k = anahtarlar.find(k => k.kid === kid);
    if ((!k && Date.now() - alindi > 60000) || Date.now() - alindi > 6 * 3600e3) { anahtarlar = (await getir()).keys; alindi = Date.now(); k = anahtarlar.find(k => k.kid === kid); }
    return k;
  };
  return async jeton => {
    if (!istemci || typeof jeton !== 'string' || jeton.length > 5000) return null;
    const p = jeton.split('.'); let bas, v;
    try { bas = coz(p[0]); v = coz(p[1]); } catch { return null; }
    if (p.length !== 3 || bas.alg !== 'RS256') return null;
    const k = await bul(bas.kid);
    if (!k || !verify('RSA-SHA256', Buffer.from(p[0] + '.' + p[1]), createPublicKey({ key: k, format: 'jwk' }), Buffer.from(p[2], 'base64url'))) return null;
    const s = Date.now() / 1000;
    if (v.aud !== istemci || !['accounts.google.com', 'https://accounts.google.com'].includes(v.iss) || !(v.exp > s - 30) || v.iat > s + 300 || typeof v.sub !== 'string' || !v.sub) return null;
    return { sub: v.sub, ad: v.name || '' };
  };
}
