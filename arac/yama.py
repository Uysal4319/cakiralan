import re
# Tek kişilik oyunun dosyalarına ortak köy bağlantılarını işler. Bir satır tutmazsa durur ve hangisi olduğunu yazar.
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../public/')
def yama(f,L):
    s=open(D+f,encoding='utf8').read()
    for a,b in L:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} kez: {a[:90]}')
        s=s.replace(a,b)
    open(D+f,'w',encoding='utf8').write(s)
yama('oyun.js',[
("olayOlur:()=>true,gorevOldu:()=>{}};","olayOlur:()=>true,gorevOldu:()=>{},ortak:null,yok:0};"),
(" const bosTarla=o=>("," const bosTarla=O.bosTarla=o=>("),
("ad,ev:evNo,gun:69,t:0,","ad,ev:evNo,gun:O.ortak?Math.floor(O.ortak.gun()):69,t:0,"),
("olay:null,sonOlay:69,","olay:null,sonOlay:O.ortak?Math.floor(O.ortak.gun()):69,"),
("  KOMSU.forEach((k,n)=>{const e=evler[","  if(O.ortak){KOMSU.forEach(k=>S.kom.push({ad:k[0],ev:-1,urun:[k[1],k[2]],selam:-99,istek:null}));O.ortak.kur()}else KOMSU.forEach((k,n)=>{const e=evler["),
("log('Hoş geldin '+ad+'. Mart ayı, tarlaları sürüp yazlık ekime hazırlanma zamanı.')","log('Hoş geldin '+ad+'. '+(O.ortak?'Köyde şimdi '+AYLAR[O.ay()].toLocaleLowerCase('tr')+' ayı.':'Mart ayı, tarlaları sürüp yazlık ekime hazırlanma zamanı.'))"),
("if(j.tip=='balik')return 1;const A=O.S.arac;let h=1;","const A=O.S.arac;let h=O.ortak?4:1;if(j.tip=='balik')return h;"),
("*(S.arac.traktor?900:620),g=(L-w.d)/h","*(S.arac.traktor?900:620)*(O.ortak?6:1),g=(L-w.d)/h"),
("if(t&&t.o!='ben'&&S.itibar<60)","if(t&&t.o[0]=='p')return'Bu tarla '+(O.ortak?.tarSahip(i)?.ad||'başka birinin')+' elinde.';if(t&&t.o!='ben'&&S.itibar<60)"),
("const komsuGun=()=>{const S=O.S,y=O.yg();for(const i in S.tar){const t=S.tar[i];if(t.o=='ben')continue;","const komsuGun=O.komsuGun=()=>{const S=O.S,y=O.yg();for(const i in S.tar){const t=S.tar[i];if(t.o=='ben')continue;if(t.o[0]=='p'){if(t.c)t.g=Math.min(1,t.g0+Math.max(0,S.gun+S.t-t.gg)/URUN[t.c].gun);continue}"),
(" const gun=()=>{const S=O.S;S.gun++;const ay=O.ay(),g=O.gunu();\n"," // ortak köyde hava herkeste aynıdır: günün sayısından üretilir\n const zar=n=>{let a=Math.imul(O.S.gun*4+n+1,0x9E3779B1);a=Math.imul(a^a>>>15,0x85EBCA6B);a=Math.imul(a^a>>>13,0xC2B2AE35);return((a^a>>>16)>>>0)/4294967296};\n const gun=()=>{const S=O.S;S.gun++;const ay=O.ay(),g=O.gunu(),H=O.ortak?zar:R;\n"),
("*g/30+(R()-.5)*7);const r=R();","*g/30+(H(0)-.5)*7);const r=H(1);"),
("ay>=4&&ay<=7&&R()<.2?'firtina'","ay>=4&&ay<=7&&H(2)<.2?'firtina'"),
("  const kur=[.004,","  if(O.yok)return yokGun();\n  const kur=[.004,"),
(" const ayBasi=ay=>"," // oyuncu köyde yokken: ekin büyür ve olgunken bekler, meyve dalında kalır, imalat biter. Gider, hastalık, açlık ve olay işlemez\n const yokGun=()=>{const S=O.S,ay=O.ay(),y=O.yg();if(S.imece>0)S.imece+=0;for(const i of O.benim()){const t=S.tar[i];if(t.icar)t.icar++;if(t.st=='bahce'){if(y==0){t.h=1;t.su=1}if(y==MEYVE[t.m].hasat[0]&&O.agacKat(t)>0)t.ol=1}else if(t.st=='ekili'&&t.g<1){const u=URUN[t.c];if(!(u.cok&&(ay<3||ay>8)))t.g=Math.min(1,t.g+1/u.gun)}}\n  for(const h in HAYVAN)for(const q of S.hay[h].yav)q.g++;\n  for(const m of S.imalat.filter(m=>m.bit<=S.gun)){const T=TARIF[m.r];for(const k in T.c)O.ekle(k,T.c[k]*m.n);S.say.imalat++}S.imalat=S.imalat.filter(m=>m.bit>S.gun);S.sonOlay=S.gun;komsuGun()};\n const ayBasi=ay=>"),
("gun();if(S.olay)break}}}","gun();if(S.olay&&!O.yok)break}}}"),
])
s=open(D+'oyun.js',encoding='utf8').read().replace("if(S.imece>0)S.imece+=0;","");open(D+'oyun.js','w',encoding='utf8').write(s)
OR_ONER=[
(" if(a=='oner'){adaylar.length=0;", " if(a=='oner'&&OR&&!e.taze){const d=e.target.closest('button');if(d.disabled)return;d.disabled=true;return OR.tazele().then(()=>mod=='tarla'&&$('#adim').onclick({target:e.target,taze:1}))}\n if(a=='oner'){adaylar.length=0;"),
("if(a=='evim'){mod='tarla';", "if(a=='evim'){if(OR)OR.tazele();mod='tarla';")]
yama('sahne.js',[("const t=s&&s.tar[i],ad=S.adaylar","const t=s?s.tar[i]:O.ortak&&O.ortak.dolu&&O.ortak.dolu[i],ad=S.adaylar")])
yama('index.html',[('<script src="arayuz.js">','<script src="ortak.js"></script><script src="arayuz.js">'),
('<meta name="viewport"','<meta name="robots" content="noindex"><meta name="viewport"'),
('<label>Köyde sana','<p id="koyde" hidden></p><label>Köyde sana'),
('hidden>Devam et</button></div>','hidden>Devam et</button></div><details id="tasi" hidden><summary>Başka cihazda oynuyordum</summary><div class="tus"><input id="tkod" autocomplete="off" autocapitalize="off" aria-label="Giriş kodu" placeholder="Giriş kodun" style="flex:1 1 160px;width:auto"><button type="button" id="tgir">Gir</button></div></details>')])
yama('arayuz.js',OR_ONER+[
("// --- kayıt: tarayıcı + hesap (varsa)\n","// --- kayıt: ortak köyde sunucuya toplu gider (ortak.js), tek kişilikte tarayıcı + hesap (varsa)\nconst OR=O.ortak=OrtakKoy(K,O);\n"),
("const kaydet=(b)=>{if(!O.S)return;","const kaydet=(b)=>{if(!O.S)return;if(OR){OR.sakla();return}"),
("let kay=tamam(yerel());","let kay=OR?null:tamam(yerel());"),
("(async()=>{try{const c=window.claude;if(!c?.use)","(async()=>{try{const c=window.claude;if(OR||!c?.use)"),
("addEventListener('pagehide',()=>kaydet(1));document.addEventListener('visibilitychange',()=>{if(document.hidden)kaydet(1)});","const cik=()=>{if(!OR)return kaydet(1);if(OR.kir)OR.kaydet(1);else OR.sakla()};addEventListener('pagehide',cik);document.addEventListener('visibilitychange',()=>{if(document.hidden)cik()});"),
("const bekler=()=>hiz==1&&","const bekler=()=>!OR&&hiz==1&&"),
("const hizYaz=()=>$('#hiz').innerHTML=(","const hizYaz=()=>$('#hiz').innerHTML=OR?`<button data-h="'"kom"'" aria-label="'"Köydeki oyuncular"'">👥 ${1+OR.komsu().filter(OR.burada).length}</button>`:(".replace("'\"","\"").replace("\"'","\"")),
("const b=e.target.closest('[data-h]');if(b)setHiz(+b.dataset.h)","const b=e.target.closest('[data-h]');if(b&&OR)return ac({t:'koy',s:'kom'});if(b)setHiz(+b.dataset.h)"),
("${hiz==1&&!c?', acele yok'","${!OR&&hiz==1&&!c?', acele yok'"),
("+`<button class=\"ileri${y&&!atla","+(OR?y?'':bosYaz():`<button class=\"ileri${y&&!atla"),
("'İş çıkana kadar ilerlet'}</span>`)}</button>`;if(h!=isH)","'İş çıkana kadar ilerlet'}</span>`)}</button>`);if(h!=isH)"),
("let isH='',yapL=[];","// ortak köyde yapılacak iş yokken sıradaki hasadı gerçek saatle söyler\nconst bosYaz=()=>{const s=O.S;if(s.isler.length)return'<div class=\"bosis\">'+(s.isler.length>1?s.isler.length+' iş sürüyor':'İş sürüyor')+'</div>';const L=O.benim().filter(i=>s.tar[i].st=='ekili'&&s.tar[i].g<1).map(i=>[(1-s.tar[i].g)*URUN[s.tar[i].c].gun,s.tar[i].c]).sort((a,b)=>a[0]-b[0])[0];return'<div class=\"bosis\">'+(L?URUN[L[1]].ad+' hasadına yaklaşık '+OR.sure(L[0]):'Şimdilik acele iş yok')+'</div>'};\nlet isH='',yapL=[];"),
("Math.ceil((1-t.g)*u.gun)+' gün'}.","Math.ceil((1-t.g)*u.gun)+' gün'+(OR?' (yaklaşık '+OR.sure((1-t.g)*u.gun)+')':'')}."),
(" kom(s){return'<div>'+"," kom(s){return(OR?oyuncular():'')+'<div>'+"),
("const P={\n dikim","const oyuncular=()=>{const L=OR.komsu().sort((a,b)=>b.gor-a.gor);return'<h3>Köydeki oyuncular</h3><div>'+(L.length?L.map(o=>`<div class=\"sat iki\"><div><h3>${esc(o.ad)}</h3><p>${OR.ne(o)}, ${Object.values(OR.koy.tar).filter(i=>i==o.id).length} tarla</p></div><button data-e=\"egit\" data-n=\"${o.ev}\">Evine git</button></div>`).join(''):'<p>Şimdilik senden başka kimse yok. Davet bağlantısını göndererek komşunu çağır.</p>')+'</div><button class=\"a\" data-e=\"davet\">Köye davet et</button><h3>Köylüler</h3>'};\nconst P={\n dikim"),
("<claude-share><button>Köyü paylaş</button></claude-share>","${OR?'<button data-e=\"davet\">Köye davet et</button>':'<claude-share><button>Köyü paylaş</button></claude-share>'}"),
("${alt.emin?'Emin misin? Kayıt silinir':'Baştan başla'}</button></div>","${alt.emin?OR?'Emin misin? Evin ve tarlaların boşalır':'Emin misin? Kayıt silinir':OR?'Köyden ayrıl':'Baştan başla'}</button></div>${OR?`<h3>Giriş kodun</h3><p class=\"sol\">Başka telefonda devam etmek için giriş ekranında bu kodu yaz. Kodu bilen senin çiftliğini açar, kimseyle paylaşma.</p><div class=\"tus\"><button data-e=\"kodum\">${alt.kod?esc(OR.kendiKod()):'Kodu göster'}</button></div>`:''}"),
("  if(t.o!='ben'){const k=","  if(t.o[0]=='p'){const q=OR.tarSahip(i);return h+`<p>Bu tarla ${esc(q?q.ad:'başka bir oyuncu')} adlı oyuncunun. ${t.st=='ekili'?URUN[t.c].ad+' ekmiş, '+(t.g>=1?'hasada hazır.':'%'+Math.floor(t.g*100)+' büyümüş.'):t.st=='bahce'?MEYVE[t.m].ad+' bahçesi kurmuş.':t.st=='surulu'?'Sürmüş, ekime hazır.':'Şu an boş duruyor.'}</p>`+(q?`<button data-e=\"egit\" data-n=\"${q.ev}\">Evine git</button>`:'')}\n  if(t.o!='ben'){const k="),
(" ev(i){const s=O.S,"," ev(i){const oy=OR&&OR.evSahip(i);if(oy){const L=Object.keys(OR.koy.tar).filter(j=>OR.koy.tar[j]==oy.id);return bas(esc(oy.ad)+' evi',`<p class=\"sol\">${OR.ne(oy)}</p>`)+'<h3>Tarlaları</h3><div>'+L.map(j=>{const t=O.S.tar[j]||{};return`<div class=\"sat\">${t.c?ik(t.c):t.st=='bahce'?ik(t.m):IK.tarla}<div><h3>${t.c?URUN[t.c].ad:t.st=='bahce'?MEYVE[t.m].ad+' bahçesi':t.st=='surulu'?'Sürülü tarla':'Boş tarla'}</h3><p>${bir1(O.alan[j])} dönüm${t.c?t.g>=1?', <b class=\"iyi\">hazır</b>':', %'+Math.floor(t.g*100):''}</p></div><button data-e=\"tgit\" data-n=\"${j}\">Git</button></div>`}).join('')+'</div>'}const s=O.S,"),
("${A[1]} Acele yok, zaman durdu.","${A[1]} Acele yok${OR?'':', zaman durdu'}."),
("m.r].ad+': '+(m.bit-s.gun)+' gün')","m.r].ad+': '+(OR?OR.sure(m.bit-s.gun-s.t):(m.bit-s.gun)+' gün'))"),
("let kir2=false;O.degisti=()=>{kir2=true};","let kir2=false;O.degisti=g=>{kir2=true;if(OR&&!g)OR.kirli()};"),
("tarlaAl:()=>dene(O.tarlaAl(pan.i)),icar:()=>dene(O.tarlaAl(pan.i,1)),","tarlaAl:()=>tarlaAl_(pan.i),icar:()=>tarlaAl_(pan.i,1),davet:()=>{const u=OR.davet();if(navigator.share)navigator.share({title:'Çakıralan Köyü',text:'Çakıralan köyünde bir ev seç, komşum ol.',url:u}).catch(()=>{});else navigator.clipboard.writeText(u).then(()=>tost('Davet bağlantısı kopyalandı.','iyi'),()=>tost(u))},kodum:()=>{if(alt.kod)navigator.clipboard?.writeText(OR.kendiKod()).then(()=>tost('Giriş kodu kopyalandı.','iyi'),()=>{});alt.kod=1},"),
("const E={kapat:()=>","// ortak köyde tarla önce sunucudan alınır, sonra parası düşer\nlet aliyor=false;const tarlaAl_=async(i,ic)=>{if(!OR)return dene(O.tarlaAl(i,ic));if(aliyor)return;const t=O.S.tar[i];if(!t||t.o!='ben'){const c=t&&t.o!='ben',p=ic?O.icar(i):O.tarlaFiyat(i)*(c?1.4:1);if(c&&(ic||O.S.itibar<60)||O.S.para<p)return dene(O.tarlaAl(i,ic));aliyor=true;try{await OR.tarla(i)}catch(e){tost(OR.hataM(e),'kotu');SES.cal('kotu');return}finally{aliyor=false}if(!O.S)return}dene(O.tarlaAl(i,ic));OR.kir=true;OR.kaydet();if(pan)ciz(1);S.tarlaYaz();ustYaz()};\nconst E={kapat:()=>"),
("alt.emin=0;kapat();O.S=null;try{","alt.emin=0;if(OR){OR.dur=true;OR.ayril().then(()=>{kapat();O.S=null;OR.kur();giris()},e=>{OR.dur=false;tost(OR.hataM(e),'kotu')});return}kapat();O.S=null;try{"),
("basili=false;E[b.dataset.e](b.dataset);","basili=false;E[b.dataset.e](b.dataset);if(OR)OR.kirli();"),
(" if(s){L.push([K.b[s.ev][0]"," if(OR)for(const q of OR.komsu())L.push([K.b[q.ev][0],K.b[q.ev][1],20,q.ad+' evi','oyn',9999]);\n if(s){L.push([K.b[s.ev][0]"),
("i!=s.ev&&!s.kom.some(q=>q.ev==i))L.push(","i!=s.ev&&!s.kom.some(q=>q.ev==i)&&!(OR&&OR.evSahip(i)))L.push("),
("const b=K.b[r.i];if(b[6]=='ahir')return","{const q=OR&&OR.evSahip(r.i);if(q)return tost('Bu ev '+q.ad+' adlı oyuncunun. Boş bir ev seç.','kotu')}const b=K.b[r.i];if(b[6]=='ahir')return"),
("const tarlaSec=i=>{const n=adaylar.indexOf(i);","const tarlaSec=i=>{const q=OR&&OR.tarSahip(i);if(q)return tost('Bu tarla '+q.ad+' adlı oyuncunun.','kotu');const n=adaylar.indexOf(i);"),
(".filter(([i])=>O.alan[i]>2.5).sort((x,y)=>x[1]-y[1]))",".filter(([i])=>O.alan[i]>2.5&&!(OR&&OR.tarSahip(i))).sort((x,y)=>x[1]-y[1]))"),
(" if(a=='basla'){O.yeni("," if(a=='basla'&&OR){const d=e.target.closest('button');if(d.disabled)return;d.disabled=true;d.textContent='Köye yerleşiyorsun';OR.katil(ad,adayEv,adaylar).then(()=>{O.yeni(ad,adayEv,adaylar);OR.kur();S.adaylar=null;oyna(1);OR.kaydet();SES.cal('gorev')},h=>{tost(OR.hataM(h),'kotu');SES.cal('kotu');if(OR.evSahip(adayEv)){mod='ev';adayEv=null;adaylar=[];S.adaylar=null;S.mod='bak';S.evSec(null)}else for(const i of[...adaylar])if(OR.tarSahip(i))adaylar.splice(adaylar.indexOf(i),1);S.tarlaYaz();adimYaz()});return}\n if(a=='basla'){O.yeni("),
("if(!O.S.tempo){","if(OR&&!O.S.tempo){O.S.tempo=1;setTimeout(()=>mod=='oyun'&&!S.el&&!S.olta&&kutla('Ortak köydesin','Bir köy günü '+OR.sure(1)+' sürer, sen çıkınca da akar. Yokken ekinin büyür, zarar görmez.','#2f8f74',9000),900)}else if(!O.S.tempo){"),
("const devamGoster=()=>{","const devamGoster=()=>{if(OR){const v=OR.kim,n=OR.koy?OR.koy.oyn:[];$('#devam').hidden=!v;$('#tasi').hidden=!!v;$('#yeni').hidden=!!v;$('#isim').parentNode.hidden=!!v;$('#yeni').textContent='Köye yerleş';if(v)$('#devam').textContent='Köye gir'+(v.ad?': '+v.ad:'');const k=$('#koyde');k.hidden=false;k.textContent=!OR.koy?koyM:n.length?'Köyde '+n.length+' oyuncu var: '+n.slice(0,6).map(o=>o.ad).join(', ')+(n.length>6?' ve diğerleri':'')+'.':'Köyde henüz kimse yok, ilk evi sen seç.';return}"),
("const giris=()=>{","let koyM='Köye bağlanılıyor.';const giris=()=>{"),
("e.preventDefault();ad=$('#isim')","e.preventDefault();if(OR&&!OR.koy)return koyOku();if(OR&&OR.kim)return $('#devam').click();if(OR)OR.tazele();ad=$('#isim')"),
("$('#devam').onclick=()=>{O.yukle(kay);oyna()};","""$('#devam').onclick=()=>{if(OR)return koyeGir(()=>OR.giris());O.yukle(kay);oyna()};
let giriyor=false;const koyeGir=async f=>{if(giriyor)return;giriyor=true;$('#devam').disabled=true;try{const r=await f();if(r.s&&r.s.v==3)O.yukle(r.s);else{O.yeni(r.ad,r.ev,r.tar);OR.kir=true}OR.kur();OR.dur=false;const g=Math.floor(OR.ilerle());oyna();if(g>1)tost('Sen yokken köyde '+g+' gün geçti. Ekinin seni bekledi.','iyi')}catch(e){if(!e.neden)console.error(e);O.S=null;tost(OR.hataM(e),'kotu');if(e.neden=='giris_yok'&&OR.kim){OR.unut();devamGoster()}}giriyor=false;$('#devam').disabled=false};
const koyOku=()=>OR.oku().then(()=>{devamGoster()},e=>{koyM=OR.hataM(e);devamGoster()});
if(OR){$('#tgir').onclick=()=>koyeGir(()=>OR.kodla($('#tkod').value));$('#tkod').onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();$('#tgir').click()}};
 OR.degisti=()=>{kir2=true;if(mod=='gir')devamGoster();if(mod!='oyun'){S.tarlaYaz();etYaz()}else hizYaz()};
 OR.ayrildi=n=>{O.S.olay=null;atlaBit();$('#olay section').innerHTML=n=='baska'?'<h2>Başka cihazda oynuyorsun</h2><p>Çiftliğin başka bir ekranda daha açık. Karışmasın diye burası durdu.</p><button class="a" data-o="yenile">Burada devam et</button>':'<h2>Bu çiftlik artık yok</h2><p>Başka bir cihazdan köyden ayrılmışsın.</p><button class="a" data-o="yenile">Girişe dön</button>';if(n!='baska')OR.unut();else{OR.kim.kir=false;try{localStorage.setItem('cakiralan_ortak_'+OR.kod,JSON.stringify(OR.kim))}catch{}}$('#olay').hidden=false};setInterval(()=>OR.tik(),1000)}"""),
("const b=e.target.closest('[data-o]');if(!b)return;","const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o=='yenile')return location.reload();"),
("if(e.key==' '&&mod=='oyun'&&e.target","if(!OR&&e.key==' '&&mod=='oyun'&&e.target"),
("if(!bekler())O.ilerle(","if(OR)OR.ilerle();else if(!bekler())O.ilerle("),
("giris();Object.assign(S.kam","giris();if(OR)koyOku();Object.assign(S.kam"),
("window.__o={oyna,","window.__o={OR,oyna,"),
])
s=open(D+'index.html',encoding='utf8').read()
s=s.replace("</style></head>","#et .oyn{color:#bff3ec;font-size:16px}.bosis{background:var(--kag);border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px #2c1d1455;font:700 16px/1.2 \"Baloo 2\",sans-serif}#tasi{margin-top:8px}#tasi summary{min-height:44px;display:flex;align-items:center;cursor:pointer}#koyde{margin-bottom:10px}\n</style></head>")
open(D+'index.html','w',encoding='utf8').write(s)
