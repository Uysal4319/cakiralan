// Ortak köy: tarayıcı ile sunucu arasındaki her şey. Köy davet bağlantısındaki ?koy=kod ile bulunur; hesabı olan, bağlantı olmadan da girer.
// Trafik: köyün hali 40 saniyede bir okunur, değişiklik varsa aynı istekte toplu kaydedilir. Yalnız ev ve tarla almak hemen gider.
const OrtakKoy=(K,O)=>{
 let kod=null;try{kod=(new URLSearchParams(location.search).get('koy')||localStorage.getItem('cakiralan_koy')||'').trim().toLowerCase()||null;if(kod)localStorage.setItem('cakiralan_koy',kod)}catch{}
 // giriş, köyün koduyla saklanır. Davet yenilenince eski kodun yerinde yenisini gösteren bir iz kalır
 const YER='cakiralan_ortak_',cek=k=>{try{return JSON.parse(localStorage.getItem(YER+k))}catch{return null}};let ilk=kod&&cek(kod);for(let n=0;ilk&&ilk.yeni&&n<20;n++){kod=ilk.yeni;ilk=cek(kod)}
 const OR={kod,koy:null,kim:null,hes:null,kir:false,dur:false,degisti:()=>{},ayrildi:()=>{}};let yolda=false,fark=0,son=0,sonK=0,mesgul=null,bek=[],har=0,harY=false;
 OR.kim=ilk&&ilk.id?ilk:null;try{OR.hes=JSON.parse(localStorage.getItem('cakiralan_oturum'))}catch{}
 const sakla=()=>{try{OR.hes?localStorage.setItem('cakiralan_oturum',JSON.stringify(OR.hes)):localStorage.removeItem('cakiralan_oturum');if(kod)OR.kim?localStorage.setItem(YER+kod,JSON.stringify(OR.kim)):localStorage.removeItem(YER+kod)}catch{}};
 const HATA={koy_yok:'Bu köy bulunamadı. Davet bağlantısını kontrol et.',ev_dolu:'Bu evi az önce başkası aldı. Başka bir ev seç.',tarla_dolu:'Bu tarlayı az önce başkası aldı.',cok_tarla:'En çok 60 tarlan olabilir.',giris_yok:'Yeniden giriş yapman gerekiyor.',oyuncu_yok:'Köyde evin yok. Yeniden yerleşebilirsin.',zaten_var:'Bu hesabın köyde zaten bir evi var. Sayfayı yenile.',davet_yok:'Yeni oyuncular köyün davet bağlantısıyla gelir.',
  ad_bos:'Bir ad yaz.',ad_olmaz:'Kullanıcı adı 3 ile 20 harf arası olmalı. Harf, rakam, nokta ve tire kullanabilirsin, boşluk olmaz.',ad_dolu:'Bu kullanıcı adı alınmış. Başka bir ad dene.',sifre_kisa:'Şifre en az 6 karakter olmalı.',sifre_yanlis:'Kullanıcı adı ya da şifre yanlış.',cok_deneme:'Çok fazla yanlış deneme oldu. 10 dakika sonra yeniden dene.',google_olmadi:'Google girişi tamamlanamadı, yeniden dene.',google_dolu:'Bu Google hesabı başka bir oyuncuya bağlı.',hesap_yok:'Bu hesabın şifresi yok.',koy_kapali:'Köy şu an yeni oyuncu almıyor.',ev_olmaz:'Bu bina ev olarak seçilemez. Başka bir ev seç.',onay_bekliyor:'Girişin henüz onaylanmadı.',yonetici_degil:'Bunu yalnız köyün yöneticisi yapabilir.',harita_eski:'Adlar başka bir ekranda değişmiş. Son hali geldi, tekrar dene.',
  ilan_yok:'Bu ilan az önce kalktı.',ilan_olmaz:'Miktarı ve fiyatı kontrol et.',cok_ilan:'Aynı anda en çok 6 ilanın olabilir.',imece_erken:'Komşuları saatte bir kez çağırabilirsin.',imece_yok:'Bu imece bitti ya da yeterince komşu gitti.',ag:'Köye ulaşılamıyor. İnternetini kontrol edip tekrar dene.'};
 OR.hataM=e=>HATA[e.neden]||'Bir şey ters gitti, tekrar dene.';
 const cagir=async(yol,s)=>{let r,v;try{r=await fetch(yol,s);v=await r.json()}catch{throw Object.assign(Error('ağ'),{neden:'ag'})}if(v&&v.koy)al(v.koy,1);if(v&&v.gelen){bek=v.gelen;OR.isle()}if(!r.ok)throw Object.assign(Error(v.hata),{neden:v.hata,v});return v};
 // istekler sırayla gider: eski bir kayıt yeni alınan tarlayı ezmesin
 const yap=(is,b={},keepalive=false)=>{const g=()=>cagir('/api/koy',{method:'POST',headers:{'content-type':'application/json'},keepalive,body:JSON.stringify({is,koy:kod,...(OR.hes?{oturum:OR.hes.oturum}:OR.kim&&OR.kim.anahtar?{id:OR.kim.id,anahtar:OR.kim.anahtar}:{}),...b})});const p=(mesgul||Promise.resolve()).then(g,g);mesgul=p.catch(()=>{});return p};
 // --- köyün hali
 const tasin=k=>{if(!OR.kim&&k.no)try{for(const a of Object.keys(localStorage))if(a.startsWith(YER)&&a!=YER+k.davet){const v=cek(a.slice(YER.length));if(v&&v.id&&v.no==k.no){OR.kim=v;localStorage.setItem(a,JSON.stringify({yeni:k.davet}));break}}}catch{}
  if(k.davet&&k.davet!=kod){const e=kod;OR.kod=kod=k.davet;try{if(e)localStorage.setItem(YER+e,JSON.stringify({yeni:kod}));localStorage.setItem('cakiralan_koy',kod);history.replaceState(null,'','?koy='+encodeURIComponent(kod))}catch{}}
  if(OR.kim){OR.kim.no=k.no;sakla()}};
 const al=(k,taze)=>{if(OR.koy&&k.simdi<OR.koy.simdi)return;k.harita=k.harita||{mevki:[],evAd:{},degil:{},v:0};k.ilan=k.ilan||[];k.imece=k.imece||[];tasin(k);if(taze||!OR.koy)fark=k.simdi-Date.now();k.kisi={};for(const o of k.oyn)k.kisi[o.id]=o;OR.koy=k;son=Date.now();OR.kur();OR.degisti();
  if(!taze&&O.S&&OR.kim&&!OR.dur){const b=k.kisi[OR.kim.id];if(!b)OR.kir=true;else if(b.h>(O.S.hl||[]).length)yap('bak').catch(()=>{})}};
 OR.oku=async()=>{if(!kod)throw{neden:'davet_yok'};try{al(await cagir('/api/koy?koy='+encodeURIComponent(kod)))}catch(e){if(e.neden!='koy_yok'||!OR.girisli())throw e;await yap('bak')}};
 // --- hesap. hes: açık oturum, kim: köydeki çiftlik. Hesaptan önce yerleşenin kim içinde anahtarı vardır
 OR.girisli=()=>!!(OR.hes||OR.kim&&OR.kim.anahtar);OR.durumu=()=>OR.hes?OR.kim?'koy':'yer':OR.kim&&OR.kim.anahtar?'eski':'kapi';
 const hesapAl=r=>{OR.hes={oturum:r.oturum||OR.hes.oturum,ad:r.ad,sifreli:r.sifreli,google:r.google};if(!r.oyuncu)OR.kim=null;else if(!OR.kim||OR.kim.id!=r.oyuncu)OR.kim={id:r.oyuncu,rev:0,no:r.koy.no,ad:r.koy.kisi[r.oyuncu]?.ad};else delete OR.kim.anahtar;sakla();return r};
 OR.hesap=async(is,b)=>hesapAl(await yap(is,b));
 OR.durum=async()=>{try{return hesapAl(await yap('durum'))}catch(e){if(e.neden=='giris_yok'){OR.hes=null;sakla()}throw e}};
 OR.cikis=async()=>{for(let n=0;n<3&&OR.kir&&O.S&&!OR.dur;n++){await OR.kaydet();if(yolda)await mesgul}if(OR.kir&&O.S&&!OR.dur)throw{neden:'ag'};OR.dur=true;await yap('cikis').catch(()=>{});OR.hes=OR.kim=null;OR.kir=false;sakla()};
 OR.hesDus=()=>{OR.hes=null;sakla()};
 OR.google=null;OR.ayar=async()=>{try{OR.google=(await cagir('/api/koy')).google||null}catch{}return OR.google};
 OR.tazele=()=>yap('bak').catch(()=>{});
 OR.simdi=()=>Date.now()+fark;OR.gun=()=>OR.koy.gun0+Math.max(0,OR.simdi()-OR.koy.t0)/1000/OR.koy.gunSn;
 OR.herkes=()=>OR.koy?OR.koy.oyn.filter(o=>o.id!=OR.kim?.id):[];OR.komsu=()=>OR.herkes().filter(o=>!o.b);OR.evSahip=i=>OR.herkes().find(o=>o.ev==i);
 OR.tarSahip=i=>{const id=OR.koy&&OR.koy.tar[i];return id&&id!=OR.kim?.id?OR.koy.kisi[id]:null};
 OR.burada=o=>OR.simdi()-o.gor<360000;OR.ne=o=>{const d=(OR.simdi()-o.gor)/60000;return d<6?'Şu an köyde':d<60?Math.round(d)+' dakika önce uğradı':d<2880?Math.round(d/60)+' saat önce uğradı':Math.round(d/1440)+' gün önce uğradı'};
 OR.sure=g=>{const d=Math.max(1,Math.round(g*OR.koy.gunSn/60));return d<60?d+' dakika':d<1440?Math.floor(d/60)+' saat'+(d%60>4&&d<600?' '+d%60+' dakika':''):Math.floor(d/1440)+' gün'+(Math.round(d%1440/60)?' '+Math.round(d%1440/60)+' saat':'')};
 // bilgisayarın oynattığı komşular herkeste aynı evde durur. Evlerini ya da tarlalarını gerçek biri seçerse yer açarlar
 const NPC=(()=>{const E=K.b.map((b,i)=>[i,Math.hypot(b[0]-170,b[1]+50)]).filter(([i,d])=>d<420&&!O.evDegil(i)&&K.b[i][2]*K.b[i][3]>70).sort((a,b)=>a[1]-b[1]).map(a=>a[0]),n=KOMSU.length,dolu=new Set();
  return KOMSU.map((_,k)=>{const a=Math.floor((k+.4)*E.length/n),L=E.slice(a,Math.floor((k+1.4)*E.length/n)),c=K.b[L[0]],T=O.mer.map((m,i)=>[i,Math.hypot(m[0]-c[0],m[1]-c[1])]).filter(([i])=>O.alan[i]>1.5&&!dolu.has(i)).sort((x,y)=>x[1]-y[1]).slice(0,4).map(x=>x[0]);T.forEach(i=>dolu.add(i));return{ev:L,tar:T}})})();
 const ekili=(o,i)=>{const g=OR.koy.kisi[o]?.g[i]||{},t=O.bosTarla('p'+o);return Object.assign(t,{st:g.st||'bos',c:g.c||null,g:g.g||0,g0:g.g||0,gg:g.gun||0,m:g.m,dik:g.dik||0,ad:g.ad})};
 OR.kur=()=>{const S=O.S,T=S?S.tar:OR.dolu={};if(!OR.koy)return;if(S)for(const i in T)if(T[i].o!='ben')delete T[i];
  for(const i in OR.koy.tar){const o=OR.koy.tar[i];if(o==OR.kim?.id||T[i]||!OR.koy.kisi[o])continue;T[i]=ekili(o,i);if(!S)T[i].st='bos'}
  if(!S)return;if(!har&&!harY){const h=OR.koy.harita;S.mevki=h.mevki.slice();S.evAd={...h.evAd};S.degil={...h.degil}}NPC.forEach((n,k)=>{const q=S.kom[k];if(!q)return;q.ev=n.ev.find(i=>i!=S.ev&&!S.degil?.[i]&&!OR.evSahip(i))??n.ev[0];for(const i of n.tar)if(!T[i])T[i]=O.bosTarla('k'+k)});O.komsuGun()};
 // --- zaman köyün saatinden gelir. Bir günden uzun ara "yokluk" sayılır: ekin büyür ama kimse zarar görmez
 OR.ilerle=()=>{const S=O.S,d=OR.gun()-S.gun-S.t;if(d<=0)return 0;if(d<=1){O.ilerle(d);return 0}
  const y={};for(const k of['haber','bitti','vardi','gorevOldu','degisti']){y[k]=O[k];O[k]=()=>{}}O.yok=1;try{O.ilerle(d)}finally{O.yok=0;Object.assign(O,y)}O.degisti(1);return d};
 // --- köyün yöneticisi. Yetkiyi sunucu denetler, burası yalnız ekranı açar
 OR.yon=()=>!!(OR.kim&&OR.koy&&OR.koy.yon&&OR.koy.yon==OR.kim.id);OR.yonet=(ne,b)=>yap('yonet',{ne,...b});
 const adlar=s=>({mevki:s.mevki||[],evAd:s.evAd||{},degil:s.degil||{}});
 // mevki ve bina adları: yazılanlar sırayla gider, ağ yoksa sonra yeniden denenir
 OR.haritaYaz=async()=>{harY=true;if(har||!O.S)return;har=1;try{while(harY&&O.S){harY=false;await OR.yonet('harita',{v:OR.koy.harita.v,harita:adlar(O.S)})}}catch(e){if(e.neden=='ag'){harY=true;setTimeout(()=>harY&&OR.haritaYaz(),9000)}else harY=false;OR.uyar(OR.hataM(e))}finally{har=0;OR.kur();OR.degisti()}};OR.uyar=()=>{};
 // --- komşudan gelen para, mal ve yardım. İşlenen numaralar kayıtla birlikte gider, böylece hiçbiri iki kez işlenmez
 const ne=(k,n)=>say(n)+' '+(MAL[k].birim||'kg')+' '+MAL[k].ad.toLocaleLowerCase('tr'),say=n=>n.toLocaleString('tr-TR');
 const YAZ={aldin:h=>h.kim+' adlı komşundan '+ne(h.mal,h.n)+' aldın.',sattin:h=>h.kim+' senden '+ne(h.mal,h.m)+' aldı, '+O.tl(h.para)+' kasana girdi.',geri:h=>'İlanı kaldırdın, '+ne(h.mal,h.n)+' ambarına döndü.',ilan:h=>ne(h.mal,-h.n)+' satışa çıktı.',imece:()=>'Komşularını imeceye çağırdın. Gelen her komşu işleri 4 gün hızlandırır.',geldi:h=>h.kim+' imecene geldi. İşler 4 gün daha hızlı yürür.',gittin:h=>h.kim+' adlı komşunun imecesine gittin, itibarın arttı.'};
 OR.isle=()=>{const S=O.S;if(!S)return;S.hl=S.hl||[];let n=0;for(const h of bek){if(S.hl.includes(h.id))continue;S.hl.push(h.id);n++;if(h.para)O.para(h.para);if(h.mal&&h.n){O.ekle(h.mal,h.n);if(S.inv[h.mal]<0)S.inv[h.mal]=0}if(h.itibar)O.itibar(h.itibar);if(h.imece)S.imece=Math.max(0,S.imece)+h.imece;if(YAZ[h.tip])O.log(YAZ[h.tip](h),'iyi')}bek=[];if(n){OR.kir=true;O.degisti();OR.kaydet()}};
 OR.is=async(is,b)=>{await yap(is,b)};OR.adYaz=async ad=>{const r=await yap('ad',{ad});OR.kim.ad=r.ad;if(O.S)O.S.ad=r.ad;OR.kir=true;sakla();O.degisti()};
 // --- kayıt
 const paket=()=>{const s={...O.S,tar:Object.fromEntries(Object.entries(O.S.tar).filter(([,t])=>t.o=='ben')),mevki:[],evAd:{},degil:{},hk:1};return JSON.stringify(s)};
 OR.sakla=()=>{if(!O.S||!OR.kim||OR.dur)return;OR.kim.s=paket();OR.kim.kir=OR.kir;sakla()};
 OR.kaydet=async kapan=>{if(!O.S||!OR.kim||OR.dur||yolda)return;OR.sakla();const s=OR.kim.s,giden=(O.S.hl||[]).slice(),no=Math.random().toString(36).slice(2);yolda=true;OR.kir=false;sonK=Date.now();const kim=OR.kim;kim.son=no;kim.kir=true;sakla();
  try{const r=await yap('kayit',{rev:kim.rev,son:no,s},kapan&&s.length<50000);kim.rev=r.rev;kim.kir=OR.kir;if(O.S&&O.S.hl)O.S.hl=O.S.hl.filter(i=>!giden.includes(i));sakla()}
  catch(e){OR.kir=true;if(OR.kim!=kim)return;if(e.neden=='eski_kayit'){if(e.v.son&&e.v.son==kim.son)kim.rev=e.v.rev;else{OR.dur=true;OR.ayrildi('baska')}}else if(e.neden=='oyuncu_yok'||e.neden=='giris_yok'){OR.dur=true;if(e.neden=='giris_yok'&&OR.hes){OR.hes=null;sakla();OR.ayrildi('oturum')}else OR.ayrildi('yok')}}finally{yolda=false}};
 OR.kirli=()=>{OR.kir=true};
 OR.tik=()=>{if(document.hidden||OR.dur||yolda||Date.now()-son<40000&&Date.now()-sonK<(OR.hizli?4000:40000))return;if(Date.now()-OR.dene<8000)return;OR.dene=Date.now();if(O.S&&(OR.kir||Date.now()-sonK>300000))OR.kaydet();else if(Date.now()-son>=40000)OR.oku().catch(()=>{})};OR.dene=0;
 // --- giriş çıkış
 OR.katil=async(ad,ev,tar)=>{const r=await yap('katil',{ad,ev,tar});OR.kim={id:r.id,rev:0,kir:true,ad,no:r.koy.no};sakla();OR.kir=true;return r};
 OR.giris=async()=>{const r=await yap('giris');if(!OR.kim||OR.kim.id!=r.id)OR.kim={id:r.id,rev:0,no:r.koy.no};const k=OR.kim;k.ad=r.ad;if(r.bekliyor)return{bekliyor:1};let s=null;const benimki=k.s&&k.kir&&(k.rev==r.rev||r.son&&r.son==k.son);try{s=JSON.parse(benimki?k.s:r.s)}catch{}k.rev=r.rev;k.ad=r.ad;OR.kir=!!benimki;
  const L=Object.keys(r.koy.tar).filter(i=>r.koy.tar[i]==r.id).map(Number);if(s)for(const i in s.tar)if(!L.includes(+i))delete s.tar[i];
  // yöneticinin ortak haritadan önce kendi kaydına yazdığı adlar bir kez eklenir
  if(s&&!s.hk&&OR.yon()){const h=OR.koy.harita,e=adlar(s),m=e.mevki.filter(q=>!h.mevki.some(w=>w.ad==q.ad&&Math.hypot(w.x-q.x,w.z-q.z)<3)),y=k=>Object.keys(e[k]).some(i=>h[k][i]===undefined);
   if(m.length||y('evAd')||y('degil'))await OR.yonet('harita',{v:h.v,harita:{mevki:[...h.mevki,...m],evAd:{...e.evAd,...h.evAd},degil:{...e.degil,...h.degil}}})}
  return{s,ad:r.ad,ev:r.ev,tar:L}};
 OR.tarla=i=>yap('tarla',{i});
 OR.ayril=async()=>{await yap('ayril');OR.kim=null;bek=[];OR.dur=false;OR.kir=false;sakla()};
 OR.unut=()=>{OR.kim=null;OR.kir=false;sakla()};
 OR.davet=()=>location.origin+'/?koy='+encodeURIComponent(kod);
 return OR};
