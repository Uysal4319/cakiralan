// Köyün süsü ve hareketi: bahçeler, çitler, direkler, yürüyen köylüler, araçlar, baca dumanı, kuşlar, parçacıklar.
// Yalnız görüntüdür, oyun kuralına dokunmaz. Yeni bina ya da yol eklemez.
function Canli(K,O,S){
 const {T,sah,kam,bir,boya,M4,kutu,cati,VL,VLcift,mobil,rnd,ortak,yaprak}=S.ic,yuk=S.yuk;
 const sek=new T.OctahedronGeometry(1,0),yv=new T.IcosahedronGeometry(1,1),sil=new T.CylinderGeometry(1,1,1,8),k=(x,y,z,a,b,c,rk,ry=0)=>[kutu,M4(x,y,z,ry,a,b,c),rk];
 // --- parçacıklar: tek nokta bulutu
 const N=mobil?260:520,P=[];{const g=new T.BufferGeometry();for(const [a,n]of[['position',3],['r',4],['b',1]])g.setAttribute(a,new T.BufferAttribute(new Float32Array(N*n),n).setUsage(T.DynamicDrawUsage));
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uH:{value:800}},vertexShader:'attribute vec4 r;attribute float b;uniform float uH;varying vec4 c;void main(){c=r;vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=min(140.,b*uH/-v.z);gl_Position=projectionMatrix*v;}',
   fragmentShader:'varying vec4 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;gl_FragColor=vec4(c.rgb*(1.06-.25*p.y),c.a*(1.-smoothstep(.36,.5,d)));}'}));m.frustumCulled=false;m.renderOrder=6;sah.add(m);S.pm=m}
 const kr=new T.Color();let pi=0;
 S.parca=(x,y,z,o)=>{kr.set(o.r||'#fff');P[pi]={x,y,z,vx:o.vx||0,vy:o.vy||0,vz:o.vz||0,g:o.g||0,t:0,s:o.s||1,b:o.b||1,b2:o.b2===undefined?o.b||1:o.b2,o:o.o===undefined?1:o.o,c:[kr.r,kr.g,kr.b]};pi=(pi+1)%N};
 S.patlat=(x,z,renkler,n=26,g=1)=>{const y=yuk(x,z);for(let i=0;i<n;i++){const a=Math.random()*6.28,h=(4+Math.random()*9)*g;S.parca(x+Math.cos(a)*2*g,y+1,z+Math.sin(a)*2*g,{r:renkler[i%renkler.length],vx:Math.cos(a)*h*.7,vz:Math.sin(a)*h*.7,vy:9*g+Math.random()*10*g,g:20,b:1.1*g,b2:.5*g,s:.9+Math.random()*.5})}};
 const parcaAdim=dt=>{const g=S.pm.geometry.attributes,p=g.position.array,r=g.r.array,b=g.b.array;S.pm.material.uniforms.uH.value=S.ren.domElement.height/(2*Math.tan(kam.fov*Math.PI/360));for(let i=0;i<N;i++){const q=P[i];if(!q||q.t>=q.s){b[i]=0;r[i*4+3]=0;continue}q.t+=dt;q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const u=q.t/q.s;p[i*3]=q.x;p[i*3+1]=q.y;p[i*3+2]=q.z;b[i]=q.b+(q.b2-q.b)*u;r[i*4]=q.c[0];r[i*4+1]=q.c[1];r[i*4+2]=q.c[2];r[i*4+3]=q.o*Math.min(1,(1-u)*2.2)*Math.min(1,u*10)}g.position.needsUpdate=g.r.needsUpdate=g.b.needsUpdate=true};
 // --- köy içi doluluk haritası, 1 m: yol, tarla ve ev olan yere süs konmaz
 const R=620,cx=90,cz=0,dl=new Uint8Array(R*R*4);{const c=document.createElement('canvas');c.width=c.height=R*2;const g=c.getContext('2d',{willReadFrequently:true});g.translate(R-cx,R-cz);g.fillStyle=g.strokeStyle='#fff';g.lineJoin=g.lineCap='round';
  const cok=(L)=>{g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};for(const r of K.r){const L=[];for(let i=1;i<r.length;i+=2)L.push([r[i],r[i+1]]);cok(L);g.lineWidth=r[0]<1?13:9;g.stroke()}
  for(const f of K.f){const L=[];for(let i=0;i<f.length;i+=2)L.push([f[i],f[i+1]]);if(Math.abs(L[0][0]-cx)>R+200||Math.abs(L[0][1]-cz)>R+200)continue;cok(L);g.closePath();g.fill()}
  K.b.forEach(b=>{cok(S.kose(b,1.1));g.closePath();g.fill()});
  // ertugrul'un evi ve ahırı: çevresi gerçekte boş, süs konmaz
  for(const b of K.b)if(b[6]){g.beginPath();g.arc(b[0],b[1],b[6]=='konak'?31:22,0,7);g.fill()}
  const d=g.getImageData(0,0,R*2,R*2).data;for(let i=0;i<dl.length;i++)dl[i]=d[i*4+3]>60?1:0}
 const dolu=(x,z)=>{const u=Math.floor(x-cx+R),v=Math.floor(z-cz+R);return u<0||v<0||u>=R*2||v>=R*2||dl[v*R*2+u]};S.dolu=dolu;
 // --- avlular
 const cizgili=[];{const p=[],MT=mobil?.62:.9,aday=[];K.b.forEach((b,i)=>{if(b[6]||O.ozel[i]||b[2]*b[3]<50||Math.abs(b[0]-cx)>R-30||Math.abs(b[1]-cz)>R-30)return;aday.push(i)});
  for(const i of aday){const b=K.b[i],c=Math.cos(b[4]),s=Math.sin(b[4]);let kon=0;for(let q=0;q<4&&kon<2;q++){const e=(q+Math.floor(rnd(i)*4))%4,uz=e%2?b[3]:b[2],de=e%2?b[2]:b[3],yn=e<2?1:-1;if(rnd(i*3+q)>MT)continue;const D=5+rnd(i+q)*4.5,A=Math.max(6,Math.min(13,uz*(.75+rnd(i-q)*.35)));
    // yerel eksen: u kenar boyunca, v evden dışarı
    const ux=e%2?-s:c,uz_=e%2?c:s,vx=(e%2?c:-s)*yn,vz=(e%2?s:c)*yn,G=(u,v)=>[b[0]+ux*u+vx*(de/2+2.6+v),b[1]+uz_*u+vz*(de/2+2.6+v)];
    let bos=1;for(let u=-A/2-.5;u<=A/2+.5&&bos;u+=.9)for(let v=0;v<=D+.5;v+=.9)if(dolu(...G(u,v))){bos=0;break}if(!bos)continue;kon++;
    for(let u=-A/2-.6;u<=A/2+.6;u+=.6)for(let v=-.2;v<=D+.6;v+=.6){const [x,z]=G(u,v);dl[Math.floor(z-cz+R)*R*2+Math.floor(x-cx+R)]=1}
    const Y=(u,v)=>{const [x,z]=G(u,v);return[x,yuk(x,z),z]},ac=Math.atan2(-uz_,ux),ko=(g,u,v,y,a,h,d,rk,r=0)=>{const [x,Y0,z]=Y(u,v);p.push([g,M4(x,Y0+y,z,ac+r,a,h,d),rk])},tr=rnd(i*7+q),cit=rk=>S.cit(p,[[G(-A/2,0),G(-A/2,D)],[G(-A/2,D),G(A/2-2.2,D)],[G(A/2,D),G(A/2,0)]],1.15,rk);
    if(tr<.46){ // sebze bahçesi
     cit(['#f7f1e2','#b98d5e','#a47a4e'][i%3]);for(let v=1.3;v<D-.6;v+=1.5){ko(kutu,0,v,.03,A-1.8,.34,.8,'#8f6240');const T_=[['#58a045','#76b957'],['#4c9a48','#d8412c'],['#7cba4e','#9ccf62'],['#6aa65a','#e9c23a']][Math.floor(rnd(i+v)*4)];for(let u=-A/2+1.4;u<A/2-1.2;u+=1.15)ko(sek,u,v,.42,.42,.42,.4,T_[Math.floor(rnd(u*3+v)*2.3)%2],u)}}
    else if(tr<.62){ // meyve ağaçları
     cit('#b98d5e');for(const [u,v]of[[-A/4,D*.35],[A/4,D*.68]]){ko(sil,u,v,.8,.16,1.8,.16,'#85603f');ko(yv,u,v,2.5,1.45,1.25,1.4,'#6fb150');for(const [a,y,d]of[[1.1,2.4,.6],[-.7,2.9,1],[.2,2.1,1.35],[-1.2,2.3,-.5]])ko(sek,u+a,v+d*.9,y,.2,.2,.2,i%2?'#e0402c':'#f3b632')}}
    else if(tr<.76){ // odunluk ve saman
     for(let r=0;r<3;r++)for(let n=0;n<5-r;n++){const [x,Y0,z]=Y(-A/2+1.1+n*.55+r*.27,1.1);p.push([sil,new T.Matrix4().makeTranslation(x,Y0+.3+r*.46,z).multiply(new T.Matrix4().makeRotationY(ac)).multiply(new T.Matrix4().makeRotationX(1.571)).multiply(M4(0,0,0,0,.27,1.5,.27)),n%2?'#a9764a':'#8d5f3a'])}
     ko(yv,A/4,D*.55,.9,1.7,1.6,1.7,'#e2bd55');ko(new T.ConeGeometry(1,1,8),A/4,D*.55,2.5,1.1,1.5,1.1,'#d5ae48')}
    else if(tr<.90){ // çamaşır ipi
     const L=A*.36;for(const u of[-L,L])ko(kutu,u,D*.5,1.1,.12,2.4,.12,'#8a6242');ko(kutu,0,D*.5,2.2,L*2,.04,.04,'#f7f3ea');for(let n=0;n<5;n++)ko(kutu,-L+.6+n*(L*2-1.2)/4,D*.5,1.72-.08*(n%2),.72,.9+.16*(n%2),.05,['#f6f3ea','#4f9ec4','#e0503c','#f2c12e','#7fb351'][(n+i)%5]);ko(kutu,A/2-1,1.2,.4,1.2,.8,.7,'#8fb2c4')}
    else{ // park etmiş araba
     const rk=['#e8e6df','#4a7fa8','#c23a2e','#7d8a90'][i%4];ko(kutu,0,D*.5,.72,4,.7,1.75,rk);ko(kutu,-.2,D*.5,1.3,2.2,.62,1.55,'#3d5563');ko(kutu,-.2,D*.5,1.65,2,.1,1.5,rk);for(const [u,v]of[[1.2,.8],[1.2,-.8],[-1.2,.8],[-1.2,-.8]])ko(kutu,u,D*.5+v,.35,.66,.66,.26,'#2b2826')}}}
  // asfalt boyunca elektrik direkleri
  for(const r of K.r)if(r[0]<1){let q=20;for(let i=1;i<r.length-2;i+=2){const dx=r[i+2]-r[i],dz=r[i+3]-r[i+1],l=Math.hypot(dx,dz);if(l<.1)continue;for(;q<l;q+=46){const x=r[i]+dx/l*q-dz/l*7,z=r[i+1]+dz/l*q+dx/l*7,y=yuk(x,z),a=Math.atan2(-dz,dx);if(K.b.some(b=>Math.hypot(b[0]-x,b[1]-z)<b[2]/2+4))continue;p.push([kutu,M4(x,y+4,z,a,.28,8.6,.28),'#8d7358'],[kutu,M4(x,y+7.6,z,a,.16,.18,2.4),'#7a624a'])}q-=l}}
  if(p.length){const m=new T.Mesh(S.citBir(p),VLcift);m.castShadow=m.receiveShadow=true;sah.add(m)}}
 // --- köylüler
 const yn=[];for(const r of K.r)if(r[0]>0)for(let i=1;i<r.length;i+=2)if(Math.hypot(r[i]-150,r[i+1]+60)<330)yn.push([r[i],r[i+1]]);
 // insan modeli: yuvarlak hatlı gövde, yüz, giysi katları. Ön yüz +x. Kol ve bacaklar S.EK ekleminden döner
 const Yk=S.yum(new T.SphereGeometry(1,mobil?9:12,mobil?7:9)),Yk2=S.yum(new T.SphereGeometry(1,mobil?6:8,mobil?5:6)),don=(r)=>S.yum(new T.LatheGeometry(r.map(([a,b])=>new T.Vector2(a,b)),mobil?9:12)),donA=(r,f0,f1)=>S.yum(new T.LatheGeometry(r.map(([a,b])=>new T.Vector2(a,b)),mobil?7:10,f0,f1)),boru=(a,b,h,n=1)=>S.yum(new T.CylinderGeometry(a,b,h,mobil?6:9,n)),ok8=S.yum(new T.OctahedronGeometry(1.1,0)),koyu=(c,f)=>new T.Color(c).multiplyScalar(f),TEN=['#edbf98','#e3ae86','#f2c9a6','#d79f78'];let kisiNo=0;
 const YP=(x,y,z,a,b,c,r,ry=0)=>[Yk,M4(x,y,z,ry,a,b,c),r],Yk3=S.yum(new T.SphereGeometry(1,6,4)),yp=(x,y,z,a,b,c,r,ry=0)=>[Math.max(a,b,c)<.036?ok8:Math.max(a,b,c)<.08?Yk3:Yk2,M4(x,y,z,ry,a,b,c),r],bz=(g,x,y,z,sx,sy,sz,r)=>[g,M4(x,y,z,0,sx,sy,sz),r];
 const eger=(g,x,y,z,rz,sx,sy,sz,r)=>[g,new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeRotationZ(rz)).multiply(new T.Matrix4().makeScale(sx,sy,sz)),r];
 const halk=S.yum(new T.TorusGeometry(1,.13,5,16).rotateY(Math.PI/2)),disk=S.yum(new T.CylinderGeometry(1,1,1,14)),dam_=S.yum(new T.SphereGeometry(1,12,6,0,6.3,0,1.6));
 const SAC=(c='#4a3222')=>[YP(-.05,1.80,0,.275,.255,.285,c),yp(.12,1.955,.06,.15,.07,.17,c)];
 const BAS=S.BAS={sac:SAC,
  kasket:(c='#5d5148',s='#5a4636')=>[YP(-.055,1.75,0,.262,.22,.275,s),eger(dam_,-.05,1.90,0,.06,.295,.15,.295,c),eger(disk,-.03,1.895,0,.06,.275,.05,.272,koyu(c,.72)),eger(dam_,.19,1.90,0,-.10,.15,.04,.20,koyu(c,.82)),yp(-.06,2.05,0,.03,.018,.03,koyu(c,.7))],
  hasir:(c='#e6c67c',s='#5a4636')=>[YP(-.055,1.74,0,.262,.21,.275,s),eger(disk,0,1.88,0,-.05,.52,.035,.50,c),eger(dam_,-.01,1.89,0,-.05,.275,.24,.27,c),eger(disk,-.01,1.92,0,-.05,.283,.07,.278,'#b5432f')],
  takke:(c='#f6f2e6',s='#8d8a84')=>[YP(-.055,1.74,0,.262,.20,.275,s),eger(dam_,-.03,1.85,0,.08,.265,.16,.265,c),eger(disk,-.03,1.86,0,.08,.27,.06,.27,koyu(c,.9))],
  yazma:(c='#f3efe4',oya='#d9483b')=>[YP(-.075,1.745,0,.275,.30,.30,c),yp(.02,1.50,0,.20,.10,.21,c),eger(S.yum(new T.ConeGeometry(1,1,8)),-.21,1.52,0,2.95,.17,.38,.21,c),eger(halk,.085,1.76,0,.12,.55,.272,.268,oya),...Array.from({length:7},(_,i)=>{const a=-.2+i*.59;return yp(.09+.02*Math.sin(a),1.76+Math.sin(a)*.285,Math.cos(a)*.28,.03,.03,.03,i%2?'#f4c437':'#3f9a6a')}),...Array.from({length:8},(_,i)=>yp(-.30+.04*(i%2),1.62+.07*(i%4),(i-3.5)*.055,.022,.026,.022,oya))],
  orgu:(c='#5a3a24')=>[...SAC(c),...[1,-1].flatMap(s=>[yp(-.14,1.60,s*.24,.075,.1,.075,c),yp(-.15,1.47,s*.26,.065,.1,.065,c),yp(-.15,1.37,s*.265,.05,.04,.05,'#e0405a')])]};
 const kisi=S.kisi=(ust,alt_,bas,ek=[],b=1,o={})=>{const n=kisiNo++,ten=o.ten||TEN[n%4],kadin=!!alt_[1],tk=q=>S.EK(q,0,.86*b),kl=q=>S.EK(q,.03,1.4*b),A=alt_[0],P=[];
  // gövde: gömlek, yaka, kemer, istenirse yelek
  const gv=[[.05,.80],[.225,.82],[.215,.95],[.205,1.04],[.245,1.2],[.255,1.32],[.215,1.42],[.105,1.48],[.085,1.56]];P.push([don(gv),M4(0,0,0,0,.80,1,1.06),ust],[don([[.09,1.44],[.135,1.47],[.115,1.52]]),M4(.01,0,0,0,.95,1,1),o.yaka||koyu(ust,1.18)]);
  if(o.yelek){const f=Math.PI/2;P.push([donA([[.24,.80],[.235,.95],[.228,1.04],[.267,1.2],[.277,1.32],[.235,1.425],[.15,1.47]],f+.42,6.283-.84),M4(0,0,0,0,.82,1,1.07),o.yelek]);for(let i=0;i<3;i++)P.push(yp(.195,1.0+i*.12,.0,.014,.018,.018,'#f3ead8'))}
  if(kadin){P.push([don([[.2,.12],[.30,.14],[.345,.30],[.33,.55],[.27,.80],[.2,.92]]),M4(0,0,0,0,.92,1,1),A]);for(let i=0;i<22;i++){const a=i*2.4,y=.24+(i%7)*.085,r=.335-.05*Math.max(0,y-.5)*2;P.push(yp(Math.sin(a)*r*.94,y,Math.cos(a)*r*1.0,.028,.034,.028,i%3?'#f6e7c8':'#f2c33c'))}
   if(o.onluk!==0)P.push([donA([[.357,.34],[.345,.55],[.285,.80],[.232,1.0]],Math.PI/2-.75,1.5),M4(.012,0,0,0,.93,1,1),o.onluk||'#f7f1e2'],[don([[.222,1.0],[.232,1.02],[.222,1.05]]),M4(0,0,0,0,.84,1,1.08),o.onluk||'#f7f1e2'])}
  else P.push([don([[.05,.95],[.215,.94],[.225,.84],[.16,.74],[.03,.72]]),M4(0,0,0,0,.84,1,1.08),A],[don([[.21,.90],[.228,.92],[.21,.955]]),M4(0,0,0,0,.84,1,1.08),'#3a2a20'],k(.185,.925,0,.03,.05,.07,'#d9b34a'));
  for(const s of[1,-1]){const q=s>0?1:2,z=s*.122;if(o.otur)P.push([boru(.115,.10,.46),new T.Matrix4().makeTranslation(.21,.80,z).multiply(new T.Matrix4().makeRotationZ(1.571)),A],[boru(.10,.085,.44),M4(.43,.60,z),A],[Yk2,M4(.49,.40,z,0,.17,.08,.092),o.ayak||'#3b2c24']);else{if(!kadin)P.push([boru(.118,.088,.70,4),M4(0,.50,z),A,0,tk(q)]);P.push([Yk2,M4(.065,.075,z,0,.17,.08,.092),o.ayak||'#3b2c24',0,tk(q)],[Yk2,M4(-.01,.13,z,0,.09,.10,.085),kadin?'#efe4cf':koyu(o.ayak||'#3b2c24',1.15),0,tk(q)])}
   const e=s>0?4:5,kz=s*.315;P.push([Yk2,M4(.0,1.37,s*.265,0,.112,.115,.11),ust,0,kl(e)],[boru(.095,.074,.40,3),new T.Matrix4().makeTranslation(.02,1.16,s*.30).multiply(new T.Matrix4().makeRotationX(-s*.07)),ust,0,kl(e)],[boru(.076,.076,.06),M4(.02,.96,kz),koyu(ust,.8),0,kl(e)],[Yk2,M4(.03,.875,kz,0,.07,.095,.06),ten,0,kl(e)],[Yk2,M4(.085,.90,kz-s*.035,0,.03,.045,.028),ten,0,kl(e)])}
  // baş ve yüz
  P.push(YP(.02,1.735,0,.255,.27,.25,ten),yp(.06,1.60,0,.18,.13,.18,ten),yp(.282,1.70,0,.05,.045,.042,koyu(ten,.93)));for(const s of[1,-1]){P.push(yp(-.01,1.72,s*.25,.045,.065,.035,koyu(ten,.94)),yp(.235,1.765,s*.095,.038,.058,.050,'#fffdf8'),yp(.262,1.762,s*.09,.022,.043,.034,'#2a1c16'),yp(.278,1.776,s*.082,.007,.011,.010,'#ffffff'),yp(.205,1.655,s*.135,.045,.036,.046,'#eb9c84'),[Yk2,new T.Matrix4().makeTranslation(.248,1.852,s*.098).multiply(new T.Matrix4().makeRotationX(-s*.16)).multiply(new T.Matrix4().makeScale(.018,.014,.05)),o.kas||(o.ak?'#e9e6de':'#4a3222')])}
  {const c=kadin||b<.8?'#c4473f':'#a85544';P.push(yp(.256,1.603,0,.012,.013,.042,c));for(const s of[1,-1])P.push([Yk2,new T.Matrix4().makeTranslation(.248,1.612,s*.05).multiply(new T.Matrix4().makeRotationX(-s*.6)).multiply(new T.Matrix4().makeScale(.012,.012,.026)),c])}
  if(o.biyik)for(const s of[1,-1])P.push([Yk2,new T.Matrix4().makeTranslation(.262,1.648,s*.048).multiply(new T.Matrix4().makeRotationX(s*.35)).multiply(new T.Matrix4().makeScale(.032,.026,.062)),o.biyik]);
  if(o.sakal)P.push(YP(.075,1.60,0,.205,.155,.205,o.sakal),yp(.13,1.49,0,.12,.10,.12,o.sakal));
  P.push(...(typeof bas=='string'?BAS[bas](...(o.bas||[])):bas));
  for(const q of ek)P.push([q[0],q[1],q[2],0,q.length>4?q[4]:S.EK(10,.03,1.4*b)]);
  return boya(bir(P).applyMatrix4(new T.Matrix4().makeScale(b,b,b)),.88,1.05)};
 const sepetK=[k(.12,.70,.36,.36,.24,.26,'#c69a58'),k(.12,.83,.36,.40,.05,.30,'#a87a3c'),[yv,M4(.12,.84,.36,0,.15,.09,.11),'#d8412c'],[yv,M4(.2,.85,.30,0,.09,.08,.08),'#6aa84e']],KS=[
  kisi('#8a5a9c',['#a13d56',1],'yazma',[],1,{bas:['#f6f1e4','#d9483b'],yelek:'#6b3f63'}),
  kisi('#e9e4d6',['#4b4742'],'kasket',[],1,{biyik:'#3a2a20',yelek:'#5d5148',bas:['#6a5a4a']}),
  kisi('#3a9a80',['#44559c',1],'yazma',sepetK,1,{bas:['#f0b13c','#c2392e']}),
  kisi('#cfd6d2',['#5b4a3a'],'kasket',[k(.3,.6,.36,.05,1.25,.05,'#8a6242'),k(.3,1.22,.36,.2,.05,.05,'#8a6242')],1,{biyik:'#ece9e2',sakal:'#ece9e2',ak:1,yelek:'#4a4038',bas:['#3b3a38','#dcd8cf']}),
  kisi('#e0503c',['#3f6fa8'],'sac',[[kutu,M4(-.27,1.18,0,0,.18,.42,.36),'#2f7fb5',0,0]],.70,{yaka:'#fff',ayak:'#e9e6df'}),
  kisi('#f2a7b8',['#4f7fc0',1],'orgu',[],.68,{onluk:0,ayak:'#d9483b'}),
  kisi('#4f86b8',['#55606a'],'sac',[],1,{bas:['#2f2119'],biyik:'#2f2119'})];
 S.KS=KS;const ks=KS.map(g=>S.canliIm(g.clone(),mobil?3:5)),leke=new T.InstancedMesh(S.lekeG,S.lekeM,60);leke.frustumCulled=false;leke.renderOrder=4;sah.add(leke);
 const yur=[];ks.forEach((im,t)=>{for(let i=0;i<im.count;i++){const p=yn[Math.floor(rnd(t*9+i*5)*yn.length)]||[150,-60];yur.push({im,i,x:p[0],z:p[1],y:null,d:0,b:rnd(i+t)*9,h:t==4?2.4:t==3?.9:1.35,a:0})}});
 let hak=1;const m4=new T.Matrix4(),olc=mobil?1.45:1.2;
 const yuruAdim=(dt,z)=>{hak=1;const uzak=S.kam.u>(mobil?420:620)||!!S.sn&&S.sn.tip=='kosu';ks.forEach(q=>q.visible=!uzak);let l=0;if(uzak)return 0;const kap_=ortak.uIsik.value<.8;for(const w of yur){if(w.b>0)w.b-=dt;else if(!w.y){if(hak){hak=0;const p=yn[Math.floor(Math.random()*yn.length)];if(Math.hypot(p[0]-w.x,p[1]-w.z)<190){w.y=O.yol(w.x,w.z,p[0],p[1]);w.d=0;w.L=O.uzun(w.y)}}}
   else{w.d+=dt*w.h*(kap_?1.7:1);const [x,q,a]=O.yolda(w.y,w.d);let da=a-w.a;while(da>3.15)da-=6.283;while(da<-3.15)da+=6.283;w.a+=da*Math.min(1,dt*6);w.x=x;w.z=q;if(w.d>=w.L){w.y=null;w.b=2+Math.random()*9}}
   const yr=w.y&&w.b<=0,X=w.x-Math.sin(w.a)*1.4,Z=w.z+Math.cos(w.a)*1.4,f=z*w.h*5+w.i;w.im.setMatrixAt(w.i,m4.makeRotationFromEuler(new T.Euler(yr?Math.sin(w.d*2.4)*.03:0,-w.a,0,'YXZ')).scale(new T.Vector3(olc,olc,olc)).setPosition(X,yuk(X,Z)+.05+(yr?Math.abs(Math.cos(w.d*2.4))*.07:0),Z));w.g=(w.g||0)+((yr?.62:0)-(w.g||0))*Math.min(1,dt*6);w.im.hal.setXYZW(w.i,w.d*2.4,w.g,0,yr?0:Math.max(0,Math.sin(z*.9+w.i*5+w.h*9)-.72)*4*(1+.25*Math.sin(z*9)));leke.setMatrixAt(l++,M4(X+.3,yuk(X,Z)+.2,Z-.25,0,.7,1,.7))}
  ks.forEach(q=>q.instanceMatrix.needsUpdate=q.hal.needsUpdate=true);return l};
 // --- asfalttan geçen araçlar
 const te=L=>L.flatMap(([x,z])=>{const t=S.EK(6,x,.42);return[[sil,new T.Matrix4().makeRotationX(1.571).setPosition(x,.42,z).multiply(new T.Matrix4().makeScale(.42,.3,.42)),'#2b2826',0,t],[kutu,M4(x,.42,z,0,.5,.12,.34),'#e3e6e6',0,t],[kutu,M4(x,.42,z,0,.12,.5,.34),'#e3e6e6',0,t]]});
 const ar=[bir([k(0,1.25,0,5.4,1.7,2,'#f4f2ea'),k(0,1,0,5.44,.35,2.04,'#2f7fb5'),k(.1,1.72,0,4.7,.62,2.06,'#33505f'),k(2.72,1.65,0,.1,.75,1.7,'#33505f'),k(0,2.15,0,5.2,.12,1.9,'#fff'),k(2.75,.85,.7,.08,.22,.34,'#ffe9a0'),k(2.75,.85,-.7,.08,.22,.34,'#ffe9a0'),...te([[1.7,.95],[1.7,-.95],[-1.7,.95],[-1.7,-.95]])]),bir([k(0,.8,0,4,.65,1.75,'#d2352a'),k(-.25,1.35,0,2.2,.6,1.55,'#33505f'),k(-.25,1.7,0,1.9,.1,1.5,'#d2352a'),...te([[1.25,.85],[1.25,-.85],[-1.25,.85],[-1.25,-.85]])]),bir([k(1.9,1.5,0,1.5,1.7,2,'#2f8f74'),k(2.67,1.8,0,.1,.7,1.7,'#33505f'),k(-1.1,1,0,4.4,.25,2.1,'#7a624a'),k(-1.1,1.5,1,4.4,.8,.1,'#a98355'),k(-1.1,1.5,-1,4.4,.8,.1,'#a98355'),[yv,M4(-1.1,1.6,0,0,2.1,.9,.95),'#e2bd55'],...te([[1.9,.95],[1.9,-.95],[-2,.95],[-2,-.95]])])];
 const yolA=K.dis?O.yol(60,-1480,...K.dis.r[0].slice(-2)):O.yol(60,-1480,340,1490),uzA=O.uzun(yolA),arc=[0,1,2,1,2].map((t,i)=>{const g=i>2?ar[t]:boya(ar[t],.9,1.05),m=new T.Mesh(g,S.canliM()),s=new T.Mesh(S.lekeG,S.lekeM);s.scale.set(3.1,1,1.5);s.position.y=.25;s.renderOrder=4;m.add(s);m.scale.setScalar(mobil?1.45:1.25);sah.add(m);return{m,d:uzA*(i*.21+.12)%uzA,h:[15,19,11,17,12][i],yn:i%2?-1:1,b:0}});
 const aracAdim=dt=>{const kos=S.sn&&S.sn.tip=='kosu';/* koşu varken ana yol trafiğe kapalı */for(const a of arc){if(kos){a.m.visible=false;continue}if(a.b>0){a.b-=dt;a.m.visible=false;continue}a.m.visible=S.kam.u<1100;a.d+=a.h*dt*a.yn;a.m.material.uHal.value.x=(a.m.material.uHal.value.x+a.h*dt/a.m.scale.x)%628;if(a.d<4||a.d>uzA-8){a.d=a.yn>0?5:uzA-9;a.b=4+Math.random()*16;continue}const p=O.yolda(yolA,a.d),q=O.yolda(yolA,a.d+5*a.yn),y=Math.atan2(q[1]-p[1],q[0]-p[0]),X=p[0]-Math.sin(y)*1.7,Z=p[1]+Math.cos(y)*1.7,X2=X+Math.cos(y)*4,Z2=Z+Math.sin(y)*4;a.m.position.set(X,yuk(X,Z)+.18,Z);let e=a.m.rotation.y,d=-y-e;while(d>3.15)d-=6.283;while(d<-3.15)d+=6.283;a.m.rotation.set(0,Math.abs(d)>1.5?-y:e+d*Math.min(1,dt*7),Math.atan2(yuk(X2,Z2)-yuk(X,Z),4),'YXZ')}};
 // --- kuş sürüsü
 const kN=9,kg=new T.BufferGeometry();kg.setAttribute('position',new T.BufferAttribute(new Float32Array(kN*18),3));const kus=new T.Mesh(kg,new T.MeshBasicMaterial({color:'#3b4652',side:2}));kus.frustumCulled=false;sah.add(kus);
 const kusAdim=z=>{kus.visible=S.kam.u<900&&S.kam.u>210;if(!kus.visible)return;const a=kg.attributes.position.array,mx=150+Math.sin(z*.05)*160,mz=-60+Math.cos(z*.037)*190;for(let i=0;i<kN;i++){const f=z*.32+i*.13,r=62+i%3*9,x=mx+Math.cos(f)*r,q=mz+Math.sin(f)*r,y=yuk(mx,mz)+46+Math.sin(f*2+i)*5,h=-Math.sin(f),v=Math.cos(f),w=Math.sin(z*7+i*1.9)*.9*(Math.sin(z*.6+i)>-.2?1:.15),s=1.25;
   let o=i*18;for(const e of[1,-1]){const V=[[x+h*s*.8,y,q+v*s*.8],[x-h*s*.6,y,q-v*s*.6],[x-v*e*s*1.6,y+w*s,q+h*e*s*1.6]];for(const t of V)for(const c of t)a[o++]=c}}kg.attributes.position.needsUpdate=true};
 // --- baca dumanı ve mevsim parçacıkları
 const bc=S.baca.filter((_,i)=>rnd(i+3)<(mobil?.10:.16));let ds=0,ys=0;
 const dumanAdim=(dt,z)=>{ds+=dt;ys+=dt;const u=S.kam.u;if(u<520&&ds>.16){ds=0;const s=O.S,soguk=!s||s.sic<12;for(let n=0;n<(soguk?3:1);n++){const b=bc[Math.floor(Math.random()*bc.length)];if(b&&Math.hypot(b[0]-S.kam.x,b[2]-S.kam.z)<u*1.1)S.parca(...b,{r:'#f1efea',b:1.1,b2:4.2,o:.5,s:3.2,vy:2.1,vx:.9+Math.random()*.4,vz:-.6})}}
  // güzün düşen yaprak, baharda uçuşan polen
  const y=O.S?O.yg():120,g=y>265&&y<330,p=y>95&&y<160;if((g||p)&&u<330&&ys>.12){ys=0;const x=S.kam.x+(Math.random()-.5)*u*1.1,q=S.kam.z+(Math.random()-.5)*u*1.1;S.parca(x,yuk(x,q)+5+Math.random()*8,q,{r:g?['#d98a35','#c9632c','#e5b545'][Math.floor(Math.random()*3)]:'#fffbe6',b:g?.55:.2,s:3.4,vy:g?-2:-.5,vx:2.4,vz:-1.2+Math.random()*2,o:.9})}};
 S.canli=(dt,z)=>{const l=yuruAdim(dt,z);leke.visible=l>0;leke.count=l;leke.instanceMatrix.needsUpdate=true;aracAdim(dt);if(!(S.az>1))kusAdim(z);dumanAdim(dt,z);parcaAdim(dt)}}
