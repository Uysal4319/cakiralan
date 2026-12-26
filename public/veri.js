// Oyunun sabit verileri: ürünler, hayvanlar, araçlar, tarifler, olaylar.
// Takvim: yıl 12 ay, her ay 30 gün. Yılın günü = ay*30 + gün (Ocak 1 = 0).
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];

// ekim/hasat: yılın günü aralığı. gun: olgunlaşma süresi. tohum: ₺/dönüm. verim: kg/dönüm. su: susuzluğa duyarlılık 0-1.
const URUN={
 bugday:{ad:'Buğday',ekim:[270,330],hasat:[170,225],gun:255,tohum:420,verim:380,fiyat:15,su:.3,renk:['#5f9a3c','#e2b84a'],bitki:'basak'},
 arpa:{ad:'Arpa',ekim:[270,330],hasat:[150,210],gun:235,tohum:360,verim:360,fiyat:13,su:.25,renk:['#6ea544','#e8cf7c'],bitki:'basak'},
 fig:{ad:'Fiğ (yem)',ekim:[255,330],hasat:[130,180],gun:225,tohum:300,verim:420,fiyat:11,su:.2,toprak:.12,renk:['#5d9a55','#8a9a4a'],bitki:'cali'},
 nohut:{ad:'Nohut',ekim:[60,120],hasat:[180,240],gun:120,tohum:520,verim:150,fiyat:48,su:.25,toprak:.1,renk:['#7dab4f','#cdb164'],bitki:'cali'},
 sogan:{ad:'Soğan',ekim:[60,120],hasat:[200,270],gun:140,tohum:900,verim:1700,fiyat:6.5,su:.7,renk:['#58a05a','#b9a55c'],bitki:'basak'},
 pancar:{ad:'Şeker pancarı',ekim:[60,120],hasat:[245,330],gun:185,tohum:700,verim:4200,fiyat:2.6,su:.9,renk:['#3f8f3a','#5c8f35'],bitki:'cali'},
 yonca:{ad:'Yonca',ekim:[60,120],hasat:[120,270],gun:75,tohum:650,verim:480,fiyat:9,su:.6,toprak:.05,cok:true,renk:['#4aa04a','#57a84f'],bitki:'cali'},
 patates:{ad:'Patates',ekim:[90,150],hasat:[215,300],gun:125,tohum:1500,verim:2100,fiyat:7,su:.8,renk:['#4c9440','#9a9448'],bitki:'cali'},
 aycicegi:{ad:'Ayçiçeği',ekim:[90,150],hasat:[215,300],gun:125,tohum:480,verim:230,fiyat:30,su:.35,renk:['#5fa040','#f0b81e'],bitki:'sap'},
 misir:{ad:'Mısır',ekim:[100,150],hasat:[230,300],gun:130,tohum:620,verim:850,fiyat:11,su:.8,renk:['#4f9f3a','#cdb045'],bitki:'sap'},
 tutun:{ad:'Tütün',ekim:[120,165],hasat:[210,270],gun:90,tohum:1100,verim:95,fiyat:120,su:.3,renk:['#69a845','#b7b04a'],bitki:'sap'},
 domates:{ad:'Domates',ekim:[125,175],hasat:[205,270],gun:80,tohum:1700,verim:2600,fiyat:6,su:.9,renk:['#4d9a45','#8f7f3f'],bitki:'cali'}
};
// Ambardaki diğer mallar: fiyat ₺, birim, alim: pazardan alınabilir
const MAL={
 saman:{ad:'Saman',fiyat:4,alim:1},yem:{ad:'Karma yem',fiyat:12,alim:1},ahirgubre:{ad:'Ahır gübresi',fiyat:.6},
 yumurta:{ad:'Yumurta',fiyat:6,birim:'adet'},sut:{ad:'Süt',fiyat:19,birim:'lt'},mandasut:{ad:'Manda sütü',fiyat:46,birim:'lt'},yun:{ad:'Yün',fiyat:40},bal:{ad:'Bal',fiyat:420},
 un:{ad:'Un',fiyat:26,alim:1},ekmek:{ad:'Köy ekmeği',fiyat:55,birim:'adet'},peynir:{ad:'Peynir',fiyat:210},yogurt:{ad:'Yoğurt',fiyat:34},kaymak:{ad:'Manda kaymağı',fiyat:640},tereyag:{ad:'Tereyağı',fiyat:430},
 salca:{ad:'Salça',fiyat:85},yag:{ad:'Ayçiçek yağı',fiyat:120,birim:'lt'},odun:{ad:'Odun',fiyat:7,alim:1},mantar:{ad:'Orman mantarı',fiyat:160},kusburnu:{ad:'Kuşburnu',fiyat:45},marmelat:{ad:'Kuşburnu marmelatı',fiyat:170},balik:{ad:'Sazan',fiyat:190}
};
// Meyve: fidan ₺/dönüm, verim tam boy bahçede kg/dönüm, cicek ve hasat yılın günü aralığı
const MEYVE={
 kiraz:{ad:'Kiraz',fidan:5200,verim:420,fiyat:40,cicek:[92,112],hasat:[155,190]},
 erik:{ad:'Erik',fidan:3600,verim:600,fiyat:24,cicek:[78,98],hasat:[185,225]},
 armut:{ad:'Armut',fidan:4200,verim:850,fiyat:18,cicek:[96,116],hasat:[222,262]},
 elma:{ad:'Elma',fidan:4400,verim:1250,fiyat:13,cicek:[104,124],hasat:[250,295]},
 ceviz:{ad:'Ceviz',fidan:6200,verim:140,fiyat:135,cicek:[108,124],hasat:[262,312]}
};
for(const k in MEYVE)MAL[k]={ad:MEYVE[k].ad,fiyat:MEYVE[k].fiyat,meyve:1};MAL.recel={ad:'Kiraz reçeli',fiyat:170};MAL.pekmez={ad:'Elma pekmezi',fiyat:150};
for(const k in URUN)MAL[k]={ad:URUN[k].ad,fiyat:URUN[k].fiyat,alim:k=='bugday'||k=='arpa'||k=='misir'||k=='yonca'||k=='fig',tarla:1};

// yem: günlük kg, yer: yem tercihi sırası, mera: otlayabilir
const HAYVAN={
 tavuk:{ad:'Tavuk',ev:'kumes',al:320,sat:240,yem:.12,yer:['misir','arpa','bugday','yem'],urun:'yumurta',gunluk:.72,topla:'Yumurtaları topla',yavru:'civciv',dogum:.9,buyume:75,ay:3},
 koyun:{ad:'Koyun',ev:'agil',al:9500,sat:9000,yem:1.5,yer:['yonca','fig','saman','arpa','yem'],mera:1,urun:'sut',gunluk:.7,sutAy:[3,7],topla:'Koyunları sağ',yavru:'kuzu',dogum:.55,buyume:150,ay:2,gubre:1.2},
 keci:{ad:'Keçi',ev:'agil',al:8500,sat:7800,yem:1.4,yer:['saman','yonca','fig','arpa','yem'],mera:1,urun:'sut',gunluk:1.4,sutAy:[2,9],topla:'Keçileri sağ',yavru:'oğlak',dogum:.6,buyume:150,ay:2,gubre:1.1},
 inek:{ad:'İnek',ev:'ahir',al:78000,sat:68000,yem:11,yer:['yonca','fig','saman','misir','arpa','yem'],mera:1,urun:'sut',gunluk:15,topla:'İnekleri sağ',yavru:'buzağı',dogum:.45,buyume:300,ay:3,gubre:14},
 manda:{ad:'Manda',ev:'ahir',al:105000,sat:92000,yem:12,yer:['saman','yonca','fig','misir','arpa','yem'],mera:1,urun:'mandasut',gunluk:7,topla:'Mandaları sağ',yavru:'malak',dogum:.4,buyume:330,ay:4,gubre:15},
 ari:{ad:'Arı kovanı',ev:'arilik',al:5200,sat:3800,yem:0,yer:[],urun:'bal',topla:'Balı sağ',dogum:.35,buyume:60,ay:4,yavru:'oğul'}
};
const YAPI={kumes:{ad:'Kümes',kap:[0,20,60,150],fiyat:[9000,28000,75000]},agil:{ad:'Ağıl',kap:[0,12,35,80],fiyat:[25000,65000,140000]},ahir:{ad:'Ahır',kap:[0,4,10,24],fiyat:[45000,120000,280000]},arilik:{ad:'Arılık',kap:[0,6,18,45],fiyat:[6000,16000,36000]},
 mandira:{ad:'Mandıra',tek:1,fiyat:[48000],not:'Sütten peynir, yoğurt, tereyağı ve kaymak yaparsın.'},firin:{ad:'Taş fırın',tek:1,fiyat:[14000],not:'Undan köy ekmeği pişirirsin.'},kazan:{ad:'Kazan ve ocak',tek:1,fiyat:[6500],not:'Salça ve marmelat kaynatırsın.'},pres:{ad:'Yağ presi',tek:1,fiyat:[38000],not:'Ayçiçeğinden yağ çıkarırsın.'}};
const ARAC={
 pulluk:{ad:'Dört gövdeli pulluk',fiyat:55000,not:'Tarla sürme 1,6 kat hızlanır.'},
 mibzer:{ad:'Mibzer',fiyat:72000,not:'Ekim 2 kat hızlanır, verim %6 artar.'},
 romork:{ad:'Römork',fiyat:38000,not:'Hasat ve odun işi 1,4 kat hızlanır.'},
 sulama:{ad:'Yağmurlama sulama',fiyat:85000,not:'Sulama 3 kat hızlanır.'},
 kopek:{ad:'Çoban köpeği',fiyat:6000,not:'Sürüyü kurttan korur.'},
 traktor:{ad:'Yeni traktör',fiyat:620000,not:'Bütün tarla işleri 1,7 kat hızlanır.'},
 bicer:{ad:'Biçerdöver',fiyat:1650000,not:'Hasat 6 kat hızlanır.'}
};
// g: girenler, c: çıkanlar, bir parti için. ucret: köy değirmeni ücreti
const TARIF={
 un:{ad:'Buğday öğüt',g:{bugday:50},c:{un:40},gun:1,ucret:60,yer:null},
 ekmek:{ad:'Ekmek pişir',g:{un:10,odun:4},c:{ekmek:13},gun:1,yer:'firin'},
 peynir:{ad:'Peynir yap',g:{sut:50},c:{peynir:7},gun:3,yer:'mandira'},
 yogurt:{ad:'Yoğurt mayala',g:{sut:20},c:{yogurt:18},gun:1,yer:'mandira'},
 tereyag:{ad:'Tereyağı çalkala',g:{sut:50},c:{tereyag:3},gun:1,yer:'mandira'},
 kaymak:{ad:'Manda kaymağı',g:{mandasut:20},c:{kaymak:2},gun:1,yer:'mandira'},
 salca:{ad:'Salça kaynat',g:{domates:60,odun:8},c:{salca:12},gun:3,yer:'kazan'},
 marmelat:{ad:'Marmelat kaynat',g:{kusburnu:10,odun:3},c:{marmelat:7},gun:2,yer:'kazan'},
 recel:{ad:'Kiraz reçeli kaynat',g:{kiraz:20,odun:4},c:{recel:14},gun:2,yer:'kazan'},
 pekmez:{ad:'Elma pekmezi kaynat',g:{elma:60,odun:6},c:{pekmez:11},gun:2,yer:'kazan'},
 yag:{ad:'Yağ sık',g:{aycicegi:50},c:{yag:19},gun:1,yer:'pres'}
};
// hız: dönüm/gün, mazot: ₺/dönüm
const IS={sur:{ad:'Sür',ing:'sürülüyor',hiz:3,mazot:260},ek:{ad:'Ek',ing:'ekiliyor',hiz:4,mazot:140},gubre:{ad:'Gübrele',ing:'gübreleniyor',hiz:8,mazot:60},sula:{ad:'Sula',ing:'sulanıyor',hiz:4,mazot:90},capa:{ad:'Çapala',ing:'çapalanıyor',hiz:2.6,mazot:40},ilac:{ad:'İlaçla',ing:'ilaçlanıyor',hiz:8,mazot:190},hasat:{ad:'Hasat et',ing:'hasat ediliyor',hiz:2.4,mazot:180},
 dik:{ad:'Fidan dik',ing:'dikiliyor',hiz:3,mazot:60},meyve:{ad:'Meyveyi topla',ing:'toplanıyor',hiz:2.6,mazot:90},
 odun:{ad:'Odun kes',ing:'odun kesiliyor',sure:3,mazot:350},balik:{ad:'Balık tut',ing:'balık tutuluyor',sure:3,mazot:450},topla:{ad:'Ormanda topla',ing:'ormanda toplanıyor',sure:2,mazot:0}};

const KOMSU=[['Hasan Amca','bugday','aycicegi'],['Emine Teyze','nohut','sogan'],['Muhtar Rıza','bugday','pancar'],['Şerife Abla','fig','patates'],['Çoban İsmail','arpa','yonca']];

// Olaylar. kosul(S,O): çıkabilir mi. sec: [yazı, sonuç(S,O) -> metin]
const YASLI=['Dursun Dede','Hacı Mehmet Amca','Fatma Nine','Satılmış Dede','Ayşe Nine','Ömer Dede'];
const OLAY=[
 {id:'cuma',ad:'Bugün cuma',m:'Öğle vakti yaklaşıyor, köylü abdestini aldı, camiye yürüyor. Sen de gelir misin?',k:()=>false,sec:[['Git, her cuma da gideyim',(S,O)=>{S.cuma=1;O.itibar(2);return'Hutbeyi dinledin, namazdan sonra avluda herkesle selamlaştın. Bundan sonra her cuma gideceksin.'},'cuma'],['Yalnız bugün gideyim',(S,O)=>{S.cuma=2;O.itibar(2);return'Namazdan sonra avluda biraz sohbet ettiniz. İstersen Köy ekranından her cumaya gitmeyi açabilirsin.'},'cuma'],['İşim var, gidemem',S=>{S.cuma=0;return'İşine baktın. Fikrini değiştirirsen Köy ekranından açabilirsin.'}]]},
 {id:'cenaze',ad:'Selâ veriliyor',m:'Köyün büyüklerinden biri vefat etti. Cenaze namazı bugün camide kılınacak.',k:S=>S.gun>110&&S.gun-(S.cenaze||0)>300,sec:[['Cenazeye katıl, tabuta omuz ver',(S,O)=>{S.cenaze=S.gun;(S.plan=S.plan||[]).push({gun:S.gun+40,id:'kirk'});O.itibar(5);return'Namazda saf tuttun, son yolculuğuna omuz verdin. Allah rahmet eylesin, mekânı cennet olsun.'},'cenaze'],['Katıl, taziye evine yemek de götür, 1.500 ₺',(S,O)=>{S.cenaze=S.gun;(S.plan=S.plan||[]).push({gun:S.gun+40,id:'kirk'});O.para(-1500);O.itibar(8);return'Acılı eve üç gün yemek taşıdın. Köylü bunu unutmaz. Allah rahmet eylesin.'},'cenaze'],['Başsağlığı dile, işine dön',(S,O)=>{S.cenaze=S.gun;return'Kapıdan başsağlığı diledin. Allah rahmet eylesin.'}]]},
 {id:'kirk',ad:'Kırkı için mevlit',m:'Kırk gün önce uğurladığınız köy büyüğü için bugün camide mevlit okunuyor. Ailesi seni de bekliyor.',k:()=>false,sec:[['Mevlide git',(S,O)=>{O.itibar(4);return'Dualar okundu, ardından pilav yenildi. "Ayağına sağlık" dediler.'},'mevlit'],['Helva kavurup götür, 800 ₺',(S,O)=>{O.para(-800);O.itibar(6);return'Un helvası herkese yetti. Dualar hep beraber edildi.'},'mevlit'],['Gidemem de',(S,O)=>{O.itibar(-2);return'Kabrine bir Fatiha okudun ama yokluğun fark edildi.'}]]},
 {id:'mevlit',ad:'Köyde mevlit var',m:'Emine Teyze torunu için mevlit okutuyor. Kazanlar kuruldu, bütün köy davetli.',k:S=>S.gun-(S.sonMevlit||0)>150,sec:[['Git, duaya katıl',(S,O)=>{S.sonMevlit=S.gun;O.itibar(3);return'Mevlit dinlendi, dua edildi, etli pilav ve lokum dağıtıldı.'},'mevlit'],['Kazana bir koç da sen ver',(S,O)=>{S.sonMevlit=S.gun;if(S.hay.koyun.n){S.hay.koyun.n--;O.itibar(9);return'Verdiğin koç kazana girdi. Emine Teyze sana uzun uzun dua etti.'}O.para(-4000);O.itibar(8);return'Koyunun yoktu, kasaptan 4.000 ₺ verip et aldın. Emine Teyze sana uzun uzun dua etti.'},'mevlit'],['Gidemem de',(S,O)=>{S.sonMevlit=S.gun;O.itibar(-2);return'"Payını ayırdık" diye bir tabak pilav gönderdiler.'}]]},
 {id:'dua',ad:'Yağmur duası',m:'Haftalardır yağmur yok, ekinler susuz. Köylü yamaçta yağmur duasına çıkıyor.',k:(S,ay)=>ay>=4&&ay<=7&&Object.values(S.tar).some(t=>t.o=='ben'&&t.c&&t.nem<.4),sec:[['Duaya çık',(S,O)=>{O.itibar(3);return'Eller göğe açıldı, çocuklar "âmin" dedi. Dönüşte pilav yenildi.'},'dua'],['Tarlada kal',(S,O)=>{O.itibar(-1);return'Sen de hortumun başında kendi duanı ettin.'}]]},
 {id:'asker',ad:'Asker uğurlaması',m:'Köyün delikanlısı askere gidiyor. Davul çalıyor, bayraklar açıldı.',k:(S,ay)=>S.gun-(S.asker||-200)>200,sec:[['Uğurlamaya git, harçlık ver, 1.000 ₺',(S,O)=>{S.asker=S.gun;O.para(-1000);O.itibar(5);return'Cebine harçlığını koydun, omuzlarda uğurladınız. Hayırlı tezkereler!'},'asker'],['Uzaktan el salla',(S,O)=>{S.asker=S.gun;O.itibar(1);return'"En büyük asker bizim asker!" sesleri bütün köyden duyuldu.'}]]},
 {id:'dugun',ad:'Köyde düğün var',m:'Davul zurna meydanda. Komşunun oğlu evleniyor, herkes seni bekliyor.',k:(S,ay)=>ay>=4&&ay<=9,sec:[['3.000 ₺ takı tak, halaya gir',(S,O)=>{O.para(-3000);O.itibar(6);return'Takını taktın. Davul seni bekliyor, halayın başı senin.'},'oyna:dugun'],['Ana yoldaki koşuya katıl',(S,O)=>{O.itibar(2);return'Birinciye tavuk var. Gençler çizgide seni bekliyor.'},'oyna:kosu'],['Tebrik edip dön',(S,O)=>{O.itibar(1);return'Uğraman bile yetti, sevindiler.'}],['Gitme',(S,O)=>{O.itibar(-4);return'Gözler seni aradı, ayıp oldu.'}]]},
 {id:'imece',ad:'Komşu imece istiyor',m:'Emine Teyze: "Oğlum şehirde kaldı, soğanı tek başıma sökemem. Bir el atar mısın?"',k:(S,ay)=>ay>=5&&ay<=9,sec:[['Yardıma git',(S,O)=>{O.itibar(6);O.ekle('sogan',80);return'İki günde bitirdiniz. Sana 80 kg soğan verdi.'}],['İşim çok de',(S,O)=>{O.itibar(-2);return'"Canın sağ olsun" dedi ama kırıldı.'}]]},
 {id:'kurt',ad:'Gece kurt indi',m:'Ormandan inen kurtlar ağılın etrafında dolaştı.',k:(S,ay)=>(ay<=2||ay>=10)&&(S.hay.koyun.n+S.hay.keci.n)>2,sec:[['Ağıla koş',(S,O)=>{if(S.arac.kopek){O.itibar(1);return'Köpeğin sürüyü korudu, kayıp yok.'}const t=S.hay.koyun.n>=S.hay.keci.n?'koyun':'keci';S.hay[t].n--;return'Bir '+HAYVAN[t].ad.toLowerCase()+' kaybettin. Çoban köpeği olsaydı sürü korunurdu.'}]]},
 {id:'mazot',ad:'Mazot ve gübre desteği yattı',m:'Çiftçi kaydındaki tarlaların için devlet desteği hesabına geçti.',k:(S,ay)=>ay==2||ay==10,sec:[['Güzel haber',(S,O)=>{const t=Math.round(O.donum()*310);O.para(t);return O.tl(t)+' hesabına yattı.'}]]},
 {id:'ariza',ad:'Traktör bozuldu',m:'Yokuşu çıkarken motor tekledi, sanayiden usta lazım.',k:S=>S.gun>60,sec:[['Ustayı çağır, 6.500 ₺',(S,O)=>{O.para(-6500);return'Usta yarım günde halletti.'}],['Kendin tamir et',(S,O)=>{if(Math.random()<.5)return'Kayış kopmuş, değiştirdin. Bedavaya geldi.';O.para(-9500);return'Olmadı, daha da bozuldu. Usta 9.500 ₺ aldı.'}]]},
 {id:'tuccar',ad:'Tüccar kapıda',m:'Havza\'dan gelen tüccar ambarındaki en çok malını peşin almak istiyor.',k:S=>Object.values(S.inv).some(v=>v>200),sec:[['%12 fazlasına sat',(S,O)=>{const k=Object.keys(S.inv).filter(k=>S.inv[k]>200).sort((a,b)=>S.inv[b]*MAL[b].fiyat-S.inv[a]*MAL[a].fiyat)[0];if(!k)return'Ambarda satacak mal kalmamış.';const n=Math.floor(S.inv[k]/2),p=Math.round(n*O.fiyat(k)*1.12);S.inv[k]-=n;O.para(p);return O.kg(n)+' '+MAL[k].ad.toLowerCase()+' gitti, '+O.tl(p)+' aldın.'}],['Bekleyeceğim de',()=>'Tüccar öbür köye geçti.']]},
 {id:'girdi',ad:'Tarlana sürü girmiş',m:'Çoban İsmail\'in koyunları senin ekine dalmış.',k:S=>Object.values(S.tar).some(t=>t.o=='ben'&&t.st=='ekili'&&t.g>.15&&t.g<1),sec:[['Zararını iste',(S,O)=>{O.hasar(.1);O.para(4000);O.itibar(-3);return'4.000 ₺ ödedi ama aranız limoni.'}],['Hoş gör',(S,O)=>{O.hasar(.1);O.itibar(5);return'"Allah razı olsun" dedi. Köyde lafın geçer oldu.'}]]},
 {id:'sap',ad:'Şap hastalığı uyarısı',m:'İlçeden gelen veteriner: "Yan köyde şap görüldü. Hayvanları aşılatalım."',k:S=>S.hay.inek.n+S.hay.manda.n+S.hay.koyun.n+S.hay.keci.n>0,sec:[['Hepsini aşılat',(S,O)=>{let n=0;for(const t of['inek','manda','koyun','keci'])n+=S.hay[t].n;const p=n*180;O.para(-p);return n+' hayvan aşılandı, '+O.tl(p)+' tuttu.'}],['Bir şey olmaz',(S,O)=>{if(Math.random()<.45){for(const t of['inek','manda','koyun','keci'])S.hay[t].sag=Math.max(.3,S.hay[t].sag-.4);return'Hayvanlar hastalandı. Verimleri düştü, veteriner çağır.'}return'Bu sefer şansın yaver gitti.'}]]},
 {id:'cesme',ad:'Köy çeşmesi onarılacak',m:'Muhtar çeşme için para topluyor.',k:S=>S.gun>40,sec:[['4.000 ₺ ver',(S,O)=>{O.para(-4000);O.itibar(8);return'Çeşmenin taşına adını yazdılar.'}],['1.000 ₺ ver',(S,O)=>{O.para(-1000);O.itibar(2);return'Az çok demediler, teşekkür ettiler.'}],['Verme',(S,O)=>{O.itibar(-3);return'Muhtar defterine bir şeyler yazdı.'}]]},
 {id:'bayram',ad:'Bayram sabahı',m:'Çocuklar kapıda, büyükler ziyarete bekliyor.',k:S=>S.gun>30,sec:[['Şeker ve harçlık dağıt, 1.500 ₺',(S,O)=>{O.para(-1500);O.itibar(5);return'Ev doldu taştı. Güzel bir bayram oldu.'}],['Sadece el öp',(S,O)=>{O.itibar(2);return'Büyüklerin duasını aldın.'}]]},
 {id:'talep',ad:'Lokantadan sipariş',m:'Yol üstündeki lokanta köy yumurtası ve peyniri arıyor.',k:S=>(S.inv.yumurta||0)>=60||(S.inv.peynir||0)>=8,sec:[['Elindekini ver',(S,O)=>{let p=0;for(const [k,n]of[['yumurta',120],['peynir',15]]){const a=Math.min(n,Math.floor(S.inv[k]||0));S.inv[k]=(S.inv[k]||0)-a;p+=a*O.fiyat(k)*1.35}p=Math.round(p);O.para(p);return'Pazarın %35 üstünde ödediler: '+O.tl(p)+'.'}],['Şimdi olmaz',()=>'Başka köye sordular.']]},
 {id:'okul',ad:'Okul gezisi',m:'Köy okulunun öğretmeni çocuklara çiftliğini göstermek istiyor.',k:(S,ay)=>S.gun>50&&ay!=6&&ay!=7,sec:[['Buyursunlar',(S,O)=>{O.itibar(5);return'Çocuklar hayvanları çok sevdi.'}],['Müsait değilim',()=>'Başka zamana kaldı.']]},
 {id:'yangin',ad:'Orman kenarında duman',m:'Çakıralan Tepesi tarafında duman görüldü. Herkes koşuyor.',k:(S,ay)=>ay==6||ay==7,sec:[['Su tankeriyle git',(S,O)=>{O.para(-1200);O.itibar(9);return'Yangını büyümeden söndürdünüz.'}],['Haber ver, evde kal',(S,O)=>{O.itibar(1);return'Ekipler yetişti.'}]]},
 {id:'gures',ad:'Meydanda karakucak',m:'Davul vuruyor, pehlivanlar kol bağlıyor. "Yok mu bu köyden bir yiğit?" diye seni sordular.',k:S=>!SENLIK_YOK(S,'gures'),sec:[['Güreşe çık',()=>'Kollarını sıvadın. Haydi bre pehlivan!','oyna:gures'],['Seyret, alkışla',(S,O)=>{O.itibar(1);return'Güzel güreş oldu, çay da içildi.'}]]},
 {id:'ates',ad:'Köy ateşi yakıldı',m:'Gençler meydana odun yığdı, ateş yandı. Üstünden atlayıp dilek tutuyorlar.',k:S=>!SENLIK_YOK(S,'ates'),sec:[['Ateşten atla',()=>'Paçalarını topladın, sıra sende.','oyna:ates'],['Uzaktan bak',(S,O)=>{O.itibar(1);return'Ateşin başında türkü söylendi.'}]]},
 {id:'secim',ad:'Bugün muhtarlık seçimi var',m:'Sandık okulun yanına kuruldu. Köy muhtarını seçiyor, herkes sırada.',k:()=>false,sec:[['Oyunu kullanmaya git',()=>'Kimliğini cebine koydun, yola çıktın.','oyna:secim'],['Birkaç güne uğrarım',()=>'Sandık 3 Nisan akşamına kadar açık. Köy bölümünden katılabilirsin.']]},
 {id:'mac',ad:'Çocuklar maça çağırıyor',m:'"Amca bir kişi eksiğiz, penaltıları sen at!"',k:S=>!SENLIK_YOK(S,'mac'),sec:[['Geldim',()=>'Ceketi kale direğine astın.','oyna:mac'],['Şimdi olmaz',()=>'"Bir dahaki sefere" dediler.']]},
 {id:'kardan',ad:'Kar tuttu',m:'Okulun çocukları koca bir kardan adam yapacak, kolu kuvvetli birini arıyorlar.',k:S=>!SENLIK_YOK(S,'kardan'),sec:[['Yardıma git',()=>'Eldivenleri taktın.','oyna:kardan'],['Sobanın başında kal',()=>'Pencereden seyrettin.']]}
];
// Oyuncunun kendisinin oynadığı köy etkinlikleri. ara: iki etkinlik arası gün, zm: hangi günlerde olur (yılın günü, kar)
const SENLIK={
 dugun:{ad:'Düğün, halay başı',im:'🥁',ara:40,zm:(g,k)=>k<.25&&g>=60&&g<330,ne:'Mart ile kasım arası',m:'Davulun tokmağıyla aynı anda dokun.',tus:'Ayağını vur'},
 kosu:{ad:'Düğün koşusu',im:'🐔',ara:40,zm:(g,k)=>k<.25&&g>=60&&g<330,ne:'Mart ile kasım arası',m:'Ana yolda koşu var, birinci gelene tavuk verilir. Çubuk yeşilde kalacak kadar dokun, çok hızlı dokunursan nefesin kesilir.',tus:'Koş!'},
 gures:{ad:'Karakucak güreş',im:'💪',ara:30,zm:(g,k)=>k<.15&&g>=60&&g<300,ne:'Mart ile ekim arası',m:'Rakibini itmek için art arda dokun. Üç pehlivan var.',tus:'Yüklen!'},
 ates:{ad:'Ateşten atlama',im:'🔥',ara:40,zm:(g,k)=>g>=76&&g<92||g>=120&&g<136,ne:'Nevruz ve Hıdırellez günleri',m:'İşaret yeşile gelince dokun, ateşin üstünden atla.',tus:'Koş, atla!'},
 mac:{ad:'Köy maçı, penaltılar',im:'⚽',ara:10,zm:(g,k)=>k<.15,ne:'Kar yokken',m:'İşaret topun gideceği yeri gösterir. Kalecinin olmadığı köşeye vur.',tus:'Vur!'},
 secim:{ad:'Muhtarlık seçimi',im:'🗳️',ara:60,zm:g=>g>=80&&g<94,yil:1,ne:'İki yılda bir, mart sonunda',m:'Sandık okulun yanına kuruldu.',tus:'Oy sırasına gir'},
 kardan:{ad:'Kardan adam',im:'⛄',ara:12,zm:(g,k)=>k>.25,ne:'Kar tutunca',m:'Kar topunu büyütmek için art arda dokun.',tus:'Yuvarla'}};
// Etkinlik şimdi olur mu? Boş dönerse olur, yoksa sebebi yazar
const SENLIK_YOK=(S,t)=>{const s=SENLIK[t],b=((S.sen||{})[t]??-999)+s.ara*(S.muhtar&&S.muhtar.v=='senlik'?.5:1)-S.gun;return!s.zm(S.gun%360,S.kar||0)||s.yil&&Math.floor(S.gun/360)%2?s.ne:b>0?Math.ceil(b)+' gün sonra':''};
// Muhtarın görev listesi, sırayla
const GOREV=[
 {ad:'İlk tarlanı sür',b:S=>S.say.sur>=1,o:3000,ip:'Bir tarlana dokun, sonra Sür düğmesine bas.'},
 {ad:'İlk tohumu ek',b:S=>S.say.ek>=1,o:4000,ip:'Sürülmüş tarlada mevsimi gelen ürünler yeşil yazar.'},
 {ad:'Kümes yap, 5 tavuk al',b:S=>S.hay.tavuk.n>=5,o:3000,ip:'Hayvanlar bölümünde önce kümes, sonra tavuk.'},
 {ad:'30 yumurta topla',b:S=>S.say.yumurta>=30,o:3000,ip:'Tavuklara yem gerekir. Pazardan karma yem alabilirsin.'},
 {ad:'Bir tarlayı gübrele',b:S=>S.say.gubre>=1,o:3000,ip:'Gübre verimi belirgin artırır.'},
 {ad:'Bir komşuna selam ver',b:S=>S.say.selam>=1,o:2000,ip:'Haritada komşu evine dokun ya da Köy bölümünde Komşular kısmını aç.'},
 {ad:'İlk hasadını yap',b:S=>S.say.hasat>=1,o:8000,ip:'Ürün olgunlaşınca haber veririm. Fazla bekletme, dökülür.'},
 {ad:'Pazarda 20.000 ₺ mal sat',b:S=>S.say.satis>=20000,o:5000,ip:'Fiyatlar günden güne değişir. Hepsini bir anda satınca fiyat düşer.'},
 {ad:'Kışa 600 kg odun hazırla',b:S=>(S.inv.odun||0)>=600||S.say.odun>=600,o:5000,ip:'Köy bölümünden ormana odun kesmeye git.'},
 {ad:'Koyun ya da keçi sürüsü kur (6 baş)',b:S=>S.hay.koyun.n+S.hay.keci.n>=6,o:10000,ip:'Nisan ile ekim arası meraya çıkar, yem masrafı azalır.'},
 {ad:'Kendi ürününü işle',b:S=>S.say.imalat>=1,o:6000,ip:'Atölyede un, ekmek, peynir, salça yapabilirsin.'},
 {ad:'Bir inek ya da manda al',b:S=>S.hay.inek.n+S.hay.manda.n>=1,o:15000,ip:'Manda sütünden kaymak olur.'},
 {ad:'Toprağını 40 dönüme çıkar',b:(S,O)=>O.donum()>=40,o:25000,ip:'Boş bir tarlaya dokun: satın al ya da icara tut.'},
 {ad:'Köyün sevilen insanı ol (itibar 80)',b:S=>S.itibar>=80,o:30000,ip:'Düğün, imece ve komşuluk itibarını artırır.'},
 {ad:'Dereköy Barajı\'nda balık tut',b:S=>(S.say.balik||0)>=1,o:4000,ip:'Göle dokun ya da Köy bölümünde Baraja git de.'},
 {ad:'Bir işi kendi elinle yap',b:S=>(S.say.el||0)>=1,o:4000,ip:'Hasada hazır tarlaya dokun, Kendin topla de.'},
 {ad:'Bir köy etkinliğine katıl',b:S=>(S.say.sen||0)>=1,o:5000,ip:'Köy bölümünde Etkinlik kısmında: halay, güreş, maç, kardan adam.'},
 {ad:'Meyve bahçesi kur',b:S=>(S.say.dik||0)>=1,o:6000,ip:'Boş ya da sürülü tarlana dokun, meyve ağacını seç.'},
 {ad:'Kendi bahçenden meyve topla',b:S=>(S.say.meyve||0)>=1,o:8000,ip:'Kiraz haziranda, elma eylülde olur. Bahçeye dokun, Kendin topla de.'}
];
const HAVA={gunes:'Güneşli',bulut:'Bulutlu',yagmur:'Yağmurlu',kar:'Karlı',sis:'Sisli',firtina:'Fırtına'};
//               Oca  Şub  Mar  Nis  May  Haz  Tem  Ağu  Eyl  Eki  Kas  Ara
const YAGIS=[.35,.35,.35,.38,.36,.24,.12,.1,.18,.28,.32,.36],SICAK=[-3,-2,3,8,13,17,20,20,16,10,5,0];
if(typeof module!='undefined')module.exports={AYLAR,URUN,MAL,HAYVAN,YAPI,ARAC,TARIF,IS,KOMSU,OLAY,GOREV,MEYVE,HAVA,YAGIS,SICAK};
