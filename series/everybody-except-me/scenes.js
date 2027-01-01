// ---- Everybody Except Me: cast
const FC=['smile','run','idle','scared','left','right'];
const nora=avatar({skin:0xf0c08c,shirt:0xff2f92,pants:0x2b2f6e,shoe:0xffffff,hair:0x3a2a9a,acc:0xffffff,faces:FC});
for(const x of[-.78,.78]){const b=box(.56,.56,.56,0x3a2a9a,.16);b.position.set(x,1.25,-.1);nora.p.head.add(b)}
const YE=0xffc91f;
const old=avatar({skin:0xe8b48c,shirt:YE,pants:0xf4efe2,shoe:0x7a4a2a,hair:0xf2f2f2,acc:0xe8a800,faces:FC});{const m=box(.74,.2,.16,0xffffff,.07);m.position.set(0,.3,.62);old.p.head.add(m)}
const cane=box(.12,2.2,.12,0x7a4a2a,.03);cane.position.set(0,-1.35,.35);old.p.aR.add(cane);
const bak=avatar({skin:0x8a5a3a,shirt:YE,pants:0xf4efe2,shoe:0x7a4a2a,hair:0x2b1a14,acc:0xffffff,faces:FC});{const a=box(1.3,.35,1.3,0xffffff,.1),b=box(1.5,.8,1.5,0xffffff,.3);a.position.y=1.5;b.position.y=2;const ap=box(.95,1.5,.06,0xffffff,.02);ap.position.set(0,1.35,.36);bak.p.head.add(a,b);bak.p.body.add(ap)}
const dog=new T.Group();{const c=0xc98448,P=(w,h,d,x,y,z,m,r=.1)=>{const b=box(w,h,d,m||c,r);b.position.set(x,y,z);dog.add(b);return b};P(1,.95,1.9,0,1.05,0);P(1.06,.7,1,0,1.12,0,YE);P(1.15,1.05,1,0,1.95,1.05,c,.16);P(.6,.45,.5,0,1.75,1.7,0xf3dfc0);P(.24,.18,.14,0,1.9,1.96,0x1b1420,.04);for(const x of[-.3,.3])P(.17,.24,.06,x,2.18,1.56,0x1b1420,.03);dog.ears=[-1,1].map(s=>P(.26,.7,.4,s*.68,2.05,1.0,0x7a4a2a));dog.tail=P(.2,.8,.2,0,1.7,-.95,0x7a4a2a);dog.legs=[[-.33,.65],[.33,.65],[-.33,-.65],[.33,-.65]].map(([x,z])=>P(.3,.7,.3,x,.35,z))}
// suitcase
const suit=new T.Group();{const a=box(1.5,1.15,.5,0x20c4b8,.1);a.position.y=.6;const h=box(.6,.12,.14,0x1b1420,.04);h.position.y=1.3;const s=box(.14,1.18,.54,0xffffff,.02);s.position.set(-.45,.6,0);const s2=s.clone();s2.position.x=.45;suit.add(a,h,s,s2)}
// umbrella as a mesh (old man, baker)
const UR=0xff4a3d;const umbG=new T.ConeGeometry(1.55,.8,8);const mkU=()=>{const g=new T.Group(),c=new T.Mesh(umbG,mat(UR,{flatShading:true,side:T.DoubleSide})),p=box(.1,3,.1,0x7a4a2a,0);c.castShadow=true;c.position.y=2.9;p.position.y=1.4;g.add(c,p);return g};
const uo=mkU(),ub=mkU();
S.add(nora,old,bak,dog,suit,uo,ub);
// ---- crowd of 99, all in yellow
const NC=99,cIM=(g,m)=>{const x=new T.InstancedMesh(g,m,NC);x.frustumCulled=false;x.castShadow=x.receiveShadow=true;return x},wm=()=>mat(0xffffff);
const cw=grp(),cB=cIM(new RB(1.2,1.25,.68,1,.1),wm()),cL=[0,1].map(()=>cIM(new T.BoxGeometry(.5,1.14,.5),wm())),cAr=[0,1].map(()=>cIM(new T.BoxGeometry(.38,1.2,.38),wm())),cH=cIM(new RB(1.16,1.1,1.1,1,.14),wm()),cR=cIM(new RB(1.34,.42,1.3,1,.12),wm()),cBr=cIM(new RB(1.75,.1,1.75,1,.04),wm()),cU=cIM(umbG,mat(0xffffff,{flatShading:true,side:T.DoubleSide})),cP=cIM(new T.BoxGeometry(.09,3,.09),mat(0x7a4a2a));
const fT={smile:face('smile'),idle:face('idle'),scared:face('scared')};const cF=cIM(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:fT.smile,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));cF.castShadow=false;const cAll=[cB,...cL,...cAr,cH,cR,cBr,cF,cU,cP];cw.add(...cAll);
for(let i=0;i<NC;i++){const c=new T.Color(),sk=[0xf0c8a0,0xd89a6a,0x8a5a3a,0xb87446,0xf2dcb4][i%5];c.setHSL(.13+rnd(i)*.012,1,.54);cB.setColorAt(i,c);cAr.forEach(a=>a.setColorAt(i,c));cL.forEach(l=>l.setColorAt(i,c.set(0x3a78d0)));cH.setColorAt(i,c.set(sk));c.set(0xffbe0a);cR.setColorAt(i,c);cBr.setColorAt(i,c);cU.setColorAt(i,c.set([0xff4a3d,0xffffff,0xff7a4a][i%3==0?0:i%3]))}
const _m=new T.Matrix4(),_p=new T.Matrix4(),_r=new T.Matrix4(),_t=new T.Matrix4();
const RS=[...Array(NC)].map((_,i)=>{const r=Math.floor(i/6),c=i%6;return{x:[-2.5,2.5,-4.8,4.8,-7.1,7.1][c]+(rnd(i)-.5)*.5,z:.6-r*2.35+(rnd(i+40)-.5)*.7,s:.86+rnd(i+6)*.2}});
// f(i,p) -> {y,ry,arm,leg,u,x,z} or null
const crowd=(fc,f)=>{cw.visible=true;cF.material.map=fT[fc];for(let i=0;i<NC;i++){const q=RS[i],o=f(i,q);if(!o){_m.makeScale(0,0,0);cAll.forEach(k=>k.setMatrixAt(i,_m));continue}
 const s=q.s,y=0;_p.makeRotationY(o.ry||0).setPosition(o.x??q.x,o.y||0,o.z??q.z).multiply(_r.makeRotationX(o.rx||0)).scale(V(s,s,s));
 const put=(M,x,yy,z,rx,py)=>{_m.copy(_p).multiply(_t.makeTranslation(x,py,z)).multiply(_r.makeRotationX(rx)).multiply(_t.makeTranslation(0,yy-py,0));M.setMatrixAt(i,_m)};
 const l=o.leg||0,a=o.arm||0,ar=o.ar??(o.u?-1.6:a);put(cB,0,1.72,0,0,1.72);put(cL[0],-.31,.57,0,-l,1.14);put(cL[1],.31,.57,0,l*.8,1.14);put(cAr[0],-.8,1.65,0,a,2.2);o.sh?put(cAr[1],.12,2.05,.82,-.12,2.2):put(cAr[1],.8,1.65,0,ar,2.2);put(cH,0,2.91,0,0,2.91);const hy=o.hat||0;put(cR,0,3.6+hy,0,0,3.6);put(cBr,0,3.42+hy,.05,0,3.42);put(cF,0,2.89,.57,0,2.89);
 if(o.u){put(cU,.8,4.9+rnd(i+3)*.25,1.0,0,2);put(cP,.8,3.4,1.0,0,2)}else{_m.makeScale(0,0,0);cU.setMatrixAt(i,_m);cP.setMatrixAt(i,_m)}}
 cAll.forEach(k=>k.instanceMatrix.needsUpdate=true)};
// jump: 0..1..0 with a small delay for each one
const J=(t,t0,d=.8)=>{const q=(t-t0)/d;return q>0&&q<1?hop(q):0};
const jumpers=(t,t0,H,d,fc='smile',ex)=>crowd(fc,(i,p)=>{if(ex&&ex(i,p))return null;const h=J(t,t0+rnd(i+12)*.09,d);return{y:h*H*(.85+rnd(i+2)*.3),arm:-2.8*ss(0,.35,h),leg:.75*ss(0,.4,h)}});
// ---- main set: the street
const tw=grp(),hz=mat(0x57bf5a);
{const gr=new T.Mesh(new T.CylinderGeometry(78,84,4,40),mat(0x7fd069));gr.position.set(0,-2.12,-22);gr.receiveShadow=true;tw.add(gr);const rd=plat(19,1,74,0xffe9cf);rd.position.set(0,-.5,-22);tw.add(rd);
 const HC=[0xff8f7a,0xfff1dc,0x7fd8e8,0xffb3cf,0xb9e87a,0xc7a6ff],RC=[0xd9434a,0x2f7fd0,0x7a4bd0,0x169a8a];
 for(let i=0;i<14;i++){const s=i%2?1:-1,k=Math.floor(i/2),h=8+rnd(i+3)*5,z=8-k*9.6,g=new T.Group();const b=box(8,h,8.4,HC[(i*5+k)%6],.2);b.position.y=h/2;g.add(b);const r=new T.Mesh(new T.ConeGeometry(7,4.6,4),mat(RC[(i+k)%4],{flatShading:true}));r.rotation.y=Math.PI/4;r.position.y=h+2.2;r.castShadow=true;g.add(r);
  const fx=-s*4.05;const dr=box(.2,3.6,2,0x8a4a2a,.05);dr.position.set(fx,1.8,-2);g.add(dr);for(const[y,zz]of[[h-2.4,-2],[h-2.4,2],[2.8,2]]){const f=box(.2,2.2,2.2,0xffffff,.05);f.position.set(fx,y,zz);const w=box(.24,1.7,1.7,0x3f7fd0,0);w.position.set(fx,y,zz);g.add(f,w)}
  for(const zz of[-2.5,2.5]){const f=box(2.2,2.2,.2,0xffffff,.05);f.position.set(0,h-2.6,zz>0?4.25:-4.25);const w=box(1.7,1.7,.24,0x3f7fd0,0);w.position.copy(f.position);g.add(f,w)}
  g.position.set(s*14.2,0,z);tw.add(g)}
 for(let i=0;i<8;i++){const p=box(.22,6,.22,0x4a5a8a,.05);p.position.set(i%2?9.2:-9.2,3,3.4-Math.floor(i/2)*9.6);const l=box(.8,.8,.8,0xfff3b0,.2);l.position.set(p.position.x,6.2,p.position.z);tw.add(p,l)}}
// bell tower
const TZ=-50,bt=box(7,22,7,0xfff1dc,.2);bt.position.set(0,11,TZ);tw.add(bt);{for(const x of[-3,3])for(const z of[-3,3]){const c=box(1,9,1,0xffffff,.1);c.position.set(x,26,TZ+z);tw.add(c)}const r=new T.Mesh(new T.ConeGeometry(6.4,7,4),mat(0xd9434a,{flatShading:true}));r.rotation.y=Math.PI/4;r.position.set(0,33.8,TZ);r.castShadow=true;tw.add(r);const f=new T.Mesh(new T.CircleGeometry(2.3,32),new T.MeshBasicMaterial({color:0xffffff}));f.position.set(0,17,TZ+3.56);tw.add(f);for(const[a,l]of[[.6,1.5],[-1.2,1.9]]){const h=box(.25,l,.06,0x2b2f6e,0);h.position.set(Math.sin(a)*l/2,17+Math.cos(a)*l/2,TZ+3.62);h.rotation.z=-a;tw.add(h)}}
const bell=new T.Group();bell.position.set(0,30,TZ);{const m=new T.MeshStandardMaterial({color:0xffb81a,metalness:.35,roughness:.3,emissive:0x8a4a00,emissiveIntensity:.5,side:T.DoubleSide});const b=new T.Mesh(new T.LatheGeometry([[0,0],[.7,-.1],[1.2,-.8],[1.4,-2.4],[1.9,-3.6],[2.5,-4.2],[2.2,-4.2]].map(p=>new T.Vector2(...p)),28),m);b.castShadow=true;const c=new T.Mesh(new T.SphereGeometry(.6,14,10),mat(0x7a4a2a));c.position.y=-4.5;bell.add(b,c);bell.cl=c}tw.add(bell);
const ring_=(t,t0,d)=>{const q=t-t0,e=q>0?Math.exp(-Math.max(0,q-d)*2):0;bell.rotation.z=Math.sin(q*11)*.62*e;bell.cl.position.x=-Math.sin(q*11)*.8*e};
// the hill behind the town (the back of a head)
const tree=(s)=>{const g=new T.Group(),a=box(.5,1.6,.5,0x7a4a2a,.05),b=box(2,2.2,2,0x2f9a4a,.3);a.position.y=.8;b.position.y=2.5;g.add(a,b);g.scale.setScalar(s);return g};
const hill=new T.Group();{const a=box(56,44,40,hz,9);a.position.y=6;hill.add(a);[[-14,0,3],[-3,4,4],[9,-2,3.2],[17,5,2.6]].forEach(([x,z,s])=>{const q=tree(s);q.position.set(x,27.6,z);hill.add(q)});hill.position.set(0,0,-118);hill.traverse(o=>o.castShadow=false)}tw.add(hill);
// near clouds for the flight
const nc=grp();for(let i=0;i<34;i++){const g=new T.Group();for(let j=0;j<4;j++){const b=box(5+rnd(i*9+j)*5,3+rnd(i+j*3)*2,5,mat(0xffffff,{emissive:0x444455}),.9);b.castShadow=false;b.position.set((j-1.5)*3.6,rnd(i*5+j)*2,rnd(j+i)*2);g.add(b)}const a=rnd(i)*6.28,r=11+rnd(i+50)*22;g.position.set(Math.cos(a)*r,rnd(i+99)*46-14,-Math.abs(Math.sin(a)*r)-3);nc.add(g)}
// ---- the giant turtle
const tur=grp(),tb=new T.Group();tur.add(tb);const SK=0x57bf5a;
const sea=new T.Mesh(new T.PlaneGeometry(1600,1600),new T.MeshLambertMaterial({color:0xffffff,map:(()=>{const c=ctex(512,512,g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=['#1fa3d8','#2cb2e2','#1b98cf','#3cbfe8'][Math.floor(rnd(i*13+j*7)*4)];g.fillRect(i*64,j*64,64,64)}});c.wrapS=c.wrapT=T.RepeatWrapping;c.repeat.set(26,26);return c})()}));sea.rotation.x=-Math.PI/2;sea.position.y=-9;tur.add(sea);
{const sh=new T.Mesh(new T.SphereGeometry(42,14,8,0,6.284,0,1.5708),mat(0xa8683a,{flatShading:true}));sh.scale.set(1,.44,1.12);sh.castShadow=sh.receiveShadow=true;sh.position.y=-2;tb.add(sh);const rmm=new T.Mesh(new T.TorusGeometry(42,3.2,6,28),mat(0xe8b45a,{flatShading:true}));rmm.rotation.x=Math.PI/2;rmm.scale.y=1.12;rmm.position.y=-2;rmm.castShadow=true;tb.add(rmm);
 for(let i=0;i<14;i++){const a=i/14*6.283+.2,p=box(9,2.2,9,i%2?0xc98448:0x8f5530,.5);p.position.set(Math.cos(a)*34,8.4,Math.sin(a)*37);p.lookAt(p.position.clone().multiplyScalar(2).setY(60));p.rotateX(Math.PI/2);tb.add(p)}
 const gr=new T.Mesh(new T.CylinderGeometry(27,30,3,30),mat(0x7fd069));gr.position.y=16;gr.receiveShadow=true;tb.add(gr);const rd=plat(6,.6,46,0xffe9cf);rd.position.y=17.4;tb.add(rd);
 for(let i=0;i<40;i++){const k=Math.floor(i/4),c=i%4,x=[-6,6,-13,13][c]+(rnd(i)-.5)*2,z=-20+k*4.4+(rnd(i+8)-.5);if(Math.hypot(x,z)>24.5)continue;const h=2.6+rnd(i+3)*2.6,b=box(3.1,h,3.1,[0xff8f7a,0xfff1dc,0x7fd8e8,0xffb3cf,0xb9e87a,0xc7a6ff][i%6],.1);b.position.set(x,17.4+h/2,z);const r=new T.Mesh(new T.ConeGeometry(2.7,1.9,4),mat([0xd9434a,0x2f7fd0,0x7a4bd0,0x169a8a][(i*3+k)%4],{flatShading:true}));r.rotation.y=Math.PI/4;r.position.set(x,17.4+h+.9,z);r.castShadow=true;tb.add(b,r)}
 const w=box(2.6,8,2.6,0xfff1dc,.1);w.position.set(0,21.4,22);const r=new T.Mesh(new T.ConeGeometry(2.6,3,4),mat(0xd9434a,{flatShading:true}));r.rotation.y=Math.PI/4;r.position.set(0,26.9,22);const bb=box(1.2,1.2,2.8,0xffb81a,.3);bb.position.set(0,23.6,22);tb.add(w,r,bb)}
const legs=[[-34,32],[34,32],[-32,-34],[32,-34]].map(([x,z],i)=>{const p=new T.Group();p.position.set(x,-3,z);const b=box(30,6,14,SK,2.6);b.position.x=Math.sign(x)*13;p.add(b);tb.add(p);p.s=Math.sign(x);p.f=z>0?1:-1;return p});const tail=box(8,4,16,SK,1.8);tail.position.set(0,-3,-52);tb.add(tail);
const nk=box(17,14,26,SK,5);nk.position.set(0,3,48);tb.add(nk);
const hd=new T.Group();hd.position.set(0,10,68);tb.add(hd);{const a=box(34,27,27,SK,7);hd.add(a);[[-9,-3,1.9],[-1,-6,2.5],[8,-2,2],[3,3,1.5]].forEach(([x,z,s])=>{const q=tree(s);q.position.set(x,13.2,z);hd.add(q)})}
const eyes=[-9.2,9.2].map(x=>{const g=new T.Group();g.position.set(x,5,12.4);const w=new T.Mesh(new T.SphereGeometry(5.6,24,18),new T.MeshLambertMaterial({color:0xffffff,emissive:0x555555})),p=new T.Group(),pu=new T.Mesh(new T.SphereGeometry(3.2,20,14),new T.MeshBasicMaterial({color:0x1b1420})),hi=new T.Mesh(new T.SphereGeometry(.95,12,8),new T.MeshBasicMaterial({color:0xffffff}));pu.scale.z=.35;pu.position.z=4.7;hi.scale.z=.3;hi.position.set(1.1,1.3,5.55);p.add(pu,hi);g.add(w,p);const L=new T.Mesh(new T.SphereGeometry(6.6,24,12,0,6.284,0,1.72),mat(0x4aa84e,{side:T.DoubleSide}));g.add(L);g.p=p;g.L=L;hd.add(g);return g});
// o: 0 closed .. 1 open ; px,py gaze
const eye=(o,px=0,py=0)=>eyes.forEach(e=>{e.L.rotation.x=lerp(1.5,-.5,o);e.p.visible=o>.04;e.p.rotation.set(-py,px,0)});
const mth=(k)=>ctex(512,256,g=>{g.strokeStyle='#1d5a2a';g.fillStyle='#7a1f3a';g.lineWidth=20;g.lineCap='round';if(k=='o'){g.beginPath();g.ellipse(256,128,62,84,0,0,7);g.fill();g.stroke()}else if(k=='w'){g.beginPath();g.moveTo(130,140);for(let i=1;i<=4;i++)g.quadraticCurveTo(130+i*63-32,i%2?80:200,130+i*63,140);g.stroke()}else{g.beginPath();g.moveTo(110,80);g.quadraticCurveTo(256,220,402,80);g.stroke()}g.fillStyle='rgba(255,120,150,.75)';for(const x of[40,472]){g.beginPath();g.arc(x,90,38,0,7);g.fill()}});
const MT={o:mth('o'),w:mth('w'),s:mth('s')};const mo=new T.Mesh(new T.PlaneGeometry(23,11.5),new T.MeshBasicMaterial({map:MT.s,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));mo.position.set(0,-5.6,13.6);hd.add(mo);
const swim=t=>{legs.forEach((p,i)=>{const s=Math.sin(t*2.2+(i==1||i==2?1.2:0));p.rotation.set(0,p.s*-p.f*(.25+s*.3),p.s*(-.12+s*.12))});tail.rotation.y=Math.sin(t*3)*.3;sea.material.map.offset.y=-t*.05;tb.position.y=Math.sin(t*1.6)*.7};
const conf=[...Array(90)].map((_,i)=>{const b=box(.24,.24,.05,[0xff2f92,0xffc91f,0x20c4b8,0xffffff][i%4],0);b.castShadow=false;S.add(b);return b});
// ---- helpers
const X=[nora,old,bak,dog,suit,uo,ub,cw,tw,nc,tur,...conf];
const show=(...o)=>{show0(...o);X.forEach(b=>b.visible=o.includes(b));for(const c of[nora,old,bak]){c.rotation.set(0,0,0);c.scale.setScalar(1);c.pose('idle',0);c.p.head.position.y=2.36}cane.visible=true;dog.rotation.set(0,0,0);dog.scale.setScalar(1);dog.position.set(0,0,0);suit.rotation.set(0,0,0);tw.position.y=0;tb.position.set(0,0,0);tb.rotation.set(0,0,0);tb.scale.setScalar(1);hd.position.set(0,10,68);hd.rotation.set(0,0,0);tail.rotation.y=0;bell.rotation.z=0;bell.cl.position.x=0;legs.forEach(l=>l.visible=true);rim.intensity=0};
const ph=(a,b,t)=>cl((t-a)/(b-a)),cutf=(t,a,v=.3)=>v*(t<a?0:1-ss(a,a+.16,t));
const noon=()=>{setSky(0x18a8e8,0xbff3f2,70,330);hemi.color.set(0xffffff);hemi.groundColor.set(0xffc9a0);sun.color.set(0xfff0d0);light(16,30,22,0,0,-8,34,2.7,1.55)};
const morn=()=>{setSky(0x5a9cf0,0xffd9c0,70,330);hemi.color.set(0xfff0f4);hemi.groundColor.set(0xffb0a0);sun.color.set(0xffd6a8);light(-20,24,20,0,0,-8,34,2.7,1.5)};
const high=()=>{setSky(0x1e9be6,0xc6f2fa,300,1100);hemi.color.set(0xffffff);hemi.groundColor.set(0x9fd8c8);sun.color.set(0xfff0d0);light(60,110,80,0,10,10,95,2.6,1.5)};
const wob=(c,t,t0,a=.5)=>{const q=t-t0;if(q<0)return;const e=Math.exp(-q*3.2)*a;c.p.body.rotation.z=Math.sin(q*15)*.45*e;c.p.aL.rotation.z=-1.6*e;c.p.aR.rotation.z=1.6*e};
const bump=(q,a=1)=>q>0?Math.sin(q*16)*Math.exp(-q*7)*a:0;
const SEAT=(x,z)=>({x,z});
const dogJump=(h,t)=>{dog.legs.forEach((l,i)=>l.rotation.x=(i<2?-1:1)*1.1*ss(0,.4,h));dog.ears.forEach((e,i)=>{e.rotation.z=(i?1:-1)*1.3*ss(0,.4,h)});dog.tail.rotation.z=Math.sin(t*20)*.5};
// ==== PART 2: the bath
const MK=0x2aa7a0;
// the mother (built at the size of the baby's head, then scaled)
const mum=grp(),mh=new T.Group();mum.add(mh);
{const a=box(34,27,27,MK,7);mh.add(a);const cap=box(38,15,31,0xff6fae,6);cap.position.y=18;mh.add(cap);const fr=box(41,3.6,33.5,0xffffff,1.6);fr.position.y=11.8;mh.add(fr);
 for(const[x,y]of[[-13,17],[-4.5,21.5],[4,16.8],[12.5,21]]){const d=new T.Mesh(new T.CircleGeometry(2.1,20),mat(0xffffff));d.position.set(x,y,15.62);mh.add(d)}
 for(const x of[-3,3]){const n=box(1.5,1.2,.3,0x15605c,.1);n.position.set(x,-1.4,13.6);mh.add(n)}
 const nk=box(20,60,22,MK,6);nk.position.set(0,-30,-7);mum.add(nk);const sh=new T.Mesh(new T.SphereGeometry(62,14,8,0,6.284,0,1.5708),mat(0x7a5ac8,{flatShading:true}));sh.scale.set(1.15,.62,1);sh.position.set(0,-46,-72);mum.add(sh);mum.sh=sh;
 mum.traverse(o=>o.castShadow=o.receiveShadow=false)}
const meyes=[-9.2,9.2].map(x=>{const g=new T.Group();g.position.set(x,3.6,12.4);const w=new T.Mesh(new T.SphereGeometry(5.6,24,18),new T.MeshLambertMaterial({color:0xffffff,emissive:0x555555})),p=new T.Group(),pu=new T.Mesh(new T.SphereGeometry(3.1,20,14),new T.MeshBasicMaterial({color:0x1b1420,fog:false})),hi=new T.Mesh(new T.SphereGeometry(.95,12,8),new T.MeshBasicMaterial({color:0xffffff,fog:false}));pu.scale.z=.35;pu.position.z=4.7;hi.scale.z=.3;hi.position.set(1.1,1.3,5.55);p.add(pu,hi);g.add(w,p);const L=new T.Group(),l=new T.Mesh(new T.SphereGeometry(6.6,24,12,0,6.284,0,1.72),mat(0x1f8a86,{side:T.DoubleSide}));L.add(l);for(const a of[-.6,-.2,.2,.6]){const e=box(.7,.5,3.4,0x1b1420,.1);e.position.set(Math.sin(a)*7.4,-.6,Math.cos(a)*7.4);e.rotation.y=a;e.rotation.x=.35;L.add(e)}g.add(L);g.p=p;g.L=L;mh.add(g);return g});
const meye=(o,px=0,py=0)=>meyes.forEach(e=>{e.L.rotation.x=lerp(1.5,-.5,o);e.p.visible=o>.04;e.p.rotation.set(-py,px,0)});
const mm=new T.Mesh(new T.PlaneGeometry(21,10.5),new T.MeshBasicMaterial({map:MT.s,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));mm.position.set(0,-7,13.7);mh.add(mm);
// mother behind the street
const mumSt=(y,z=-330)=>{mum.visible=true;mum.scale.setScalar(6);mum.position.set(0,y,z);mum.sh.visible=false;S.fog.near=120;S.fog.far=1000};
const mumTu=()=>{mum.visible=true;mum.scale.setScalar(4.6);mum.position.set(0,112,-215);mum.sh.visible=true};
// a flipper with a sponge
const flp=grp();{const a=box(60,9,26,MK,4);flp.add(a);for(const z of[-8,0,8]){const n=box(5,4,5,0xe8f6e0,1.5);n.position.set(-30,-1,z);flp.add(n)}const s=box(26,13,24,0xffd84a,2);s.position.set(-24,-10,0);flp.add(s);for(let i=0;i<14;i++){const h=box(2.4,2.4,.5,0xd9a51f,.2);h.position.set(-35+rnd(i)*22,-14.5+rnd(i+5)*9,12);flp.add(h)}}
// rubber duck
const mkDuck=()=>{const g=new T.Group(),P=(w,h,d,x,y,z,c,r=.08)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);g.add(b)};P(.8,.5,1,0,.25,0,0xffe03a,.16);P(.55,.52,.52,0,.72,.25,0xffe03a,.14);P(.34,.14,.24,0,.66,.6,0xff7a1a,.04);P(.09,.12,.05,-.14,.8,.51,0x1b1420,.02);P(.09,.12,.05,.14,.8,.51,0x1b1420,.02);P(.4,.3,.25,0,.5,-.5,0xffe03a,.1);S.add(g);return g};const duck=mkDuck();
// water drops and foam
const ND=900,wat=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshLambertMaterial({color:0xffffff,emissive:0x2a6a90}),ND);wat.frustumCulled=false;S.add(wat);for(let i=0;i<ND;i++)wat.setColorAt(i,new T.Color([0x4fc3f7,0x81d8ff,0x2a9fe8,0xffffff][i%4]));
const _q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3();
const drops=f=>{wat.visible=true;for(let i=0;i<ND;i++){const o=f(i);if(!o){_m.makeScale(0,0,0)}else{_e.set(o[3]*2.1,o[3]*1.3,i);_q.setFromEuler(o[5]?_e.set(0,0,0):_e);_m.compose(_v.set(o[0],o[1],o[2]),_q,_s.set(o[4],o[5]||o[4],o[4]))}wat.setMatrixAt(i,_m)}wat.instanceMatrix.needsUpdate=true};
// heavy bath water on the street: falling streaks and splashes on the umbrellas
const pour=(t,k=1,z0=-20,hole=0)=>drops(i=>{if(i>ND*k)return null;const x=(rnd(i)-.5)*22,z=8-rnd(i+300)*34;if(hole&&Math.hypot(x,z-2.4)<hole)return null;if(z>5.5&&Math.abs(x)<2)return null;if(i%3){const q=(t*1.6+rnd(i+77))%1;return[x,24-q*24,z,0,.13,1.5]}const q=(t*2.2+rnd(i+9))%1;return[x+(rnd(i+4)-.5)*3*q,5.6+q*2.2-q*q*3.4,z+(rnd(i+5)-.5)*2*q,t*4+i,.26*(1-q)+.05]});
const NB=420,bub=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshLambertMaterial({color:0xffffff,emissive:0x667788}),NB);bub.frustumCulled=false;S.add(bub);
const foam=f=>{bub.visible=true;for(let i=0;i<NB;i++){const o=f(i);o?_m.makeScale(o[3],o[3],o[3]).setPosition(o[0],o[1],o[2]):_m.makeScale(0,0,0);bub.setMatrixAt(i,_m)}bub.instanceMatrix.needsUpdate=true};
// foam on the ground of the street plus floating bubbles
const suds=(t,k)=>i=>i<230?(()=>{const x=(rnd(i+11)-.5)*19,z=5-rnd(i+61)*26,r=(.3+rnd(i+31)*.55)*k;return[x,r*.3,z,r*(z>1&&Math.abs(x)<4?.55:1)]})():(()=>{const q=(t*.22+rnd(i))%1;return[(rnd(i+3)-.5)*18+Math.sin(t*2+i)*.4,q*13,4-rnd(i+8)*18,(.1+rnd(i+7)*.2)*k]})();
// Nora as a foam snowman
const snow=new T.Group();{const fm=new T.MeshLambertMaterial({color:0xffffff,emissive:0x556677}),P=(r,x,y,z)=>{const b=new T.Mesh(new T.SphereGeometry(r,16,12),fm);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;snow.add(b)};
 P(1.35,0,.95,0);P(1.08,0,2.02,.02);for(let i=0;i<34;i++){const a=i*2.4,y=.25+(i/34)*2.1,r=y<1.4?1.25:1;P(.24+rnd(i)*.2,Math.cos(a)*r,y,Math.sin(a)*r)}
 for(let i=0;i<30;i++){const a=i*2.4,y=2.55+rnd(i+3)*1.6,z=Math.sin(a)*.78-.12;if(z>.35&&y<3.75)continue;P(.3+rnd(i+8)*.18,Math.cos(a)*.82,y,z)}P(.62,0,4.05,-.05);P(.42,-.5,3.95,.15);P(.42,.5,3.95,.15);P(.3,0,3.98,.5);
 for(const y of[1.05,1.6,2.1]){const b=new T.Mesh(new T.SphereGeometry(.13,12,8),mat(0x1b1420));b.position.set(0,y,y<1.3?1.37:1.13);snow.add(b)}
 const c=new T.Mesh(new T.ConeGeometry(.15,.95,10),mat(0xff7a1a));c.rotation.x=Math.PI/2;c.position.set(0,2.82,1.02);c.castShadow=true;snow.add(c);snow.cr=c}S.add(snow);
const nos=new T.Mesh(new T.SphereGeometry(.17,14,10),new T.MeshLambertMaterial({color:0xffffff,emissive:0x667788}));S.add(nos);
const lampG=[...Array(8)].map((_,i)=>{const s=glow(0xffd070,5,.55);s.position.set(i%2?9.2:-9.2,6.2,3.4-Math.floor(i/2)*9.6);S.add(s);return s});
const winM=[];tw.traverse(o=>{if(o.isMesh&&!Array.isArray(o.material)&&o.material.color&&o.material.color.getHex()==0x3f7fd0)winM.push(o.material)});
const moon=new T.Mesh(new T.CircleGeometry(16,28),new T.MeshBasicMaterial({color:0xfff6d8,fog:false}));moon.position.set(-62,150,-240);S.add(moon);
X.push(mum,flp,duck,wat,bub,snow,nos,moon,...lampG);
const sh=(...o)=>{show(...o);cw.visible=false;mh.rotation.set(0,0,0);mh.scale.setScalar(1);mh.position.set(0,0,0);meye(.95);mm.material.map=MT.s;mm.scale.set(1,1,1);flp.rotation.set(0,0,0);flp.scale.setScalar(1);duck.scale.setScalar(1);duck.rotation.set(0,0,0);snow.scale.setScalar(1);winM.forEach(m=>m.emissive.set(0));uo.rotation.set(0,0,0);ub.rotation.set(0,0,0)};
// darkness of the big shadow, 0..1
const dkn=k=>{sun.intensity=lerp(2.7,.55,k);hemi.intensity=lerp(1.5,1.05,k);skyU.a.value.lerp(new T.Color(0x35508f),k*.8);skyU.b.value.lerp(new T.Color(0x9cb4d8),k*.75);S.fog.color.copy(skyU.b.value);hemi.color.lerp(new T.Color(0xb8c8ff),k)};
const night=()=>{setSky(0x0b1240,0x35408a,70,330);hemi.color.set(0xc4ccff);hemi.groundColor.set(0x3a3a78);sun.color.set(0xe4e2ff);light(-20,34,14,0,0,-8,34,1.5,1.05);winM.forEach(m=>m.emissive.set(0xffb040));lampG.forEach(l=>l.visible=true);moon.visible=true;moon.lookAt(cam.position)};
const holdU=(c,m,t)=>{c.pose('idle',t);c.p.aR.rotation.x=-1.5;m.visible=true;const a=c.rotation.y,s=c.scale.x;m.position.set(c.position.x+(.8*Math.cos(a)+1.1*Math.sin(a))*s,2*s,c.position.z+(-.8*Math.sin(a)+1.1*Math.cos(a))*s);m.scale.setScalar(s);m.rotation.z=.03*Math.sin(t*2)};
const allU=(fc,fn,ex)=>crowd(fc,(i,p)=>ex&&ex(i,p)?null:{u:1,...(fn?fn(i,p):{})});
const toN=(x,z)=>(i,p)=>({ry:Math.atan2(x-p.x,z-p.z)});
// ==== PART 3: the sleeper (the moon)
const MR=7.5,MP=V(0,7.1,-33);
const mn=grp(),mb=new T.Group();mn.add(mb);
const moonT=ctex(1024,512,g=>{g.fillStyle='#ffeeb4';g.fillRect(0,0,1024,512);for(let i=0;i<26;i++){const x=rnd(i)*1024,y=90+rnd(i+30)*330,r=14+rnd(i+60)*34;g.fillStyle='#f0d68a';g.beginPath();g.ellipse(x,y,r*1.1,r,0,0,7);g.fill();g.fillStyle='#e4c674';g.beginPath();g.ellipse(x+r*.12,y+r*.12,r*.8,r*.72,0,0,7);g.fill()}});
mb.add(new T.Mesh(new T.SphereGeometry(MR,40,28),new T.MeshLambertMaterial({map:moonT,emissive:0xffffff,emissiveMap:moonT,emissiveIntensity:.5})));
const mfT=k=>ctex(1024,1024,g=>{const D='#2b2346';g.lineCap='round';g.lineJoin='round';g.fillStyle='rgba(255,238,180,1)';
 const shut=x=>{g.strokeStyle=D;g.lineWidth=30;g.beginPath();g.arc(x,420,95,.35,Math.PI-.35);g.stroke();for(const a of[.6,1.57,2.54]){g.beginPath();g.moveTo(x+Math.cos(a)*98,420+Math.sin(a)*98);g.lineTo(x+Math.cos(a)*138,420+Math.sin(a)*138);g.stroke()}};
 const open=(x,r,px=0,py=0,pr=.5)=>{g.fillStyle='#fff';g.strokeStyle=D;g.lineWidth=16;g.beginPath();g.ellipse(x,440,r*.86,r,0,0,7);g.fill();g.stroke();g.fillStyle=D;g.beginPath();g.ellipse(x+px,440+py,r*pr,r*pr*1.1,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x+px+r*.18,440+py-r*.22,r*.14,0,7);g.fill()};
 g.fillStyle='rgba(255,130,120,.6)';for(const x of[150,874]){g.beginPath();g.ellipse(x,650,82,54,0,0,7);g.fill()}
 const brow=(x,y,r)=>{g.strokeStyle='#c9a24e';g.lineWidth=34;g.beginPath();g.moveTo(x-85,y+r);g.quadraticCurveTo(x,y-45,x+85,y-r);g.stroke()};
 if(k=='sleep'){shut(300);shut(724);brow(300,250,-14);brow(724,250,14);g.fillStyle='#7a2f4a';g.beginPath();g.ellipse(512,740,58,70,0,0,7);g.fill()}
 if(k=='one'){open(300,125,60,70,.48);shut(724);brow(300,210,-10);brow(724,250,20);g.strokeStyle=D;g.lineWidth=28;g.beginPath();g.moveTo(430,740);g.quadraticCurveTo(512,715,600,755);g.stroke()}
 if(k=='oops'){open(300,160,0,20,.34);open(724,160,0,20,.34);brow(300,170,20);brow(724,170,-20);g.fillStyle='#7a2f4a';g.strokeStyle=D;g.lineWidth=18;g.beginPath();g.ellipse(512,780,100,118,0,0,7);g.fill();g.stroke();g.fillStyle='#ff7a8a';g.beginPath();g.ellipse(512,850,60,36,0,0,7);g.fill()}
 if(k=='smile'){open(300,128,0,30,.55);open(724,128,0,30,.55);brow(300,225,0);brow(724,225,0);g.fillStyle='#7a2f4a';g.strokeStyle=D;g.lineWidth=20;g.beginPath();g.moveTo(350,690);g.quadraticCurveTo(512,930,674,690);g.closePath();g.fill();g.stroke()}});
const MF={sleep:mfT('sleep'),one:mfT('one'),oops:mfT('oops'),smile:mfT('smile')};
const mf=new T.Mesh(new T.SphereGeometry(MR*1.012,40,30,Math.PI/2-.95,1.9,.62,1.62),new T.MeshBasicMaterial({map:MF.sleep,transparent:true,fog:false}));mb.add(mf);
const ncap=new T.Group();{const c=new T.Mesh(new T.ConeGeometry(4.9,7.6,20),mat(0x4a5be0,{emissive:0x1a2260}));c.position.y=3.4;const tr=new T.Mesh(new T.TorusGeometry(4.75,.95,10,28),mat(0xffffff,{emissive:0x667788}));tr.rotation.x=Math.PI/2;const p=new T.Mesh(new T.SphereGeometry(1.35,16,12),mat(0xffffff,{emissive:0x667788}));p.position.y=7.3;for(let i=0;i<9;i++){const d=new T.Mesh(new T.OctahedronGeometry(.45),new T.MeshBasicMaterial({color:0xffe98a}));const a=i*2.4,y=1+i*.5,r=4.9*(1-(y+.4)/7.6)+.1;d.position.set(Math.cos(a)*r,y,Math.sin(a)*r);ncap.add(d)}ncap.add(c,tr,p)}mn.add(ncap);
const qT=(rx,ry)=>{const c=ctex(512,512,g=>{const C=['#ff8f7a','#7fd8e8','#ffd45a','#c7a6ff','#b9e87a','#ffb3cf'];for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=C[(i*2+j*3+(i*j)%2)%6];g.fillRect(i*128,j*128,128,128);g.fillStyle='rgba(255,255,255,.55)';if((i+j)%2)for(const[a,b]of[[40,40],[88,40],[64,88]]){g.beginPath();g.arc(i*128+a,j*128+b,10,0,7);g.fill()}g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=5;g.setLineDash([14,10]);g.strokeRect(i*128+5,j*128+5,118,118)}});c.wrapS=c.wrapT=T.RepeatWrapping;c.repeat.set(rx,ry);return c};
const qm=(rx,ry)=>{const t=qT(rx,ry);return new T.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.16,side:T.DoubleSide})};
// full cover (with folds) and the part tucked under the face
const ql=new T.Mesh(new T.SphereGeometry(MR*1.07,72,36,0,6.284,0,2.75),qm(5,2.5));{const p=ql.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),w=ss(5,-6,y);const s=1+.07*w*Math.sin(a*13)+.13*w;p.setXYZ(i,x*s,y,z*s)}ql.geometry.computeVertexNormals()}mn.add(ql);
const qu=new T.Mesh(new T.SphereGeometry(MR*1.07,72,20,0,6.284,2.08,.8),qm(5,1));{const p=qu.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),s=1.03+.06*Math.sin(a*12);p.setXYZ(i,x*s,y,z*s)}qu.geometry.computeVertexNormals()}S.add(qu);
const mg=glow(0xffe08a,34,.5);mn.add(mg);const pl_=new T.PointLight(0xffdf9a,0,90,1);S.add(pl_);
// blanket corner in close up
const qc=new T.Mesh(new T.PlaneGeometry(9,7,30,24),qm(1.6,1.2));S.add(qc);
// stars, sun behind the hill, flying hats, ball
const stars=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...Array(260)].flatMap((_,i)=>{const a=rnd(i)*6.28,e=.06+rnd(i+300)*1.3;return[Math.cos(a)*Math.cos(e)*600,Math.sin(e)*600,Math.sin(a)*Math.cos(e)*600]}),3)),new T.PointsMaterial({color:0xffffff,size:5,sizeAttenuation:false,fog:false,transparent:true}));stars.frustumCulled=false;S.add(stars);
const sn=new T.Group();{const a=box(26,26,26,new T.MeshBasicMaterial({color:0xffc62e,fog:false}),4);a.castShadow=false;sn.add(a);const gg=glow(0xffa030,80,.6);gg.position.z=-6;sn.add(gg);const f=new T.Mesh(new T.PlaneGeometry(21,21),new T.MeshBasicMaterial({map:fT.idle,transparent:true,fog:false}));f.position.z=13.3;sn.add(f);sn.f=f}S.add(sn);
const ball=new T.Mesh(new T.SphereGeometry(.42,18,14),mat(0xff2f92));ball.castShadow=true;S.add(ball);
X.push(mn,qu,pl_,qc,stars,sn,ball);
// clock hands of the tower
const hands=tw.children.filter(o=>o.isMesh&&o.material.color&&o.material.color.getHex()==0x2b2f6e&&Math.abs(o.position.z-(TZ+3.62))<.01);
const clock=h=>[[h/12*6.283,1.5],[h*6.283,1.9]].forEach(([a,l],i)=>{const m=hands[i];m.position.set(Math.sin(a)*l/2,17+Math.cos(a)*l/2,TZ+3.62);m.rotation.z=-a});
let ZZ=null;
const s3=(...o)=>{sh(...o);ZZ=null;mn.position.copy(MP);mn.scale.setScalar(1);mn.rotation.set(0,0,0);ncap.position.set(0,5.6,-.6);ncap.rotation.set(-.12,0,-.2);ncap.visible=true;ql.visible=false;qu.position.copy(MP);qu.scale.setScalar(1);qu.rotation.set(0,0,0);mg.position.set(0,0,-2);mg.scale.setScalar(34);pl_.intensity=0;pl_.position.set(0,9,-23);stars.material.opacity=1;lampG.forEach(l=>l.material.opacity=.55);clock(8);hill.children.forEach(c=>c.visible=true);sn.f.material.map=fT.idle;sn.scale.setScalar(1);dog.legs.forEach(l=>l.rotation.x=0);dog.ears.forEach(e=>e.rotation.z=0);dog.tail.rotation.z=0};
// night without a moon; k: 0 night .. 1 morning
const nite=(k=0)=>{night();moon.visible=false;stars.visible=k<.99;hemi.intensity=1.25;sun.intensity=1.7;if(k){const M=(c,h)=>c.lerp(new T.Color(h),k);M(skyU.a.value,0x5a9cf0);M(skyU.b.value,0xffd9c0);S.fog.color.copy(skyU.b.value);M(hemi.color,0xfff0f4);M(hemi.groundColor,0xffb0a0);M(sun.color,0xffd6a8);sun.intensity=lerp(1.7,2.7,k);hemi.intensity=lerp(1.25,1.5,k);winM.forEach(m=>m.emissive.multiplyScalar(1-k));lampG.forEach(l=>l.material.opacity=.55*(1-k));stars.material.opacity=1-k}};
// the mound under the blanket
const mound=(t,z=1)=>{mn.visible=true;ql.visible=true;mb.visible=ncap.visible=false;mg.visible=false;const b=Math.sin(t*2.2)*.022;mn.scale.set(1+b,1+b*1.6,1+b);if(z)ZZ=[V(5.5,13.5,-30),z]};
const asleep=(t,z=1,f='sleep')=>{mn.visible=qu.visible=true;mb.visible=ncap.visible=true;ql.visible=false;mg.visible=true;mf.material.map=MF[f];const b=f=='sleep'?Math.sin(t*2.2)*.02:0;mn.scale.set(1+b,1+b*1.4,1+b);qu.scale.copy(mn.scale);pl_.visible=true;pl_.intensity=22;if(z)ZZ=[V(6,13,-29),z]};
const tip=(t,i,a=.32)=>{const q=t*5+(i%2)*Math.PI+rnd(i)*.6;return{leg:Math.sin(q)*.4,y:Math.max(0,Math.sin(q))*a}};
const fr=(zmin,xm,zm)=>(i,p)=>p.z<zmin||(Math.abs(p.x)<xm&&p.z>zm);
// pre-sneeze head, h 0..1
const pre=(t,h)=>{const tr=Math.sin(t*38)*.035*h;nora.p.head.rotation.set(-.36*h,tr,tr);nora.p.aL.rotation.set(-1.5*h,0,-.35*h);nora.p.aR.rotation.set(-1.5*h,0,.35*h);nora.p.body.rotation.x=-.1*h};

// ==== PART 4: the town photo
const cG=grp(),cs1=cIM(new RB(1.15,.9,.42,2,.1),wm()),cs2=cIM(new T.BoxGeometry(.5,.12,.12),mat(0x2b1a14)),cs3=cIM(new T.BoxGeometry(.14,.92,.45),mat(0xffe9b0));cG.add(cs1,cs2,cs3);
for(let i=0;i<NC;i++)cs1.setColorAt(i,new T.Color([0xe2542e,0x2f8fd8,0x8a4fd0,0x18a06a,0xc23a6a][i%5]));
const cases=f=>{cG.visible=true;for(let i=0;i<NC;i++){const o=f(i,RS[i]);[[cs1,0,.45],[cs2,0,.98],[cs3,.32,.45]].forEach(([M,x,y])=>{if(!o)_m.makeScale(0,0,0);else _m.makeRotationY(o.ry||0).setPosition(o.x,o.y||0,o.z).multiply(_t.makeTranslation(x,y,0));M.setMatrixAt(i,_m)})}[cs1,cs2,cs3].forEach(m=>m.instanceMatrix.needsUpdate=true)};
const mkCase=c=>{const g=new T.Group(),a=box(1.15,.9,.42,c,.1),h=box(.5,.12,.12,0x2b1a14,.03),s=box(.14,.92,.45,0xffe9b0,0);a.position.y=.45;h.position.y=.98;s.position.set(.32,.45,0);g.add(a,h,s);S.add(g);return g};
const kB=mkCase(0xe2542e),kO=mkCase(0x2f8fd8),kD=mkCase(0x8a4fd0);kD.scale.setScalar(.8);
const mkHat=()=>{const g=new T.Group(),c=box(1.36,.62,1.32,0xffbe0a,.12),b=box(1.85,.12,1.85,0xffbe0a,.05),r=box(1.4,.34,1.36,0xff2f92,.05);r.position.y=-.1;b.position.y=-.3;const p=new T.Mesh(new T.PlaneGeometry(1.24,.34),new T.MeshBasicMaterial({map:ctex(640,176,(g,w,h)=>{g.fillStyle='#ff2f92';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='900 150px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText('NORA',w/2,h/2+8)}),polygonOffset:true,polygonOffsetFactor:-2}));p.position.set(0,-.1,.69);g.add(c,b,r,p);return g};
const hatW=mkHat();S.add(hatW);const hatN=mkHat();hatN.position.set(0,1.5,0);hatN.visible=false;nora.p.head.add(hatN);
// the empty spot
const GP=V(0,0,-2.6);const spot=new T.Mesh(new T.PlaneGeometry(3.4,3.4),new T.MeshBasicMaterial({transparent:true,polygonOffset:true,polygonOffsetFactor:-2,map:ctex(512,512,g=>{g.strokeStyle='#ff2f92';g.lineWidth=30;g.setLineDash([64,40]);g.beginPath();g.arc(256,256,222,0,7);g.stroke();g.fillStyle='#ff2f92';g.font='900 190px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText('100',256,272)})}));spot.rotation.x=-Math.PI/2;spot.position.set(0,.03,GP.z);S.add(spot);
// moustache drawn with a marker, k 0..1
const mouC=document.createElement('canvas');mouC.width=512;mouC.height=256;const mouT=new T.CanvasTexture(mouC);mouT.colorSpace=T.SRGBColorSpace;const mou=new T.Mesh(new T.PlaneGeometry(1.1,.55),new T.MeshBasicMaterial({map:mouT,transparent:true,fog:false,polygonOffset:true,polygonOffsetFactor:-4}));mou.position.set(0,.4,.585);bak.p.head.add(mou);let mouK=-1;
const mouP=s=>[...Array(41)].map((_,i)=>{const q=i/40,a=q*6.6;return q<.6?[256+s*(8+q/.6*150),104+Math.sin(q/.6*2.6)*46]:[256+s*(158+Math.sin((q-.6)/.4*4.4)*36),127-(1-Math.cos((q-.6)/.4*4.4))*34]});
const mous=k=>{mou.visible=k>0;if(k==mouK)return;mouK=k;const g=mouC.getContext('2d');g.clearRect(0,0,512,256);g.strokeStyle='#ff2f92';g.lineCap=g.lineJoin='round';[-1,1].forEach((s,j)=>{const n=Math.round(41*cl(k*2-j)),P=mouP(s);for(let i=1;i<n;i++){g.lineWidth=46-30*(i/40);g.beginPath();g.moveTo(...P[i-1]);g.lineTo(...P[i]);g.stroke()}});mouT.needsUpdate=true};
const pen=new T.Group();{const a=box(.18,.7,.18,0xffffff,.04),b=box(.19,.25,.19,0xff2f92,.03),c=box(.08,.16,.08,0xff2f92,0);b.position.y=-.35;c.position.y=-.52;pen.add(a,b,c)}pen.position.set(0,-1.45,.05);nora.p.aR.add(pen);
// the moon's camera
const kam=new T.Group();{const st=new T.MeshStandardMaterial({color:0xe6e9f2,metalness:.3,roughness:.35});const A=(m,x,y,z)=>{m.position.set(x,y,z);kam.add(m)};A(box(8,5,3,0x7a2f2a,.5),0,0,0);A(box(8.2,1.3,3.2,st,.3),0,2.3,0);const cy=(r,h,m,x,y,z)=>{const c=new T.Mesh(new T.CylinderGeometry(r,r,h,32),m);c.rotation.x=Math.PI/2;A(c,x,y,z)};cy(2.1,1.4,st,0,-.3,1.9);cy(1.8,1.2,mat(0x1b1f33),0,-.3,2.5);cy(1.35,.1,new T.MeshBasicMaterial({color:0x2f5fd0}),0,-.3,3.1);cy(.45,.1,new T.MeshBasicMaterial({color:0xbfe4ff}),-.5,.3,3.17);cy(1.5,.5,st,3,4,.6);cy(1.2,.1,new T.MeshBasicMaterial({color:0xfff6c8}),3,4,.9);A(box(.4,1.6,.4,st,.05),3,3,0);A(box(1.1,.5,1.1,0xff4a3d,.1),-2.6,3.1,0);const gl=mat(0xffffff,{emissive:0x556677});for(const s of[-1,1]){A(box(1.8,2.3,2.4,gl,.7),s*4.3,-.6,.7);for(let i=0;i<3;i++)A(box(1.2,.6,.7,gl,.28),s*3.6,-1.3+i*.75,1.9)}}
mn.add(kam);const fg=glow(0xffffff,30,0);S.add(fg);
// real shadow of the moon on the street
const cst=new T.Mesh(new T.SphereGeometry(10,24,16),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));cst.castShadow=true;S.add(cst);
const birds=[0,1,2].map(i=>{const g=new T.Group(),a=box(.5,.4,.9,0xffffff,.1),w=[-1,1].map(s=>{const b=box(1,.1,.5,0xffffff,.03);b.position.set(s*.65,.2,0);b.rotation.z=s*.4;return b}),k=box(.14,.12,.25,0xff7a1a,0);k.position.z=.55;g.add(a,...w,k);g.scale.setScalar(.8);S.add(g);return g});
const trs=[...Array(12)].map((_,i)=>{const q=tree(1.6+rnd(i));q.position.set((rnd(i+5)-.5)*70,0,22+rnd(i+9)*24);S.add(q);return q});
// the print
const pc=document.createElement('canvas');pc.width=pc.height=1000;const pt=new T.CanvasTexture(pc);pt.colorSpace=T.SRGBColorSpace;const prt=new T.Group();{const a=box(7,8.2,.16,0xffffff,.06),b=new T.Mesh(new T.PlaneGeometry(6.3,6.3),new T.MeshBasicMaterial({map:pt,fog:false}));b.position.set(0,.5,.09);prt.add(a,b)}S.add(prt);
X.push(cG,kB,kO,kD,hatW,spot,fg,cst,prt,...birds,...trs);
const frz=i=>({arm:-2.7+rnd(i+5)*1.6,leg:(rnd(i+7)-.3)*1.5,y:.15+rnd(i+2)*1.5,ry:(rnd(i+9)-.5)*.8});
const exC=(i,p)=>p.z<-34||p.z>-1.2||(Math.abs(p.x)<3.3&&p.z>-5.2);
const sun4=()=>{nite(1);trs.forEach(q=>q.visible=true)};
// the frozen town; everything stays exactly in place from shot to shot
const F4=(t,ex=exC)=>{s3(nora,bak,old,dog,ball,tw,hatW,spot,kB,kO,kD,...birds);hatN.visible=false;pen.visible=false;kam.visible=false;mous(1);fg.material.opacity=0;sun4();
 crowd('smile',(i,p)=>ex(i,p)?null:frz(i));cases((i,p)=>ex(i,p)?null:{x:p.x+.75,z:p.z-.75,ry:(rnd(i)-.5)*.6});
 bak.position.set(1.75,.5,.4);bak.rotation.y=-.35;bak.pose('jump');bak.face('smile');kB.position.set(2.75,0,-.5);kB.rotation.y=-.2;
 old.position.set(2.3,.6,-3.4);old.rotation.y=-.2;old.pose('jump');old.face('smile');cane.visible=false;kO.position.set(3.1,0,-4.3);kO.rotation.y=.2;
 dog.position.set(-1.9,1.55,.9);dog.rotation.set(-.3,.35,0);dogJump(.8,1.03);ball.position.set(-1.1,5.1,1.9);kD.position.set(-2.9,0,-.6);kD.rotation.y=.3;
 hatW.position.set(GP.x,3.5,GP.z);hatW.rotation.set(0,0,.07);
 birds.forEach((b,i)=>{b.position.set([-3.2,2.6,.4][i],[7.4,8.2,9.6][i],[-4,-6,-9][i]);b.rotation.set(-.1,.6+i*.3,0)});
 nora.pose('idle',t)};
const walk=(x,z,ry,t,w=11)=>{nora.position.set(x,0,z);nora.rotation.y=ry;nora.pose('run',t*w);nora.p.body.rotation.x=.06};
const moonAt=(x,y,z,f='smile',ky=-4.2)=>{mn.visible=true;mb.visible=ncap.visible=kam.visible=true;ql.visible=qu.visible=false;mg.visible=true;mg.scale.setScalar(30);mf.material.map=MF[f];mb.rotation.z=0;mn.position.set(x,y,z);mn.scale.setScalar(1);mn.lookAt(0,2,-8);ncap.rotation.set(-.12,0,-.2);kam.position.set(0,ky,8.4);kam.rotation.set(0,0,0)};
const final=()=>{hatW.visible=false;hatN.visible=true;nora.position.set(GP.x,.75,GP.z);nora.rotation.y=0;nora.pose('jump');nora.p.aL.rotation.set(-2.8,0,-.4);nora.p.aR.rotation.set(-2.8,0,.4);nora.face('smile')};
let snapped=false;const snap=()=>{if(snapped)return;snapped=true;F4(0);final();spot.visible=false;look(V(0,8.6,15.5),V(0,2.9,-4),44);R.render(S,cam);const q=pc.getContext('2d');q.drawImage(R.domElement,0,(H-W)/2+20,W,W,0,0,1000,1000);pt.needsUpdate=true};
const VF=()=>V(0,19,24);
const CLK=B[7].a.jump+.42;
const SC=[
(t,u,A)=>{const s=0,b=A.froze-.1,c=1.95;F4(t);mous(0);
 if(t<b){const k=ph(s,b,t);look(V(lerp(.7,.1,k),lerp(3,2.7,k),lerp(10.6,9.4,k)),V(0,3.7,-1),56,lerp(.05,.01,k));walk(lerp(-.5,.15,k),lerp(-.6,3.2,k),.12,t,12);nora.face(t%.7<.35?'left':'right')}
 else if(t<c){const k=ph(b,c,t);look(V(lerp(3.3,3,k),3.6,lerp(2.9,2.4,k)),V(1.7,3.45,-3.3),50,-.05);bak.visible=kB.visible=false;nora.position.set(1,0,-2.6);nora.rotation.y=2.1;nora.pose('idle',t);nora.p.aL.rotation.set(-2.45,0,.45*Math.sin(t*26));nora.face('scared');FX.flash=cutf(t,b)}
 else{const k=ph(c,B[1].s,t);look(V(lerp(2.5,-1.5,k),lerp(9,8,k),lerp(10.5,9.5,k)),V(0,2.2,-5),54,.03);nora.position.set(0,0,1.2);nora.rotation.y=-1.2+k*3;nora.pose('idle',t);nora.p.aL.rotation.set(0,0,-1.1*ss(.3,.6,k));nora.p.aR.rotation.set(0,0,1.1*ss(.3,.6,k));nora.face('scared');FX.flash=cutf(t,c)}},
(t,u,A)=>{const s=B[1].s,b=A.so-.08;F4(t);
 if(t<b){const k=ph(s,b,t),q=t-A.poke-.1,pk=q>0?Math.max(0,Math.sin(q*13))*(q<1.45?1:0):0;look(V(lerp(.3,.9,k),3.1,lerp(8.3,7.5,k)),V(.75,3.35,.6),50,-.04);mous(0);nora.position.set(-.55,0,1.5);nora.rotation.y=1.25;nora.pose('idle',t);nora.p.aR.rotation.x=-1.55;nora.p.aR.position.z=.28*pk;nora.face(t>A.nothing?'left':'idle');bak.rotation.z=-.09*Math.sin(Math.max(0,q)*13-.6)*(q>.1?1:0)*Math.exp(-Math.max(0,q-1.1)*4);FX.flash=cutf(t,s)}
 else{const k=ph(b,B[2].s,t),d=ph(A.draw-.05,A.moustache+.25,t);look(V(lerp(.5,.65,k),3.4,lerp(6.5,5.9,k)),V(.72,3.3,.9),50,.04);mous(d);nora.p.aR.position.z=0;nora.position.set(-.2,0,1.75);nora.rotation.y=1.2;nora.pose('idle',t);const on=d>0&&d<1;nora.p.aR.rotation.set(-2.04+(on?.1*Math.sin(t*24):0)+(d>=1?.9*ss(0,.15,t-A.moustache-.25):0),0,(on?.1*Math.cos(t*19):0));pen.visible=true;nora.face('smile');FX.flash=cutf(t,b)}},
(t,u,A)=>{const s=B[2].s,b=A.still-.1;F4(t);nora.p.aR.position.z=0;
 if(t<b){const k=ph(s,b,t),w=Math.sin(t*34)*.16;look(V(lerp(-2.6,-1.8,k),2.5,lerp(9.2,8.2,k)),V(-2.1,3.4,.6),52,.05);nora.position.set(-3.55,0,1.1);nora.rotation.y=1.25;nora.pose('idle',t);nora.p.aL.rotation.set(-2.0+w,0,.1);nora.p.aR.rotation.set(-2.0-w,0,-.1);nora.face('smile');dog.rotation.z=.015*Math.sin(t*34);FX.flash=cutf(t,s)}
 else{const k=ph(b,B[3].s,t);look(V(lerp(-2,-2.5,k),3.3,lerp(7.9,7.3,k)),V(-2.5,3.6,.8),52,-.05);nora.position.set(-3.6,0,.6);nora.rotation.y=.8;nora.pose('idle',t);nora.p.aL.rotation.set(-.4,0,-.9);nora.p.aR.rotation.set(-.4,0,.9);nora.face(t>A.nothing?'scared':'right');dog.rotation.y=.35+k*k*0+5.2*eo(k)*1;FX.flash=cutf(t,b)}},
(t,u,A)=>{const s=B[3].s,b=A.and-.08;F4(t);
 if(t<b){const k=ph(s,b,t),w=ph(s,A.spot,t);look(V(lerp(.5,.1,k),lerp(7.2,6.6,k),lerp(5.2,4,k)),V(0,1.9,-3.2),56,.03);dog.visible=ball.visible=bak.visible=kB.visible=false;w<1?walk(lerp(-.9,-1.0,w),lerp(2.2,-.3,w),Math.PI-.35,t):(nora.position.set(-1.0,0,-.3),nora.rotation.y=Math.PI-.35,nora.pose('idle',t));spot.material.opacity=.75+.25*Math.sin(t*12);FX.flash=cutf(t,s)}
 else{const k=ph(b,B[4].s,t);spot.material.opacity=1;bak.visible=dog.visible=ball.visible=false;look(V(lerp(.7,-.1,ss(0,1,k)),lerp(3.4,3.5,k),lerp(2.8,1.4,ss(0,1,k))),V(-.3,3.3,-2.6),50,lerp(-.05,.02,k));nora.position.set(-1.25,0,-3.3);nora.rotation.y=.95;nora.pose('idle',t);nora.face(t>A.name?'scared':'right');hatW.rotation.y=-.1;FX.flash=cutf(t,b)}},
(t,u,A)=>{const s=B[4].s,b=A.us+.28;F4(t);hatW.visible=true;const d=V(-20,24,20).normalize();
 if(t<b){const k=ph(s,b,t);look(V(lerp(-2,2,k),lerp(13,12,k),lerp(14,12.5,k)),V(0,1,-6),54,.02);nora.position.set(0,0,2.2);nora.rotation.y=.1;nora.pose('idle',t);nora.face(t>A.big?'left':'idle');cst.visible=true;const sx=lerp(26,2,ss(0,1,k));cst.position.set(sx,0,-4).addScaledVector(d,24);FX.flash=cutf(t,s);FX.shake=.05}
 else{const k=ph(b,B[5].s,t);dkn(.55);look(V(lerp(-.2,.1,k),lerp(4.9,5.3,k),lerp(7.8,7,k)),V(0,3.05,2),48,-.05);nora.position.set(0,0,2);nora.rotation.y=.1;nora.pose('idle',t);const h=ss(b,A.up+.1,t);nora.p.head.rotation.x=-.42*h;nora.p.aL.rotation.set(-.3*h,0,-.35*h);nora.p.aR.rotation.set(-.3*h,0,.35*h);nora.face(h>.4?'scared':'idle');FX.flash=cutf(t,b)}},
(t,u,A)=>{const s=B[5].s,b=A.and-.06;F4(t);dkn(.3);
 if(t<b){const k=ph(s,b,t);look(V(lerp(1,.3,k),lerp(2.2,2.5,k),lerp(-9.5,-8.6,k)),V(0,lerp(9,11.5,k),24),66,lerp(.04,0,k));moonAt(0,lerp(33,20,eo(k*1.3)),25,'smile',-4.2);kam.visible=false;nora.position.set(0,0,-3.9);nora.rotation.y=Math.PI*0;nora.pose('idle',t);nora.p.head.rotation.x=-.35;nora.p.aL.rotation.set(-.3,0,-.9);nora.p.aR.rotation.set(-.3,0,.9);hatW.visible=false;bak.visible=dog.visible=old.visible=false;FX.flash=cutf(t,s);FX.shake=.12*(1-k)}
 else{const k=ph(b,B[6].s,t),r=eo((t-A.holding+.1)/.3);look(V(lerp(3,1.2,k),lerp(11,12,k),lerp(2,4,k)),V(0,18.3,25),62,-.04);moonAt(0,20.5,25,'smile',lerp(-13,-4.4,r));kam.rotation.z=.25*(1-r)+.03*Math.sin(t*7);if(t>A.camera){fg.visible=true;fg.position.set(0,0,0);const v=V(-.5,-4.1,11.8);mn.updateMatrixWorld();fg.position.copy(mn.localToWorld(v));const q=t-A.camera;fg.material.opacity=Math.max(0,1-q*2.4);fg.scale.setScalar(4+q*16)}FX.flash=cutf(t,b)}},
(t,u,A)=>{const s=B[6].s,b=A.but-.06,c=A.me-.08;F4(t);
 if(t<b){const k=ph(s,b,t);look(VF().add(V(Math.sin(t*1.7)*.4,Math.sin(t*2.3)*.3,0)),V(0,2.2,lerp(-7,-5,k)),lerp(38,33,ss(0,1,k)),.015*Math.sin(t*2));nora.position.set(-.1,0,1.6);nora.rotation.y=.1;nora.pose('idle',t);nora.face('scared');nora.p.aR.rotation.set(-2.7,0,.5*Math.sin(t*14));FX.flash=cutf(t,s)}
 else if(t<c){const k=ph(b,c,t);look(VF().add(V(Math.sin(t*1.7)*.3,0,0)),V(0,2.1,-3.2),lerp(22,16,ss(0,.35,k)),-.02);nora.position.set(-1.75,0,-.9);nora.rotation.y=1.9;nora.pose('idle',t);nora.face('scared');dog.visible=kD.visible=ball.visible=bak.visible=kB.visible=false;FX.flash=cutf(t,b,.5)}
 else{const k=ph(c,B[7].s,t);look(V(lerp(-.5,-.3,k),3.2,lerp(4.6,4.2,k)),V(-.55,3.2,-.6),48,.04);nora.position.set(-.5,0,-.5);nora.rotation.y=.05;nora.pose('idle',t);nora.p.aR.rotation.set(-1.15,0,-1.0);nora.p.aL.rotation.set(-1.15,0,1.0);nora.face('scared');hatW.visible=bak.visible=dog.visible=false;FX.flash=cutf(t,c)}},
(t,u,A)=>{const s=B[7].s,b=A.and-.05;F4(t);
 if(t<b){const k=ph(s,b,t),g=ss(A.grab-.1,A.grab+.1,t),h=ss(A.the,A.hat+.12,t);bak.visible=kB.visible=false;look(V(lerp(1.1,.5,k),3.2,lerp(4.4,3.6,k)),V(-.35,3.35,-2.4),54,-.04);nora.position.set(-.55,0,-2.2);nora.rotation.y=lerp(.7,.1,h);nora.pose('idle',t);nora.p.aR.rotation.set(-2.6*g,0,.15);nora.p.aL.rotation.set(-2.6*g,0,-.15);nora.face('run');if(h>0)hatW.position.lerp(V(-.55,lerp(4.4,3.86,h),-2.2),h),hatW.rotation.z=.07*(1-h);if(h>=1){hatW.visible=false;hatN.visible=true;nora.face('smile')}FX.flash=cutf(t,s)}
 else{const k=ph(b,CLK,t),q=t-CLK;look(V(lerp(-.8,0,ss(0,1,k)),lerp(3.4,4.2,k),lerp(7.2,8.6,ss(0,1,k))+Math.max(0,q)*.5),V(0,3.1,-3),54,lerp(.05,0,k));final();const j=ph(A.jump-.12,CLK,t);if(j<=0){nora.position.y=0;nora.pose('idle',t);nora.p.body.position.y=-.25*ss(b,A.jump-.12,t);nora.p.lL.rotation.x=-.3;nora.p.aL.rotation.x=nora.p.aR.rotation.x=.7}else nora.position.y=.95*eo(j);hatN.position.y=1.5+.25*Math.max(0,j);FX.flash=q>0?Math.exp(-q*6.5):cutf(t,b);FX.shake=q>0?.12*Math.exp(-q*6):0}},
(t,u,A)=>{const s=B[8].s,b=A.but-.06,c=A.they-.06,d=A.everybody-.08;snap();hatN.position.y=1.5;
 if(t<b){F4(t,(i,p)=>p.z<-34||p.z>-4.6);hatW.visible=spot.visible=false;birds.forEach((q,i)=>{q.position.x+=(t-s)*4;q.rotation.y=1.4});hatN.visible=true;prt.visible=true;const k=ph(s,b,t),q=t-s,y=lerp(13,5.7,eo(q/.35))+bump(q-.35,.25);look(V(lerp(.5,0,k),4,lerp(11.6,10.2,k)),V(0,4.7,-1),58,.02);prt.position.set(0,y,-1.5);prt.rotation.set(0,0,.03);prt.scale.setScalar(.72);dog.visible=ball.visible=kD.visible=kB.visible=kO.visible=false;
  const hh=i=>Math.abs(Math.sin(t*9+i*1.7))*.5;crowd('smile',(i,p)=>p.z<-34||p.z>-4.6?null:{arm:-2.7,y:hh(i)});nora.position.set(-1.75,hh(0)*.5,1.2);nora.rotation.y=.3;nora.pose('hold');nora.p.aL.rotation.z=-.3;nora.face('smile');bak.position.set(1.75,0,1.2);bak.rotation.y=-.3;bak.pose('idle',t);bak.p.aL.rotation.set(-2.2,0,.5);bak.p.aR.rotation.set(-2.2,0,-.5);bak.face('scared');old.visible=false;FX.flash=cutf(t,s,.5)}
 else if(t<c){F4(t);look(V(0,4,10),V(0,4,0),50);FX.flash=0}
 else{const st=(i,p)=>p.z<-34||p.z>-.9||(Math.abs(p.x)<3.3&&p.z>-3.4);F4(t,st);hatW.visible=spot.visible=ball.visible=false;hatN.visible=true;const up=i=>.95*eo((t-c-rnd(i)*.4)/.2)+bump(t-c-rnd(i)*.4-.2,.12);
  crowd('smile',(i,p)=>st(i,p)?null:{ry:0,y:0,arm:-.45-.55*cl(up(i))});cases((i,p)=>st(i,p)?null:{x:p.x,z:p.z+1.05*p.s,y:up(i),ry:0});
  const P=(C,x,z,K)=>{C.position.set(x,0,z);C.rotation.y=0;C.pose('idle',t);C.face('smile');C.p.aL.rotation.x=C.p.aR.rotation.x=-.45-.55*cl(up(x+5));K.position.set(x,up(x+5),z+1.05);K.rotation.y=0;K.visible=true};P(bak,2.5,.2,kB);P(old,-2.9,.2,kO);dog.position.set(-1.5,0,.9);dog.rotation.set(0,.3,0);dogJump(0,t);kD.position.set(-1.05,0,2.0);kD.rotation.y=.2;
  birds.forEach(q=>q.visible=false);nora.position.set(0,0,1.4);nora.pose('idle',t);
  if(t<d){const k=ph(c,d,t);nora.visible=false;look(V(lerp(-3.2,3.2,ss(0,1,k)),lerp(1.9,2.4,k),lerp(8,7.2,k)),V(lerp(-1,1,k),2.3,-2),54,lerp(.04,-.02,k));FX.flash=cutf(t,c)}
  else{const e=ss(d,d+.5,t),k=ph(d,TL.T,t);look(V(lerp(.4,0,k),lerp(3,3.5,k),lerp(7.2,11.2,ss(0,.75,k))),V(0,3.3,0),54,lerp(-.03,0,k));const L=t<A.except-.05?'left':t<A.me?'right':'scared';nora.face(L);nora.p.head.rotation.y=L=='left'?-.5:L=='right'?.5:0;const o=ss(A.me-.05,A.me+.15,t);nora.p.aL.rotation.set(-.5*o,0,-.9*o);nora.p.aR.rotation.set(-.5*o,0,.9*o);FX.flash=cutf(t,d)}}}
];
// ---- overlay
const plate=(s,y,z,a=1,bg='#ff2f92',fs=56)=>{g.save();g.globalAlpha=a;g.translate(W/2-20,y);g.scale(z,z);g.rotate(-.03);g.font=`900 ${fs}px Mont`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(s).width+80;g.fillStyle=bg;g.beginPath();g.roundRect(-w/2,-54,w,108,22);g.fill();g.fillStyle='#fff';g.fillText(s,0,4);g.restore()};
const word=(s,x,y,r,z,a,fs=170,col='#fff')=>{g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(r);g.scale(z,z);g.font=`900 ${fs}px Mont`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=fs*.2;g.strokeStyle='#120a22';g.strokeText(s,0,0);g.fillStyle=col;g.fillText(s,0,0);g.restore()};

const proj=p=>{const v=p.clone().project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]};
const finder=(t,z)=>{g.save();g.strokeStyle='#fff';g.lineWidth=9;const x0=70,x1=1010,y0=330,y1=1640,l=110;[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]].forEach(([x,y,a,b])=>{g.beginPath();g.moveTo(x+a*l,y);g.lineTo(x,y);g.lineTo(x,y+b*l);g.stroke()});g.globalAlpha=.35;g.lineWidth=3;for(const q of[1/3,2/3]){g.beginPath();g.moveTo(lerp(x0,x1,q),y0);g.lineTo(lerp(x0,x1,q),y1);g.moveTo(x0,lerp(y0,y1,q));g.lineTo(x1,lerp(y0,y1,q));g.stroke()}g.restore()};
const rbox=(x,y,w,h,c,lw=10)=>{g.save();g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,24);g.stroke();g.restore()};
function hud(t,i){const A=B[i].a;let L='FROZEN',n='99/100',col='#1f8fd0',tx='#fff',chg=-9;
 if(i==6||i==7){L='PHOTO';col='#ff2f92';chg=B[6].s;if(t>=CLK){n='100/100';chg=CLK}}
 if(i==8){if(t<A.they-.06){L='PHOTO';n='100/100';col='#5fe07a';tx='#123a1c';chg=B[8].s}else{L='SUITCASES';n='99/100';col='#ff7a1a';chg=A.they-.06}}
 if(i==0)plate("WHY CAN'T THEY MOVE?",372,1+.03*Math.sin(t*10),1,'#ff2f92',62);
 if(i==0&&t>A.froze-.1&&t<1.95)word('hello?',300,560,-.1,.6+.4*eo((t-A.froze+.1)/.15),1,120);
 if(i==1&&t<A.so-.08&&t>A.poke){const q=Math.floor((t-A.poke-.1)*13/6.283);if(q>=0&&q<3)word('poke',430+q*90,620-q*50,(-.1+q*.1),.8+.1*q,1,110)}
 if(i==2&&t<A.still-.1)word('tickle tickle',W/2,600,.05*Math.sin(t*22),.9,1,110);
 if(i==2&&t>A.nothing)word('...',760,560,0,1,1,170);
 if(i==6&&t<A.me-.08){finder(t);const z=t>A.but-.06;const[x,y]=proj(V(0,z?2.4:2.1,GP.z));if(z){const e=eo((t-A.but+.06)/.25);if(Math.floor(t*5)%2||t<A.one)rbox(x,y,lerp(700,330,e),lerp(900,470,e),'#ff2f92',14);word('?',x,y-330,0,.7+.3*e,e,200,'#ffe03a')}else{for(let j=0;j<22;j++){const p=RS[j+8],f=frz(j+8);if(exC(j+8,p))continue;if(t-B[6].s<j*.035)continue;const[a,b]=proj(V(p.x,f.y+2.9*p.s,p.z));if(a>90&&a<990&&b>340)rbox(a,b,84,84,'#8dff5a',9)}}}
 if(i==7&&t>CLK-.02)word('CLICK!',W/2,520,-.06,.7+.4*eo((t-CLK)/.1),1,220,'#ffe03a');
 if(i==8&&t>=A.but-.06&&t<A.they-.06){const b=A.but-.06,k=ph(b,A.they-.06,t),z=lerp(1.05,2,ss(.1,.6,k));g.save();g.fillStyle='#ffd9ea';g.fillRect(0,0,W,H);g.translate(W/2,830);g.rotate(-.02);g.scale(z,z);const px=ss(.1,.6,k)*225,py=-ss(.1,.6,k)*190;g.translate(px,py);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=40;g.fillRect(-490,-490,980,1120);g.shadowBlur=0;g.drawImage(pc,-450,-450,900,900);
  CIR.forEach(([x,y],j)=>{const e=ph(A.behind-.1+j*.13,A.behind+.12+j*.13,t);if(e<=0)return;g.strokeStyle='#ff2f92';g.lineWidth=9;g.lineCap='round';g.beginPath();g.ellipse(x,y,62,52,.2,-1,-1+6.6*e);g.stroke()});g.restore();g.fillStyle=`rgba(255,255,255,${.5*(1-ph(b,b+.16,t))})`;g.fillRect(0,0,W,H)}
 if(i==8&&t>A.me+.15)plate('WHERE ARE THEY GOING?',372,.7+.3*eo((t-A.me-.15)/.2),1,'#ff7a1a',60);
 g.save();const p=1+.25*(1-eo((t-chg)/.35));g.translate(W/2,224);g.scale(p,p);g.font='900 46px Mont';const w1=g.measureText(L).width;g.font='900 84px Mont';const w2=g.measureText(n).width,w=w1+w2+96;g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2-10,-68,w+20,136,68);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-58,w,116,58);g.fill();g.fillStyle=tx;g.textBaseline='middle';g.textAlign='left';g.font='900 46px Mont';g.fillText(L,-w/2+36,4);g.font='900 84px Mont';g.fillText(n,-w/2+60+w1,6);g.restore()}
const CIR=[[-316,362],[-405,285],[-350,178],[-322,82]];
