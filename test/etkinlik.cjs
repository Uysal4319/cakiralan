// Etkinliklerin hepsi başlar, sürer, kapanır: node test/yerel.mjs 8138 açıkken node test/etkinlik.cjs [port] [etkinlikler...]
const {chromium,devices}=require(process.env.PW||'playwright');const PORT=process.argv[2]||8138;let L=process.argv.slice(3).filter(x=>!x.includes('/'));let bad=0;const ok=(a,b)=>{console.log((a?'✓ ':'✗ ')+b);if(!a)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await(await b.newContext({...devices['Pixel 7'],viewport:{width:412,height:800},deviceScaleFactor:.3})).newPage();p.on('pageerror',e=>{bad++;console.log('PE',e.stack.slice(0,400))});await p.addInitScript(()=>{window.HATA_AT=1});await p.route(/fonts\.g|accounts\.google/,r=>r.abort());
await p.goto('http://localhost:'+PORT+'/?koy=deneme-koyu');await p.waitForFunction(()=>window.__o&&__o.OR.koy,null,{timeout:60000});
await p.evaluate(async()=>{window.DUR=1;const{O,S,OR}=__o;await OR.hesap('kayitol',{kad:'k'+Date.now()%1e7,sifre:'gizli123'});const L=O.mer.map((m,i)=>[i,Math.hypot(m[0]-225,m[1]+15)]).filter(([i])=>O.alan[i]>2.5&&!OR.tarSahip(i)).sort((a,b)=>a[1]-b[1]).slice(0,3).map(a=>a[0]);const ev=[143,144,145,146].find(i=>!OR.evSahip(i));await OR.katil('Z',ev,L);O.yeni('Z',ev,L);OR.kur();__o.oyna(1);const g=S.ciz;window._t=0;S.ciz=d=>{window._t++;return g(d)}});
if(!L.length)L=['kosu','dugun','gures','ates','mac','kardan','secim'];let once=null;
// süreyi elle ilerletir: her adım 0,05 sn, bir düğme varsa aralıkla basar
for(const t of L){const r=await p.evaluate(async t=>{const{S}=__o;__o.senBasla(t,1);const fz=new Set();let n=0,son=0;
  for(;n<2600&&S.sn&&S.sn.tip==t;n++){__o.adim(.05);if(n%4==0)S.ciz(.2);if(S.sn){fz.add(S.sn.faz);if(S.sn.faz=='son'){son=1;break}}if(n%5==0){const b=[...document.querySelectorAll('#pic .buy2:not([disabled]),#pic .aday')][0];if(b){b.click()}await new Promise(r=>setTimeout(r,75))}}
  const c=S.sn&&S.sn.tip;__o.senBit();return{t,son,c,fz:[...fz].join(),sn:!!S.sn,kapali:document.querySelector('#pan').hidden}},t);ok(r.son&&r.c==t&&!r.sn&&r.kapali,t+' başlar, biter, kapanır ('+r.fz+')')}
// yarıda bırakıp başkasına geçmek
const g=await p.evaluate(()=>{const{S}=__o;__o.senBasla('kosu',1);for(let i=0;i<60;i++)__o.adim(.05);__o.senBasla('dugun',1);__o.adim(.05);const u=t=>{const m=S.senlikYer(t);return Math.hypot(S.hedef.x-m[0],S.hedef.z-m[1])};S.ciz(.05);return S.sn.tip=='dugun'&&u('dugun')<25&&u('dugun')<u('kosu')});ok(g,'koşu yarıdayken düğüne geçince sahne de geçer');await p.evaluate(()=>__o.senBit());

await b.close();console.log(bad?bad+' sorun':'hepsi geçti');process.exit(bad?1:0)})().catch(e=>{console.error(e.message.slice(0,600));process.exit(1)});
