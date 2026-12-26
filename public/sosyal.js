// Köyün toplu halleri: cuma, cenaze, mevlit, yağmur duası, asker uğurlaması, düğün halayı ve boş arazide sürü otlatan çobanlar.
// Yalnız görüntüdür. Yeni bina eklemez; topluluklar cami avlusunda, köy içindeki boşlukta ya da açık yamaçta durur.
function Sosyal(K,O,S){
 const {T,sah,bir,boya,M4,kutu,mobil,rnd,ortak}=S.ic,yuk=S.yuk,olc=mobil?1.5:1.25,yv=new T.IcosahedronGeometry(1,1),sil=new T.CylinderGeometry(1,1,1,10),k=(x,y,z,a,b,c,r,ry=0)=>[kutu,M4(x,y,z,ry,a,b,c),r];
 const mA=new T.Matrix4(),eA=new T.Euler(),vA=new T.Vector3(),SM=S.lekeM;
 const TAK=(r)=>[yv,M4(-.02,1.80,0,0,.21,.15,.21),r],SAP=(r)=>[k(0,1.87,0,.44,.1,.42,r),k(.2,1.84,0,.22,.05,.34,r)],ORT=r=>[[yv,M4(-.075,1.74,0,0,.24,.26,.25),r]];
 const TIP=[S.kisi('#d9d2be',['#5b4a3a'],'takke',[],1,{yelek:'#6d6a4c',biyik:'#4a3a2c'}),S.kisi('#6f9ac4',['#4b4742'],'kasket',[],1,{bas:['#5d5148'],biyik:'#2f2119',yelek:'#3f4a55'}),S.kisi('#b79a7e',['#3f4a55'],'takke',[],1,{bas:['#e9e3d2'],sakal:'#e6e2d8',biyik:'#e6e2d8',ak:1,yelek:'#5a4636'}),S.kisi('#7fa988',['#5d5148'],'kasket',[],1,{bas:['#3b3a38'],biyik:'#6b5a48'}),S.kisi('#8a5a9c',['#a13d56',1],'yazma'),S.kisi('#3a9a80',['#44559c',1],'yazma',[],1,{bas:['#f0b13c','#c2392e']})],NK=mobil?6:9;
 const im=TIP.map(g=>{const m=S.canliIm(g,NK);m.count=0;return m}),lk=new T.InstancedMesh(S.lekeG,SM,190);lk.frustumCulled=false;lk.renderOrder=4;lk.count=0;sah.add(lk);let ln=0;
 const leke=(x,z,s)=>{if(ln<190)lk.setMatrixAt(ln++,M4(x+.25*s,yuk(x,z)+.2,z-.2*s,0,.7*s,1,.7*s))};
 const koy=(m,i,p,z,ekY=0)=>{let d=p.ha-p.a;d=Math.atan2(Math.sin(d),Math.cos(d));p.a+=d*.12;m.setMatrixAt(i,mA.makeRotationFromEuler(eA.set(0,-p.a,p.eg||0,'YXZ')).scale(vA.set(olc,olc,olc)).setPosition(p.x,yuk(p.x,p.z)+.05+ekY,p.z));m.hal.setXYZW(i,p.f||0,p.g||0,0,p.kol||0);leke(p.x,p.z,1)};
 // --- yerler. Cami: kıble yönü (Havza'dan yaklaşık 167 derece), avluda boş yer aranır
 const ci=+Object.keys(O.ozel).find(i=>O.ozel[i].tur=='cami'),cb=K.b[ci],KIB=Math.atan2(.974,.225);
 const bosYer=(x,z,en,boy,a,r0,r1,uz)=>{const c=Math.cos(a),s=Math.sin(a);let iyi=null,ep=1e9;for(let r=r0;r<r1;r+=3)for(let q=0;q<6.28;q+=4/r){const X=x+Math.cos(q)*r,Z=z+Math.sin(q)*r;if(uz&&Math.hypot(X-uz[0],Z-uz[1])<uz[2])continue;let d=0,n=0;for(let u=-boy/2;u<=boy/2;u+=2)for(let v=-en/2;v<=en/2;v+=2){n++;if(S.dolu(X+u*c-v*s,Z+u*s+v*c))d++}const p=d/n*260+r;if(p<ep){ep=p;iyi=[X,Z]}if(!d)return[X,Z]}return iyi};
 const cK=S.kose(cb,1.6);let kapi=null,ky=1e9;for(let e=0;e<4;e++){const a=cK[e],b=cK[(e+1)%4],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,ox=x-cb[0],oz=z-cb[1],l=Math.hypot(ox,oz),X=x+ox/l*3,Z=z+oz/l*3,y=O.yol(X,Z,150,-20),d=(S.dolu(X,Z)?25:0)+Math.hypot(y[1][0]-X,y[1][1]-Z)+(oz>0?20:0);if(d<ky){ky=d;kapi=[x,z,Math.atan2(-oz,-ox)]}}
 const avlu=bosYer(cb[0],cb[1],12,12,KIB,Math.min(cb[2],cb[3])/2+6,130),meydan=bosYer(150,-20,15,13,0,4,190,[cb[0],cb[1],48]),YER={cuma:kapi,cenaze:avlu,mevlit:avlu,dua:[411,13],asker:meydan,halay:meydan};S.toplanYer=t=>YER[t];S.bosYer=bosYer;S.koyKisi=koy;
 // kameranın önüne ev girmeyen bakış yönü
 S.acikYon=(x,z,u,ag)=>{let iyi=0,en=1e9;for(let q=0;q<16;q++){const y=q/16*6.283,s=Math.sin(y),c=Math.cos(y);let p=Math.abs(Math.atan2(Math.sin(y),Math.cos(y)))*.25;for(let d=6;d<u*.95;d+=3){const X=x+s*d,Z=z+c*d,h=yuk(X,Z)-yuk(x,z);for(const b of K.b)if(Math.hypot(b[0]-X,b[1]-Z)<Math.max(b[2],b[3])/2+1.5)p+=Math.max(0,1.4-d/u);if(h>d*.55)p+=1;if(ag)for(const t of ag)if(Math.hypot(t[0]-X,t[1]-Z)<4.5+d*.12)p+=1.2}if(p<en){en=p;iyi=y}}return iyi};
 // çevredeki evlerden çıkış noktaları
 const evler=c=>K.b.map((b,i)=>[i,Math.hypot(b[0]-c[0],b[1]-c[1])]).filter(([i,d])=>d>28&&d<150&&!O.evDegil(i)&&!K.b[i][6]&&K.b[i][2]*K.b[i][3]>55);
 // --- sahne eşyaları
 const EL={};const esya=(ad,p)=>{const g=bir(p),m=new T.Mesh(boya(g,.88,1.06),S.canliM());m.visible=false;sah.add(m);EL[ad]=m;return m};
 esya('tabut',[k(0,0,0,2.3,.55,.78,'#2f7d4f'),k(0,.32,0,2.1,.16,.56,'#358a58'),k(0,.41,0,1.9,.04,.14,'#e8c95a'),k(-1.35,-.2,.3,.5,.08,.08,'#8a6242'),k(-1.35,-.2,-.3,.5,.08,.08,'#8a6242'),k(1.35,-.2,.3,.5,.08,.08,'#8a6242'),k(1.35,-.2,-.3,.5,.08,.08,'#8a6242')]);
 esya('tas',[k(0,.42,0,2.5,.18,.95,'#d9d4c6'),k(-.8,.18,0,.3,.4,.7,'#c4bda9'),k(.8,.18,0,.3,.4,.7,'#c4bda9')]);
 esya('sofra',[...[-2.6,0,2.6].flatMap(v=>[k(0,.72,v,1,.08,2.2,'#fbf6ea'),k(0,.35,v-.8,.7,.7,.08,'#8a6242'),k(0,.35,v+.8,.7,.7,.08,'#8a6242'),...[-.7,0,.7].map((u,i)=>[sil,M4(u*.25,.8,v+u,0,.24,.07,.24),['#f0ddb0','#fff','#e9b7c0'][i]])]),[sil,M4(-2.6,.55,-2.4,0,.75,.75,.75),'#6d6d70'],[sil,M4(-2.6,.94,-2.4,0,.66,.06,.66),'#f3e3b5'],k(-2.6,.12,-2.4,1.1,.2,.25,'#8d5f3a',.6),k(-2.6,.12,-2.4,1.1,.2,.25,'#a9764a',-.7),[sil,M4(-2.6,.55,-.2,0,.62,.7,.62),'#8a8d90'],[sil,M4(-2.6,.9,-.2,0,.54,.06,.54),'#c98a4a']]);
 const by=(x,z)=>[[sil,M4(x,1.7,z,0,.05,3.4,.05),'#c9a878'],[new T.BoxGeometry(1,1,1,8,1,1),M4(x+.82,2.95,z,0,1.6,1.05,.05),'#d81e2c',0,S.EK(8,x,0)],[sil.clone().rotateX(1.571),M4(x+.62,2.95,z,0,.27,.27,.09),'#fff',0,S.EK(8,x,0)],[sil.clone().rotateX(1.571),M4(x+.70,2.95,z,0,.22,.22,.11),'#d81e2c',0,S.EK(8,x,0)]];
 esya('bayrak',[...by(-2.4,-1.5),...by(2.2,1.2),...by(.2,2.6)]);
 esya('davul',[[sil.clone().rotateX(1.571),M4(0,1.05,0,0,.52,.5,.52),'#c23a2e'],[sil.clone().rotateX(1.571),M4(0,1.05,0,0,.49,.54,.49),'#f7efe0']]);
 // --- topluluk
 let G=null;const dur=()=>{if(!G)return;im.forEach(m=>m.count=0);for(const e in EL)EL[e].visible=false;G=null};S.dagit=dur;
 const NE={cuma:mobil?16:24,cenaze:mobil?22:32,mevlit:mobil?18:26,dua:mobil?20:30,asker:mobil?18:26,halay:mobil?14:20};
 S.toplan=(tur)=>{dur();S.toplan.n++;const c=YER[tur];if(!c)return;const E=evler(c),n=NE[tur],a=KIB,cs=Math.cos(a),sn=Math.sin(a),say=[0,0,0,0,0,0],P=[];
  for(let i=0;i<n;i++){let t=(tur=='cuma'?[0,1,2,3]:tur=='cenaze'?(i<n*.75?[0,1,2,3]:[4,5]):tur=='halay'?[1,3,4,5]:[0,1,2,3,4,5])[Math.floor(rnd(i*7+3)*99)%(tur=='cuma'||tur=='halay'?4:tur=='cenaze'?(i<n*.75?4:2):6)];for(let q=0;q<6&&say[t]>=NK;q++)t=(t+1)%(tur=='cuma'?4:6);if(say[t]>=NK)continue;const no=say[t]++;
   let h=[c[0],c[1]],ha=a;if(tur=='cenaze'||tur=='dua'){const ge=7,sr=Math.floor(i/ge),kd=t>3?1.8:0,v=(i%ge-(ge-1)/2)*1.5,u=-(3.2+sr*1.9+kd);h=[c[0]+cs*u-sn*v,c[1]+sn*u+cs*v]}
   else if(tur=='mevlit'){const q=i/n*6.28,r=5.6+(i%2)*1.3;h=[c[0]+Math.cos(q)*r,c[1]+Math.sin(q)*r];ha=q+Math.PI}
   else if(tur=='asker'){const q=i/n*6.28,r=4.8+(i%3)*.9;h=[c[0]+Math.cos(q)*r,c[1]+Math.sin(q)*r];ha=q+Math.PI}
   else if(tur=='halay'){const q=-2.3+i/n*4.4,r=6;h=[c[0]+Math.cos(q)*r,c[1]+Math.sin(q)*r];ha=q+Math.PI}
   if(tur=='cenaze'||tur=='dua'){h[0]+=cs*4.6;h[1]+=sn*4.6}const e=E[Math.floor(rnd(i*13+S.toplan.n)*E.length)],b=e?K.b[e[0]]:c,y0=tur=='dua'?[[h[0]-40-rnd(i)*20,h[1]+rnd(i+5)*24-12],h]:O.yol(b[0]+(rnd(i)-.5)*4,b[1]+b[3]/2+3,h[0],h[1]);const L=O.uzun(y0),hz=Math.min(5.2,Math.max(1.7,L/(13+rnd(i+2)*6)));
   P.push({t,no,yol:y0,L,d:Math.max(-rnd(i+9)*3*hz,L-hz*(10+rnd(i+4)*7)),hz,h,ha,a:0,x:y0[0][0],z:y0[0][1],f:0,i})}
  G={tur,c,P,t:0,n:P.length,ev:P.map(p=>p.yol)};say.forEach((v,t)=>im[t].count=v);
  const ko=(e,x,z,y,ry)=>{const m=EL[e];m.visible=true;m.position.set(x,yuk(x,z)+y,z);m.rotation.set(0,ry,0);m.scale.setScalar(olc)};
  if(tur=='cenaze'){ko('tas',c[0]+cs*5,c[1]+sn*5,0,-(a+1.571));ko('tabut',c[0]+cs*5,c[1]+sn*5,.85*olc,-(a+1.571))}
  if(tur=='mevlit')ko('sofra',c[0],c[1],0,-a);if(tur=='asker'){ko('bayrak',c[0],c[1],0,0);ko('davul',c[0]+2,c[1]-1,0,.6)}if(tur=='halay')ko('davul',c[0]+1.6,c[1],0,.4)};S.toplan.n=0;
 const SUR={cuma:[20,11],cenaze:[21,9],mevlit:[20,16],dua:[13,14],asker:[19,16],halay:[18,24]};
 const topAdim=(dt,z)=>{if(!G)return;G.t+=dt;const [A,B]=SUR[G.tur],t=G.t,ev=t<A?0:t<A+B?1:2,tur=G.tur,tg=t-A-B;let kalan=0;
  // cenaze alayı: tabut omuzda, yola doğru ağır ağır yürür
  if(tur=='cenaze'&&ev==2&&!G.alay){const e=[G.c[0],G.c[1]],y=O.yol(e[0],e[1],e[0]>150?60:300,e[1]+(e[1]>-60?130:-130));G.alay=y;G.al=Math.min(150,O.uzun(y));EL.tas.visible=false}
  for(const p of G.P){const m=im[p.t];let g=0,kol=0,yy=0;p.eg=0;
   if(ev==0||p.d<p.L&&!p.geri){p.d+=p.hz*dt;if(p.d<p.L){const [x,q,a]=O.yolda(p.yol,Math.max(0,p.d)),o=((p.i%3)-1)*1.1;p.x=x-Math.sin(a)*o*Math.min(1,(p.L-p.d)/6);p.z=q+Math.cos(a)*o*Math.min(1,(p.L-p.d)/6);p.ha=a;p.f+=dt*p.hz*1.9;g=.6}else{p.x=p.h[0];p.z=p.h[1];p.ha=tur=='cuma'?kapi[2]:p.hy??(p.hy=tur=='cenaze'||tur=='dua'?KIB:Math.atan2(G.c[1]-p.z,G.c[0]-p.x));if(tur=='cuma')p.ic=1}kalan++}
   else if(ev==1){kalan++;if(tur=='cenaze')kol=.62;else if(tur=='dua')kol=1.75+Math.sin(z*.8+p.i)*.06;else if(tur=='mevlit')kol=t>A+B*.62?1.6:p.i%3?.12:.9+Math.sin(z*3+p.i)*.35;
    else if(tur=='asker'){kol=1.2+Math.max(0,Math.sin(z*7+p.i*.5))*1.3;yy=Math.max(0,Math.sin(z*7+p.i*.5))*.16}
    else if(tur=='halay'){const q=Math.atan2(p.h[1]-G.c[1],p.h[0]-G.c[0])+Math.sin(z*.55)*.32,r=6+Math.sin(z*3.4)*.55;p.x=G.c[0]+Math.cos(q)*r;p.z=G.c[1]+Math.sin(q)*r;p.ha=p.a=q+Math.PI;p.f=z*3.4+(p.i%2?.2:0);g=.7;kol=1.25+Math.sin(z*6.8)*.16;yy=Math.abs(Math.sin(z*3.4))*.2}}
   else{if(!p.geri){p.geri=1;p.ic=0;p.d=0;if(tur=='cenaze'){p.gy=G.alay;p.L=G.al}else{p.gy=[...p.yol].reverse();p.d=-(p.i%8)*1.1*p.hz}}
    p.d+=dt*(tur=='cenaze'?1.75:p.hz*.8);
    if(tur=='cenaze'){const sr=p.i<4?-1:Math.floor((p.i-4)/4),yan=p.i<4?(p.i%2?.62:-.62)*olc:((p.i-4)%4-1.5)*1.25,geri=p.i<4?(p.i<2?1.1:-1.1)*olc:-(3.6+sr*1.7),dd=Math.min(G.al,Math.max(0,p.d)),[bx,bz,a]=O.yolda(G.alay,dd),gir=Math.min(1,p.d/7),hx=bx+Math.cos(a)*geri-Math.sin(a)*yan,hz=bz+Math.sin(a)*geri+Math.cos(a)*yan;p.x+=(hx-p.x)*Math.min(1,dt*(.5+gir*3));p.z+=(hz-p.z)*Math.min(1,dt*(.5+gir*3));p.ha=a;p.f+=dt*3.3;g=.5;if(p.i<4)kol=2.5;if(p.d<G.al)kalan++;else p.ic=1}
    else{p.ic=p.d<0&&tur=='cuma';if(p.d<p.L){kalan++;if(p.d>0){const [x,q,a]=O.yolda(p.gy,p.d);p.x=x;p.z=q;p.ha=a;p.f+=dt*p.hz*1.6;g=.6}}else p.ic=1}}
   p.g=(p.g||0)+(g-(p.g||0))*Math.min(1,dt*7);p.kol=(p.kol||0)+(kol-(p.kol||0))*Math.min(1,dt*5);if(p.ic){m.setMatrixAt(p.no,mA.makeScale(0,0,0))}else koy(m,p.no,p,z,yy)}
  im.forEach(m=>{if(m.count)m.instanceMatrix.needsUpdate=m.hal.needsUpdate=true});
  if(tur=='cenaze'&&ev==2){const d=Math.min(G.al,Math.max(0,G.P[0].d)),[x,q,a]=O.yolda(G.alay,d),f=Math.min(1,tg/3),m=EL.tabut,c=[G.c[0]+Math.cos(KIB)*5,G.c[1]+Math.sin(KIB)*5],X=c[0]+(x-c[0])*f,Z=c[1]+(q-c[1])*f;m.position.set(X,yuk(X,Z)+(.85+1.05*f)*olc+Math.sin(z*3.3)*.05,Z);m.rotation.y=-(KIB+1.571)+Math.atan2(Math.sin(-a+KIB+1.571),Math.cos(-a+KIB+1.571))*f;if(d>=G.al)m.visible=false}
  if(tur=='mevlit'){if(Math.random()<dt*9){const c=G.c,cs=Math.cos(KIB),sn=Math.sin(KIB),u=-2.6*olc,v=(Math.random()<.5?-2.4:-.2)*olc;S.parca(c[0]+cs*u-sn*v,yuk(...c)+1.6,c[1]+sn*u+cs*v,{r:'#fbf8f0',b:.7,b2:2.6,o:.5,s:1.8,vy:1.6,vx:.4})}EL.sofra.visible=ev<2||tg<9}
  if(tur=='halay'||tur=='asker'){const m=EL.davul;m.position.y=yuk(m.position.x,m.position.z)+Math.abs(Math.sin(z*6.8))*.12;m.visible=ev<2;if(tur=='asker')EL.bayrak.visible=ev<2;if(ev==1&&Math.random()<dt*2.2)S.parca(G.c[0]+(Math.random()-.5)*9,yuk(...G.c)+5,G.c[1]+(Math.random()-.5)*9,{r:['#ffc91a','#e0503c','#2f8f74','#fff'][Math.floor(Math.random()*4)],b:.35,s:2,vy:-1.4,vx:Math.random()-.5,vz:Math.random()-.5})}
  if(ev==2&&!kalan||t>95)dur()};
 // --- çobanlar: gerçekte tarla, orman ve ev olmayan açık yamaçlarda sürüsünü gezdirir
 const HG=S.hayvanG,SU=[{y:[[411,13],[432,-66],[411,13],[443,87]],r:26,s:[['koyun',mobil?10:15],['keci',mobil?2:4]]},{y:[[553,357],[600,470]],r:27,s:[['koyun',mobil?8:12],['keci',mobil?4:6]]},{y:[[949,-19],[925,-5]],r:28,s:[['inek',mobil?5:8]]},{ben:1,y:[S.mera],r:34,s:[]}];
 const top={koyun:0,keci:0,inek:0};SU.forEach(q=>{q.H=[];q.c=[...q.y[0]];q.n=0;q.b=12;for(const [h,n]of q.s)for(let i=0;i<n;i++){const a=rnd(i*3+q.r)*6.28,r=Math.sqrt(rnd(i*5+1))*q.r*.8;q.H.push({h,no:top[h]++,p:{x:q.c[0]+Math.cos(a)*r,z:q.c[1]+Math.sin(a)*r,a:a*3,b:rnd(i)*6,h:h=='inek'?.8:1}})}});
 const SI={};for(const h in top)SI[h]=S.canliIm(HG[h].clone(),top[h]);const kI=S.canliIm(HG.kopek.clone(),SU.length);
 const cob=S.canliIm(S.kisi('#7a6a4a',['#4b4032'],[...S.BAS.kasket('#4a3f34'),[new T.CylinderGeometry(.20,.40,.74,9,1),M4(-.02,1.10,0),'#a08a66'],[new T.CylinderGeometry(.13,.24,.12,9),M4(0,1.48,0),'#b59f7a']],[k(.32,.8,.36,.06,1.75,.06,'#8a6242'),k(.4,1.66,.36,.2,.06,.06,'#8a6242')],1,{biyik:'#4a3a2c'}),SU.length);
 S.suruler=SU;S.surudekiler=(x,z)=>{for(const q of SU)if(q.acik&&Math.hypot(x-q.c[0],z-q.c[1])<q.r*.9)return q};
 const suruAdim=(dt,z)=>{const s=O.S,ay=s?O.ay():5,hv=!s||!(s.hava=='firtina'||s.kar>.15),acik=hv&&ay>=2&&ay<=10,u=S.kam.u;let kn=0;
  SU.forEach((q,n)=>{const yk=u<1300&&Math.hypot(S.kam.x-q.c[0],S.kam.z-q.c[1])<u*1.1+250;q.acik=acik&&(!q.ben||s&&s.mera&&ay>=3&&ay<=9&&!s.kar&&['koyun','keci','inek','manda'].some(h=>s.hay[h].n&&s.yapi[HAYVAN[h].ev]));const g=q.acik&&yk;
   if(!g){for(const h of q.H)SI[h.h].setMatrixAt(h.no,mA.makeScale(0,0,0));cob.setMatrixAt(n,mA);kI.setMatrixAt(n,mA.makeScale(0,0,0));cob.setMatrixAt(n,mA);return}
   // sürünün gideceği yer
   const hd=q.y[q.n%q.y.length],dx=hd[0]-q.c[0],dz=hd[1]-q.c[1],l=Math.hypot(dx,dz);if(l>1.5){q.c[0]+=dx/l*dt*.75;q.c[1]+=dz/l*dt*.75}else if((q.b-=dt)<0){q.n++;q.b=25+Math.random()*20}
   for(const h of q.H){const p=h.p,X=p.x-q.c[0],Z=p.z-q.c[1],R=q.r*(q.y.length>1&&l>1.5?.62:.85),ds=Math.hypot(X,Z);if((p.b-=dt)<0||ds>R&&!p.y){p.y=ds>R||Math.random()<.42;p.b=p.y?1.5+Math.random()*3.5:4+Math.random()*7;p.ot=Math.random()<.85;p.ha=ds>R*.8?Math.atan2(-Z,-X)+(Math.random()-.5)*.8:Math.random()*6.28;p.h=ds>R?1.5:h.h=='inek'?.7:.95}S.hayvanYaz(SI[h.h],h.no,h.h,p,dt,mobil?1.5:1.25);if(u<420)leke(p.x,p.z,h.h=='inek'?1.7:1.1)}
   // çoban: sürünün kenarında, arada bir değneğini kaldırır; köpek çevreyi kolaçan eder
   const c=q.cp||(q.cp={x:q.c[0]-q.r*.6,z:q.c[1]+q.r*.55,a:0,ha:0,f:0}),ca=2.4+Math.sin(z*.021+n)*1.6,hx=q.c[0]+Math.cos(ca)*q.r*.86,hz=q.c[1]+Math.sin(ca)*q.r*.86,cx=hx-c.x,cz=hz-c.z,cl=Math.hypot(cx,cz);c.y=c.y?cl>.6:cl>5;if(c.y){c.x+=cx/cl*dt*1.25;c.z+=cz/cl*dt*1.25;c.f+=dt*2.9;c.ha=Math.atan2(cz,cx)}else c.ha=Math.atan2(q.c[1]-c.z,q.c[0]-c.x);c.g=(c.g||0)+((c.y?.55:0)-(c.g||0))*Math.min(1,dt*5);c.kol=.12+(c.y?0:Math.max(0,Math.sin(z*.4+n*2)-.86)*9);koy(cob,n,c,z);
   const kp=q.kp||(q.kp={x:c.x+3,z:c.z,a:0}),kos=Math.sin(z*.13+n*1.7)>.35,ka=z*.42+n,tx=kos?q.c[0]+Math.cos(ka)*q.r:c.x+Math.cos(c.a+1)*2.6,tz=kos?q.c[1]+Math.sin(ka)*q.r:c.z+Math.sin(c.a+1)*2.6,kd=Math.hypot(tx-kp.x,tz-kp.z);kp.y=kd>(kp.y?.8:2.5);kp.h=Math.min(7,1.2+kd*.5);kp.ha=kp.y?Math.atan2(tz-kp.z,tx-kp.x):Math.atan2(q.c[1]-kp.z,q.c[0]-kp.x);if(q.ben&&s&&!s.arac.kopek)kI.setMatrixAt(n,mA.makeScale(0,0,0));else S.hayvanYaz(kI,n,'kopek',kp,dt,mobil?1.6:1.35)});
  for(const m of[...Object.values(SI),kI,cob])m.instanceMatrix.needsUpdate=m.hal.needsUpdate=true};
 S.sosyal=(dt,z)=>{ln=0;topAdim(dt,z);suruAdim(dt,z);S.senlik&&S.senlik(dt,z);lk.count=ln;lk.instanceMatrix.needsUpdate=true}}
