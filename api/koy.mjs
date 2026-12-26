import { neon } from '@neondatabase/serverless';
import { Depo } from '../lib/depo.mjs';
import { istek } from '../lib/istek.mjs';
let d;
const depo = () => {
  if (!d) { const sql = neon(process.env.DATABASE_URL); d = Depo((m, v) => sql.query(m, v), { kod: process.env.KOY_KODU, gunSn: Number(process.env.GUN_SN) || 180, yonetici: Number(process.env.YONETICI) || 0 }); }
  return d;
};
const i = istek(depo);
export const GET = i.GET;
export const POST = i.POST;
