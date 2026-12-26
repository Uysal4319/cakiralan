// Köyün batı ve güneyindeki ek arazi ile Dereköy Barajı. Göl kıyısı, kolları, bent, yollar, orman ve parseller uydudan ölçülmüştür.
function Baraj(K,O,S,d1,d2){
 const D=K.dis;if(!D)return;const {T,sah,bir,boya,M4,kutu,cati,VLcift,mobil,rnd,ortak,yaprak,igne,gurultu,W,H}=S.ic,yuk=S.yuk,X=D.x,Z=D.z,nx=X.length,nz=Z.length,X0=X[0],Z0=Z[0],X1=X[nx-1],Z1=Z[nz-1],SU=D.su;
 const G=[];for(let i=0;i<D.gol.length;i+=2)G.push([D.gol[i],D.gol[i+1]]);
 S.golde=(x,z)=>x<-2500&&S.icinde(D.gol,x,z);
 const doku=d=>{const t=new T.Texture(d);t.flipY=false;t.anisotropy=4;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.needsUpdate=true;return t};
 // --- arazi
 {const P=[],I=[];for(const z of Z)for(const x of X)P.push(x,x>=-W/2&&z<=1555?yuk(Math.min(x,1484.9),Math.min(z,1554.9)):yuk(x,z),z);
  for(let i=0;i<nz-1;i++)for(let j=0;j<nx-1;j++){if(X[j]>=-W/2&&Z[i+1]<=1555)continue;const a=i*nx+j;I.push(a,a+nx,a+1,a+1,a+nx,a+nx+1)}
  // eski haritayla birleşme yerindeki ince aralığı kapatan etek
  const et=(x,z)=>{const y=yuk(Math.min(x,1484.9),z);P.push(x,y,z,x,y-9,z)};let b=P.length/3;const E=[];for(let z=Z0;z<=1555;z+=20)E.push([-W/2-.01,Math.min(z,1554.9)]);for(let x=-W/2;x<=1485;x+=20)E.push([x,1555.01]);for(const e of E)et(...e);for(let i=0;i<E.length-1;i++){const a=b+i*2;I.push(a,a+1,a+2,a+2,a+1,a+3,a,a+2,a+1,a+2,a+3,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  const n=g.attributes.normal;for(let i=b;i<n.count;i++)n.setXYZ(i,0,1,0);
  const m=new T.ShaderMaterial({uniforms:{...ortak,uA:{value:doku(d1)},uB:{value:doku(d2)}},vertexShader:'varying vec3 w,n;varying float d;void main(){w=position;n=normal;vec4 v=modelViewMatrix*vec4(position,1.);d=-v.z;gl_Position=projectionMatrix*v;}',
   fragmentShader:`uniform sampler2D uA,uB;uniform vec3 uTon;uniform float uKar,uIsik,uZ,uCic;uniform vec3 uSis,uCim,uOrm;uniform vec2 uSisA;varying vec3 w,n;varying float d;${gurultu}
   void main(){vec2 uv=vec2((w.x-(${X0}.))/${X1-X0}.,(w.z-${Z0}.)/${Z1-Z0}.);vec3 a=texture2D(uA,uv).rgb,b=texture2D(uB,uv).rgb;float yol=(a.r-.502)*25.5,asf=(b.r-.502)*25.5,gol=(a.b-.502)*63.75,px=max(.12,d*.0011);
   float bul=1.-.15*smoothstep(.50,.68,gn(w.xz*.0024+vec2(uZ*.011,uZ*.006)));
   float q=gn(w.xz*.018)*.65+gn(w.xz*.06)*.35;vec3 k=uCim*mix(.945,1.03,smoothstep(.47,.53,q));
   k=mix(k,uOrm*mix(.93,1.04,smoothstep(.46,.54,gn(w.xz*.03))),smoothstep(.42,.58,a.g));
   float yak=1.-smoothstep(90.,330.,d);k*=1.+yak*.16*(gn(w.xz*1.3)*.6+gn(w.xz*4.)*.4-.5);
   // parseller: ton uydudan ölçülen parsel sınırına göre değişir
   float to=floor((b.g*255.-60.)/28.+.5),me=1.-smoothstep(900.,2600.,d);
   if(b.g>.17){vec3 r=to<.5?vec3(.95,.84,.52):to<1.5?vec3(.75,.85,.47):to<2.5?vec3(.91,.76,.50):to<3.5?vec3(.98,.90,.64):to<4.5?vec3(.83,.67,.44):to<5.5?vec3(.67,.80,.43):vec3(.94,.80,.45);
    float an=to*.9+.4,ci=dot(w.xz,vec2(cos(an),sin(an)));r*=mix(1.,.955+.09*step(.5,fract(ci*.13)),smoothstep(900.,300.,d));float bd=b.b*12.75;k=mix(vec3(.42,.60,.27)*mix(1.,1.25,smoothstep(.6,1.,uCim.r)),r,smoothstep(.5-px*.4,1.2+px,bd));}
   k=mix(k,vec3(.95,.97,1.),uKar*.88);
   k=mix(k,mix(vec3(.93,.86,.68),vec3(.95,.97,1.),uKar*.7)*(.96+.08*gn(w.xz*.25)),(1.-smoothstep(3.,6.5,gol+2.*gn(w.xz*.08)))*step(-1.,gol));
   vec3 N=normalize(n);k*=.70+.40*max(0.,dot(N,normalize(vec3(-.55,.8,.45))));
   float as=1.-smoothstep(-px,px,asf-.5);vec3 dol=mix(vec3(.985,.915,.74),vec3(.60,.63,.67),as),ken=mix(vec3(.80,.66,.43),vec3(.97,.97,.94),as);
   k=mix(k,ken,1.-smoothstep(-px,px,yol-.75));k=mix(k,mix(dol,vec3(.93,.95,.98),uKar*.5),1.-smoothstep(-px,px,yol+.15));
   // göl: derinliğe göre ton, iki yönlü dalga, güneş pırıltısı, kıyı köpüğü
   if(gol<px*2.){float de=smoothstep(0.,26.,-gol);vec2 p=w.xz;float g1=gn(p*.055+vec2(uZ*.16,uZ*.09)),g2=gn(p*.16-vec2(uZ*.23,-uZ*.12)),g3=gn(p*.5+vec2(-uZ*.5,uZ*.62)),dl=g1*.45+g2*.35+g3*.2;
    vec3 s=mix(vec3(.50,.80,.78),vec3(.16,.50,.60),de);s=mix(s,vec3(.12,.42,.55),smoothstep(.45,.62,gn(p*.006+uZ*.01))*de*.6);s*=.93+.16*smoothstep(.44,.60,dl);
    vec3 g=normalize(cameraPosition-w);float fr=pow(1.-max(0.,g.y),2.6);s=mix(s,uSis*1.02,fr*.62);
    float pr=smoothstep(.70,.80,g3*.55+g2*.45)*smoothstep(1500.,120.,d);s+=vec3(1.,.97,.85)*pr*.34*uIsik;
    float kp=abs(gol+1.1+.9*sin(uZ*.9+gn(p*.09)*7.));s=mix(s,vec3(.95,.99,.98),(1.-smoothstep(.12,.45+px*.6,kp))*.75);
    s=mix(s,vec3(.88,.94,.97),uKar*.35*(1.-de));k=mix(s,k,smoothstep(-px,px,gol));}
   k*=bul*uIsik*uTon;k=mix(k,uSis,smoothstep(uSisA.x,uSisA.y,d));gl_FragColor=vec4(k,1.);}`});
  const a=new T.Mesh(g,m);a.frustumCulled=false;sah.add(a);
  // eski haritanın kenar şeridi de aynı boyayla çizilir, birleşme çizgisi görünmez
  {const e=S.arazi.geometry,ix=e.index.array,p=e.attributes.position.array,A=[],B=[];for(let i=0;i<ix.length;i+=3){let q=1e9,al=1e9;for(let k=0;k<3;k++){const v=ix[i+k]*3;q=Math.min(q,p[v]);al=Math.min(al,p[v+2])}const ser=al>=1545-240||q<=-W/2+220&&al>=Z0;(ser?B:A).push(ix[i],ix[i+1],ix[i+2])}e.setIndex(A.concat(B));e.addGroup(0,A.length,0);e.addGroup(A.length,B.length,1);S.arazi.material=[S.arazi.material,m]}
  const gm=new T.Mesh(g,new T.ShadowMaterial({color:'#2f4a2a',opacity:.34,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-14,depthWrite:false}));gm.position.y=.16;gm.receiveShadow=true;gm.renderOrder=3;sah.add(gm);S.barajG=gm}
 // --- ağaçlar
 const AG=[]; {const Y=S.agacK.Y,N=6,M=3,k={},m=new T.Matrix4(),q=new T.Color(),bx=(X1-X0)/N,bz=(Z1-Z0)/M;for(let i=0;i<D.t.length;i+=3){if(mobil&&(i/3)%5>1)continue;const x=D.t[i],z=D.t[i+1],t=D.t[i+2]?1:rnd(i+77)<.1?2:0,id=[Math.floor((x-X0)/bx),Math.floor((z-Z0)/bz),t];(k[id]=k[id]||[]).push([x,z,i])}
  for(const id in k){const [a,b,t]=id.split(',').map(Number),L=k[id],x=X0+(a+.5)*bx,z=Z0+(b+.5)*bz,kr=new T.Sphere(new T.Vector3(x,yuk(x,z),z),Math.hypot(bx,bz)/2+110),gs=Y[t].map(g=>{g=g.clone();g.boundingSphere=kr;return g});L.sort((a,b)=>rnd(a[2]+9)-rnd(b[2]+9));
   const im=new T.InstancedMesh(gs[0],t==1?igne:yaprak,L.length);im.gs=gs;im.mer=kr.center;im.yr=Math.hypot(bx,bz)*.42;im.castShadow=true;S.agac.push(im);AG.push(im);L.forEach(([x,z,i],n)=>{const s=(1+rnd(i)*.7)*(mobil?1.5:1.12);im.setMatrixAt(n,m.copy(M4(x,yuk(x,z)-.4,z,rnd(i+1)*6,s,s*(.8+rnd(i+2)*.35),s)));const v=.8+rnd(i+3)*.34;im.setColorAt(n,q.setRGB(v*(.94+rnd(i+4)*.14),v,v*(.9+rnd(i+5)*.12)))});sah.add(im)}}
 // --- bent, dolusavak, balık kafesleri, evler
 {const p=[],be='#d9cfb8',A=[-3486,2966],B=[-3046,3015],l=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/l,uz=(B[1]-A[1])/l,ax=-uz,az=ux; // a: mansap yönü
  const kes=[[-9,-3,'#9d9a94'],[-3.5,4.6,'#e9dcb8'],[5,4.6,'#c9ae82'],[34,-9,'#bfa375'],[38,-9,'#cbb286'],[92,-36,'#bfa375']],n=12;for(let s=0;s<n;s++)for(let i=0;i<kes.length-1;i++){const q=(u,k)=>{const f=u/n;let dd=k[0],yy=k[1];const x=A[0]+(B[0]-A[0])*f+ax*dd,z=A[1]+(B[1]-A[1])*f+az*dd;return[x,SU+yy,z]},a=q(s,kes[i]),b=q(s+1,kes[i]),c=q(s,kes[i+1]),d=q(s+1,kes[i+1]),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...c,...b,...b,...c,...d],3));p.push([g,null,kes[i][2]])}
  for(let s=0;s<=36;s++){const f=s/36;p.push([kutu,M4(A[0]+(B[0]-A[0])*f-ax*3,SU+5.2,A[1]+(B[1]-A[1])*f-az*3,Math.atan2(-uz,ux),.6,1.2,.5),'#f3efe4'])}
  // dolusavak: kret kenarından dereye inen beton oluk
  const os=[[-3012,2925,.6],[-3022,2990,.4],[-3034,3030,.2],[-3070,3066,-10],[-3118,3112,-24],[-3164,3158,-37]];for(const o of os)o[2]=Math.max(o[2],yuk(o[0],o[1])-SU+.4);for(let i=0;i<os.length-1;i++){const [x,z,y]=os[i],[x2,z2,y2]=os[i+1],L=Math.hypot(x2-x,z2-z),a=Math.atan2(-(z2-z),x2-x),m=new T.Matrix4().makeTranslation((x+x2)/2,SU+(y+y2)/2+1,(z+z2)/2).multiply(new T.Matrix4().makeRotationY(a)).multiply(new T.Matrix4().makeRotationZ(Math.atan2(y2-y,L)));for(const [v,h,w,c]of[[0,.6,11,'#dfe0dc'],[5.7,3,.7,be],[-5.7,3,.7,be]])p.push([kutu,m.clone().multiply(M4(0,h/2,v,0,Math.hypot(L,y2-y)+.5,h,w)),c])}
  // göldeki balık yetiştirme halkaları
  const hal=new T.TorusGeometry(1,.09,5,16).rotateX(Math.PI/2);for(const [x,z,r]of[[-3283,2745,7],[-3297,2770,7],[-3280,2776,7],[-3266,2768,7],[-3253,2764,7]]){p.push([hal,M4(x,SU+.5,z,0,r,r*.8,r),'#33413f'],[hal,M4(x,SU+1.2,z,0,r*.97,r*.6,r*.97),'#e9ece6'])}
  D.b.forEach((b,i)=>{const [x,z,l,w,a,c]=b,y=Math.min(...S.kose(b).map(q=>yuk(...q))),yo=yuk(x,z),h=(l*w>120?3.6:2.8)+yo-y,ck=['#d06a45','#a9543a','#b13a47','#5f93b5','#dfe5e6'][c],m=(u,v,q,sx,sy,sz)=>new T.Matrix4().makeRotationY(-a).setPosition(x,y,z).multiply(M4(u,v,q,0,sx,sy,sz));
   p.push([kutu,m(0,h/2-.5,0,l,h+1,w),['#fff6e4','#ffe9c4','#f6dcb4','#e2efe9'][i%4]],[cati,m(0,h,0,l+1.2,Math.min(3.4,w*.3),w+1.2),ck,0,c>2?2:1]);for(const s of[-1,1])for(let k=0;k<Math.max(2,Math.floor(l/3.5));k++){const u=(k+.5)/Math.max(2,Math.floor(l/3.5))*l-l/2;p.push([kutu,m(u,h-1.5,s*w/2,1.3,1.3,.16),'#fffaf0'],[kutu,m(u,h-1.5,s*w/2,.95,.95,.24),'#5b8ba3'])}});
  const m=new T.Mesh(bir(p),VLcift);m.castShadow=m.receiveShadow=true;sah.add(m)}
 // --- balık yeri: kıyıya en yakın nokta ve suya bakan yön
 const [kx,kz]=O.kiyi;let ky=[0,0],en=1e9;G.forEach((a,i)=>{const b=G[(i+1)%G.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((kx-a[0])*dx+(kz-a[1])*dz)/(dx*dx+dz*dz||1))),x=a[0]+dx*t,z=a[1]+dz*t,d=Math.hypot(x-kx,z-kz);if(d<en){en=d;ky=[x,z]}});
 let sy=Math.atan2(ky[1]-kz,ky[0]-kx);if(S.golde(kx,kz))sy+=Math.PI;const cs=Math.cos(sy),sn=Math.sin(sy);S.kiyi=[ky[0],ky[1],sy];
 S.otoYer=[ky[0]-cs*15-sn*7,ky[1]-sn*15+cs*7,sy+2.2];
 // olta: ucu bükülen ince kamış, makara ve halkalar
 const e9=S.EK(9,.03,1.4),kam_=(f,r,h,c)=>[new T.CylinderGeometry(r*.8,r,h,5,3),new T.Matrix4().makeTranslation(1.9+(f-2.3)*.852,2.15+(f-2.3)*.523,.3).multiply(new T.Matrix4().makeRotationZ(-1.02)),c,0,e9],olt=[kam_(.45,.05,.9,'#3a2a1c'),kam_(1.4,.04,1.1,'#b5482f'),kam_(2.5,.03,1.2,'#d9903a'),kam_(3.6,.02,1.1,'#f0c86a'),kam_(4.35,.013,.5,'#fff6dc'),[new T.CylinderGeometry(.13,.13,.12,10).rotateX(1.571),M4(.42,1.12,.3),'#39424a',0,e9],[kutu,M4(.42,1.0,.42,0,.05,.18,.05),'#c9d2d6',0,e9]];
 const bal=[S.canliIm(S.kisi('#c9574a',['#5b4a3a'],'hasir',olt,1,{yelek:'#5f7350',biyik:'#4a3222',bas:['#d8c48c']}),3)],b0=bal[0];b0.count=0;
 const mt=new T.MeshLambertMaterial({vertexColors:true}),sam=new T.Mesh(bir([[new T.SphereGeometry(.22,8,6),M4(0,.12,0),'#e0402c'],[new T.SphereGeometry(.2,8,6),M4(0,-.05,0),'#fff'],[kutu,M4(0,.5,0,0,.05,.5,.05),'#e0402c']]),mt);sam.visible=false;sah.add(sam);const samL=[0,1,2].map(()=>{const m=sam.clone();sah.add(m);return m});
 const ipG=new T.BufferGeometry();ipG.setAttribute('position',new T.BufferAttribute(new Float32Array(18),3));const ip=new T.LineSegments(ipG,new T.LineBasicMaterial({color:'#f4f8f8',transparent:true,opacity:.7}));ip.frustumCulled=false;sah.add(ip);
 const kova=new T.Mesh(boya(bir([[new T.CylinderGeometry(.42,.32,.7,10),M4(0,.35,0),'#4f9ec4'],[kutu,M4(1.3,.35,.4,.3,1,.45,.6),'#e0503c'],[kutu,M4(1.3,.62,.4,.3,1.04,.1,.64),'#f4f1ea']]),.85,1.05),mt);kova.position.set(ky[0]-cs*3.2+sn*2.2,yuk(ky[0]-cs*3.2+sn*2.2,ky[1]-sn*3.2-cs*2.2),ky[1]-sn*3.2-cs*2.2);kova.scale.setScalar(mobil?1.5:1.2);sah.add(kova);
 // sazan: karınlı gövde, pul parıltısı, yüzgeçler, göz; kuyruğu kendi ekleminde çırpar
 const uc3=(P,c,k=0)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...P[0],...P[1],...P[2],...P[2],...P[1],...P[0]],3));return[g,null,c,0,k]},kq=S.EK(7,-.8,0),balM=S.canliM(),balG=boya(bir([[new T.SphereGeometry(1,12,8),M4(0,0,0,0,.98,.42,.24),'#d2a046'],[new T.SphereGeometry(1,10,6),M4(.05,-.13,0,0,.82,.3,.215),'#f3dfa4'],[new T.SphereGeometry(1,10,6),M4(.66,.0,0,0,.35,.29,.21),'#b9842f'],[new T.SphereGeometry(1,6,5),M4(.78,.09,0,0,.055,.055,.225),'#fff8e0'],[new T.SphereGeometry(1,6,5),M4(.8,.09,0,0,.035,.035,.235),'#1c1410'],uc3([[-.8,.02,0],[-1.45,.46,0],[-1.2,0,0]],'#a5662c',kq),uc3([[-.8,-.02,0],[-1.2,0,0],[-1.45,-.46,0]],'#a5662c',kq),uc3([[.3,.38,0],[-.45,.72,0],[-.6,.28,0]],'#9c6a2c'),uc3([[.35,-.33,.05],[-.05,-.68,.16],[-.05,-.33,.06]],'#c4823a'),uc3([[-.3,-.36,0],[-.62,-.62,0],[-.6,-.26,0]],'#c4823a')]),.74,1.22),zip=new T.Mesh(balG,balM);zip.visible=false;sah.add(zip);let zp=null,zs=3,ms=0;
 // oyuncunun balığı, su altındaki gölgesi, su halkaları ve suda çekilen misinanın izi
 const ben=new T.Mesh(balG,balM);ben.visible=false;ben.castShadow=true;sah.add(ben);const golge=new T.Mesh(balG,new T.MeshBasicMaterial({color:'#0b3a4a',transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-30}));golge.visible=false;golge.renderOrder=4;sah.add(golge);
 const hG=new T.RingGeometry(.86,1,30).rotateX(-Math.PI/2),HL=Array.from({length:10},()=>{const m=new T.Mesh(hG,new T.MeshBasicMaterial({color:'#f2fbfc',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-9,polygonOffsetUnits:-40}));m.visible=false;m.renderOrder=5;m.t=9;sah.add(m);return m});let hi=0,hz=0,sonF='',salla=0;
 const halka=(x,z,b=1,s=1.5)=>{const m=HL[hi=(hi+1)%HL.length];m.t=0;m.s=s;m.b=b;m.position.set(x,SU+.14,z);m.visible=true};S.halka=halka;
 S.balikZipla=(x,z,b=1)=>{zp={x,z,t:0,a:Math.random()*6.28,b};};
 const hk=(x,z,n,b)=>{if(n>5)halka(x,z,1.9*b);for(let i=0;i<n;i++){const a=i/n*6.28;S.parca(x+Math.cos(a)*.5*b,SU+.5,z+Math.sin(a)*.5*b,{r:'#eefafa',b:.5*b,b2:.2*b,s:.6,vy:3.2*b,vx:Math.cos(a)*1.7*b,vz:Math.sin(a)*1.7*b,g:11,o:.95})}};S.sicrat=hk;
 // --- kare
 const mA=new T.Matrix4(),eA=new T.Euler(),vA=new T.Vector3();
 S.baraj=(dt,z)=>{const u=S.kam.u,uz=Math.hypot(S.kam.x-ky[0],S.kam.z-ky[1]),yk=u<900&&uz<1100;b0.visible=kova.visible=ip.visible=yk;samL.forEach(s=>s.visible=false);for(const a of AG)a.visible=Math.hypot(a.mer.x-S.kam.x,a.mer.z-S.kam.z)<Math.max(1500,u*2.4+600);S.barajG.visible=u<900&&(S.kam.x<-1200||S.kam.z>1200);
  zs-=dt;if(!zp&&zs<0&&!S.olta&&S.kam.x<-1900&&u<900){zs=2.5+Math.random()*4;for(let k=0;k<12;k++){const r=u*.45,x=S.kam.x+(Math.random()-.5)*2*r,q=S.kam.z+(Math.random()-.5)*2*r;if(S.golde(x,q)){S.balikZipla(x,q,1);break}}}
  if(zp){if(!zp.t)hk(zp.x,zp.z,7,zp.b);zp.t+=dt*1.25;const f=zp.t,s=(mobil?2:1.6)*zp.b;zip.visible=f<1;zip.position.set(zp.x+Math.cos(zp.a)*f*4.5*s*.6,SU+Math.sin(f*3.14)*3*s*.8,zp.z+Math.sin(zp.a)*f*4.5*s*.6);zip.scale.setScalar(s);zip.rotation.set(Math.sin(z*14)*.4,-zp.a,1.1-f*2.2,'YXZ');if(f>=1){hk(zip.position.x,zip.position.z,8,zp.b);zp=null}}
  if(!yk){b0.count=0;return}
  // kıyıdakiler: oyuncu göldeyse o, yanında birkaç köylü
  for(const m of HL)if(m.visible){m.t+=dt/m.s;if(m.t>=1)m.visible=false;else{const q=.25+m.t*m.b*1.5;m.scale.set(q,1,q);m.material.opacity=.8*(1-m.t)*(1-m.t)}}
  ben.visible=golge.visible=false;const L=[],j=O.S&&O.balikta(),o=S.olta;if(!o)sonF='';if(j)L.push([0,1]);if(!O.S||!O.S.kar&&O.S.hava!='firtina')L.push([13,0],[-17,0]);const C=mobil?1.6:1.3,p=ipG.attributes.position.array;p.fill(0);b0.count=L.length;
  L.forEach(([v,ben_],i)=>{const x=ky[0]-cs*1.6-sn*v;let zz=ky[1]-sn*1.6+cs*v,X=x;for(let k=0;k<14&&S.golde(X,zz);k++){X-=cs;zz-=sn}for(let k=0;k<14&&!S.golde(X+cs*2.4,zz+sn*2.4);k++){X+=cs;zz+=sn}
   const f=ben_&&o?o.faz:'',t=f?o.t:0,at=f=='at'?t:1,vurK=!f&&Math.sin(z*.31+i*2)>.985,vur=f=='vur'||vurK,y=yuk(X,zz),en=ben_&&o&&o.faz!='bekle'&&o.faz!='vur';if(ben_&&f!=sonF){if(f=='at')hz=0;sonF=f}
   // kol açısı ve kamışın eğilmesi: geri çek, savur, bekle, tasmala, asıl
   let ko=.22+Math.sin(z*1.1+i)*.025,bk=.10+Math.sin(z*1.9+i)*.02,yat=0,oy=0;const bz2=u=>u*u*(3-2*u);
   if(f=='at'){if(t<.42){const u=bz2(t/.42);ko=.22+1.75*u;bk=-.35*u;yat=-.16*u}else if(t<.62){const u=bz2((t-.42)/.2);ko=1.97-1.9*u;bk=-.35+1.0*u;yat=-.16+.34*u}else{const u=Math.min(1,(t-.62)/.38);ko=.07+.15*u;bk=.65*(1-u)*Math.cos(u*14);yat=.18*(1-u)}}
   else if(vur){bk=.5+Math.sin(z*24)*.12;ko=.26}
   else if(f=='ceki'){salla=Math.max(0,salla-dt*4);if(o.cv){o.cv=0;salla=1;hk(o.bx||X,o.bz||zz,4,.8)}ko=.55+.35*salla+Math.sin(z*2.3)*.06;bk=.95+.25*Math.sin(z*7)-.2*salla+o.tut*.03;yat=-.16-.13*salla;oy=Math.sin(z*9)*.02}
   else if(f=='cikti'){const u=Math.min(1,t/.8);ko=.8+.55*Math.sin(u*3.14)*(t<.8?1:0)+(t>.8?.35:0);bk=.7*(1-u);yat=-.22*(1-u)}
   else if(f=='cek'){const u=1-Math.min(1,t*1.6);ko=.22+1.2*u;bk=-.25*u;yat=-.15*u}
   b0.setMatrixAt(i,mA.makeRotationFromEuler(eA.set(0,-sy,-yat,'YXZ')).scale(vA.set(C,C,C)).setPosition(X,y+.02+oy,zz));b0.hal.setXYZW(i,z*3,0,bk,ko);
   // şamandıra: savrulunca yay çizer, düşünce halka bırakır
   const s=samL[i],uz=12.5+(i%2)*3,cx=X+cs*uz,cz=zz+sn*uz;let bx=cx+Math.sin(z*.5+i)*.4,bz=cz+Math.cos(z*.4+i)*.4,yy=SU+.25+Math.sin(z*2.4+i*2)*.1,gor=!(f=='hazir'||f=='son'||f=='cikti');
   const tp=.471+ko-bk,ux=.03+Math.cos(tp)*4.3-1.4*0,uy=1.4+Math.sin(tp)*4.3,px=X+cs*ux*C*1.0+0*sn,py=y+uy*C,pz=zz+sn*ux*C;
   if(f=='at'){if(t<.55){bx=px;bz=pz;yy=py-.7}else{const u=Math.min(1,(t-.55)/.42);bx=px+(cx-px)*u;bz=pz+(cz-pz)*u;yy=py-.7+(SU+.25-py+.7)*u+Math.sin(u*3.14)*3.2;if(u>=1&&!hz){hz=1;hk(cx,cz,9,.8);halka(cx,cz,2.6,2.2)}}}
   if(f=='bekle'){ // sudaki gölge halka çizerek yaklaşır, arada yemi yoklar
    const u=Math.min(1,t/(o.b||2)),r=5.2*(1-u)+.9,a=z*(.9+u*.9),gx=bx+Math.cos(a)*r,gz=bz+Math.sin(a)*r;golge.visible=S.golde(gx,gz);golge.position.set(gx,SU+.09,gz);golge.rotation.set(-Math.PI/2,0,-a-Math.PI/2,'YXZ');golge.rotation.set(0,-(a+1.571),0);golge.scale.set(C*.95,.02,C*.95);golge.material.opacity=.2+.3*u;const yo=u>.4&&Math.sin(t*4.1)>.9;if(yo){yy-=.12;if(Math.random()<dt*7)halka(bx,bz,.9,1)}}
   if(vur){yy-=.5+.22*Math.sin(z*19);if(Math.random()<dt*10)hk(bx,bz,3,.6);if(Math.random()<dt*5)halka(bx,bz,1.6,1.1)}
   if(f=='ceki'){ // balık bir sağa bir sola kaçar, asıldıkça kıyıya gelir
    const g=Math.min(1,o.g),d=uz*(1-g*.68),v=Math.sin(z*1.7)*4.2*(1-g*.55)+Math.sin(z*3.9)*.9;bx=X+cs*d-sn*v;bz=zz+sn*d+cs*v;o.bx=bx;o.bz=bz;yy=SU+.1;const hv=Math.cos(z*1.7);ben.visible=true;const q=(.72+o.tut*.09)*C;ben.scale.setScalar(q);ben.position.set(bx,SU-.12+Math.max(0,Math.sin(z*5.3))*.55,bz);ben.rotation.set(Math.sin(z*13)*.7,-(sy+(hv>0?1.571:-1.571))+Math.sin(z*15)*.35,Math.sin(z*6)*.35,'YXZ');balM.uHal.value.x=z*30;if(Math.random()<dt*15)hk(bx,bz,3,.9);if(Math.random()<dt*7)halka(bx,bz,1.9,1.2);s.visible=false}
   else s.visible=gor;
   if(f=='cikti'){ // sudan fırlar, yay çizip adamın önüne gelir, elinde çırpınır
    const q=(.72+o.tut*.09)*C,u=Math.min(1,t/.85),x0=X+cs*uz*.32,z0=zz+sn*uz*.32,ex=X+cs*1.25*C-sn*.1,ez=zz+sn*1.25*C+cs*.1,ey=y+1.75*C;if(!hz||hz==1){hz=2;hk(x0,z0,14,1.4);halka(x0,z0,3.4,1.8);halka(x0,z0,2,1.2)}
    ben.visible=true;ben.scale.setScalar(q);if(u<1){ben.position.set(x0+(ex-x0)*u,SU+(ey-SU)*u+Math.sin(u*3.14)*2.6,z0+(ez-z0)*u);ben.rotation.set(Math.sin(z*16)*.5,-sy+Math.PI,1.2-u*2.4+Math.sin(z*18)*.25,'YXZ');if(Math.random()<dt*40)S.parca(ben.position.x,ben.position.y,ben.position.z,{r:'#dff5fb',b:.28,s:.6,g:14,vx:(Math.random()-.5)*2,vz:(Math.random()-.5)*2})}
    else{if(hz==2){hz=3;S.patlat(ex,ez,['#fff3c0','#ffd23a','#dff5fb'],16,.3)}const c=Math.max(.25,1.7-t*.6);ben.position.set(ex,ey-.35*q+Math.sin(z*3)*.04,ez);ben.rotation.set(Math.sin(z*17)*.14*c,-sy+1.571+Math.sin(z*2.2)*.5,1.571+Math.sin(z*14)*.2*c,'YXZ')}balM.uHal.value.x=z*24;bx=ben.position.x;bz=ben.position.z;yy=ben.position.y+q*.75-.6}
   s.position.set(bx,yy,bz);s.scale.setScalar(C*.9);s.rotation.z=vur?Math.sin(z*17)*.4:Math.sin(z*2+i)*.1;
   if(gor||f=='cikti'){p[i*6]=px;p[i*6+1]=py;p[i*6+2]=pz;p[i*6+3]=bx;p[i*6+4]=yy+.6;p[i*6+5]=bz}});
  b0.instanceMatrix.needsUpdate=b0.hal.needsUpdate=ipG.attributes.position.needsUpdate=true}}
