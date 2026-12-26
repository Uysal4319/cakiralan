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
('hidden>Devam et</button></div>','hidden>Devam et</button><button type="button" id="hcik" hidden>Çıkış yap</button></div>'),
('<p id="koyde" hidden></p>','''<p id="koyde" hidden></p><div id="hsp" hidden><div class="hsek"><button type="button" data-g="gir">Giriş yap</button><button type="button" data-g="kayit">Kayıt ol</button></div><p id="hmes"></p><div id="hform"><label>Kullanıcı adı<input id="kad" name="username" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"></label><label>Şifre<input id="ksif" name="password" type="password" maxlength="200" autocomplete="current-password"></label><div class="tus"><button class="a" id="hgir">Giriş yap</button><button type="button" id="hsiz" hidden>Şimdilik böyle gir</button></div><div id="ggl"></div></div></div>''')])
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
("${alt.emin?'Emin misin? Kayıt silinir':'Baştan başla'}</button></div>","${alt.emin?OR?'Emin misin? Evin ve tarlaların boşalır':'Emin misin? Kayıt silinir':OR?'Köyden ayrıl':'Baştan başla'}</button></div>${OR?hesapBol():''}"),
("  if(t.o!='ben'){const k=","  if(t.o[0]=='p'){const q=OR.tarSahip(i);return h+`<p>Bu tarla ${esc(q?q.ad:'başka bir oyuncu')} adlı oyuncunun. ${t.st=='ekili'?URUN[t.c].ad+' ekmiş, '+(t.g>=1?'hasada hazır.':'%'+Math.floor(t.g*100)+' büyümüş.'):t.st=='bahce'?MEYVE[t.m].ad+' bahçesi kurmuş.':t.st=='surulu'?'Sürmüş, ekime hazır.':'Şu an boş duruyor.'}</p>`+(q?`<button data-e=\"egit\" data-n=\"${q.ev}\">Evine git</button>`:'')}\n  if(t.o!='ben'){const k="),
(" ev(i){const s=O.S,"," ev(i){const oy=OR&&OR.evSahip(i);if(oy){const L=Object.keys(OR.koy.tar).filter(j=>OR.koy.tar[j]==oy.id);return bas(esc(oy.ad)+' evi',`<p class=\"sol\">${OR.ne(oy)}</p>`)+'<h3>Tarlaları</h3><div>'+L.map(j=>{const t=O.S.tar[j]||{};return`<div class=\"sat\">${t.c?ik(t.c):t.st=='bahce'?ik(t.m):IK.tarla}<div><h3>${t.c?URUN[t.c].ad:t.st=='bahce'?MEYVE[t.m].ad+' bahçesi':t.st=='surulu'?'Sürülü tarla':'Boş tarla'}</h3><p>${bir1(O.alan[j])} dönüm${t.c?t.g>=1?', <b class=\"iyi\">hazır</b>':', %'+Math.floor(t.g*100):''}</p></div><button data-e=\"tgit\" data-n=\"${j}\">Git</button></div>`}).join('')+'</div>'}const s=O.S,"),
("${A[1]} Acele yok, zaman durdu.","${A[1]} Acele yok${OR?'':', zaman durdu'}."),
("m.r].ad+': '+(m.bit-s.gun)+' gün')","m.r].ad+': '+(OR?OR.sure(m.bit-s.gun-s.t):(m.bit-s.gun)+' gün'))"),
("let kir2=false;O.degisti=()=>{kir2=true};","let kir2=false;O.degisti=g=>{kir2=true;if(OR&&!g)OR.kirli()};"),
("tarlaAl:()=>dene(O.tarlaAl(pan.i)),icar:()=>dene(O.tarlaAl(pan.i,1)),","tarlaAl:()=>tarlaAl_(pan.i),icar:()=>tarlaAl_(pan.i,1),davet:()=>{const u=OR.davet();if(navigator.share)navigator.share({title:'Çakıralan Köyü',text:'Çakıralan köyünde bir ev seç, komşum ol.',url:u}).catch(()=>{});else navigator.clipboard.writeText(u).then(()=>tost('Davet bağlantısı kopyalandı.','iyi'),()=>tost(u))},"),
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
if(OR){
 OR.degisti=()=>{kir2=true;if(mod=='gir')devamGoster();if(mod!='oyun'){S.tarlaYaz();etYaz()}else hizYaz()};
 OR.ayrildi=n=>{O.S.olay=null;atlaBit();$('#olay section').innerHTML=n=='baska'?'<h2>Başka cihazda oynuyorsun</h2><p>Çiftliğin başka bir ekranda daha açık. Karışmasın diye burası durdu.</p><button class="a" data-o="yenile">Burada devam et</button>':'<h2>Bu çiftlik artık yok</h2><p>Başka bir cihazdan köyden ayrılmışsın.</p><button class="a" data-o="yenile">Girişe dön</button>';if(n!='baska')OR.unut();else{OR.kim.kir=false;try{localStorage.setItem('cakiralan_ortak_'+OR.kod,JSON.stringify(OR.kim))}catch{}}$('#olay').hidden=false};setInterval(()=>OR.tik(),1000)}"""),
("const b=e.target.closest('[data-o]');if(!b)return;","const b=e.target.closest('[data-o]');if(!b)return;if(b.dataset.o=='yenile')return location.reload();"),
("if(e.key==' '&&mod=='oyun'&&e.target","if(!OR&&e.key==' '&&mod=='oyun'&&e.target"),
("if(!bekler())O.ilerle(","if(OR)OR.ilerle();else if(!bekler())O.ilerle("),
("giris();Object.assign(S.kam","giris();if(OR)koyOku();Object.assign(S.kam"),
("window.__o={oyna,","window.__o={OR,devamGoster,oyna,"),
])
s=open(D+'index.html',encoding='utf8').read()
s=s.replace("</style></head>","#et .oyn{color:#bff3ec;font-size:16px}.bosis{background:var(--kag);border-radius:14px;padding:14px 16px;box-shadow:0 4px 14px #2c1d1455;font:700 16px/1.2 \"Baloo 2\",sans-serif}#hsp .hsek{display:flex;gap:4px;margin-bottom:8px}#hsp .hsek button{flex:1;background:#0000;color:#fff;border-radius:0;border-bottom:3px solid #ffffff55}#hsp .hsek button[aria-pressed=true]{border-color:var(--sari)}#hsp label{margin-top:8px}#ggl{margin-top:12px;min-height:0;color-scheme:light}[hidden]{display:none!important}#koyde{margin-bottom:10px}\n</style></head>")
open(D+'index.html','w',encoding='utf8').write(s)

# --- köy yönetimi, ortak mevki adları, komşu pazarı ve imece
yama('oyun.js',[
(" O.ad=i=>{const S=O.S;if("," O.ad=i=>{const S=O.S,sh=S&&S.tar[i];if(sh&&sh.o[0]=='p'&&sh.ad)return sh.ad;if("),
("O.S&&O.S.degil&&O.S.degil[i]);","(O.S?O.S.degil:O.ortak?.koy?.harita.degil)?.[i]);"),
])
yama('arayuz.js',[
("const adDuz=(t,i)=>`","// ortak köyde bina adını yalnız yönetici, tarla adını yalnız sahibi yazar\nconst adOlur=(t,i)=>!OR||(t=='e'?OR.yon():O.S.tar[i]?.o=='ben');\nconst adDuz=(t,i)=>!adOlur(t,i)?'':`"),
("else ac({t:'yer',x:r.x,z:r.z})};","else if(OR&&!OR.yon()){if(pan)kapat()}else ac({t:'yer',x:r.x,z:r.z})};"),
("if(kay?.degil?.[r.i])","if(OR&&O.evDegil(r.i))return tost('Bu bina ev değil, başka bir ev seç.','kotu');if(kay?.degil?.[r.i])"),
(" degil:d=>{const m="," degil:d=>{if(!adOlur('e'))return;const m="),
("'Yeniden ev sayılıyor.','iyi');etYaz()}","'Yeniden ev sayılıyor.','iyi');haritaKaydet();etYaz()}"),
(",ad:d=>{const v=",",ad:d=>{if(!adOlur(d.t,d.n))return;const v="),
("else delete m[d.n];etYaz()}","else delete m[d.n];if(d.t=='e')haritaKaydet();etYaz()}"),
("mevki:()=>{const v=","mevki:()=>{if(!adOlur('e'))return;const v="),
("tost(v+' haritaya yazıldı.','iyi');etYaz()","tost(v+' haritaya yazıldı'+(OR?', bütün köy görecek.':'.'),'iyi');haritaKaydet();etYaz()"),
("mevSil:d=>{O.S.mevki.splice(+d.n,1);etYaz()}","mevSil:d=>{if(!adOlur('e'))return;O.S.mevki.splice(+d.n,1);haritaKaydet();etYaz()}"),
(" if(s){L.push([K.b[s.ev][0]"," if(OR&&!s&&OR.koy){const h=OR.koy.harita;for(const m of h.mevki)L.push([m.x,m.z,10,m.ad,'mev',9999]);for(const i in h.evAd)if(!O.ozel[i]&&!OR.evSahip(i))L.push([K.b[i][0],K.b[i][1],13,h.evAd[i],'',500])}\n if(s){L.push([K.b[s.ev][0]"),
("aria-pressed=\"${A=='al'}\">Al</button></div><div>`;","aria-pressed=\"${A=='al'}\">Al</button>${OR?`<button data-e=\"sek\" data-n=\"kom\" aria-pressed=\"${A=='kom'}\">Komşular${OR.koy.ilan.some(q=>q.kim!=OR.kim.id)?' ('+OR.koy.ilan.filter(q=>q.kim!=OR.kim.id).length+')':''}</button>`:''}</div><div>`;if(OR&&A=='kom')return h+komPazar(s)+'</div>';"),
("s.imece>0?'Köylü yardımda, '","s.imece>0?(OR?'Yardım sürüyor, ':'Köylü yardımda, ')"),
("Çağır, 5.000 ₺</button>`)","Çağır, 5.000 ₺</button>`)+(OR?imeceSat(s):'')"),
("const oyuncular=()=>{","""// --- ortak köy: komşu pazarı, imece ve yönetim ekranları
const haritaKaydet=()=>{if(OR)OR.haritaYaz()},kisiAd=id=>OR.koy.kisi[id]?.ad||'Komşun',malAd=(k,n)=>adet(k,n)+' '+MAL[k].ad.toLocaleLowerCase('tr');
const komPazar=s=>{const B=OR.koy.ilan.filter(q=>q.kim==OR.kim.id),L=OR.koy.ilan.filter(q=>q.kim!=OR.kim.id);
 return(L.length?L.map(q=>`<div class="sat">${ik(q.mal)}<div><h3>${malAd(q.mal,q.n)}</h3><p>${esc(kisiAd(q.kim))} satıyor, birimi ${bir1(q.fiyat/q.n)} ₺. Pazarda ${bir1(O.fiyat(q.mal))} ₺</p></div><button class="k" data-e="ilanAl" data-n="${q.id}" ${s.para<q.fiyat?'disabled':''}>${O.tl(q.fiyat)}</button></div>`).join(''):'<p class="sol" style="padding:8px 0">Komşuların satışa koyduğu bir şey yok.</p>')
 +(B.length?'<h3>Senin ilanların</h3>'+B.map(q=>`<div class="sat">${ik(q.mal)}<div><h3>${malAd(q.mal,q.n)}</h3><p>${O.tl(q.fiyat)}</p></div><button data-e="ilanCek" data-n="${q.id}">Kaldır</button></div>`).join(''):'')
 +'<h3>Komşuna sat</h3><p class="sol">Satmak istediğin malı seç, fiyatını sen koy. Alan çıkınca para kasana girer.</p><div class="tus">'+(Object.keys(s.inv).filter(k=>s.inv[k]>=1).map(k=>`<button data-e="ilanAc" data-n="${k}">${MAL[k].ad}</button>`).join('')||'<p>Ambarında satacak mal yok.</p>')+'</div>'};
const imeceSat=s=>{const b=OR.koy.imece.find(m=>m.kim==OR.kim.id);return isSat('<span class="senk">🏘️</span>','Komşularını imeceye çağır',b?(b.gelen.length?b.gelen.length+' komşun geldi, ':'Çağrın bütün köye duyuruldu, ')+(3-b.gelen.length)+' kişilik yer var.':'Gelen her oyuncu işlerini 4 gün 2,5 kat hızlandırır. En çok 3 komşu gelir.',`<button data-e="imeceK" ${b||s.para<2000?'disabled':''}>${b?'Komşular bekleniyor':'Çağır, 2.000 ₺'}</button>`)};
const imeceler=()=>OR.koy.imece.filter(m=>m.kim!=OR.kim.id&&!m.gelen.includes(OR.kim.id)),bekleyen=()=>OR.yon()?OR.herkes().filter(o=>o.b):[];
const haberVer=(()=>{const g=new Set(),bir=k=>!g.has(k)&&g.add(k);let ilk=1;return()=>{const m=mod=='oyun';if(!m){ilk=1;return}for(const q of imeceler())if(bir('m'+q.id))tost(kisiAd(q.kim)+' imeceye çağırıyor. Köy, Komşular bölümünden gidebilirsin.','iyi');for(const o of bekleyen())if(bir('b'+o.id))tost(o.ad+' köye girmek istiyor. Köyü yönet ekranından onayla.','iyi');for(const q of OR.koy.ilan)if(q.kim!=OR.kim.id&&bir('i'+q.id)&&!ilk)tost(kisiAd(q.kim)+' satışa '+malAd(q.mal,q.n)+' koydu.','iyi');ilk=0}})();
let gidiyor=false;const ortakIs=async(f,m)=>{if(gidiyor)return;gidiyor=true;try{await f();if(m)tost(m,'iyi');SES.cal('para')}catch(e){tost(OR.hataM(e),'kotu')}finally{gidiyor=false}if(O.S&&pan){ciz(2);ustYaz()}};
const emin=(k,f)=>{if(alt.emin2==k){alt.emin2=0;return f()}alt.emin2=k;setTimeout(()=>{if(alt.emin2==k){alt.emin2=0;ciz()}},4000)};
const oyuncular=()=>{"""),
("return'<h3>Köydeki oyuncular</h3><div>'+","return(OR.yon()?`<button class=\"k\" style=\"width:100%;margin-top:8px\" data-e=\"ac\" data-p=\"yonet\">Köyü yönet${bekleyen().length?', '+bekleyen().length+' kişi onay bekliyor':''}</button>`:'')+(imeceler().length?'<h3>İmece çağrıları</h3><div>'+imeceler().map(m=>`<div class=\"sat iki\"><div><h3>${esc(kisiAd(m.kim))}</h3><p>Yardım bekliyor. Gidersen itibarın 5 artar.</p></div><button class=\"k\" data-e=\"yardim\" data-n=\"${m.id}\">Yardıma git</button></div>`).join('')+'</div>':'')+'<h3>Köydeki oyuncular</h3><div>'+"),
("['kom','Komşular',ver]","['kom','Komşular',ver+(OR?imeceler().length+bekleyen().length:0)]"),
("<button data-e=\"bastan\">${alt.emin?OR?'Emin misin? Evin ve tarlaların boşalır':'Emin misin? Kayıt silinir':OR?'Köyden ayrıl':'Baştan başla'}</button>","${OR&&OR.yon()?'<button data-e=\"ac\" data-p=\"yonet\">Köyü yönet</button>':`<button data-e=\"bastan\">${alt.emin?OR?'Emin misin? Evin ve tarlaların boşalır':'Emin misin? Kayıt silinir':OR?'Köyden ayrıl':'Baştan başla'}</button>`}"),
("const P={\n dikim","""const P={
 ilan(q){return bas(MAL[q.k].ad+' sat',`<p class="sol">Ambarında ${adet(q.k,q.n)} var. Pazarda hepsi yaklaşık ${O.tl(q.f*q.n)} eder.</p>`)+`<label>Ne kadar satacaksın?<input id="imik" type="number" inputmode="numeric" min="1" max="${q.n}" value="${q.n}"></label><label>Toplam kaç lira istiyorsun?<input id="ifiy" type="number" inputmode="numeric" min="1" value="${Math.max(1,Math.round(q.f*q.n))}"></label><button class="a" data-e="ilanKoy">Satışa koy</button><button data-e="ilanGeri">Geri</button>`},
 yonet(){if(!OR||!OR.yon())return bas('Köy');const k=OR.koy,B=bekleyen(),L=OR.komsu().sort((a,b)=>b.gor-a.gor),sec=(e,v,d,a)=>`<button class="${v==d?'k':''}" data-e="${e}" data-n="${d}" aria-pressed="${v==d}">${a}</button>`;
  return bas('Köyü yönet','<p class="sol">Bu ekranı yalnız sen görürsün.</p>')+(B.length?'<h3>Girmek isteyenler</h3><div>'+B.map(o=>`<div class="sat iki"><div><h3>${esc(o.ad)}</h3><p>${Object.values(k.tar).filter(i=>i==o.id).length} tarla seçti</p></div><div class="tus"><button class="k" data-e="yOnay" data-n="${o.id}">Onayla</button><button data-e="yCikar" data-n="${o.id}">${alt.emin2=='c'+o.id?'Emin misin?':'Reddet'}</button></div></div>`).join('')+'</div>':'')
  +'<h3>Oyuncular</h3><div>'+(L.length?L.map(o=>`<div class="sat iki"><div><h3>${esc(o.ad)}</h3><p>${OR.ne(o)}, ${Object.values(k.tar).filter(i=>i==o.id).length} tarla</p></div><div class="tus"><button data-e="egit" data-n="${o.ev}">Evi</button><button data-e="yCikar" data-n="${o.id}">${alt.emin2=='c'+o.id?'Emin misin? Çiftliği silinir':'Çıkar'}</button></div></div>`).join(''):'<p class="sol">Senden başka oyuncu yok.</p>')+'</div>'
  +`<h3>Yeni gelenler</h3><div class="tus">${sec('yGiris',k.giris,'acik','Herkes girsin')}${sec('yGiris',k.giris,'onay','Ben onaylayayım')}${sec('yGiris',k.giris,'kapali','Kimse girmesin')}</div>`
  +`<h3>Davet bağlantısı</h3><p class="sol">Yenilersen eski bağlantıyla kimse giremez. Köydeki oyuncular yerinde kalır.</p><div class="tus"><button data-e="davet">Bağlantıyı gönder</button><button data-e="yDavet">${alt.emin2=='davet'?'Emin misin?':'Bağlantıyı yenile'}</button></div>`
  +`<h3>Köyün hızı</h3><p class="sol">Bir köy günü kaç dakika sürsün? Herkes için değişir, takvim kaldığı yerden sürer.</p><div class="tus">${[60,120,180,300,600].map(n=>sec('yHiz',k.gunSn,n,n/60+' dk')).join('')}</div>`
  +`<h3>Mevkiler</h3><p class="sol">Yeni mevki için haritada boş bir yere dokun. Bina adı için binaya dokun. Yazdıklarını bütün köy görür.</p><div>${O.S.mevki.map((m,i)=>`<div class="sat iki"><h3>${esc(m.ad)}</h3><div class="tus"><button data-e="mevGit" data-n="${i}">Git</button><button data-e="mevSil" data-n="${i}">Sil</button></div></div>`).join('')}</div>`},
 dikim"""),
("const E={kapat:()=>","""const E={ilanAc:d=>ac({t:'ilan',k:d.n,n:Math.floor(O.S.inv[d.n]||0),f:O.fiyat(d.n)}),ilanGeri:()=>{alt.ambar='kom';ac({t:'ambar'})},ilanKoy:()=>{const n=+$('#imik').value,f=+$('#ifiy').value,k=pan.k;if(!Number.isInteger(n)||n<1||!Number.isInteger(f)||f<1)return tost('Miktarı ve fiyatı tam sayı olarak yaz.','kotu');if(n>Math.floor(O.S.inv[k]||0))return tost('Ambarında o kadar yok.','kotu');ortakIs(async()=>{await OR.is('sat',{mal:k,n,fiyat:f});E.ilanGeri()})},
 ilanAl:d=>{const q=OR.koy.ilan.find(q=>q.id==d.n);if(!q)return;if(O.S.para<q.fiyat)return tost('Paran yetmiyor.','kotu');ortakIs(()=>OR.is('satinal',{ilan:q.id}))},ilanCek:d=>ortakIs(()=>OR.is('ilancek',{ilan:+d.n})),
 imeceK:()=>{if(O.S.para<2000)return tost('Yemek için 2.000 ₺ gerekiyor.','kotu');ortakIs(()=>OR.is('imece'))},yardim:d=>ortakIs(()=>OR.is('yardim',{imece:+d.n})),
 yOnay:d=>ortakIs(()=>OR.yonet('onay',{kim:+d.n}),'Köye alındı.'),yCikar:d=>emin('c'+d.n,()=>ortakIs(()=>OR.yonet('cikar',{kim:+d.n}),'Evi ve tarlaları boşaldı.')),yGiris:d=>ortakIs(()=>OR.yonet('giris',{deger:d.n})),yDavet:()=>emin('davet',()=>ortakIs(()=>OR.yonet('davet'),'Bağlantı yenilendi.')),yHiz:d=>ortakIs(()=>OR.yonet('hiz',{deger:+d.n})),mevGit:d=>{const m=O.S.mevki[d.n];git(m.x,m.z,300)},kapat:()=>"""),
("(e.target.id=='mad'?'mevki':'ad')","(e.target.id=='mad'?'mevki':e.target.id=='yad'?'ad':'ilanKoy')"),
("OR.katil(ad,adayEv,adaylar).then(()=>{","OR.katil(ad,adayEv,adaylar).then(r=>{if(r.bekliyor){S.adaylar=null;adayEv=null;giris();tost('Evin ayrıldı. Köyün yöneticisi onaylayınca girebilirsin.','iyi');return}"),
("const r=await f();if(r.s&&","const r=await f();if(r.bekliyor)throw{neden:'onay_bekliyor'};if(r.s&&"),
("OR.dur=false;const g=Math.floor(OR.ilerle());","OR.dur=false;const g=Math.floor(OR.ilerle());OR.isle();"),
("O.S=null;tost(OR.hataM(e),'kotu');if(e.neden=='giris_yok'&&OR.kim)","O.S=null;const yokM=e.neden=='giris_yok'&&OR.kim;tost(yokM?'Köydeki yerin kaldırılmış. İstersen yeniden yerleşebilirsin.':OR.hataM(e),'kotu');if(yokM)"),
("n=OR.koy?OR.koy.oyn:[];","n=OR.koy?OR.koy.oyn.filter(o=>!o.b):[],gr=OR.koy&&(v?OR.koy.kisi[v.id]?.b?' İsteğin köyün yöneticisinde. Onaylayınca Köye gir düğmesiyle başlarsın.':'':{onay:' Yeni gelenleri köyün yöneticisi onaylıyor.',kapali:' Köy şu an yeni oyuncu almıyor.'}[OR.koy.giris]||'');"),
("'Köyde henüz kimse yok, ilk evi sen seç.';return}","'Köyde henüz kimse yok, ilk evi sen seç.';if(gr)k.textContent+=gr;return}"),
("OR.degisti=()=>{kir2=true;","OR.uyar=m=>tost(m,'kotu');OR.degisti=()=>{kir2=true;haberVer();"),
("Başka bir cihazdan köyden ayrılmışsın.","Köyden ayrılmışsın ya da köyün yöneticisi seni çıkarmış."),
])

# --- kayıt ve giriş ekranı
g=open(D+'arayuz.js',encoding='utf8').read();i=g.index("const devamGoster=()=>{if(OR){");j=g.index("if(gr)k.textContent+=gr;return}",i)+len("if(gr)k.textContent+=gr;return}")
g=g[:i]+"""// giriş ekranı dört durumdadır. kapi: hesap sorulur, eski: hesaptan önceki çiftlik hesaba bağlanır, yer: hesabı var evi yok, koy: köye girer
let hesKip=(()=>{try{return localStorage.getItem('cakiralan_hesap')||!OR.kod?'gir':'kayit'}catch{return'gir'}})();
const googleKoy=async(q,f)=>{if(!await OR.ayar()||!q.isConnected)return;if(!window.google?.accounts?.id)await new Promise((t,h)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=t;s.onerror=h;document.head.append(s)}).catch(()=>{});const G=window.google?.accounts?.id;if(!G)return;G.initialize({client_id:OR.google,callback:r=>f(r.credential)});q.innerHTML='';G.renderButton(q,{theme:'outline',size:'large',text:'continue_with',locale:'tr',width:Math.min(360,Math.max(220,q.clientWidth||300))})};
let hesapta=false;const hesapIs=async(is,b)=>{if(hesapta)return;hesapta=true;$('#hgir').disabled=true;const eski=OR.durumu()=='eski';try{await OR.hesap(is,b);try{localStorage.setItem('cakiralan_hesap','1')}catch{}$('#ksif').value='';SES.cal('gorev');if(eski)tost('Hesabın açıldı, çiftliğin ona bağlandı.','iyi');devamGoster();if(OR.kim)koyeGir(()=>OR.giris())}catch(e){tost(OR.hataM(e),'kotu')}finally{hesapta=false;$('#hgir').disabled=false}};
const hesapGonder=()=>{const k=$('#kad').value.trim(),p=$('#ksif').value;if(!k||!p)return tost('Kullanıcı adını ve şifreni yaz.','kotu');hesapIs(hesKip=='kayit'||OR.durumu()=='eski'?'kayitol':'oturum',{kad:k,sifre:p})};
const devamGoster=()=>{if(OR){const d=OR.durumu(),v=OR.kim,kapi=d=='kapi',eski=d=='eski',kayit=eski||hesKip=='kayit',n=OR.koy?OR.koy.oyn.filter(o=>!o.b):[],k=$('#koyde');
 $('#hsp').hidden=!kapi&&!eski;$('#yeni').hidden=$('#isim').parentNode.hidden=d!='yer';$('#devam').hidden=d!='koy';$('#hcik').hidden=!OR.hes;$('#hsiz').hidden=!eski;$('.hsek').hidden=eski;$('#yeni').textContent='Köye yerleş';$('#hgir').textContent=kayit?'Kayıt ol':'Giriş yap';
 for(const b of document.querySelectorAll('.hsek button'))b.setAttribute('aria-pressed',b.dataset.g==hesKip);$('#ksif').autocomplete=kayit?'new-password':'current-password';
 const yok=kapi&&kayit&&!OR.koy;$('#hform').hidden=yok;$('#hmes').textContent=eski?'Çiftliğin yerinde duruyor. Bir kullanıcı adı ve şifre belirle, bundan sonra her cihazdan bunlarla girersin.':yok?'Kayıt olmak için köyün davet bağlantısını aç.':kapi&&kayit?'Şifren en az 6 karakter olsun.':'';
 if((kapi||eski)&&!googleKoy.v){googleKoy.v=1;googleKoy($('#ggl'),j=>hesapIs('google',{jeton:j}))}
 if(d=='yer'&&!$('#isim').value&&OR.hes.ad)$('#isim').value=OR.hes.ad;if(v)$('#devam').textContent='Köye gir'+(v.ad?': '+v.ad:'');
 const gr=!OR.koy?'':d=='koy'?OR.koy.kisi[v.id]?.b?' İsteğin köyün yöneticisinde. Onaylayınca Köye gir düğmesiyle başlarsın.':'':{onay:' Yeni gelenleri köyün yöneticisi onaylıyor.',kapali:' Köy şu an yeni oyuncu almıyor.'}[OR.koy.giris]||'';
 k.hidden=false;k.textContent=(!OR.koy?koyM:n.length?'Köyde '+n.length+' oyuncu var: '+n.slice(0,6).map(o=>o.ad).join(', ')+(n.length>6?' ve diğerleri':'')+'.':'Köyde henüz kimse yok, ilk evi sen seç.')+gr;return}"""+g[j:]
open(D+'arayuz.js','w',encoding='utf8').write(g)
yama('arayuz.js',[
("if(OR&&!OR.koy)return koyOku();","if(OR&&['kapi','eski'].includes(OR.durumu()))return hesapGonder();if(OR&&!OR.koy)return koyOku();"),
("const koyOku=()=>OR.oku().then(()=>{devamGoster()},e=>{koyM=OR.hataM(e);devamGoster()});","""const koyOku=async()=>{try{if(OR.hes&&(!OR.kim||!OR.kod))await OR.durum();else await OR.oku()}catch(e){koyM=e.neden=='davet_yok'?'Hesabın varsa giriş yap. Yeni oyuncular davet bağlantısıyla gelir.':OR.hataM(e);if(e.neden=='giris_yok'&&OR.kod)await OR.oku().catch(()=>{})}devamGoster()};
const cikisYap=()=>OR.cikis().then(()=>location.reload(),()=>{OR.dur=false;tost('Son yaptıkların kaydedilemedi. İnternetini kontrol edip tekrar dene.','kotu')});"""),
("if(OR){\n OR.uyar","if(OR){$('#hsiz').onclick=()=>$('#devam').click();$('#hcik').onclick=cikisYap;for(const b of document.querySelectorAll('.hsek button'))b.onclick=()=>{hesKip=b.dataset.g;devamGoster()};\n OR.uyar"),
("const yokM=e.neden=='giris_yok'&&OR.kim;","if(e.neden=='giris_yok'&&OR.hes){OR.hesDus();hesKip='gir';devamGoster()}const yokM=(e.neden=='oyuncu_yok'||e.neden=='giris_yok'&&OR.kim?.anahtar)&&OR.kim;"),
("'<h2>Bu çiftlik artık yok</h2>","n=='oturum'?'<h2>Yeniden giriş yap</h2><p>Oturumun kapanmış. Çiftliğin yerinde duruyor, kullanıcı adın ve şifrenle girince devam edersin.</p><button class=\"a\" data-o=\"yenile\">Giriş ekranına git</button>':'<h2>Bu çiftlik artık yok</h2>"),
("if(n!='baska')OR.unut();else{","if(n=='yok')OR.unut();else if(n=='baska'){"),
("const oyuncular=()=>{","""// oyuncunun kendi hesabı
const hesapBol=()=>'<h3>Hesabın</h3>'+(OR.hes?`<p class="sol">${esc(OR.hes.ad)} olarak giriş yaptın${OR.hes.google?', Google hesabın bağlı':''}. Bu hesapla başka cihazdan da girebilirsin.</p><div class="tus">${OR.hes.sifreli?'<button data-e="ac" data-p="sifre">Şifreni değiştir</button>':''}${OR.google&&!OR.hes.google?'<button data-e="gBagla">Google hesabını bağla</button>':''}<button data-e="cikisYap">Çıkış yap</button></div>`:'<p class="sol">Henüz hesabın yok. Sayfayı yenileyince giriş ekranında kullanıcı adı ve şifre belirleyebilirsin.</p>');
const hesapYaz=id=>{const h=(OR.hesL||[]).find(h=>h.oyuncu==id);return!OR.hesL?'':h?', '+(h.sifreli?'kullanıcı adı '+esc(h.ad):'')+(h.google?(h.sifreli?' ve ':'')+'Google'+(h.sifreli?'':' ('+esc(h.ad)+')'):''):', hesap açmamış'};
const sifreVer=id=>{const h=(OR.hesL||[]).find(h=>h.oyuncu==id);return h&&h.sifreli?`<button data-e="ySifre" data-n="${h.id}">${alt.emin2=='s'+h.id?'Emin misin?':'Şifre ver'}</button>`:''};
const hesaplar=()=>{if(!OR.hesT||Date.now()-OR.hesT>60000){OR.hesT=Date.now();OR.yonet('hesaplar').then(r=>{OR.hesL=r.hesaplar;if(pan?.t=='yonet')ciz()}).catch(()=>{})}const L=(OR.hesL||[]).filter(h=>!h.oyuncu);return(alt.gs?`<p class="not">${esc(alt.gs.ad)} için yeni şifre: <b style="user-select:text;-webkit-user-select:text">${esc(alt.gs.s)}</b><br>Bunu kendisine ilet, girince Defter bölümünden değiştirsin.</p>`:'')+(L.length?'<h3>Kayıtlı, evi yok</h3><div>'+L.map(h=>`<div class="sat iki"><div><h3>${esc(h.ad)}</h3><p>${h.google&&!h.sifreli?'Google ile kayıt oldu':'Kullanıcı adıyla kayıt oldu'}, ${OR.ne({gor:h.gor}).replace('Şu an köyde','az önce giriş yaptı')}</p></div></div>`).join('')+'</div>':'')};
const oyuncular=()=>{"""),
("<p>${OR.ne(o)}, ${Object.values(k.tar).filter(i=>i==o.id).length} tarla</p></div><div class=\"tus\"><button data-e=\"egit\" data-n=\"${o.ev}\">Evi</button>","<p>${OR.ne(o)}, ${Object.values(k.tar).filter(i=>i==o.id).length} tarla${hesapYaz(o.id)}</p></div><div class=\"tus\"><button data-e=\"egit\" data-n=\"${o.ev}\">Evi</button>${sifreVer(o.id)}"),
("<p>${Object.values(k.tar).filter(i=>i==o.id).length} tarla seçti</p>","<p>${Object.values(k.tar).filter(i=>i==o.id).length} tarla seçti${hesapYaz(o.id)}</p>"),
("'<p class=\"sol\">Senden başka oyuncu yok.</p>')+'</div>'","'<p class=\"sol\">Senden başka oyuncu yok.</p>')+'</div>'+hesaplar()"),
(" ilan(q){"," sifre(){return bas('Şifreni değiştir')+`<label>Şimdiki şifren<input id=\"se\" type=\"password\" autocomplete=\"current-password\"></label><label>Yeni şifren<input id=\"sy\" type=\"password\" autocomplete=\"new-password\"></label><button class=\"a\" data-e=\"sifreY\">Değiştir</button>`},\n ilan(q){"),
("const E={ilanAc:","""const E={cikisYap:()=>cikisYap(),sifreY:()=>ortakIs(async()=>{await OR.is('sifre',{eski:$('#se').value,yeni:$('#sy').value});ac({t:'koy',s:'def'})},'Şifren değişti. Diğer cihazlarda yeniden giriş istenir.'),
 gBagla:()=>{$('#olay section').innerHTML='<h2>Google hesabını bağla</h2><p>Bağlayınca Google düğmesiyle de girersin.</p><div id="gbag" style="min-height:48px"></div><button data-o="kapa">Vazgeç</button>';$('#olay').hidden=false;googleKoy($('#gbag'),j=>OR.hesap('google',{jeton:j}).then(()=>{$('#olay').hidden=true;tost('Google hesabın bağlandı.','iyi');ciz(2)},e=>tost(OR.hataM(e),'kotu')))},
 ySifre:d=>emin('s'+d.n,()=>ortakIs(async()=>{const r=await OR.yonet('sifre',{hesap:+d.n});alt.gs={ad:OR.hesL.find(h=>h.id==d.n).ad,s:r.yeniSifre};OR.hesT=0})),ilanAc:"""),
("e.target.id=='yad'?'ad':'ilanKoy'","e.target.id=='yad'?'ad':e.target.closest('label')&&/^s[ey]$/.test(e.target.id)?'sifreY':'ilanKoy'"),
("if(b.dataset.o=='yenile')return location.reload();","if(b.dataset.o=='yenile')return location.reload();if(b.dataset.o=='kapa'){$('#olay').hidden=true;return}"),
("giris();if(OR)koyOku();","giris();if(OR){koyOku();OR.ayar()}"),
("OR.yonet('cikar',{kim:+d.n}),'Evi","OR.yonet('cikar',{kim:+d.n}).then(()=>{OR.hesT=0}),'Evi"),
])

# bir karedeki hata oyunu dondurmasın: döngü sürer, hata bir kez yazılır
yama('arayuz.js',[("son=t;adim(dt);S.ciz(dt);etYer();paraYaz(dt);sesAdim(dt);requestAnimationFrame(kare)}","son=t;requestAnimationFrame(kare);for(const f of[adim,S.ciz,etYer,paraYaz,sesAdim])try{f(dt)}catch(e){if(!kare.h?.has(e.message)){(kare.h=kare.h||new Set()).add(e.message);console.error('kare',e);if(window.HATA_AT)setTimeout(()=>{throw e})}}}")])
# davet düğmesi Komşular bölümünün en altında, köydeki ad oyunun içinden değişir
yama('arayuz.js',[
("</div><button class=\"a\" data-e=\"davet\">Köye davet et</button><h3>Köylüler</h3>'","</div><h3>Köylüler</h3>'"),
(">Ziyaret et</button>`}</div>`).join('')+'</div>'}",">Ziyaret et</button>`}</div>`).join('')+'</div>'+(OR?'<button class=\"a\" data-e=\"davet\">Köye davet et</button>':'')}"),
("esc(s.evAd[i]||s.ad+' evi')","esc(!OR&&s.evAd[i]||s.ad+' evi')"),
("Hayvanlara bak</button></div>`+adDuz('e',i);","Hayvanlara bak</button></div>`+(OR?`<h3>Köydeki adın</h3><p class=\"sol\">Evin haritada bu adla görünür, bütün köy görür.</p><div class=\"tus\"><input id=\"koyad\" maxlength=\"24\" style=\"flex:1 1 150px\" autocomplete=\"off\" aria-label=\"Köydeki adın\" value=\"${esc(s.ad)}\"><button data-e=\"adYaz\">Kaydet</button></div>`:adDuz('e',i));"),
("const E={cikisYap:","const E={adYaz:()=>{const v=$('#koyad').value.trim();if(!v)return tost('Bir ad yaz.','kotu');ortakIs(async()=>{await OR.adYaz(v);etYaz()},'Adın değişti: '+v)},cikisYap:"),
("e.target.id=='yad'?'ad':","e.target.id=='yad'?'ad':e.target.id=='koyad'?'adYaz':"),
("if(r.s&&r.s.v==3)O.yukle(r.s);","if(r.s&&r.s.v==3){r.s.ad=r.ad||r.s.ad;O.yukle(r.s)}"),
])
# atölye: süren iş kendi satırında, her satırda hep aynı yükseklikte bir durum yazısı var, düğmeler yerinden oynamaz. Tıklayınca balon çıkıp kaybolur
g=open(D+'arayuz.js',encoding='utf8').read();i=g.index("(s.imalat.length?'<p class=\"not\">'+s.imalat.map(");j=g.index("+'</p>':'')+",i)+len("+'</p>':'')+");g=g[:i]+g[j:]
open(D+'arayuz.js','w',encoding='utf8').write(g)
yama('arayuz.js',[
("değirmen '+T.ucret+' ₺':''}</p></div>","değirmen '+T.ucret+' ₺':''}</p>${imalatYaz(s,r)}</div>"),
("<button class=\"${en?'k':''}\" data-e=\"uret\"","<button class=\"ur${en?' k':''}\" data-e=\"uret\""),
("const isDur=j=>","const imalatYaz=(s,r)=>{const L=s.imalat.filter(m=>m.r==r),T=TARIF[r],k=Object.keys(T.c)[0],b=L.length&&Math.max(...L.map(m=>m.bit))-s.gun;return`<p class=\"ims${b?' iyi':''}\">${b?adet(k,T.c[k]*L.reduce((a,m)=>a+m.n,0))+', '+(OR?OR.sure(b-s.t):b+' gün')+' kaldı':'Ambarında '+adet(k,s.inv[k]||0)+' var'}</p>`};\n// düğmenin üstünde yükselip kaybolan yazı\nconst balonAt=(q,m)=>{const r=q&&q.getBoundingClientRect();if(!r)return;const d=document.createElement('div');d.className='bln';d.textContent=m;$('#oyun').append(d);d.style.left=Math.max(8,Math.min(innerWidth-d.offsetWidth-8,r.left+r.width/2-d.offsetWidth/2))+'px';d.style.top=r.top-8+'px';const L=document.querySelectorAll('.bln');if(L.length>3)L[0].remove();setTimeout(()=>d.remove(),1400)};\nconst isDur=j=>"),
("uret:d=>dene(O.uret(d.n,+d.m))","uret:d=>{if(!dene(O.uret(d.n,+d.m)))return;SES.cal('pop');const T=TARIF[d.n],k=Object.keys(T.c)[0];balonAt($('#pic [data-e=uret][data-n='+d.n+']'),'+'+adet(k,T.c[k]*d.m)+' '+MAL[k].ad.toLocaleLowerCase('tr'))}"),
])
h=open(D+'index.html',encoding='utf8').read();a="#koyde{margin-bottom:10px}";assert h.count(a)==1
open(D+'index.html','w',encoding='utf8').write(h.replace(a,a+".sat .ims{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sat .ims.iyi{color:var(--yes);font-weight:500}.ur{min-width:96px}.bln{position:absolute;z-index:7;pointer-events:none;white-space:nowrap;background:var(--ink);color:#fff;border-radius:16px;padding:6px 13px;font:700 16px/1.2 \"Baloo 2\",sans-serif;box-shadow:0 3px 12px #2c1d1455;animation:bln 1.4s forwards ease-out}@keyframes bln{0%{opacity:0;transform:translateY(6px) scale(.8)}15%{opacity:1;transform:translateY(-14px)}65%{opacity:1}to{opacity:0;transform:translateY(-58px)}}"))
# sayfadaki kalıcı adlar ekran şablonlarındakilerle çakışmasın
import glob
sabit=re.findall(r'\bid="([^"$]+)"',open(D+'index.html',encoding='utf8').read());hepsi=sabit+[i for f in glob.glob(D+'*.js') if 'three' not in f for i in set(re.findall(r'\bid=\\?"([^"$\\]+)"',open(f,encoding='utf8').read()))]
cift={i for i in hepsi if hepsi.count(i)>1}
if cift: raise SystemExit('aynı ad iki yerde: '+', '.join(sorted(cift)))
