#!/bin/sh
# Tek kişilik oyundaki yenilikleri ortak sürüme alır: sh arac/guncelle.sh /yol/cakiralan-oyun/site
set -e; cd "$(dirname "$0")/.."; cp public/ortak.js /tmp/ortak.js.sakla
cp "$1"/* public/; cp /tmp/ortak.js.sakla public/ortak.js
sed -i '/^if(typeof module/s/GOREV,HAVA/GOREV,MEYVE,HAVA/' public/veri.js
python3 arac/yama.py; node arac/sinir.cjs; for f in public/*.js; do node --check "$f"; done; echo tamam
