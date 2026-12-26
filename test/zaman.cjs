// Ortak takvim ve yokluk: node test/zaman.cjs [port]
const {chromium}=require(process.env.PW||'playwright');const PORT=process.argv[2]||8130;let bad=0;const ok=(a,b)=>{console.log((a?'✓ ':'✗ ')+b);if(!a)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:412,height:800},deviceScaleFactor:.6});p.on('pageerror',e=>{bad++;console.log('PE',e.stack.slice(0,500))});await p.route(/fonts\.g/,r=>r.abort());
await p.goto('http://localhost:'+PORT+'/?koy=deneme-koyu');await p.waitForFunction(()=>window.__o&&__o.OR.koy,null,{timeout:60000});
const r=await p.evaluate(async()=>{window.DUR=1;const{O,S,OR}=__o,r={};const L=O.mer.map((m,i)=>[i,Math.hypot(m[0]-225,m[1]+15)-O.alan[i]*12]).filter(([i])=>O.alan[i]>2.5&&!OR.tarSahip(i)).sort((a,b)=>a[1]-b[1]).slice(0,4).map(a=>a[0]);const ev=OR.evSahip(144)?141:144;await OR.hesap('kayitol',{kad:'zaman'+Date.now()%1e6,sifre:'gizli123'});await OR.katil('Z',ev,L);O.yeni('Z',ev,L);OR.kur();__o.oyna(1);let k=0;OR.gun=()=>g;let g=O.S.gun+.0;
 const A=O.S;Object.assign(A.tar[L[0]],{st:'ekili',c:'bugday',g:.1,nem:.5});Object.assign(A.tar[L[1]],{st:'ekili',c:'nohut',g:1});Object.assign(A.tar[L[2]],{st:'bahce',m:'elma',dik:A.gun-900,ol:0});A.tar[L[3]].icar=A.gun+50;A.hay.tavuk.n=10;A.inv.yem=5;const para=A.para;
 // iş hızı
 O.isVer(L[3],'sur');const g0=g;while(A.isler.length&&g<g0+5){g+=.02;OR.ilerle()}r.surGun=+(g-g0).toFixed(2);const p1=A.para;
 // canlı oynarken takvim köyün saatini izler
 r.fark=Math.abs(A.gun+A.t-g)<1e-6;
 // 20 gün gerçek ara = 9600 köy günü
 const t0=performance.now();g+=9600;const d=OR.ilerle();r.ms=Math.round(performance.now()-t0);r.gun=Math.round(d);r.yetis=Math.abs(A.gun+A.t-g)<1e-3;
 r.zarar=[A.para==p1,A.hay.tavuk.n==10,A.hay.tavuk.sag==1,A.tar[L[0]].g==1,A.tar[L[0]].h==1,A.tar[L[1]].st=='ekili',A.tar[L[2]].ol==1,A.tar[L[3]].icar>A.gun,A.olay==null];r.yok=O.yok;
 // hava iki tarayıcıda aynı mı: iki kez üret
 const hv=()=>{const s=JSON.stringify(O.S),a=[];for(let i=0;i<40;i++){g+=.5;O.ilerle(.5);a.push(O.S.hava+O.S.sic);if(O.S.olay)O.S.olay=null}O.yukle(JSON.parse(s));OR.kur();return a.join()};const g1=g,h1=hv();g=g1;r.hava=h1==hv();
 // uzun canlı oyun: bütün olaylar açılıp kapanır
 g=O.S.gun+O.S.t;let ol=0;const t1=performance.now();while(ol<25&&performance.now()-t1<20000){g+=.25;__o.adim(.05);OR.ilerle();if(O.S.olay){ol++;const q=O.S.olay;O.olaySec(0);document.querySelector('#olay').hidden=true}}r.olay=ol;r.nan=JSON.stringify(O.S).includes('null,"t"')||!isFinite(O.S.para);OR.kir=true;await OR.kaydet();r.rev=OR.kim.rev;r.boy=OR.kim.s.length;return r});
console.log(JSON.stringify(r));ok(r.surGun<2.5,'tarla sürmek '+(r.surGun*3).toFixed(1)+' dakika');ok(r.fark&&r.yetis,'takvim köyün saatini izler');ok(r.ms<4000,'20 gün aradan dönüş '+r.ms+' ms');ok(r.zarar.every(Boolean)&&!r.yok,'yokken zarar yok');ok(r.hava,'hava herkeste aynı');ok(!r.nan&&r.rev>0,'uzun oyun kaydı '+Math.round(r.boy/1024)+' KB');
await b.close();process.exit(bad?1:0)})().catch(e=>{console.error(e.message.slice(0,800));process.exit(1)});
