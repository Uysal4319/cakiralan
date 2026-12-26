// Sunucunun denetlediği sınırları haritadan üretir: node arac/sinir.cjs
const fs=require('fs'),p=require('path'),Y=p.join(__dirname,'../public/');
const V=require(Y+'veri.js'),K=JSON.parse(fs.readFileSync(Y+'koy.json'));K.dis=JSON.parse(fs.readFileSync(Y+'dis.json'));
const O=require(Y+'oyun.js')(K);
fs.writeFileSync(p.join(__dirname,'../lib/sinir.json'),JSON.stringify({ev:K.b.map((b,i)=>!O.evDegil(i)&&b[2]*b[3]>=45?i:-1).filter(i=>i>=0),alan:O.alan.map(a=>Math.round(a*100)/100),urun:Object.keys(V.URUN),meyve:Object.keys(V.MEYVE||{kiraz:1,erik:1,armut:1,elma:1,ceviz:1})}));
