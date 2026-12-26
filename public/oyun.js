// Oyun kuralları. Çizim ve arayüzden bağımsızdır, Node içinde de çalışır.
if(typeof require!='undefined'&&typeof URUN=='undefined')Object.assign(globalThis,require('./veri.js'));
function Oyun(K){ // K: koy.json
 const O={S:null,haber:()=>{},degisti:()=>{},bitti:()=>{},vardi:()=>{},cuma:()=>{},olayOlur:()=>true,gorevOldu:()=>{},ortak:null,yok:0};
 const alan=[],mer=[];
 for(const p of K.f){let a=0,cx=0,cy=0;for(let i=0,n=p.length;i<n;i+=2){const x=p[i],y=p[i+1],X=p[(i+2)%n],Y=p[(i+3)%n],c=x*Y-X*y;a+=c;cx+=(x+X)*c;cy+=(y+Y)*c}alan.push(Math.abs(a/2)/1000);mer.push([cx/3/a,cy/3/a])}
 O.alan=alan;O.mer=mer;
 // --- yol ağı
 const dug=[],kom=[],ix=new Map();
 const nod=(x,z)=>{const k=Math.round(x)+','+Math.round(z);let i=ix.get(k);if(i===undefined){i=dug.length;ix.set(k,i);dug.push([x,z]);kom.push([])}return i};
 for(const r of K.dis?K.r.concat(K.dis.r):K.r){let o=-1;for(let i=1;i<r.length;i+=2){const n=nod(r[i],r[i+1]);if(o>=0&&o!=n){const d=Math.hypot(dug[n][0]-dug[o][0],dug[n][1]-dug[o][1]);kom[o].push([n,d]);kom[n].push([o,d])}o=n}}
 // kopuk uçları en yakın düğüme bağla
 dug.forEach((p,i)=>{if(kom[i].length==1){let b=-1,m=12;dug.forEach((q,j)=>{if(j!=i&&j!=kom[i][0][0]){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d<m){m=d;b=j}}});if(b>=0){kom[i].push([b,m]);kom[b].push([i,m])}}});
 const enYakin=(x,z)=>{let b=0,m=1e9;dug.forEach((p,i)=>{const d=(p[0]-x)**2+(p[1]-z)**2;if(d<m){m=d;b=i}});return b};
 O.yol=(ax,az,bx,bz)=>{const duz=Math.hypot(ax-bx,az-bz),s=enYakin(ax,az),t=enYakin(bx,bz);let y=[[ax,az],[bx,bz]];
  if(duz>60&&s!=t){const D=new Float64Array(dug.length).fill(1e9),P=new Int32Array(dug.length).fill(-1),B=new Uint8Array(dug.length);D[s]=0;const q=[s];
   while(q.length){let bi=0;for(let i=1;i<q.length;i++)if(D[q[i]]<D[q[bi]])bi=i;const u=q.splice(bi,1)[0];if(B[u])continue;B[u]=1;if(u==t)break;for(const [v,w]of kom[u])if(D[u]+w<D[v]){D[v]=D[u]+w;P[v]=u;q.push(v)}}
   if(P[t]>=0){const r=[];for(let u=t;u>=0;u=P[u])r.push(dug[u]);r.reverse();const uz=D[t]+Math.hypot(ax-r[0][0],az-r[0][1])+Math.hypot(bx-dug[t][0],bz-dug[t][1]);if(uz<duz*3)y=[[ax,az],...r,[bx,bz]]}}
  return y.map(p=>[Math.round(p[0]*10)/10,Math.round(p[1]*10)/10])};
 O.uzun=y=>{let l=0;for(let i=1;i<y.length;i++)l+=Math.hypot(y[i][0]-y[i-1][0],y[i][1]-y[i-1][1]);return l};
 O.yolda=(y,d)=>{for(let i=1;i<y.length;i++){const l=Math.hypot(y[i][0]-y[i-1][0],y[i][1]-y[i-1][1]);if(d<=l||i==y.length-1){const t=l?Math.min(1,d/l):1;return[y[i-1][0]+(y[i][0]-y[i-1][0])*t,y[i-1][1]+(y[i][1]-y[i-1][1])*t,Math.atan2(y[i][1]-y[i-1][1],y[i][0]-y[i-1][0])]}d-=l}return[...y[0],0]};
 // --- yardımcılar
 const sinir=(v,a,b)=>Math.max(a,Math.min(b,v)),R=Math.random;
 O.tl=n=>Math.round(n).toLocaleString('tr-TR')+' ₺';O.kg=n=>n>=10000?(n/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})+' ton':Math.round(n).toLocaleString('tr-TR')+' kg';
 O.yg=()=>O.S.gun%360;O.ay=()=>Math.floor(O.yg()/30);O.gunu=()=>O.yg()%30+1;O.yil=()=>Math.floor(O.S.gun/360)+1;
 O.para=n=>{O.S.para+=n};O.itibar=n=>{O.S.itibar=sinir(O.S.itibar+n,0,100)};O.ekle=(k,n)=>{O.S.inv[k]=(O.S.inv[k]||0)+n};
 O.benim=()=>Object.keys(O.S.tar).filter(i=>O.S.tar[i].o=='ben').map(Number);O.donum=()=>O.benim().reduce((a,i)=>a+alan[i],0);
 O.fiyat=k=>MAL[k].fiyat*(O.S.fiy[k]||1);
 O.hasar=h=>{const a=O.benim().filter(i=>O.S.tar[i].st=='ekili'&&O.S.tar[i].g>.15);if(a.length)O.S.tar[a[Math.floor(R()*a.length)]].h-=h};
 const log=(m,t='')=>{O.S.log.unshift({g:O.S.gun,m});O.S.log.length=Math.min(O.S.log.length,40);O.haber(m,t)};O.log=log;
 const ev=()=>K.b[O.S.ev];
 const bosTarla=O.bosTarla=o=>({o,st:'bos',c:null,g:0,h:1,nem:.55,ot:.1,gub:0,top:1,son:null,su:1,pen:1,r:0});
 // --- yeni oyun
 O.yeni=(ad,evNo,tarlalar,es)=>{
  const S=O.S={v:3,ad,ev:evNo,gun:O.ortak?Math.floor(O.ortak.gun()):69,t:0,para:140000,itibar:30,tar:{},inv:{yem:60,odun:200,saman:300},hay:{},yapi:{},arac:{},isler:[],isci:[],fiy:{},hava:'gunes',sic:5,kar:0,borc:0,log:[],olay:null,sonOlay:O.ortak?Math.floor(O.ortak.gun()):69,gorev:0,imece:0,imalat:[],mera:0,coban:0,ad2:{},evAd:{},mevki:[],kom:[],say:{sur:0,ek:0,gubre:0,hasat:0,satis:0,yumurta:0,selam:0,odun:0,imalat:0},no:1};if(es)for(const k of['ad2','evAd','mevki','degil'])if(es[k])S[k]=JSON.parse(JSON.stringify(es[k]));
  for(const h in HAYVAN)S.hay[h]={n:0,sag:1,urun:0,yav:[],ac:0,son:-1};
  for(const y in YAPI)S.yapi[y]=0;
  for(const i of tarlalar)S.tar[i]={...bosTarla('ben'),miras:1};
  S.isci=[{x:ev()[0],z:ev()[1],is:null,yol:null,d:0}];
  // komşular: eve yakın farklı evler ve yakın tarlalar
  const evler=K.b.map((b,i)=>[i,Math.hypot(b[0]-ev()[0],b[1]-ev()[1])]).filter(([i,d])=>d>45&&d<420&&!O.evDegil(i)&&K.b[i][2]*K.b[i][3]>70).sort((a,b)=>a[1]-b[1]);
  if(O.ortak){KOMSU.forEach(k=>S.kom.push({ad:k[0],ev:-1,urun:[k[1],k[2]],selam:-99,istek:null}));O.ortak.kur()}else KOMSU.forEach((k,n)=>{const e=evler[Math.floor((n+.4)*evler.length/KOMSU.length)];if(!e)return;const c=K.b[e[0]];
   const t=mer.map((m,i)=>[i,Math.hypot(m[0]-c[0],m[1]-c[1])]).filter(([i])=>!S.tar[i]&&alan[i]>1.5).sort((a,b)=>a[1]-b[1]).slice(n*3,n*3+4);
   for(const [i]of t)S.tar[i]={...bosTarla('k'+n)};S.kom.push({ad:k[0],ev:e[0],urun:[k[1],k[2]],selam:-99,istek:null})});
  istekler();for(const k in MAL)S.fiy[k]=.92+R()*.16;komsuGun();
  log('Hoş geldin '+ad+'. '+(O.ortak?'Köyde şimdi '+AYLAR[O.ay()].toLocaleLowerCase('tr')+' ayı.':'Mart ayı, tarlaları sürüp yazlık ekime hazırlanma zamanı.'));return S};
 // tarla haritası yenilenince (sürüm 2 -> 3) kayıttaki her tarlayı en yakın yeni tarlaya taşı
 O.tasi=s=>{if(!s||s.v!=2)return s;const dolu=new Set(),es={},al=i=>{if(es[i]!==undefined)return es[i];const x=K.e2[i*2],z=K.e2[i*2+1];let b=-1,m=1e9;mer.forEach((p,j)=>{if(dolu.has(j))return;const d=Math.hypot(p[0]-x,p[1]-z);if(d<m){m=d;b=j}});dolu.add(b);return es[i]=b};
  const cev=o=>Object.fromEntries(Object.entries(o||{}).map(([i,v])=>[al(+i),v])),ben=Object.keys(s.tar).filter(i=>s.tar[i].o=='ben');ben.forEach(i=>al(+i));
  s.tar=cev(s.tar);s.ad2=cev(s.ad2);for(const j of s.isler)if(j.f!==undefined)j.f=al(+j.f);s.v=3;return s};
 O.yukle=s=>{O.S=s;return s};
 const istekler=()=>{const a=['balik','yumurta','sut','peynir','odun','bugday','patates','un','bal','domates','nohut'];const M={balik:5,yumurta:30,sut:15,peynir:4,odun:150,bugday:120,patates:60,un:30,bal:3,domates:40,nohut:20};O.S.kom.forEach(k=>{const m=a[Math.floor(R()*a.length)];k.istek={m,n:M[m]}})};
 // --- tarla işleri
 O.sonra=i=>{const t={...O.S.tar[i]};for(const j of O.S.isler)if(j.f==i){if(j.tip=='sur'){t.st='surulu';t.c=null}else if(j.tip=='dik'){t.st='bahce';t.m=j.m;t.ol=0;t.c=null}else if(j.tip=='ek'){t.st='ekili';t.c=j.c;t.g=0}else if(j.tip=='hasat'){if(URUN[t.c]?.cok)t.g=.4;else{t.st='bos';t.c=null;t.g=0}}else t['_'+j.tip]=1}return t};
 // ekim uygunluğu: 0 gün = tam zamanı, artı = kaç gün dışında
 O.disi=c=>{const [a,b]=URUN[c].ekim,y=O.yg();if(y>=a&&y<=b)return 0;return Math.min((a-y+360)%360,(y-b+360)%360)};
 O.olur=(i,tip,c)=>{const t=O.sonra(i),T=O.S.tar[i];if(!T||T.o!='ben')return'Bu tarla senin değil.';
  if(tip=='dik')return T.icar?'İcarlı tarlaya ağaç dikilmez.':t.st=='bos'||t.st=='surulu'?'':t.st=='bahce'?'Burada zaten bahçe var.':'Önce ürünü hasat et.';
  if(tip=='meyve')return t.st!='bahce'||!t.ol?'Meyve daha olmadı.':t._meyve?'Sırada.':'';
  if(tip=='sur')return t.st=='bos'?'':t.st=='bahce'?'Burası meyve bahçesi.':t.st=='surulu'?'Zaten sürülü.':'Tarlada ürün var.';
  if(tip=='ek')return t.st!='surulu'?'Önce sürmelisin.':O.disi(c)>45?'Mevsimi değil, tohum tutmaz.':'';
  if(tip=='gubre')return t.st=='bos'?'Önce sür.':t.gub||t._gubre?'Bu sezon gübrelendi.':t.g>.7?'Artık geç.':'';
  if(tip=='sula')return t.st!='ekili'&&t.st!='bahce'?'Tarlada ürün yok.':t._sula?'Sırada.':t.nem>.8?'Toprak yeterince nemli.':'';
  if(tip=='capa')return t.st!='ekili'||t.g>=1?'Gerek yok.':t._capa?'Sırada.':t.ot<.12?'Tarla temiz.':'';
  if(tip=='ilac')return!t.zar?'Zararlı yok.':t._ilac?'Sırada.':'';
  if(tip=='hasat')return t.st!='ekili'||t.g<1?'Daha olgunlaşmadı.':'';return''};
 O.bedel=(i,tip,o={})=>{const a=alan[i];let p=IS[tip].mazot*a;if(tip=='ek')p+=URUN[o.c].tohum*a;if(tip=='dik')p+=MEYVE[o.m].fidan*a;if(tip=='gubre'&&!o.ahir)p+=480*a;if(o.bicer)p=420*a;return Math.round(p)};
 O.isVer=(i,tip,o={})=>{const h=O.olur(i,tip,o.c);if(h)return h;const p=O.bedel(i,tip,o);if(O.S.para<p)return'Paran yetmiyor: '+O.tl(p)+' gerekiyor.';
  if(o.ahir){const g=alan[i]*400;if((O.S.inv.ahirgubre||0)<g)return O.kg(g)+' ahır gübresi gerekiyor.';O.S.inv.ahirgubre-=g}
  O.para(-p);O.S.isler.push({no:O.S.no++,tip,f:i,p:0,b:p,...o});O.degisti();return''};
 O.orman=tip=>{if(O.S.isler.some(j=>j.tip==tip))return'Bu iş zaten sırada.';const b=IS[tip].mazot;if(O.S.para<b)return'Mazot parası yok.';
  if(tip=='topla'&&!O.mevsimOrman())return'Bu mevsim ormanda toplanacak bir şey yok.';
  const e=ev();let m=1e9,n=null;for(let i=0;i<K.t.length;i+=3*7){const d=Math.hypot(K.t[i]-e[0],K.t[i+1]-e[1]);if(d<m&&d>150){m=d;n=[K.t[i],K.t[i+1]]}}
  O.para(-b);O.S.isler.push({no:O.S.no++,tip,yer:n,p:0,b});O.degisti();return''};
 O.mevsimOrman=()=>{const a=O.ay();return a==3||a==4||a==9||a==10?'mantar':a==8?'kusburnu':null};
 // --- baraj: köyden arabayla gidilir, kıyıda olta atılır
 O.kiyi=[-2892,2071];O.balikKat=()=>[.45,.5,.75,1,1.15,1,.9,.9,1.05,1.1,.8,.5][O.ay()];
 O.balik=()=>{if(O.S.isler.some(j=>j.tip=='balik'))return'Zaten balığa gidiyorsun.';if(O.S.hava=='firtina')return'Fırtınada göle gidilmez.';const b=IS.balik.mazot;if(O.S.para<b)return'Yol ve yem parası yok.';O.para(-b);O.S.isler.push({no:O.S.no++,tip:'balik',yer:O.kiyi,p:0,b});O.degisti();return''};
 O.balikIs=()=>O.S.isler.find(j=>j.tip=='balik');O.balikta=()=>{const j=O.balikIs();return j&&j.kim!==undefined&&O.S.isci[j.kim]&&!O.S.isci[j.kim].yol&&O.S.isci[j.kim].is==j.no?j:null};
 O.iptal=no=>{const j=O.S.isler.find(x=>x.no==no);if(!j)return;if(!j.kim&&j.kim!==0){// bağlı sonraki işler de düşer
   const s=O.S.isler.filter(x=>x.no>=no&&(x.no==no||(x.f!==undefined&&x.f==j.f))&&x.kim===undefined);for(const x of s){O.para(x.b);if(x.ahir)O.ekle('ahirgubre',alan[x.f]*400)}O.S.isler=O.S.isler.filter(x=>!s.includes(x));O.degisti()}};
 const carpan=j=>{const A=O.S.arac;let h=O.ortak?4:1;if(j.tip=='balik')return h;if(A.traktor&&j.tip!='topla')h*=1.7;if(j.tip=='sur'&&A.pulluk)h*=1.6;if(j.tip=='ek'&&A.mibzer)h*=2;if((j.tip=='hasat'||j.tip=='odun')&&A.romork)h*=1.4;if(j.tip=='hasat'&&(A.bicer||j.bicer))h*=6;if(j.tip=='sula'&&A.sulama)h*=3;if(O.S.imece>0)h*=2.5;return h};
 const yer=j=>j.f!==undefined?mer[j.f]:j.yer;
 O.verimTahmin=(i)=>{const t=O.S.tar[i],u=URUN[t.c];return alan[i]*u.verim*t.top*(t.gub?1.25:.9)*(1-.35*t.ot)*sinir(t.h,.05,1)*t.pen*(1-(1-t.su)*u.su)*(t.mib?1.06:1)};
 // meyve bahçesi: aşılı fidan dört ayda tutar, üç yılda tam boya gelir
 O.agacYas=t=>(O.S.gun-t.dik)/360;O.agacKat=t=>{const y=O.agacYas(t);return y<.2?0:Math.min(1,.35+.24*y)};
 O.meyveTahmin=i=>{const t=O.S.tar[i];return alan[i]*MEYVE[t.m].verim*Math.max(.35,O.agacKat(t))*(t.gub?1.25:1)*sinir(t.h,.1,1)*sinir(t.su,.4,1)};
 O.meyveGun=t=>{const m=MEYVE[t.m],y=O.yg();let d=m.hasat[0]-y;if(d<=0)d+=360;if((O.S.gun+d-t.dik)/360<.2)d+=360;return d};
 O.sok=i=>{const S=O.S,t=S.tar[i],p=Math.round(alan[i]*400);if(!t||t.st!='bahce')return'Burada bahçe yok.';if(S.isler.some(j=>j.f==i))return'Bahçede iş var.';if(S.para<p)return'Paran yetmiyor.';O.para(-p);O.ekle('odun',Math.round(alan[i]*60*Math.min(3,O.agacYas(t))));S.tar[i]={...bosTarla('ben'),top:t.top,...(t.miras&&{miras:1})};log(O.ad(i)+': ağaçlar söküldü, tarla boş.');O.degisti();return''};
 const bitir=j=>{const S=O.S,t=j.f!==undefined?S.tar[j.f]:null;
  if(j.tip=='sur'){t.st='surulu';t.c=null;t.ot=0;t.gub=0;S.say.sur++}
  else if(j.tip=='ek'){const d=O.disi(j.c);Object.assign(t,{st:'ekili',c:j.c,g:0,h:1,ot:.05,su:1,r:0,zar:0,mib:S.arac.mibzer?1:0,pen:(1-d*.013)*(t.son==j.c&&!URUN[j.c].cok?.85:1),yas:0});S.say.ek++}
  else if(j.tip=='dik'){Object.assign(t,{st:'bahce',m:j.m,dik:S.gun,c:null,g:0,ol:0,h:1,su:1,gub:0,ot:0,zar:0});S.say.dik=(S.say.dik||0)+1;log(O.ad(j.f)+': '+MEYVE[j.m].ad.toLowerCase()+' fidanları dikildi.','iyi')}
  else if(j.tip=='meyve'){const v=Math.max(1,Math.round(O.meyveTahmin(j.f)*(1+(j.el||0))));O.ekle(t.m,v);S.say.meyve=(S.say.meyve||0)+1;t.ol=0;t.gub=0;log(O.ad(j.f)+': '+O.kg(v)+' '+MEYVE[t.m].ad.toLowerCase()+' ambara girdi.','iyi');O.bitti('meyve',j.f,t.m,v)}
  else if(j.tip=='gubre'){t.gub=1;if(j.ahir)t.top=Math.min(1.25,t.top+.1);S.say.gubre++}
  else if(j.tip=='sula')t.nem=1;else if(j.tip=='capa')t.ot=0;else if(j.tip=='ilac')t.zar=0;
  else if(j.tip=='hasat'){const u=URUN[t.c],v=Math.round(O.verimTahmin(j.f)*(1+(j.el||0)));O.ekle(t.c,v);S.say.hasat++;if(u.bitki=='basak'&&t.c!='sogan')O.ekle('saman',Math.round(v*.7));
   log(O.ad(j.f)+': '+O.kg(v)+' '+u.ad.toLowerCase()+' ambara girdi.','iyi');O.bitti('hasat',j.f,t.c,v);t.top=sinir(t.top+(u.toprak||-.06),.55,1.25);t.son=t.c;
   if(u.cok&&++t.yas<9)Object.assign(t,{g:.4,r:0,gub:0,h:1,su:1});else Object.assign(t,{st:'bos',c:null,g:0,gub:0,zar:0})}
  else if(j.tip=='odun'){O.ekle('odun',400);S.say.odun+=400;log('Ormandan 400 kg odun geldi.','iyi')}
  else if(j.tip=='topla'){const m=O.mevsimOrman()||'kusburnu',n=m=='mantar'?Math.round(6+R()*9):Math.round(18+R()*16);O.ekle(m,n);log(n+' kg '+MAL[m].ad.toLowerCase()+' topladın.','iyi')}
  else if(j.tip=='balik'){const n=j.av!==undefined?j.av:Math.round((4+R()*6)*O.balikKat());S.say.balik=(S.say.balik||0)+1;if(n){O.ekle('balik',n);log('Barajdan '+n.toLocaleString('tr-TR')+' kg sazan tuttun.','iyi')}else log('Oltan boş kaldı. Göl bu, bir dahaki sefere.')}
  if(j.tip!='hasat'&&j.tip!='meyve')O.bitti(j.tip,j.f,null,j.av);S.isler=S.isler.filter(x=>x!==j);gorevBak();O.degisti()};
 // --- kendi elinle: oran 0..1 toplananın payı, bereket en çok %15. Yarım kalırsa kalanı traktör bitirir
 // şenlik bitti: puan 0..1. Ödül metnini döndürür
 O.senlikBitti=(t,p,ham)=>{const S=O.S,s=SENLIK[t];S.sen=S.sen||{};S.senEn=S.senEn||{};S.sen[t]=S.gun;const yeni=ham>(S.senEn[t]||0);if(yeni)S.senEn[t]=ham;const odul=t=='gures'?[0,4000,9000,20000][ham]||0:t=='mac'?ham>=3?1500:0:0,i=Math.round(1+p*(t=='dugun'?6:5));O.itibar(i);if(odul)O.para(odul);if(t=='kardan')S.kardan=1;let tavuk='';if(t=='kosu'&&ham==5){if(O.dolu('kumes')<O.kap('kumes')){S.hay.tavuk.n++;tavuk='kumes'}else{O.para(HAYVAN.tavuk.sat);tavuk='sat'}}S.say.sen=(S.say.sen||0)+1;log(s.ad+' etkinliğine katıldın.'+(odul?' '+O.tl(odul)+' ödül aldın.':''),'iyi');gorevBak();O.degisti();return{odul,i,yeni,tavuk}};
 // muhtar adayları köylüden çıkar. Seçilenin vaadi iki yıl geçerli kalır
 O.adaylar=ben=>{const S=O.S,y=Math.floor(S.gun/360),n=S.kom.length,a=S.kom.find(q=>/^Muhtar /.test(q.ad))||S.kom[y%n],b=S.kom[(y+1)%n]===a?S.kom[(y+2)%n]:S.kom[(y+1)%n],L=[{ad:a.ad,v:'destek',vm:'Her haneye 8.000 ₺ tohum desteği'},{ad:b.ad,v:'senlik',vm:'Köyde etkinlikler iki kat sık olacak'}];if(ben)L.push({ad:S.ad,v:'maas',ben:1,vm:'Sen kazanırsan ayda 3.000 ₺ muhtar maaşı'});return L};
 O.muhtarOldu=a=>{const S=O.S;S.muhtar={ad:a.ad,v:a.v,ben:a.ben||0,gun:S.gun};const es=S.kom.find(q=>/^Muhtar /.test(q.ad));if(es&&es.ad!=a.ad)es.ad=es.ad.slice(7)+' Amca';if(a.v=='destek')O.para(8000);if(a.ben)O.itibar(10);log('Köyün yeni muhtarı '+a.ad+'.','iyi')};
 const elSay=()=>{O.S.say.el=(O.S.say.el||0)+1;gorevBak();O.degisti()};
 O.elHasat=(i,oran,bz=0)=>{const S=O.S,t=S.tar[i];if(!t||t.st!='ekili'||t.g<1)return'';let j=S.isler.find(x=>x.f==i&&x.tip=='hasat');if(oran>=1){if(j&&j.kim===undefined)O.para(j.b);j=j||{tip:'hasat',f:i};j.el=.1+bz;bitir(j);elSay();return''}
  if(!j){const h=O.isVer(i,'hasat');if(h)return h;j=S.isler[S.isler.length-1]}j.p=Math.min(.95,j.p+oran*.9);O.degisti();return''};
 // bahçede kendi elinle: tamamı toplanırsa %10 fazla; dikimde kalanı köylü bitirir
 const elIs=(i,tip,oran,bz,o)=>{const S=O.S;let j=S.isler.find(x=>x.f==i&&x.tip==tip);if(!j&&tip=='meyve'&&oran>=1){if(!S.tar[i]?.ol)return'';j={tip,f:i,b:0}}if(!j){const h=O.isVer(i,tip,o);if(h)return h;j=S.isler[S.isler.length-1]}if(oran>=1){if(tip=='meyve'){j.el=.1+bz;if(j.kim===undefined)O.para(j.b)}bitir(j);elSay();return''}j.p=Math.min(.95,j.p+oran*.9);O.degisti();return''};
 O.elMeyve=(i,oran,bz=0)=>elIs(i,'meyve',oran,bz,{});O.elDik=(i,m,oran)=>elIs(i,'dik',oran,0,{m});
 O.elTopla=(h,oran,bz=0)=>{const d=O.S.hay[h];if(oran<=0)return'';d.urun*=1+(.1+bz)*oran;const e=O.topla(h);elSay();return e};
 O.elOrmanOlur=()=>O.S.gun-(O.S.elOrman??-9)<3?'Bugünlük ormandan yeter. Birkaç gün sonra yine gel.':'';
 O.elOrman=(tip,oran,bz=0)=>{if(oran<=0)return 0;const S=O.S,m=tip=='odun'?'odun':O.mevsimOrman();if(!m)return 0;const n=Math.round((m=='odun'?300:m=='mantar'?14:32)*oran*(1+bz));O.ekle(m,n);if(m=='odun')S.say.odun+=n;S.elOrman=S.gun;elSay();log('Ormandan '+n+' kg '+MAL[m].ad.toLowerCase()+' getirdin.','iyi');return n};
 const isciAdim=(w,k,dt)=>{const S=O.S;let sure=dt,don=0;
  while(sure>1e-6&&don++<20){
   if(w.is==null){const j=S.isler.find(x=>x.kim===undefined&&!S.isler.some(y=>y!==x&&y.no<x.no&&y.f!==undefined&&y.f==x.f));
    if(j){j.kim=k;w.is=j.no;const m=yer(j);w.yol=O.yol(w.x,w.z,m[0],m[1]);w.d=0}
    else if(!w.yol){const e=ev();if(Math.hypot(w.x-e[0],w.z-e[1])<14)return;w.yol=O.yol(w.x,w.z,e[0],e[1]);w.d=0}}
   if(w.yol){const L=O.uzun(w.yol),h=(w.uzak||S.isler.some(x=>x.no==w.is&&x.tip=='balik')?7:1)*(S.arac.traktor?900:620)*(O.ortak?6:1),g=(L-w.d)/h;if(g>sure){w.d+=sure*h;sure=0;[w.x,w.z,w.a]=O.yolda(w.yol,w.d);return}sure-=Math.max(0,g);[w.x,w.z,w.a]=O.yolda(w.yol,L);w.yol=null;if(w.is==null){w.uzak=0;return}const v=S.isler.find(x=>x.no==w.is);w.uzak=0;if(v&&v.tip=='balik')O.vardi(v)}
   const j=S.isler.find(x=>x.no==w.is);if(!j){w.is=null;continue}
   const hiz=(j.f!==undefined?IS[j.tip].hiz/alan[j.f]:1/IS[j.tip].sure)*carpan(j),g=(1-j.p)/hiz;
   if(g>sure){j.p+=sure*hiz;sure=0}else{sure-=g;j.p=1;bitir(j);w.is=null;if(j.tip=='balik')w.uzak=1}}};
 // --- hayvancılık
 O.kap=ev=>YAPI[ev].kap[O.S.yapi[ev]];O.dolu=e=>Object.keys(HAYVAN).filter(h=>HAYVAN[h].ev==e).reduce((a,h)=>a+O.S.hay[h].n+O.S.hay[h].yav.reduce((x,y)=>x+y.n,0),0);
 O.yapiAl=y=>{const Y=YAPI[y],s=O.S.yapi[y],p=Y.fiyat[s];if(p===undefined)return'En üst seviyede.';if(O.S.para<p)return'Paran yetmiyor.';O.para(-p);O.S.yapi[y]++;log(Y.ad+(s?' büyütüldü.':' hazır.'),'iyi');O.degisti();return''};
 O.hayAl=(h,n)=>{const H=HAYVAN[h];if(O.dolu(H.ev)+n>O.kap(H.ev))return YAPI[H.ev].ad+' yeterli değil.';const p=H.al*n;if(O.S.para<p)return'Paran yetmiyor.';O.para(-p);O.S.hay[h].n+=n;gorevBak();O.degisti();return''};
 O.haySat=(h,n)=>{const d=O.S.hay[h];if(d.n<n)return'O kadar yok.';d.n-=n;O.para(Math.round(HAYVAN[h].sat*n*(.6+.4*d.sag)));O.degisti();return''};
 O.topla=h=>{const d=O.S.hay[h],H=HAYVAN[h],n=Math.floor(d.urun);if(n<1)return'Henüz bir şey yok.';d.urun-=n;O.ekle(H.urun,n);if(h=='tavuk')O.S.say.yumurta+=n;gorevBak();O.degisti();return''};
 O.kirk=()=>{const d=O.S.hay.koyun;if(O.ay()!=4&&O.ay()!=5)return'Kırkım mayıs ve haziranda olur.';if(d.kirk==O.yil())return'Bu yıl kırktın.';if(!d.n)return'Koyunun yok.';d.kirk=O.yil();O.ekle('yun',Math.round(d.n*2.6));log(Math.round(d.n*2.6)+' kg yün kırktın.','iyi');O.degisti();return''};
 O.vet=h=>{const d=O.S.hay[h],p=Math.max(400,d.n*(h=='tavuk'?15:220));if(O.S.para<p)return'Paran yetmiyor.';O.para(-p);d.sag=1;O.degisti();return''};
 const hayGun=()=>{const S=O.S,ay=O.ay(),ot=S.mera&&ay>=3&&ay<=9&&S.hava!='firtina'&&!S.kar;
  for(const h in HAYVAN){const H=HAYVAN[h],d=S.hay[h],tum=d.n+d.yav.reduce((a,y)=>a+y.n*.5,0);
   d.yav=d.yav.filter(y=>{if(S.gun-y.g>=H.buyume){d.n+=y.n;log(y.n+' '+H.yavru+' büyüdü.');return false}return true});
   if(!tum)continue;let g=H.yem*tum*(ot&&H.mera?.25:1);
   for(const k of H.yer){if(g<=0)break;const v=Math.min(g,S.inv[k]||0);if(v){S.inv[k]-=v;g-=v}}
   if(g>H.yem*tum*.1){d.ac++;d.sag=Math.max(0,d.sag-.05);if(d.ac==1||d.ac%5==0)log(H.ad+' için yem bitti. Hayvanlar aç kalıyor.','kotu');if(d.sag<=0&&d.n){const k=Math.ceil(d.n*.15);d.n-=k;d.sag=.25;log(k+' '+H.ad.toLowerCase()+' açlıktan öldü.','kotu')}}
   else{d.ac=0;d.sag=Math.min(1,d.sag+.012)}
   if(H.gunluk&&(!H.sutAy||(ay>=H.sutAy[0]&&ay<=H.sutAy[1]))&&!d.ac)d.urun=Math.min(d.urun+d.n*H.gunluk*(.3+.7*d.sag)*(h=='tavuk'&&(ay<2||ay>10)?.5:1),d.n*H.gunluk*7);
   if(h=='ari'&&ay>=4&&ay<=7&&S.hava!='yagmur'&&S.hava!='firtina')d.urun=Math.min(d.urun+d.n*.12,d.n*14);
   if(S.coban&&h!='ari'&&d.urun>=1)O.topla(h);
   if(H.gubre)O.ekle('ahirgubre',H.gubre*tum*(ot?.4:1));
   if(ay==H.ay&&O.gunu()==12&&d.n>=2){const y=Math.min(Math.floor(d.n*H.dogum*(.5+.5*d.sag)),O.kap(H.ev)-O.dolu(H.ev));if(y>0){d.yav.push({n:y,g:S.gun});log(y+' '+H.yavru+' dünyaya geldi.','iyi')}}
  }};
 // --- pazar
 O.sat=(k,n)=>{const S=O.S;n=Math.min(n,Math.floor(S.inv[k]||0));if(n<=0)return'Ambarda yok.';const deg=n*MAL[k].fiyat,f=S.fiy[k]||1,dus=deg/600000,p=Math.round(deg*Math.max(.4,f*(1-Math.min(.35,dus/2))));S.inv[k]-=n;S.fiy[k]=Math.max(.45,f*(1-Math.min(.5,dus)));O.para(p);S.say.satis+=p;gorevBak();O.degisti();O.haber(O.kg(n).replace('kg',MAL[k].birim||'kg')+' '+MAL[k].ad.toLowerCase()+' satıldı: '+O.tl(p),'iyi');return''};
 O.al=(k,n)=>{const p=Math.round(n*O.fiyat(k)*1.15);if(O.S.para<p)return'Paran yetmiyor.';O.para(-p);O.ekle(k,n);O.degisti();return''};
 O.uret=(r,n)=>{const T=TARIF[r],S=O.S;if(T.yer&&!S.yapi[T.yer])return'Önce '+YAPI[T.yer].ad.toLowerCase()+' kurmalısın.';for(const k in T.g)if((S.inv[k]||0)<T.g[k]*n)return MAL[k].ad+' yetmiyor.';if(T.ucret){if(S.para<T.ucret*n)return'Paran yetmiyor.';O.para(-T.ucret*n)}for(const k in T.g)S.inv[k]-=T.g[k]*n;S.imalat.push({r,n,bit:S.gun+T.gun});O.degisti();return''};
 O.aracAl=a=>{if(O.S.arac[a])return'Zaten var.';if(O.S.para<ARAC[a].fiyat)return'Paran yetmiyor.';O.para(-ARAC[a].fiyat);O.S.arac[a]=1;log(ARAC[a].ad+' artık senin.','iyi');O.degisti();return''};
 O.isciAl=()=>{if(O.S.isci.length>=4)return'Köyde başka işçi yok.';const e=ev();O.S.isci.push({x:e[0],z:e[1],is:null,yol:null,d:0});log('Yeni işçi tuttun. Aylığı 14.000 ₺.');O.degisti();return''};
 O.isciCikar=()=>{if(O.S.isci.length<2)return'İşçin yok.';const w=O.S.isci[O.S.isci.length-1];if(w.is!=null)return'Son işçi şu an çalışıyor, işi bitince tekrar dene.';O.S.isci.pop();O.degisti();return''};
 O.kredi=n=>{if(O.S.borc+n>400000)return'Banka en çok 400.000 ₺ verir.';O.S.borc+=n;O.para(n);O.degisti();return''};
 O.ode=n=>{n=Math.min(n,O.S.borc);if(!n)return'Borcun yok.';if(O.S.para<n)return'Paran yetmiyor.';O.S.borc-=n;O.para(-n);O.degisti();return''};
 // --- arazi
 O.tarlaFiyat=i=>Math.round(alan[i]*24000/1000)*1000;O.icar=i=>Math.round(alan[i]*1600/100)*100;
 O.tarlaAl=(i,ic)=>{const S=O.S,t=S.tar[i];if(t&&t.o=='ben'&&!t.icar)return'Zaten senin.';if(t&&t.o[0]=='p')return'Bu tarla '+(O.ortak?.tarSahip(i)?.ad||'başka birinin')+' elinde.';if(t&&t.o!='ben'&&S.itibar<60)return'Komşu satmaya yanaşmıyor. İtibarın 60 olunca tekrar sor.';if(t&&t.o!='ben'&&ic)return'Bu tarlayı komşu ekiyor.';const p=ic?O.icar(i):O.tarlaFiyat(i)*(t&&t.o!='ben'?1.4:1);if(S.para<p)return'Paran yetmiyor: '+O.tl(p)+'.';O.para(-p);if(t&&t.o=='ben')delete t.icar;else S.tar[i]=bosTarla('ben');if(ic)S.tar[i].icar=S.gun+360;log(O.ad(i)+(ic?' bir yıllığına icara tutuldu.':' artık senin.'),'iyi');gorevBak();O.degisti();return''};
 O.tarlaSat=i=>{const t=O.S.tar[i];if(t.icar)return'İcarlı tarla satılmaz.';if(t.miras)return'Baba yadigârı tarla satılmaz.';if(t.st=='ekili')return'Üzerinde ürün var.';if(t.st=='bahce')return'Üzerinde ağaçlar var. Önce sökmen gerekir.';if(O.S.isler.some(j=>j.f==i))return'Tarlada iş var.';if(O.benim().length<2)return'Son tarlanı satamazsın.';O.para(Math.round(O.tarlaFiyat(i)*.85));delete O.S.tar[i];O.degisti();return''};
 // tarla adı: oyuncunun verdiği ad, yoksa yakındaki mevki, yoksa köye göre yönü. Aynı addan birkaç tane varsa numara alır
 const YON=['Doğu','Güneydoğu','Güney','Güneybatı','Batı','Kuzeybatı','Kuzey','Kuzeydoğu'],kokAd=i=>{const m=mer[i];let b=null,u=350;for(const q of O.S?O.S.mevki:[]){const d=Math.hypot(q.x-m[0],q.z-m[1]);if(d<u){u=d;b=q.ad}}return b||YON[(Math.round(Math.atan2(m[1]+120,m[0]-150)/(Math.PI/4))+8)%8]};
 O.ad=i=>{const S=O.S,sh=S&&S.tar[i];if(sh&&sh.o[0]=='p'&&sh.ad)return sh.ad;if(S&&S.ad2[i])return S.ad2[i];const k=kokAd(i);if(!S||S.tar[i]?.o!='ben')return k+' tarlası';const n=O.benim().filter(j=>j<i&&!S.ad2[j]&&kokAd(j)==k).length;return k+' tarlası'+(n?' '+(n+1):'')};
 // yem: günlük ihtiyaç ve ambardakinin kaç gün yeteceği
 O.yem=()=>{const S=O.S,ay=O.ay(),ot=S.mera&&ay>=3&&ay<=9&&!S.kar;let g=0;const y=new Set();for(const h in HAYVAN){const H=HAYVAN[h],d=S.hay[h],n=d.n+d.yav.reduce((a,y)=>a+y.n*.5,0);if(!n||!H.yem)continue;g+=H.yem*n*(ot&&H.mera?.25:1);H.yer.forEach(k=>y.add(k))}let v=0;y.forEach(k=>v+=S.inv[k]||0);return{gunluk:g,gun:g?v/g:999}};
 // --- komşuluk
 O.selam=k=>{const q=O.S.kom[k];if(O.S.gun-q.selam<15)return'Daha yeni konuştunuz.';q.selam=O.S.gun;O.itibar(2);O.S.say.selam++;gorevBak();O.degisti();return''};
 O.ver=k=>{const q=O.S.kom[k],r=q.istek;if(!r)return'Bir isteği yok.';if((O.S.inv[r.m]||0)<r.n)return'Ambarında yeterli yok.';O.S.inv[r.m]-=r.n;O.para(Math.round(r.n*O.fiyat(r.m)*1.3));O.itibar(3);q.istek=null;O.degisti();return''};
 O.imeceCagir=()=>{const S=O.S;if(S.imece>0)return'İmece sürüyor.';if(S.itibar<45)return'İtibarın 45 olmalı.';if(S.para<5000)return'Yemek için 5.000 ₺ gerekiyor.';O.para(-5000);O.itibar(-12);S.imece=6;log('Köylü yardıma geldi. 6 gün boyunca işler 2,5 kat hızlı.','iyi');O.degisti();return''};
 const komsuGun=O.komsuGun=()=>{const S=O.S,y=O.yg();for(const i in S.tar){const t=S.tar[i];if(t.o=='ben')continue;if(t.o[0]=='p'){if(t.c)t.g=Math.min(1,t.g0+Math.max(0,S.gun+S.t-t.gg)/URUN[t.c].gun);continue}const k=S.kom[+t.o[1]];if(!k)continue;const c=k.urun[(+i+O.yil())%2],u=URUN[c],bas=u.ekim[0]+8+(+i%12),gec=(y-bas+360)%360;if(gec<u.gun+14)Object.assign(t,{st:'ekili',c,g:Math.min(1,gec/u.gun)});else Object.assign(t,{st:(bas-y+360)%360<14?'surulu':'bos',c:null,g:0})}};
 // --- görev
 const gorevBak=()=>{const S=O.S;while(S.gorev<GOREV.length&&GOREV[S.gorev].b(S,O)){const g=GOREV[S.gorev++];O.para(g.o);S.log.unshift({g:S.gun,m:'Görev tamam: '+g.ad+'. Ödül '+O.tl(g.o)+'.'});O.gorevOldu(g)}};
 O.cumaMi=()=>O.S.gun%7==6;O.gunAdi=()=>['Cumartesi','Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma'][O.S.gun%7];
 O.mevlit=()=>{const S=O.S;if(S.mevlit&&S.gun-S.mevlit<90)return'Daha yeni mevlit okuttun, biraz ara ver.';if(S.para<6000)return'Yemek ve lokum için 6.000 ₺ gerekiyor.';O.para(-6000);O.itibar(9);S.mevlit=S.gun;log('Mevlit okuttun, köylüye etli pilav ve lokum dağıttın. Allah kabul etsin.','iyi');O.degisti();return''};
 O.olaySec=n=>{const S=O.S,o=OLAY.find(x=>x.id==S.olay);if(!o)return'';S.olay=null;const m=o.sec[n][1](S,O);S.log.unshift({g:S.gun,m:o.ad+': '+m});O.degisti();return m};
 // --- gün döngüsü
 // ortak köyde hava herkeste aynıdır: günün sayısından üretilir
 const zar=n=>{let a=Math.imul(O.S.gun*4+n+1,0x9E3779B1);a=Math.imul(a^a>>>15,0x85EBCA6B);a=Math.imul(a^a>>>13,0xC2B2AE35);return((a^a>>>16)>>>0)/4294967296};
 const gun=()=>{const S=O.S;S.gun++;const ay=O.ay(),g=O.gunu(),H=O.ortak?zar:R;
  S.sic=Math.round(SICAK[ay]+(SICAK[(ay+1)%12]-SICAK[ay])*g/30+(H(0)-.5)*7);const r=H(1);
  S.hava=r<YAGIS[ay]?(S.sic<=1?'kar':ay>=4&&ay<=7&&H(2)<.2?'firtina':'yagmur'):r<YAGIS[ay]+.25?'bulut':r<YAGIS[ay]+.3&&(ay>8||ay<4)?'sis':'gunes';
  S.kar=S.hava=='kar'?Math.min(1,S.kar+.45):Math.max(0,S.kar-(S.sic>3?.4:.06));
  if(O.yok)return yokGun();
  const kur=[.004,.005,.012,.018,.026,.038,.05,.05,.032,.015,.007,.004][ay],yag={yagmur:.24,firtina:.3,kar:.12}[S.hava]||0;
  const bi=S.hava=='firtina'&&R()<.3;let dolu=0;
  for(const i of O.benim()){const t=S.tar[i];t.nem=sinir(t.nem+yag-kur,0,1);
   if(t.icar&&S.gun>=t.icar&&t.st!='ekili'&&!S.isler.some(j=>j.f==i)){delete S.tar[i];log(O.ad(i)+' için icar süresi bitti.');continue}
   if(t.st=='bahce'){const m=MEYVE[t.m],y=O.yg();if(y==0){t.h=1;t.su=1}if(ay>=4&&ay<=8&&t.nem<.2)t.su=Math.max(.5,t.su-.012);if(y>=m.cicek[0]&&y<=m.cicek[1]&&S.sic<=0&&t.h>.6&&O.agacYas(t)>.2){t.h-=.2;log(O.ad(i)+': don '+m.ad.toLowerCase()+' çiçeklerini vurdu.','kotu')}
    if(y==m.hasat[0]&&O.agacKat(t)>0){t.ol=1;log(O.ad(i)+': '+m.ad.toLowerCase()+'lar oldu, toplama zamanı.','iyi')}else if(t.ol&&y>m.hasat[1]&&!S.isler.some(j=>j.f==i&&j.tip=='meyve')){t.ol=0;log(O.ad(i)+': '+m.ad.toLowerCase()+'lar dalında kaldı, döküldü.','kotu')}continue}
   if(t.st!='ekili'){if(ay>2&&ay<10&&t.st=='surulu')t.ot=Math.min(.6,t.ot+.004);if(t.st=='bos')t.top=Math.min(1.1,t.top+.0004);continue}
   const u=URUN[t.c];
   if(t.g<1){const uyku=u.cok&&(ay<3||ay>8);if(!uyku){const yavas=t.nem<.18&&u.su>.5?.6:1;t.g=Math.min(1,t.g+yavas/u.gun)}
    if(ay>=3&&ay<=8){t.ot=Math.min(1,t.ot+.011);if(t.nem<.25)t.su=Math.max(.15,t.su-.025*(.4+u.su))}
    if(!t.zar&&ay>=4&&ay<=8&&t.g>.2&&R()<.0035){t.zar=1;log(O.ad(i)+': ekine zararlı dadandı. İlaçlamazsan yayılır.','kotu')}
    if(t.zar)t.h-=.02;if(bi&&R()<.5){t.h-=.12;dolu=1}
    if(ay==3&&S.sic<=0&&t.g<.2&&u.ekim[0]>=90){t.h-=.15;log(O.ad(i)+': geç don fideleri yaktı.','kotu')}
    if(t.g>=1){t.g=1;log(O.ad(i)+': '+u.ad.toLowerCase()+' hasada hazır.','iyi')}}
   else if(!(u.cok&&(ay<3||ay>8))){t.r++;if(t.r==30)log(O.ad(i)+': '+u.ad.toLowerCase()+' dökülmeye başlıyor, hemen hasat et.','kotu');if(t.r>35)t.h-=.04}
   if(t.h<=.05){if(!S.isler.some(j=>j.f==i&&j.kim!==undefined)){for(const j of S.isler.filter(j=>j.f==i))O.para(j.b);S.isler=S.isler.filter(j=>j.f!=i);log(O.ad(i)+': '+u.ad.toLowerCase()+' ziyan oldu.','kotu');Object.assign(t,{st:'bos',c:null,g:0,gub:0,zar:0,son:t.c})}}}
  if(dolu)log('Dolu yağdı, bazı tarlalar zarar gördü.','kotu');
  hayGun();komsuGun();if(S.imece>0&&!--S.imece)log('İmece bitti, köylü evine döndü.');
  for(const m of S.imalat.filter(m=>m.bit<=S.gun)){const T=TARIF[m.r];for(const k in T.c)O.ekle(k,T.c[k]*m.n);S.say.imalat++;log(Object.keys(T.c).map(k=>Math.round(T.c[k]*m.n)+' '+(MAL[k].birim||'kg')+' '+MAL[k].ad.toLowerCase()).join(', ')+' hazır.','iyi')}S.imalat=S.imalat.filter(m=>m.bit>S.gun);
  for(const k in MAL){const f=S.fiy[k]||1;S.fiy[k]=sinir(f+(1-f)*.03+(R()-.5)*.03,.5,1.5)}
  if(g==1)ayBasi(ay);
  // cuma, kırk mevlidi ve sıradan olaylar
  const pl=(S.plan||[]).find(p=>p.gun<=S.gun);if(O.cumaMi()){if(S.cuma===undefined&&!S.olay)S.olay='cuma';else{if(S.cuma==1&&S.itibar<75)O.itibar(.5);O.cuma()}}
  if(!S.olay&&pl){S.plan=S.plan.filter(p=>p!==pl);S.olay=pl.id;S.kisi=pl.kisi||S.kisi;S.sonOlay=S.gun}
  if(S.muhtar&&S.muhtar.ben&&O.gunu()==1){O.para(3000);log('Muhtar maaşın yattı: 3.000 ₺.','iyi')}
  if(!S.olay&&O.yg()>=84&&O.yg()<92&&!SENLIK_YOK(S,'secim')&&S.secimG!=Math.floor(S.gun/360)){S.secimG=Math.floor(S.gun/360);S.olay='secim';S.sonOlay=S.gun}
  if(!S.olay&&O.olayOlur()&&S.gun-S.sonOlay>13&&R()<.12){const a=OLAY.filter(o=>o.id!=S.oncekiOlay&&o.k(S,ay));if(a.length){S.olay=S.oncekiOlay=a[Math.floor(R()*a.length)].id;S.sonOlay=S.gun}}
  gorevBak();O.degisti(1)};
 // oyuncu köyde yokken: ekin büyür ve olgunken bekler, meyve dalında kalır, imalat biter. Gider, hastalık, açlık ve olay işlemez
 const yokGun=()=>{const S=O.S,ay=O.ay(),y=O.yg();for(const i of O.benim()){const t=S.tar[i];if(t.icar)t.icar++;if(t.st=='bahce'){if(y==0){t.h=1;t.su=1}if(y==MEYVE[t.m].hasat[0]&&O.agacKat(t)>0)t.ol=1}else if(t.st=='ekili'&&t.g<1){const u=URUN[t.c];if(!(u.cok&&(ay<3||ay>8)))t.g=Math.min(1,t.g+1/u.gun)}}
  for(const h in HAYVAN)for(const q of S.hay[h].yav)q.g++;
  for(const m of S.imalat.filter(m=>m.bit<=S.gun)){const T=TARIF[m.r];for(const k in T.c)O.ekle(k,T.c[k]*m.n);S.say.imalat++}S.imalat=S.imalat.filter(m=>m.bit>S.gun);S.sonOlay=S.gun;komsuGun()};
 const ayBasi=ay=>{const S=O.S;let g=7500;const y={ekmek:20,yumurta:40,sut:15,peynir:3,patates:15,un:10,domates:15,yag:3,balik:4};for(const k in y){const v=Math.min(y[k],Math.floor(S.inv[k]||0));if(v){S.inv[k]-=v;g-=v*O.fiyat(k)*.9}}g=Math.max(1200,Math.round(g));
  let ek='';if(ay>=10||ay<=2){if((S.inv.odun||0)>=200)S.inv.odun-=200;else{g+=4500;ek=' Odun bitti, kömür aldın.'}}
  const ucret=(S.isci.length-1)*14000+(S.coban?9000:0),faiz=Math.round(S.borc*.018);O.para(-g-ucret-faiz);
  log(AYLAR[ay]+' gideri: ev '+O.tl(g)+(ucret?', işçilik '+O.tl(ucret):'')+(faiz?', kredi faizi '+O.tl(faiz):'')+'.'+ek);
  if(S.para<0){const b=Math.ceil(-S.para/1000)*1000;S.para+=b;S.borc+=b;log('Kasa boşaldı, bankadan '+O.tl(b)+' borç yazıldı.','kotu')}
  istekler()};
 O.ilerle=d=>{const S=O.S;while(d>0){const a=Math.min(d,1-S.t+1e-9,.25);S.t+=a;d-=a;S.isci.forEach((w,k)=>isciAdim(w,k,a));if(S.t>=1){S.t=0;gun();if(S.olay&&!O.yok)break}}};
 // --- köyün özel yerleri: yalnız gerçekte olduğu bilinenler. Uydurma bina eklenmez.
 O.ozel={};
 const sec=(ad,tur,x,z,min)=>{let b=-1,m=1e9;K.b.forEach((q,i)=>{if(O.ozel[i]||q[2]*q[3]<min)return;const d=Math.hypot(q[0]-x,q[1]-z);if(d<m){m=d;b=i}});O.ozel[b]={ad,tur}};
 sec('Çakıralan Okulu','okul',278,-271,600);sec('Köy camisi','cami',179,-62,300);
 // köylünün kendi yazdığı adlar: bunlar ev değildir, ev olarak seçilemez, komşu yerleşmez
 for(const [i,ad,tur]of[[46,'Samanlık','samanlik'],[80,'Eski okul','eski'],[85,'Ormancı lojmanı','lojman'],[91,'Jandarma','jandarma'],[96,'Su deposu','sudepo'],[98,'Lojman','lojman'],[101,'Eski sağlık ocağı','eski'],[103,'Lojman','lojman'],[104,'Sağlık ocağı','saglik'],[121,'Cami lojmanı','lojman'],[140,"Kur'an kursu",'kurs'],[285,'Yurt','yurt']])O.ozel[i]={ad,tur};
 O.evDegil=i=>!!(O.ozel[i]||K.b[i][6]=='ahir'||(O.S?O.S.degil:O.ortak?.koy?.harita.degil)?.[i]);
 return O}
if(typeof module!='undefined')module.exports=Oyun;
