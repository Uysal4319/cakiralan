# Çakıralan ortak köy (Vercel)
- `public/`: oyun. `site/` klasöründen gelir, `arac/yama.py` bağlantıları işler, `ortak.js` sunucuyla konuşur. Yenilemek için `sh arac/guncelle.sh ../site`.
- `api/koy.mjs`, `lib/`: tek uç nokta. GET köyü okur, POST katil/giris/kayit/tarla/ayril.
- Ortam değişkenleri: `DATABASE_URL` (Neon), `KOY_KODU` (davet kodu, ilk istekte köy bununla kurulur), isteğe bağlı `GUN_SN` (köy günü saniyesi, 180).
- Kurulmuş köyün hızı `koy.gun_sn` ile değişir; takvim sıçramasın diye `gun0` ve `t0` da birlikte güncellenmeli.
- Deneme: `npm test`; `node test/yerel.mjs 8130` açıkken `node test/ortak.cjs 8130` ve `node test/zaman.cjs 8130`.
- Para ve ambar tarayıcıda hesaplanır, sunucu hileyi denetlemez; ev ve tarla sahipliğini sunucu korur.
