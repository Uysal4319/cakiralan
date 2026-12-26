// İki oyuncu denemesi: node test/yerel.mjs 8130 çalışırken node test/ortak.cjs [port] [resim klasörü]
const {chromium,devices}=require(process.env.PW||'playwright');const PORT=process.argv[2]||8130,DIR=process.argv[3]||'/tmp',U='http://localhost:'+PORT+'/?koy=deneme-koyu';let bad=0;
const ok=(a,b)=>{console.log((a?'✓ ':'✗ ')+b);if(!a)bad++};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const ac=async(c,u=U)=>{const p=await c.newPage();p.on('pageerror',e=>{bad++;console.log('PE',e.stack.slice(0,400))});p.on('console',m=>m.type()=='error'&&!/ERR_|fonts|409|401|404/.test(m.text())&&console.log('CE',m.text().slice(0,300)));await p.route(/fonts\.g|accounts\.google/,r=>r.abort());await p.goto(u);await p.waitForFunction(()=>window.__o,null,{timeout:60000});await p.evaluate(()=>{window.DUR=1});await p.waitForFunction(()=>__o.OR.koy||/bulunamad/.test(document.querySelector('#koyde').textContent));return p};
const yeni=()=>b.newContext({...devices['Pixel 7'],viewport:{width:412,height:800},deviceScaleFactor:.7});
const cek=async(p,n)=>{await p.evaluate(()=>{const{S}=__o;Object.assign(S.kam,S.hedef);for(let i=0;i<3;i++)S.ciz(.05);__o.etYer()});await p.screenshot({path:DIR+'/'+n+'.png'})};
const yer=(p,ad,ev,tar)=>p.evaluate(async([ad,ev,tar])=>{const{S}=__o;if(__o.OR.durumu()=='kapi'){await __o.OR.hesap('kayitol',{kad:'k'+Math.random().toString(36).slice(2,10),sifre:'gizli123'});__o.devamGoster()}document.querySelector('#isim').value=ad;document.querySelector('#gir form').requestSubmit();S.tik({t:'ev',i:ev});document.querySelector('[data-a=evim]')?.click();if(tar)for(const i of tar)S.tik({t:'tarla',i});else document.querySelector('[data-a=oner]')?.click()},[ad,ev,tar]);
const kaydet=p=>p.evaluate(()=>{const o=__o.OR;o.kir=true;return o.kaydet()});
const c1=await yeni(),c2=await yeni();const [a,z]=await Promise.all([ac(c1),ac(c2)]);
ok(/henüz kimse yok/.test(await a.textContent('#koyde')),'boş köy yazısı');await cek(a,'giris');
for(const p of[a,z])await p.evaluate(async()=>{if(__o.OR.durumu()=='kapi'){await __o.OR.hesap('kayitol',{kad:'k'+Math.random().toString(36).slice(2,10),sifre:'gizli123'});__o.devamGoster()}});await yer(a,'Ertu <b>',141);await a.click('[data-a=basla]');await a.waitForFunction(()=>__o.mod=='oyun'&&__o.OR.kim.rev>0);ok(1,'birinci oyuncu yerleşti');await cek(a,'a1');
const L=await a.evaluate(()=>__o.O.benim());const ev2=await a.evaluate(()=>{const{O}=__o,K=O.S.kom;return K[0].ev});
// ikinci oyuncu, köyün eski halini görürken aynı evi ve tarlayı ister
await z.evaluate(()=>{});await yer(z,'Komşu',141,[L[0]]);await z.click('[data-a=basla]');await z.waitForFunction(()=>__o.OR.evSahip(141)&&__o.mod=='ev');
ok(await z.evaluate(()=>__o.mod=='ev'&&/başkası aldı/.test(document.querySelector('#tost').textContent)),'dolu ev reddedildi, seçime dönüldü');await cek(z,'z-dolu');
await z.evaluate(([l])=>{__o.S.tik({t:'ev',i:141})},[L]);ok(await z.evaluate(()=>/adlı oyuncunun/.test(document.querySelector('#tost').textContent)),'dolu eve dokununca sahibi yazar');
await z.evaluate(([ev,l])=>{const{S}=__o;S.tik({t:'ev',i:ev});document.querySelector('[data-a=evim]').click();S.tik({t:'tarla',i:l});},[ev2,L[0]]);ok(await z.evaluate(()=>!document.querySelectorAll('.say i.v').length),'dolu tarla seçilemez');
await z.click('[data-a=oner]');await cek(z,'z-sec');await z.click('[data-a=basla]');await z.waitForFunction(()=>__o.mod=='oyun'&&__o.OR.kim.rev>0);
const L2=await z.evaluate(()=>__o.O.benim());ok(L2.length&&!L2.some(i=>L.includes(i)),'öneri başkasının tarlasını vermez');
ok(await z.evaluate(()=>__o.O.S.kom[0].ev!=__o.O.S.ev),'köylü, evini seçen oyuncuya yer açar');
await a.evaluate(()=>__o.OR.tazele());ok(await a.evaluate(l=>__o.OR.komsu().length==1&&l.every(i=>__o.O.S.tar[i].o[0]=='p'),L2),'birinci, ikinciyi ve tarlalarını görür');
// ikinci ekiyor, birinci görüyor
await z.evaluate(i=>{const{O}=__o;Object.assign(O.S.tar[i],{st:'surulu'});O.isVer(i,'ek',{c:'nohut'});O.S.isler[0].p=.999;const w=O.S.isci[0];let n=0;while(O.S.isler.length&&n++<400)O.ilerle(.05)},L2[0]);
ok(await z.evaluate(i=>__o.O.S.tar[i].st=='ekili'&&__o.OR.kir,L2[0]),'ekim bitti, kayıt bekliyor');const n0=await (await fetch('http://localhost:'+PORT+'/sayac')).json();
await z.evaluate(()=>{for(let i=0;i<50;i++)__o.OR.tik()});const n1=await (await fetch('http://localhost:'+PORT+'/sayac')).json();ok(n1.POST+n1.GET-n0.POST-n0.GET<=1,'arka arkaya işler tek istekte: '+(n1.POST-n0.POST));
await kaydet(z);await a.evaluate(()=>__o.OR.tazele());ok(await a.evaluate(i=>__o.O.S.tar[i].st=='ekili'&&__o.O.S.tar[i].c=='nohut',L2[0]),'birinci, ikincinin ektiği nohudu görür');
await a.evaluate(i=>{__o.ac({t:'tarla',i})},L2[0]);ok(/Komşu adlı oyuncunun/.test(await a.textContent('#pic')),'tarla ekranında sahibi yazar');await a.evaluate(i=>{const{O,S}=__o;S.uc({x:O.mer[i][0],z:O.mer[i][1]+40,u:240,e:.9})},L2[0]);await cek(a,'a-komsu-tarla');
await a.evaluate(i=>__o.ac({t:'ev',i}),ev2);await cek(a,'a-komsu-ev');await a.evaluate(()=>__o.ac({t:'koy',s:'kom'}));await cek(a,'a-koy');await a.evaluate(()=>__o.ac({t:'koy',s:'def'}));await cek(a,'a-defter');
ok(await a.evaluate(i=>/elinde/.test(__o.O.tarlaAl(i)),L2[0]),'başka oyuncunun tarlası satın alınamaz');
// ikisi aynı boş tarlayı aynı anda alır
const bos=await a.evaluate(()=>{const{O}=__o;return O.mer.findIndex((_,i)=>!O.S.tar[i]&&O.alan[i]>1&&O.alan[i]<3)});for(const p of[a,z])await p.evaluate(i=>__o.ac({t:'tarla',i}),bos);
await Promise.all([a,z].map(p=>p.evaluate(()=>document.querySelector('#pic [data-e=tarlaAl]').click())));await a.waitForTimeout(700);const kim=await Promise.all([a,z].map(p=>p.evaluate(i=>[__o.O.S.tar[i]?.o,__o.O.S.para],bos)));ok(kim.filter(k=>k[0]=='ben').length==1&&Math.max(...kim.map(k=>k[1]))>kim.find(k=>k[0]=='ben')[1],'aynı tarla tek kişiye gider, parası yalnız ondan düşer');
await kaydet(z);await kaydet(a);
// kapatıp açma: kaydedilmemiş son iş tarayıcıdan gelir
await a.route('**/api/koy',r=>r.abort());const p0=await a.evaluate(()=>{__o.O.S.para=77777;__o.OR.kir=true;return __o.OR.kaydet().then(()=>__o.OR.kir)});ok(p0,'ağ yokken kayıt bekler');await a.close();
const a2=await ac(c1);await a2.click('#devam');await a2.waitForFunction(()=>__o.mod=='oyun');ok(await a2.evaluate(()=>__o.O.S.para==77777),'yetişmeyen kayıt sonraki girişte geldi');await kaydet(a2);
// başka cihaz
const kad=await a2.evaluate(()=>__o.OR.hes.ad);const c3=await yeni(),d=await ac(c3);await d.click('.hsek [data-g=gir]');await d.fill('#kad',kad);await d.fill('#ksif','yanlis');await d.click('#hgir');await d.waitForTimeout(500);ok(await d.evaluate(()=>__o.mod=='gir'&&/yanlış/.test(document.querySelector('#tost').textContent)),'yanlış şifre reddedilir');
await d.fill('#ksif','gizli123');await d.click('#hgir');await d.waitForFunction(()=>__o.mod=='oyun');ok(await d.evaluate(()=>__o.O.S.para==77777&&__o.O.S.ev==141),'aynı hesap başka cihazda açılır');await kaydet(d);await kaydet(a2);ok(await a2.evaluate(()=>!document.querySelector('#olay').hidden&&/Başka cihazda/.test(document.querySelector('#olay').textContent)),'eski ekran durur');await cek(a2,'a-baska');
// ayrılma
await z.evaluate(async()=>{__o.ac({t:'koy',s:'def'});document.querySelector('[data-e=bastan]').click();document.querySelector('[data-e=bastan]').click()});await z.waitForFunction(()=>__o.mod=='gir');await d.evaluate(()=>__o.OR.tazele());ok(await d.evaluate(i=>!__o.OR.komsu().length&&!(__o.O.S.tar[i]?.o||'').startsWith('p'),L2[0]),'ayrılanın evi ve tarlaları boşalır');
const y=await ac(await yeni(),'http://localhost:'+PORT+'/?koy=yok-boyle');ok(/bulunamadı/.test(await y.textContent('#koyde')),'yanlış davet');
await b.close();console.log(bad?bad+' sorun':'hepsi geçti');process.exit(bad?1:0)})().catch(e=>{console.error(e.message.slice(0,800));process.exit(1)});
