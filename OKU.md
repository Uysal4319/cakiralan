# Çakıralan ortak köy (Vercel)
- `public/`: oyun. `site/` klasöründen gelir, `arac/yama.py` bağlantıları işler, `ortak.js` sunucuyla konuşur. Yenilemek için `sh arac/guncelle.sh ../site`.
- `api/koy.mjs`, `lib/`: tek uç nokta. GET köyü okur, POST katil/bak/giris/kayit/tarla/ayril, sat/satinal/ilancek, imece/yardim, yonet (onay, cikar, giris, davet, hiz, harita).
- Ortam değişkenleri: `DATABASE_URL` (Neon), `KOY_KODU` (köyün değişmeyen kodu ve ilk davet kodu; yenilenen davet `koy.davet` sütununda durur), `YONETICI` (köyü yöneten oyuncunun numarası; boşsa kimse yönetemez), isteğe bağlı `GUN_SN` (köy günü saniyesi, 180).
- Köyün hızı, girişler, davet ve oyuncular oyundaki "Köyü yönet" ekranından değişir. Yetkiyi sunucu denetler.
- Mevki ve bina adları `koy.harita` içindedir, yalnız yönetici yazar. Tarla adlarını oyuncu kendi kaydına yazar, `gorunum` ile herkese gider.
- Alışveriş ve imece `hareket` tablosundan geçer: para ve mal satırı, oyuncunun kaydı onu işlediğini (`s.hl`) bildirince silinir. Böylece iki kez işlenmez, kaybolmaz.
- Şema değişince `SEMA` listesine yeniden çalıştırılabilir satır ekle; eksik tablo ya da sütun görülünce ilk istekte uygulanır.
- Deneme: `npm test`; `node test/yerel.mjs 8130` açıkken `node test/ortak.cjs 8130` ve `node test/zaman.cjs 8130`. `node test/yonet.cjs` için sunucuyu yeniden başlat, boş köy ister.
- Para ve ambar tarayıcıda hesaplanır, sunucu hileyi denetlemez; ev ve tarla sahipliğini sunucu korur.
