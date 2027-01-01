// ---- Pick a Door: cast
const FC=['smile','run','idle','scared','left','right'];
const numT=(s,bg,fg)=>ctex(256,256,g=>{g.fillStyle=bg;g.fillRect(0,0,256,256);g.strokeStyle=fg;g.lineWidth=14;g.strokeRect(12,12,232,232);g.fillStyle=fg;g.font='900 190px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,138)});
const plate=(c,n)=>{const b=box(1.14,1.14,.1,0xffffff,.05);b.position.set(0,1.82,-.73);const p=new T.Mesh(new T.PlaneGeometry(1.06,1.06),new T.MeshLambertMaterial({map:numT(n,'#ffffff','#1b1420'),emissive:0x333333}));p.rotation.y=Math.PI;p.position.set(0,1.82,-.79);c.p.body.add(b,p)};
const jack=avatar({skin:0xe8b088,shirt:0x2fbf4a,pants:0x23305e,shoe:0xffffff,hair:0x5a3418,acc:0xf2f2f2,faces:FC});
const p1=avatar({skin:0x8a5a3a,shirt:0xffffff,pants:0xff7a2a,shoe:0xff7a2a,hair:0x1b1420,acc:0xff7a2a,faces:FC});for(const x of[-.5,.5]){const b=box(.5,.5,.5,0x1b1420,.2);b.position.set(x,1.55,-.1);p1.p.head.add(b)}
const p3=avatar({skin:0xf2d0b0,shirt:0x7a4be0,pants:0x2b2340,shoe:0xffd23c,hair:0xff8a2a,acc:0x7a4be0,faces:FC});{const b=box(1.3,.25,.2,0xffffff,.05);b.position.set(0,.95,.58);p3.p.head.add(b)}
plate(jack,'2');plate(p1,'1');plate(p3,'3');S.add(jack,p1,p3);
// ---- interiors
const blackT=ctex(8,8,g=>{g.fillStyle='#07040f';g.fillRect(0,0,8,8)});
// ---- a living door
const DW=3.9,DH=8.4;
function mkDoor(c,n,inner){const g=new T.Group(),b=new T.Group();g.add(b);const dk=new T.Color(c).multiplyScalar(.62).getHex();
 for(const s of[-1,1]){const p=box(.5,DH,1,dk,.1);p.position.set(s*(DW/2-.25),DH/2,0);b.add(p)}const l=box(DW+.5,.8,1.2,dk,.14);l.position.y=DH;b.add(l);const bk=box(DW-.9,DH-.3,.2,0x1b1420,0);bk.position.set(0,DH/2,-.4);b.add(bk);
 const ins=new T.Mesh(new T.PlaneGeometry(DW-.95,DH-.4),new T.MeshBasicMaterial({map:inner,fog:false}));ins.position.set(0,DH/2,-.28);b.add(ins);
 const lf=new T.Group();lf.position.set(-(DW-1)/2,0,.25);b.add(lf);const m=box(DW-1.02,DH-.45,.3,c,.06);m.position.set((DW-1)/2,DH/2-.05,0);lf.add(m);
 for(const[y,h]of[[2,2.5],[5.6,3.3]]){const q=box(2.2,h,.14,dk,.05),r=box(1.95,h-.25,.14,c,.04);q.position.set((DW-1)/2,y,.14);r.position.set((DW-1)/2,y,.18);lf.add(q,r)}
 const nt=new T.Mesh(new T.PlaneGeometry(1.9,1.9),new T.MeshBasicMaterial({map:ctex(256,256,g=>{g.fillStyle='#fff';g.font='900 240px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,140)}),transparent:true}));nt.position.set((DW-1)/2,5.7,.27);lf.add(nt);
 const kn=new T.Mesh(new T.SphereGeometry(.24,16,12),mat(0xffd76a,{emissive:0x553300}));kn.position.set(DW-1.4,3.55,.42);lf.add(kn);const sl=box(1.1,.26,.1,0xffd76a,.04);sl.position.set((DW-1)/2,3.55,.2);lf.add(sl);
 const ey=[-1,1].map(s=>{const e=new T.Group(),w=new T.Mesh(new T.SphereGeometry(.78,20,16),mat(0xffffff,{emissive:0x444444})),p=new T.Mesh(new T.SphereGeometry(.36,16,12),new T.MeshBasicMaterial({color:0x1b1420}));w.castShadow=true;e.add(w,p);e.p=p;e.position.set(s*.86,DH+.75,.35);b.add(e);return e});
 const limb=(x,y,w,h,foot)=>{const p=new T.Group();p.position.set(x,y,0);const u=box(w,h,w,dk,.08);u.position.y=-h/2;const f=foot?box(.95,.5,1.5,0xffffff,.14):box(.8,.8,.8,0xffffff,.22);f.position.set(0,-h-(foot?.0:.2),foot?.25:0);p.add(u,f);b.add(p);return p};
 const LL=limb(-1,.1,.5,2,1),LR=limb(1,.1,.5,2,1),AL=limb(-DW/2-.35,4.6,.4,2.5),AR=limb(DW/2+.35,4.6,.4,2.5);
 const cd=box(2.3,2.3,.14,0xffffff,.06);const ct=new T.Mesh(new T.PlaneGeometry(2.1,2.1),new T.MeshBasicMaterial({map:numT({1:'1',2:'3',3:'2'}[n],'#ffffff','#e0244a')}));ct.position.z=.09;cd.add(ct);cd.position.y=4.2;cd.scale.setScalar(1.15);const pc=new T.Group(),sk_=box(.2,3.6,.2,0x8a5a34,.04);sk_.position.y=1.4;pc.add(sk_,cd);pc.position.set(DW/2+.3,6.9,.5);pc.rotation.z=.28;b.add(pc);
 g.set=(o)=>{const up=o.up||0;g.visible=true;g.position.set(o.x||0,(o.y||0),o.z||0);g.rotation.set(0,o.ry||0,0);b.position.y=up*2.2;b.rotation.set(o.rx||0,0,o.rz||0);b.scale.set(o.sx||1,o.sy||1,1);
  lf.rotation.y=-(o.open||0);LL.visible=LR.visible=up>.05;LL.scale.y=LR.scale.y=Math.max(.05,up);LL.rotation.x=(o.w||0);LR.rotation.x=-(o.w||0);const e=o.eye||0;ey.forEach((k,i)=>{k.visible=e>.02;k.scale.set(1,Math.max(.03,e),1);k.p.position.set((o.px||0)*.42,(o.py||0)*.42,Math.sqrt(1-.18*Math.min(2,(o.px||0)**2+(o.py||0)**2))*.56)});
  const ar=o.arm!==undefined;AL.visible=AR.visible=ar;if(ar){AL.rotation.set(o.ax||0,0,-o.arm);AR.rotation.set(o.ax2??(o.ax||0),0,o.arm2??o.arm)}pc.visible=!!o.card;pc.scale.setScalar(Math.max(.01,o.card||0))};
 S.add(g);return g}
const TD=mkDoor(0xff5fc8,"?",blackT);
// ---- checkerboard in the sky
const fa=grp();
const st=grp(),TS=2.4,NX=13,NZ=17,fl=new T.InstancedMesh(new T.BoxGeometry(TS*.985,1,TS*.985),mat(0xffffff),NX*NZ);fl.frustumCulled=false;fl.castShadow=fl.receiveShadow=true;st.add(fl);
for(let i=0;i<NX*NZ;i++)fl.setColorAt(i,new T.Color((i%NX+Math.floor(i/NX))%2?0x2a2140:0xffffff));
const fm_=new T.Matrix4(),fq=new T.Quaternion(),fe=new T.Euler();
const floor=(F,J=2.2)=>{for(let r=0;r<NZ;r++)for(let c=0;c<NX;c++){const i=r*NX+c,z=-16.8+r*TS,q=Math.max(0,z-F+(rnd(i)-.5)*J);fe.set(q*.16*(rnd(i+5)-.3),0,q*.2*(rnd(i+9)-.5));fq.setFromEuler(fe);fm_.compose(V((c-6)*TS,-.5-q*q*.42,z),fq,V(1,1,1));fl.setMatrixAt(i,fm_)}fl.instanceMatrix.needsUpdate=true};
const far=[...Array(26)].map((_,i)=>{const g=new T.Group(),c=[0xf0323c,0x1f78f0,0xffc21a,0x2fbf4a,0xff7ab8,0x7a4be0][i%6];const a=box(3.9,8,.8,new T.Color(c).multiplyScalar(.7).getHex(),.1),b=box(3,7.2,.9,c,.05);a.castShadow=b.castShadow=false;const k=box(.4,.4,1.2,0xffe08a,.1);k.position.set(1.1,0,0);g.add(a,b,k);const an=rnd(i)*6.283,R=38+rnd(i+50)*45;g.position.set(Math.cos(an)*R,-16+rnd(i+99)*62,Math.sin(an)*R);g.v=rnd(i+4);fa.add(g);return g});
// ---- part 2: three rooms stacked in one tower
const PI=Math.PI,RW=13,RH=10,ZB=-8,ZF=5,ZC=-1.5,PT=10.6,YD=0,YJ=PT,YB=PT*2;
const ns=o=>{o.traverse(m=>{m.castShadow=false});return o};
const mkFloor=(y,c,gl)=>{const r=grp();r.position.y=y;r.h=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*RW/2,0,ZC);const ad=(x0,x1,z0,z1,m)=>{const b=m?box(x1-x0,.3,z1-z0,m,0):plat(x1-x0,.6,z1-z0,c);b.position.set(s*((x0+x1)/2-RW/2),-.3,(z0+z1)/2);g.add(b);return b};
  ad(1.5,RW/2,-6.5,6.5);ad(0,1.5,-6.5,-1.5);ad(0,1.5,1.5,6.5);g.gl=ad(0,1.5,-1.5,1.5,mat(gl,{emissive:gl,emissiveIntensity:.5,transparent:true,opacity:.92}));
  const f=(w,d,x,z)=>{const b=box(w,.72,d,0xffffff,.04);b.position.set(s*(x-RW/2),-.3,z);g.add(b)};f(.22,3.3,1.5,0);f(1.5,.22,.75,1.5);f(1.5,.22,.75,-1.5);ns(g);r.add(g);return g});
 r.open=q=>{r.h[0].rotation.z=-q*1.5;r.h[1].rotation.z=q*1.5};r.glass=o=>r.h.forEach(h=>h.gl.material.opacity=o);return r};
const fD=mkFloor(YD,0x5a3ad0,0xff5fc8),fJ=mkFloor(YJ,0x9a86ff,0xff5fc8),fB=mkFloor(YB,0xffdf9a,0xffe27a),fR=(()=>{const r=grp(),b=plat(RW+1,.6,13.4,0xff8a3a);b.position.set(0,-.3,ZC);r.position.y=PT*3;r.add(ns(b));return r})();
const mkWalls=(y,tex,edge)=>{const r=grp();r.position.y=y;const m=new T.MeshLambertMaterial({map:tex}),pl=(w,x,z,ry)=>{const p=new T.Mesh(new T.PlaneGeometry(w,RH),m);p.position.set(x,RH/2,z);p.rotation.y=ry;p.receiveShadow=true;r.add(p)};
 pl(RW,0,ZB,0);pl(13,-RW/2,ZC,PI/2);pl(13,RW/2,ZC,-PI/2);pl(RW,0,ZF,PI);for(const s of[-1,1]){const b=box(.5,RH+.6,13.3,edge,0);b.position.set(s*(RW/2+.27),RH/2-.3,ZC);r.add(ns(b))}return r};
const wJ=ctex(650,500,(g,w,h)=>{g.fillStyle='#6a4fd8';g.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=0;i<9;i++){g.fillStyle=(i+j)%2?'#7459e6':'#6246cc';g.fillRect(i*76-(j%2)*38+3,j*63+3,70,57)}});
const wB=ctex(650,500,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,300);s.addColorStop(0,'#38b4ff');s.addColorStop(1,'#bdf0ff');g.fillStyle=s;g.fillRect(0,0,w,300);g.fillStyle='#fff6b8';g.beginPath();g.arc(560,90,44,0,7);g.fill();g.fillStyle='#fff';for(const[x,y]of[[90,80],[330,140],[470,60]]){g.beginPath();g.roundRect(x,y,110,26,13);g.roundRect(x+22,y-20,60,40,18);g.fill()}g.fillStyle='#16a0dc';g.fillRect(0,300,w,130);g.fillStyle='#8fe2ff';for(let i=0;i<14;i++)g.fillRect((i*97)%640,312+(i*37)%100,44,6);g.fillStyle='#ffe3a6';g.fillRect(0,425,w,75)});
const wD=ctex(650,500,(g,w,h)=>{g.fillStyle='#2b1470';g.fillRect(0,0,w,h);['#ff4ab0','#35e0ff','#ffe03a','#7be04f'].forEach((c,i)=>{g.globalAlpha=.55;g.fillStyle=c;for(let k=0;k<9;k++){g.beginPath();g.arc((i*173+k*211)%650,(i*97+k*131)%500,16+((i+k)%3)*9,0,7);g.fill()}})});
const WJ=mkWalls(YJ,wJ,0x4b34a8),WB=mkWalls(YB,wB,0xff8a3a),WD=mkWalls(YD,wD,0xe0349a);
// lever boards, with a small picture under each lever
const ico=(k)=>ctex(128,128,g=>{g.fillStyle='#fff';g.beginPath();g.roundRect(4,4,120,120,22);g.fill();g.save();
 if(k=='palm'){g.fillStyle='#8a5a34';g.fillRect(56,50,15,62);g.fillStyle='#1fa048';for(const a of[-1.5,-.8,0,.8,1.5]){g.save();g.translate(64,54);g.rotate(a);g.beginPath();g.ellipse(0,-22,10,26,0,0,7);g.fill();g.restore()}}
 else if(k=='note'){g.strokeStyle=g.fillStyle='#e0249a';g.lineWidth=12;g.beginPath();g.ellipse(38,94,17,13,-.3,0,7);g.ellipse(88,84,17,13,-.3,0,7);g.fill();g.beginPath();g.moveTo(50,92);g.lineTo(50,34);g.lineTo(100,24);g.lineTo(100,82);g.stroke()}
 else if(k=='key'){g.strokeStyle='#e39a00';g.lineWidth=14;g.beginPath();g.arc(42,64,21,0,7);g.moveTo(63,64);g.lineTo(112,64);g.moveTo(104,64);g.lineTo(104,88);g.moveTo(84,64);g.lineTo(84,82);g.stroke()}
 else{g.fillStyle='#1b1420';g.font='900 96px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText(k,64,68)}g.restore()});
const LC=[0xff3d4a,0x35e07a,0x4aa8ff],LX=[-2.5,0,2.5],PV=4.2;
const mkBoard=(y,ic,pc)=>{const r=grp();r.position.set(0,y,ZB+.15);r.L=LC.map((c,i)=>{const g=new T.Group();g.position.x=LX[i];const p=box(2.1,5.7,.4,pc,.12);p.position.y=4.1;const s=box(.5,3.2,.3,0x120a22,.05);s.position.set(0,PV+.1,.14);const h=new T.Group();h.position.set(0,PV,.25);const a=box(.3,2,.3,0xe6e6f6,.05);a.position.y=1;const k=new T.Mesh(new T.SphereGeometry(.5,18,14),mat(c,{emissive:c,emissiveIntensity:.45}));k.castShadow=true;k.position.y=2;h.add(a,k);
  const n=new T.Mesh(new T.PlaneGeometry(1.6,1.6),new T.MeshBasicMaterial({map:ctex(256,256,g=>{g.fillStyle='#fff';g.strokeStyle='#1b1420';g.lineWidth=26;g.lineJoin='round';g.font='900 220px Mont';g.textAlign='center';g.textBaseline='middle';g.strokeText(i+1,128,140);g.fillText(i+1,128,140)}),transparent:true}));n.position.set(0,7.9,.25);const q=new T.Mesh(new T.PlaneGeometry(.95,.95),new T.MeshBasicMaterial({map:ico(ic[i])}));q.position.set(0,1.85,.24);const gl=glow(c,4.4,.5);gl.position.set(0,PV+1.6,1.6);g.add(p,s,h,n,q,gl);g.h=h;g.gl=gl;g.n=n;g.k=k;r.add(g);return g});
 r.set=(a,t=0)=>r.L.forEach((g,i)=>{const q=a[i];g.h.rotation.x=.6+1.4*q;g.gl.position.set(0,PV+2*Math.cos(g.h.rotation.x),.3+2*Math.sin(g.h.rotation.x));g.gl.material.opacity=.42+.1*Math.sin(t*5+i*2);g.gl.scale.setScalar(4.4)});return r};
const bJ=mkBoard(YJ,['palm','note','key'],0x4433a0),bB=mkBoard(YB,['2','note','key'],0xffffff),bD=mkBoard(YD,['palm','2','key'],0x4a1f9a);
const KN=q=>{const r=.6+1.4*q;return[PV+2*Math.cos(r),ZB+.4+2*Math.sin(r)]};
// hang on a lever: q = lever progress, face away from the camera
const hang=(c,y,i,q,t=0)=>{const[ky,kz]=KN(q);c.visible=true;c.rotation.set(0,PI,0);c.pose('hold');c.p.aL.rotation.set(-3.05,0,-.42);c.p.aR.rotation.set(-3.05,0,.42);c.position.set(LX[i],y+Math.max(0,ky-3.35),kz+.1);const s=Math.sin(t*20)*.5*(1-q);c.p.lL.rotation.x=s;c.p.lR.rotation.x=-s;c.p.head.rotation.x=-.3};
// snow
const SN=320,sn=new T.InstancedMesh(new T.BoxGeometry(.2,.2,.2),mat(0xffffff,{emissive:0x8899bb}),SN);sn.frustumCulled=false;S.add(sn);const sm=new T.Matrix4(),sq=new T.Quaternion(),se=new T.Euler();
const redo=[];const lk=(...a)=>{look(...a);redo.forEach(f=>f());balls.forEach(b=>{if(b.visible&&cam.position.distanceTo(b.position)<b.r*b.scale.x+NB)b.visible=false})};let NB=3.4;
const snow=(t,n,ph)=>{redo.push(()=>snow_(t,n,ph))},corn=(t,h,d,j)=>{redo.push(()=>corn_(t,h,d,j))};
const snow_=(t,n,ph)=>{const cv=V();sn.visible=true;sn.count=Math.floor(SN*cl(n));for(let i=0;i<sn.count;i++){const v=.28+rnd(i)*.2,k=(((ph*v+rnd(i+40))%1)+1)%1;se.set(t*2+i,t+i*2,0);sq.setFromEuler(se);cv.set((rnd(i+7)-.5)*12.4+Math.sin(t*1.5+i)*.3,YJ+RH*(1-k),ZC+(rnd(i+19)-.5)*12.4);sm.compose(cv,sq,V(1,1,1).multiplyScalar((.6+rnd(i+3)*.9)*ss(2.6,4.2,cv.distanceTo(cam.position))+1e-4));sn.setMatrixAt(i,sm)}sn.instanceMatrix.needsUpdate=true};
const pileG=grp();for(let i=0;i<30;i++){const b=box(1.6+rnd(i)*2.4,.7,1.6+rnd(i+9)*2.4,mat(0xffffff,{emissive:0x556688}),.25);b.castShadow=false;const a=i/30*6.283,e=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a)));const R_=5-rnd(i+2)*1.6;b.position.set(Math.cos(a)/e*R_,0,Math.sin(a)/e*R_);b.scale.y=.5+rnd(i+30)*1.5;pileG.add(b)}
const pile=(q,top)=>{pileG.visible=q>.01;pileG.position.set(0,top?YJ+RH-.05:YJ+.02,ZC);pileG.scale.set(1,Math.max(.01,q),1)};
// giant beach balls
const bt=[['#ff3d4a','#fff'],['#1f78f0','#ffe03a'],['#2fbf4a','#fff'],['#ff5fc8','#ffe03a']].map(c=>ctex(256,128,g=>{for(let i=0;i<8;i++){g.fillStyle=c[i%2];g.fillRect(i*32,0,32,128)}}));
const balls=[...Array(18)].map((_,i)=>{const r=.9+rnd(i+5)*.75,b=new T.Mesh(new T.SphereGeometry(r,24,18),mat(0xffffff,{map:bt[i%4],emissive:0x222222}));b.castShadow=true;b.r=r;b.bx=(i%5-2)*2.5+(rnd(i)-.5)*.8;b.bz=ZC+((i*7)%5-2)*2.3;S.add(b);return b});
const rain=(t,t0,n=18,clr=0)=>balls.forEach((b,i)=>{const q=t-t0-i*.07;b.visible=i<n&&q>0;const H=RH-b.r*2,T0=Math.sqrt(H/16);let y;if(q<T0)y=b.r+H-16*q*q;else{const w=((q-T0)/(.62+rnd(i)*.2))%1;y=b.r+hop(w)*(1.5+rnd(i+8)*2.6)}let x=b.bx+Math.sin(t*.8+i)*.3,z=b.bz;if(clr&&Math.abs(x)<clr&&z>-4)x=(x<0?-1:1)*(clr+.3);b.position.set(x,YB+y,z);b.rotation.set(t*2+i,t+i,i)});
const rainT=(t,n=11)=>{rain(t,0,n);balls.forEach(b=>{b.scale.setScalar(.85);b.position.z=Math.min(b.position.z-2.5,-2.2);if(b.position.x>1.2&&b.position.z<-4)b.position.x-=5})};const palm=grp();{for(let i=0;i<6;i++){const b=box(.7,1.1,.7,i%2?0x9a6a3c:0x8a5a34,.08);b.position.set(i*i*.03,.5+i*1,0);palm.add(b)}for(let i=0;i<7;i++){const g=new T.Group(),b=box(.9,.18,3,0x2fb04a,.06),c=box(.7,.16,1.5,0x249a3e,.06);b.position.z=1.4;c.position.set(0,-.45,3.2);c.rotation.x=.6;g.add(b,c);g.position.set(.9,6.4,0);g.rotation.y=i*.9;palm.add(g)}palm.position.set(-4.7,YB,-3.5)}
// popcorn
const pg=new T.SphereGeometry(.42,16,12);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize();const k=.27+.24*Math.pow(Math.abs(Math.sin(v.x*3.1+.6)*Math.sin(v.y*3.1+.9)*Math.sin(v.z*3.1+.5)),.35);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}pg.computeVertexNormals()}
const PN=900,pc=new T.InstancedMesh(pg,mat(0xffffff,{emissive:0x6a5a38}),PN);pc.castShadow=pc.receiveShadow=true;pc.frustumCulled=false;S.add(pc);for(let i=0;i<PN;i++)pc.setColorAt(i,new T.Color([0xfff8e2,0xffefb8,0xffdf80,0xffffff][i%4]));
const pf=box(12.9,1,12.3,0xf4dfa0,0);pf.castShadow=false;S.add(pf);
// mode 0: fills the disco up to h ; drop: metres fallen
const corn_=(t,h,drop=0,J=1)=>{const nr=cam.position.z<20;pc.visible=true;pf.visible=h>.5&&!drop;pf.scale.y=Math.max(.01,h-.35);pf.position.set(0,YD+(h-.35)/2,ZC-.3);const q=new T.Quaternion(),e=new T.Euler(),m=new T.Matrix4();for(let i=0;i<PN;i++){let x=(rnd(i)-.5)*12.4,z,y;if(i<480){z=ZC+(rnd(i+11)-.5)*12.2;y=h-.25+(rnd(i+23)-.5)*.6}else if(i<800){z=ZF-.35-rnd(i+4)*.4;y=rnd(i+23)*h}else{z=ZC+(rnd(i+11)-.5)*11;const k=(t*(.7+rnd(i)*.5)+rnd(i+77))%1;y=h+hop(k)*(1+rnd(i+2)*3.2)*J}e.set(i,i*2+(i>=800?t*6:0),i*3);q.setFromEuler(e);const s=(.85+rnd(i+6)*.7)*(h<.05?0:1);if(drop)y-=drop*(.75+rnd(i+70)*.5);const pv=V(x,YD+y,z),s2=s*(nr?ss(2.8,4.6,pv.distanceTo(cam.position)):1)+1e-4;m.compose(pv,q,V(s2,s2,s2));pc.setMatrixAt(i,m)}pc.instanceMatrix.needsUpdate=true};
const dball=grp();{const b=new T.Mesh(new T.SphereGeometry(1.1,14,10),new T.MeshStandardMaterial({color:0xffffff,metalness:.3,roughness:.3,flatShading:true,emissive:0x556688}));const s=box(.12,1.6,.12,0xffffff,0);s.position.y=1.5;dball.add(b,s);dball.position.set(0,YD+8.1,-2.4);dball.b=b}
const spots=[0xff4ab0,0x35e0ff,0xffe03a,0x7be04f].map(c=>{const s=glow(c,7,.5);S.add(s);return s});
const lamp=new T.PointLight(0xffffff,0,40,1.1);S.add(lamp);
// landing heap and ticket
const heap=grp();{for(let i=0;i<150;i++){const b=new T.Mesh(pg,mat([0xfff8e2,0xffefb8,0xffdf80][i%3],{emissive:0x443a20}));const a=rnd(i)*6.283,r=Math.sqrt(rnd(i+8))*5.2;b.position.set(Math.cos(a)*r,(1-r/5.4)*1.1*rnd(i+3)+.15,Math.sin(a)*r*.6);b.rotation.set(i,i,i);b.scale.setScalar(1+rnd(i+5)*.6);b.castShadow=b.receiveShadow=true;heap.add(b)}}
const tick=box(3.6,1.9,.16,0xffffff,.06);{const p=new T.Mesh(new T.PlaneGeometry(3.45,1.75),new T.MeshBasicMaterial({map:ctex(512,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,256);g.strokeStyle='#e0244a';g.lineWidth=16;g.strokeRect(14,14,484,228);g.fillStyle='#e0244a';g.textAlign='center';g.textBaseline='middle';g.font='900 104px Mont';g.fillText('ONLY 1',256,84);g.fillText('PLAYER',256,180)})}));p.position.z=.09;tick.add(p);S.add(tick)}
// ---- helpers
const ALL=[st,fa,jack,p1,p3,TD,fD,fJ,fB,fR,WJ,WB,WD,bJ,bB,bD,pileG,palm,dball,heap,tick];
const show=(...o)=>{redo.length=0;NB=3.4;show0(...o);ALL.forEach(x=>x.visible=o.includes(x));sn.visible=pc.visible=pf.visible=false;balls.forEach(b=>b.visible=false);spots.forEach(b=>b.visible=false);lamp.intensity=0;[fD,fJ,fB].forEach(f=>{f.open(0);f.glass(.92)});for(const c of[jack,p1,p3]){c.rotation.set(0,0,0);c.scale.setScalar(1);c.p.head.rotation.set(0,0,0)}};
const far_=t=>far.forEach((g,i)=>{g.rotation.set(Math.sin(t*.3+i)*.3,t*.4*(g.v-.5)+i,Math.sin(i)*.4)});
const lit=(t,tx=0,tz=0,e=24)=>{setSky(0xff6f78,0xffdcb0,45,190);hemi.groundColor.set(0xd88a90);light(10,26,16,tx,0,tz,e,2.5,1.6);rim.color.set(0xff9ac8);rim.position.set(-10,8,-24);rim.target.position.set(0,3,0);rim.intensity=.7;far_(t)};
const inL=(y,a=0xcfc4ff,b=0x7a5ac0,si=2.1,hi=2.0)=>{setSky(0xff6f78,0xffdcb0,90,400);hemi.color.set(a);hemi.groundColor.set(b);light(4,13,12,0,y,ZC,11,si,hi);rim.intensity=0};
const at=(c,x,y,z,ry,k,a=0,b=0,f)=>{c.visible=true;c.position.set(x,y,z);c.rotation.y=ry;c.pose(k,a,b);if(f)c.face(f)};
const RJ=[fJ,fB,WJ,bJ,jack],RB_=[fB,fR,WB,bB,palm,p1],RD=[fD,fJ,WD,bD,dball,p3];
// events
const a2=B[1].a,a3=B[2].a,a4=B[3].a,a5=B[4].a,a6=B[5].a,a7=B[6].a,a8=B[7].a,a9=B[8].a;
const Q1_=a2.one-.1,Q2_=a2.two-.15,UP=a4.upside-.12,BACK=a8.own-.1,Q3_=a8.three-.05;
const pull=(t,t0)=>eo((t-t0)/.22),LJ=t=>[pull(t,Q1_),pull(t,Q2_),pull(t,Q3_)],LB=t=>[1-pull(t,BACK-.5),0,pull(t,Q3_)],LD=t=>[0,1-pull(t,BACK),pull(t,Q3_)];
const dsc=t=>{dball.b.rotation.y=t*1.5;spots.forEach((s,i)=>{s.visible=true;s.position.set(Math.sin(t*1.7+i*1.6)*5,YD+5+Math.cos(t*1.3+i*2)*2.4,ZB+1);s.material.opacity=.45})};
// all three rooms in one picture
const tower3=(t,z,cy,cx=0)=>{show(fa,...RJ,...RB_,...RD);setSky(0xff6f78,0xffdcb0,200,600);hemi.groundColor.set(0xc8a0d0);light(6,10,30,0,16,0,24,1.5,2.0);far_(t);[fB,fJ,fD].forEach(f=>f.glass(.92));bJ.set(LJ(t),t);bB.set(LB(t),t);bD.set(LD(t),t);dsc(t);lk(V(cx,cy+2,z),V(cx*.3,cy,0),20.5)};
const p1run=(t,y=YB)=>{at(p1,Math.sin(t*2.6)*3.4,y,2.2,Math.cos(t*2.6)>0?PI/2:-PI/2,'run',t*17,0,'scared');p1.p.aL.rotation.set(-2.7,0,0);p1.p.aR.rotation.set(-2.7,0,0)};
const p3corn=(t,h)=>{at(p3,1.2,YD+Math.max(0,h-1.9)+Math.sin(t*5)*.08,1.6,-.15,'idle',t,0,'scared');p3.p.aL.rotation.set(-2.7+Math.sin(t*13)*.35,0,.35);p3.p.aR.rotation.set(-2.7-Math.sin(t*13)*.35,0,-.35)};
const flush=()=>redo.forEach(f=>f());
const SC=[
// 1 three levers
(t,u,A)=>{show(...RJ);inL(YJ);bJ.set([0,0,0],t);const pk=A.pick-.06;
 if(t<A.only-.04){const k=u/(A.only-.04);at(jack,0,YJ,lerp(-1.4,-3.8,k),PI,'run',t*17);lk(V(lerp(1.2,.6,k),YJ+lerp(4.6,4,k),lerp(5,4.2,eo(k))),V(0,YJ+4.3,ZB),66,lerp(.09,.02,k));bJ.L.forEach((g,i)=>g.gl.scale.setScalar(4.4+4*Math.max(0,1-Math.abs(t-.15-i*.16)*7)))}
 else if(t<pk){jack.visible=false;const k=(t-A.only)/(pk-A.only),x=lerp(-2.7,2.7,ss(0,1,k));lk(V(x*.95,YJ+3.7,ZB+6.6),V(x,YJ+4.1,ZB),62,.04)}
 else{const k=(t-pk)/(B[1].s-pk);at(jack,0,YJ,-1.2,0,'idle',t,0,t<A.now-.05?(Math.sin(t*16)>0?'left':'right'):'scared');jack.p.head.rotation.y=Math.sin(t*16)*.3*(t<A.now?1:0);jack.p.aL.rotation.set(-2.5,0,-.5);jack.p.aR.rotation.set(-2.5,0,.5);lk(V(.2,YJ+2.7,lerp(4.9,4.2,eo(k))),V(0,YJ+4,-4),60,-.03)}},
// 2 nothing, nothing
(t,u,A)=>{show(...RJ);inL(YJ);bJ.set(LJ(t),t);const n1=A.nothing-.06,he=A.he-.06,n2=A.two+.3;
 if(t<n1){const k=u/(n1-B[1].s);if(t<Q1_-.28)at(jack,lerp(0,-2.5,cl(u/.55)),YJ,lerp(-2,-5.4,cl(u/.55)),PI+.3,'run',t*17);else if(t<Q1_){const q=(t-Q1_+.28)/.28;hang(jack,YJ,0,0,t);jack.position.y=lerp(YJ,jack.position.y,eo(q))}else hang(jack,YJ,0,pull(t,Q1_),t);lk(V(lerp(1.3,.8,k),YJ+3.2,lerp(2.2,.6,k)),V(-2.1,YJ+3.9,ZB),60,.05);FX.shake=.12*Math.exp(-Math.max(0,t-Q1_-.15)*12)*(t>Q1_+.1?1:0)}
 else if(t<he){at(jack,-2.5,YJ,-4.6,.1,'idle',t,0,'idle');const q=ss(0,.15,t-n1);jack.p.aL.rotation.set(-.5*q,0,-.9*q);jack.p.aR.rotation.set(-.5*q,0,.9*q);jack.p.head.rotation.z=.16*q;lk(V(-2.3,YJ+2.9,lerp(.8,.5,(t-n1)/.5)),V(-2.4,YJ+3.2,-5),52,-.03)}
 else if(t<n2){const q=cl((t-he)/.5);if(t<Q2_-.28)at(jack,lerp(-2.5,0,q),YJ,-5.2,PI/2+.6,'run',t*18);else if(t<Q2_){const w=(t-Q2_+.28)/.28;hang(jack,YJ,1,0,t);jack.position.y=lerp(YJ,jack.position.y,eo(w))}else hang(jack,YJ,1,pull(t,Q2_),t);const k=(t-he)/(n2-he);lk(V(lerp(-3,-2.5,k),YJ+2.2,lerp(1.6,.3,k)),V(-.1,YJ+3.8,ZB),60,-.06);FX.shake=.12*Math.exp(-Math.max(0,t-Q2_-.15)*12)*(t>Q2_+.1?1:0)}
 else{const k=(t-n2)/(B[2].s-n2);at(jack,0,YJ,-4.2,0,'idle',t,0,k<.55?'idle':'scared');jack.p.head.rotation.x=-.35*ss(.5,.7,k);snow(t,.3*k,t*1.4);lk(V(.1,YJ+2.9,lerp(.9,.1,k)),V(0,YJ+3.5,-5),52,.02);}},
// 3 snow
(t,u,A)=>{show(...RJ);inL(YJ,0xd8e6ff,0x8a8ae0,2.0,2.1);bJ.set(LJ(t),t);const n=ss(0,.9,u),b=A.and-.05,c=A.touching-.06;snow(t,.3+.7*n,t*1.4);pile(ss(.2,2.6,u),0);
 if(t<b){const k=u/(b-B[2].s);at(jack,0,YJ,-3.4,0,'idle',t,0,'scared');jack.p.head.rotation.x=-.4;jack.p.head.rotation.y=Math.sin(t*4)*.4;lk(V(lerp(-.8,.2,k),YJ+lerp(1.7,2,k),4.6),V(0,YJ+4.5,-6),64,.04)}
 else if(t<c){const k=(t-b)/(c-b);at(jack,0,YJ,-3.4,0,'idle',t,0,'scared');jack.p.aL.rotation.set(-2.3,0,-.7);jack.p.aR.rotation.set(-2.3,0,.7);lk(V(.2,YJ+2.8,lerp(1.4,1,k)),V(0,YJ+3.2,-4),55,-.04)}
 else{const k=(t-c)/(B[3].s-c);at(jack,0,YJ,1,PI,'idle',t);jack.p.aL.rotation.set(0,0,-1.5);jack.p.aR.rotation.set(0,0,1.5);jack.p.head.rotation.y=Math.sin(t*6)*.5;lk(V(lerp(2,1.4,k),YJ+4.6,lerp(6.5,6,k)),V(0,YJ+3.3,-5),62,.03)}},
// 4 gravity
(t,u,A)=>{show(...RJ);inL(YJ,0xd8e6ff,0x8a8ae0,2.0,2.1);bJ.set(LJ(t),t);const e=UP-B[3].s,ph=B[3].s*1.4+(u<e?u*1.4*(1-u/e):-(u-e)*3.2);snow(t,1,ph);
 if(t<UP){const k=u/e;pile(1,0);pileG.position.y+=.5*ss(.6,1,k);at(jack,0,YJ+.55*ss(.35,1,k),-3,0,'idle',t,0,'scared');jack.p.lL.rotation.x=Math.sin(t*14)*.5*k;jack.p.lR.rotation.x=-Math.sin(t*14)*.5*k;jack.p.aL.rotation.z=-1.3*k;jack.p.aR.rotation.z=1.3*k;lk(V(0,YJ+lerp(1.5,1.2,k),lerp(2.6,2.1,k)),V(0,YJ+2.5,-4),60,.08*Math.sin(t*9)*k)}
 else{const q=(t-UP)/(B[4].s-UP),f=cl(q*1.1)**2;pile(f<.1?1:0,0);{const rz=PI*ss(0,.9,q),cy=lerp(2.2,RH-2.3,f);at(jack,1.7*Math.sin(rz),YJ+cy-1.7*Math.cos(rz),-2.5,0,'jump',0,0,'scared');jack.rotation.z=rz}jack.p.lL.rotation.x=Math.sin(t*26);jack.p.lR.rotation.x=-Math.sin(t*26);lk(V(0,YJ+5,4.7),V(0,YJ+5,-4),72,PI*ss(.15,1,q));FX.shake=.08}},
// 5 on the ceiling
(t,u,A)=>{show(...RJ);inL(YJ,0xd8e6ff,0x8a8ae0,1.7,1.9);sun.position.y=YJ-3;bJ.set(LJ(t),t);snow(t,.7,-t*1.4);pile(ss(0,.3,u),1);const b=A.and-.05,TOP=YJ+RH-.6;
 if(t<b){const k=u/(b-B[4].s),l=A.lands-.05,f=cl((t-B[4].s)/(l-B[4].s));at(jack,0,lerp(TOP-3,TOP,f*f),-3.9,0,f<1?'jump':'idle',t,0,'scared');jack.rotation.z=PI;if(f>=1){const w=Math.exp(-(t-l)*7);jack.p.body.position.y=-.5*w;jack.p.lL.rotation.x=-.9*w;jack.p.lR.rotation.x=.9*w;FX.shake=.35*w}lk(V(.4,TOP-2.3,lerp(3.9,3.1,k)),V(0,TOP-3.6,-6),62,PI+.04)}
 else{const k=(t-b)/(B[5].s-b);WB.visible=bB.visible=palm.visible=true;fB.glass(.16);at(jack,1.5,TOP,-4.3,-.3,'idle',t,0,'scared');jack.rotation.z=PI;jack.p.head.rotation.x=.55;jack.p.body.rotation.x=.3;rain(t,b-1,14,2.4);at(p1,0,YB+3.5,.1,PI,'idle',t,0,'scared');p1.rotation.x=-2.55;p1.p.aL.rotation.set(-2.6+Math.sin(t*16)*.4,0,-.5);p1.p.aR.rotation.set(-2.6-Math.sin(t*16)*.4,0,.5);lamp.position.set(0,YB+2,-1);lamp.intensity=30;if(t<A.little-.06)lk(V(-.8,TOP-6,3.4),V(.3,TOP-.4,-.5),64,PI-.05);else{const w=(t-A.little+.06)/(B[5].s-A.little+.06);NB=2;jack.visible=false;lk(V(lerp(.5,.3,w),TOP-lerp(4.3,3.7,w),lerp(2.1,1.7,w)),V(0,TOP+.2,-.1),60,PI+.05)}}},
// 6 upstairs, downstairs
(t,u,A)=>{const b=A.downstairs-.06,c=A.is,d=A.full-.3;
 if(t<b){show(...RB_);inL(YB,0xffffff,0xffe0a8,2.3,1.9);bB.set([1,0,0],t);balls[0].scale.setScalar(1);rain(t,B[5].s-.7,14,0);NB=5;p1run(t);p1.position.z=-1.6;p1.position.x*=.45;const e=A.giant-.06;if(t<e){const k=u/(e-B[5].s);lk(V(lerp(1.4,.6,k),YB+2.2,5.6),V(0,YB+4.2,-5),66,.05)}else{const k=(t-e)/(b-e);p1.position.set(0,YB,lerp(-1.6,.6,k));p1.rotation.y=0;const q=balls[0];q.visible=true;balls.forEach((x,i)=>{if(i&&(x.position.z>-3||Math.abs(x.position.x)<2.6))x.visible=false});q.position.set(.4,YB+2.5+Math.abs(Math.sin(t*7))*.8,lerp(-5.6,-3.6,k));q.scale.setScalar(2.5/q.r);q.rotation.x=t*6;lk(V(-.5,YB+1.7,lerp(5,5.3,k)),V(0,YB+3.1,-2),58,-.05);FX.shake=.06}if(t<e)balls[0].scale.setScalar(1)}
 else{show(...RD);inL(YD,0xe6c8ff,0xa060c8,2.0,2.1);bD.set([0,1,0],t);dsc(t);const g=A.disco-.1;if(t<g+.3){const k=(t-b)/(g+.3-b),h=lerp(.3,1.3,k);corn(t,h,0,.55);at(p3,0,YD,-1,0,'idle',t,0,'scared');NB=3.4;p3.p.head.rotation.x=-.3;lk(V(-1,YD+lerp(6.6,3.6,eo(k)),4.6),V(0,YD+lerp(7.6,3.4,eo(k)),-3),62,.06)}
  else{const k=(t-g-.3)/(B[6].s-g-.3),h=lerp(1.5,3.1,eo(k*1.15));corn(t,h);p3corn(t,h);lk(V(.9,YD+lerp(4.3,4.9,k),lerp(7.4,6.6,k)),V(1,YD+lerp(2.9,3.4,k),0),50,-.03)}}},
// 7 the tower
(t,u,A)=>{const c=A.and-.05,d=A.this-.05;
 if(t>=c&&t<d){{show(...RB_);inL(YB,0xffffff,0xffe0a8,2.3,1.9);const q=pull(t,c+.2);bB.set([q,0,0],t);hang(p1,YB,0,q,t);rain(t,c-1,10,0);balls.forEach(x=>{x.scale.setScalar(1);if(x.position.x<1.4)x.visible=false});lk(V(1,YB+3.4,lerp(.6,.1,(t-c)/.6)),V(-2,YB+3.8,ZB),62,.05);FX.shake=t>c+.35?.1*Math.exp(-(t-c-.35)*9):0}}
 else{const k=t<c?eo(u/(c-B[6].s)*1.1):1;tower3(t,lerp(44,103,k),lerp(YJ+6,15.4,k));rainT(t);p1run(t);corn(t,2.9);p3corn(t,2.9);snow(t,.7,-t*1.4);pile(1,1);at(jack,0,YJ+RH-.6,1.5,0,'idle',t,0,'scared');jack.rotation.z=PI;jack.p.aL.rotation.z=-1;jack.p.aR.rotation.z=1;flush()}},
// 8 number three, together
(t,u,A)=>{const c=A.so-.05,d=A.number-.05;const common=()=>{rainT(t);corn(t,2.9);snow(t,.7*(1-ss(0,.4,t-BACK+.5)),t<BACK?-t*1.4:t*1.4);};
 const back=()=>{const q=cl((t-BACK)/.42);pile(1-q*.6,q<.5);const rz=PI*(1-ss(0,.8,q)),cy=lerp(RH-2.3,1.7,q*q);at(jack,1.7*Math.sin(rz),YJ+cy-1.7*Math.cos(rz),1.5,0,q<1&&q>0?'jump':'idle',t,0,'scared');jack.rotation.z=rz;};
 if(t<c){const k=u/(c-B[7].s);tower3(t,lerp(103,97,k),15.4);common();p1run(t);p3corn(t,2.9);back();FX.shake=t>BACK+.42?.3*Math.exp(-(t-BACK-.42)*9):0;flush()}
 else if(t<d){const w=(d-c)/3,i=Math.min(2,Math.floor((t-c)/w)),q=(t-c-i*w)/w;
  if(i==0){show(...RB_);inL(YB,0xffffff,0xffe0a8,2.3,1.9);bB.set([0,0,0],t);at(p1,lerp(-1,2.3,q),YB,lerp(-3,-5,q),PI-.5,'run',t*18);lk(V(-.4,YB+3,2.6),V(2,YB+4,ZB),60,.06)}
  if(i==1){show(...RJ);inL(YJ);bJ.set([1,1,0],t);pile(.4,0);at(jack,lerp(-1,2.3,q),YJ,lerp(-3,-5,q),PI-.5,'run',t*18);lk(V(-.4,YJ+3,2.6),V(2,YJ+4,ZB),60,0)}
  if(i==2){show(...RD);inL(YD,0xe6c8ff,0xa060c8,2.0,2.1);dsc(t);bD.set([0,0,0],t);corn(t,1.5,0,.5);at(p3,lerp(-1,2.3,q),YD+.5,lerp(-3,-5,q),PI-.5,'run',t*18);lk(V(-.4,YD+4.6,2.6),V(2,YD+4.3,ZB),60,-.06)}}
 else{const k=(t-d)/(B[8].s-d);tower3(t,lerp(97,90,k),15.4);rainT(t,9);corn(t,1.6,0,.4);pile(.4,0);const q=pull(t,Q3_),j=cl((t-d)/.25);[[p1,YB],[jack,YJ],[p3,YD]].forEach(([c_,y])=>{hang(c_,y,2,q,t);if(t<Q3_)c_.position.y=lerp(y,c_.position.y,eo(j));if(c_==p3)c_.position.y=Math.max(c_.position.y,YD+.6)});FX.flash=.5*Math.exp(-Math.max(0,t-Q3_-.12)*7)*(t>Q3_+.12?1:0);FX.shake=.4*Math.exp(-Math.max(0,t-Q3_-.12)*6)*(t>Q3_+.12?1:0);flush()}},
// 9 every floor opens, a tiny door
(t,u,A)=>{const o=A.floor-.1,b=A.and-.05,c=A.bottom+.25,d=A.for-.1,e=A.who-.08;
 if(t<b){const q=Math.max(0,t-o),f=17*q*q,k=u/(b-B[8].s);tower3(t,lerp(90,84,k),lerp(15.4,10,ss(.3,1,k)));[fB,fJ,fD].forEach(x=>x.open(eo(q/.2)));rainT(t);balls.forEach((x,i)=>x.position.y-=f*(.8+rnd(i)*.3));corn(t,1.6,f+(q>0?.01:0),.4);pile(.4,0);pileG.position.y-=f;
  [[p1,YB,0],[jack,YJ,1],[p3,YD+.6,2]].forEach(([x,y,i])=>{at(x,lerp(2.5,0,ss(0,.4,q)),y-f*.9,-2,0,q>0?'jump':'idle',t,0,'scared');x.rotation.z=q*(i-1)*1.2;x.p.lL.rotation.x=Math.sin(t*24+i);x.p.lR.rotation.x=-Math.sin(t*24+i)});FX.shake=.12;flush()}
 else if(t<c){show(fD,fJ,fB,WJ,WB,WD,fa,jack,p1,p3);inL(YJ,0xffffff,0xc0a0e0,2,1.9);[fB,fJ,fD].forEach(x=>x.open(1));const k=(t-b)/(c-b);[[p1,-1.9,15.5],[jack,.1,11],[p3,2,13.6]].forEach(([x,px,py],i)=>{at(x,px+Math.sin(t*2+i)*.3,py-k*5,ZC+[-.6,1,-1.6][i],0,'jump',t,0,'scared');x.rotation.x=.75+Math.sin(t*3+i)*.25;x.rotation.z=Math.sin(t*2.5+i*2)*.5;x.p.head.rotation.x=.3;x.p.aL.rotation.set(-2.6,0,-.7+Math.sin(t*20+i)*.3);x.p.aR.rotation.set(-2.6,0,.7-Math.sin(t*20+i)*.3);x.p.lL.rotation.x=Math.sin(t*22+i);x.p.lR.rotation.x=-Math.sin(t*22+i)});
  balls.forEach((x,i)=>{if(i>8)return;x.visible=true;x.scale.setScalar(.8);x.position.set((rnd(i+3)-.5)*10,24-((t*9+rnd(i)*20)%20),ZC-3+rnd(i+6)*3);x.rotation.set(t*3,i,0)});snow(t,.5,t*3);lk(V(0,.5,2.2),V(0,YJ+1,-2.2),74,t*.4-11);FX.shake=.1}
 else{show(st,fa,TD,heap,jack,p1,p3);lit(t,0,0,16);floor(40);const ey=ss(A.tiny-.05,A.tiny+.25,t);const S_=.2;heap.position.set(0,0,-3.2);
  TD.set({x:0,z:1.4,up:0,eye:(ey*(1-.9*Math.max(0,1-Math.abs(t-A.player-.2)*14))),px:Math.sin(t*1.7)*.7,py:t<d?-.1:.5,rz:Math.sin(t*5)*.02});TD.scale.setScalar(S_);
  const j=Math.max(0,t-c);[[p1,-2.35],[jack,0],[p3,2.35]].forEach(([x,px],i)=>{const h=cl(j/.3);at(x,px,lerp(-1.4,0,eo((j-.05*i)/.3))+hop(h)*.8*(h<1?1:0),-1.9+(i==1?-.5:0),-px*.07,'idle',t+i,0,t<e?'scared':['left','scared','right'][i]);x.p.head.rotation.x=.3*(t<e?1:0)});
  if(t<d){const k=(t-c)/(d-c);lk(V(lerp(.9,.2,k),lerp(4,2.7,k),lerp(12,6.4,eo(k*1.1))),V(0,lerp(2.6,1.75,k),0),50,.03)}
  else if(t<e){const k=(t-d)/(e-d);TD.visible=true;tick.visible=true;const q=eo((t-A.only+.15)/.2);tick.position.set(0,lerp(1,2.85,eo((t-d)/.25)),1.3);tick.rotation.z=Math.sin(t*6)*.05;tick.scale.setScalar(.52*eo((t-d)/.25));jack.p.head.rotation.x=.2;lk(V(-.5,2.2,lerp(6.4,5.8,k)),V(0,1.75,0),48,-.03)}
  else{const k=(t-e)/(TL.T-e);[[p1,0,A.goes+.28],[jack,1,A.two],[p3,2,A.three]].forEach(([x,i,w])=>{const q=t-w;if(q>0&&q<.45)x.position.y=hop(q/.45)*1;if(q>0){x.p.aR.rotation.set(-2.9,0,.25);x.face('smile')}});lk(V(.2,4.3,lerp(13,12,eo(k))),V(0,2.5,0),50,0)}}}
];
const proj=(x,y,z)=>{const v=V(x,y,z).project(cam);return[(v.x+1)*W/2,(1-v.y)*H/2]};
const ZT=Q3_+.15,T10=a9.who-.08;
const arrow=(p,q,c,k)=>{if(k<=0)return;const[a,b]=p,[x,y]=q,mx=(a+x)/2+(a>W/2?120:-120),my=(b+y)/2,L=[];for(let i=0;i<=30*k;i++){const s=i/30;L.push([(1-s)*(1-s)*a+2*s*(1-s)*mx+s*s*x,(1-s)*(1-s)*b+2*s*(1-s)*my+s*s*y])}const e=L[L.length-1],f=L[Math.max(0,L.length-4)],an=Math.atan2(e[1]-f[1],e[0]-f[0]);for(const[w,o]of[[40,'#fff'],[24,c]]){g.strokeStyle=g.fillStyle=o;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();L.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.stroke();g.save();g.translate(...e);g.rotate(an);g.beginPath();g.moveTo(34,0);g.lineTo(-22,-34);g.lineTo(-22,34);g.closePath();g.lineWidth=w-22;g.stroke();g.fill();g.restore()}};
function hud(t,i){const y=224;let n=-1,f=0,lab='';if(t<ZT){const r=10*(1-t/ZT);n=Math.ceil(r-.001);f=r/10}else if(t<ZT+.5){n=0}else if(t>=T10){const r=10-(t-T10)*.9;n=Math.ceil(r);f=r/10}
 g.save();
 if(i==6){const A=a7,ed=s=>s*(RW/2+.6);if(t<A.and-.05){arrow(proj(ed(1),YJ+6.5,ZF),proj(ed(1),YB+4,ZF),'#ff3d4a',cl((t-A.did)/.22));arrow(proj(ed(1),YJ+3.5,ZF),proj(ed(1),YD+5,ZF),'#21b95c',cl((t-A.that)/.2))}else if(t>=A.this-.05){arrow(proj(ed(-1),YB+4,ZF),proj(ed(-1),YJ+6.5,ZF),'#ff3d4a',cl((t-A.this)/.2));arrow(proj(ed(-1),YD+5,ZF),proj(ed(-1),YJ+3.5,ZF),'#21b95c',cl((t-A.to)/.2))}}
 if(i==8&&t>=T10)[[p1,a9.goes+.28,'1'],[jack,a9.two,'2'],[p3,a9.three,'3']].forEach(([c,w,s])=>{const q=t-w;if(q<0)return;let[x,yy]=proj(c.position.x,c.position.y+4.75,c.position.z);yy=Math.max(yy,540);const p=1+.5*Math.exp(-q*9);g.save();g.translate(x,yy);g.scale(p,p);g.fillStyle='#fff';g.strokeStyle='#1b1420';g.lineWidth=12;g.beginPath();g.roundRect(-66,-66,132,132,22);g.fill();g.stroke();g.fillStyle='#1b1420';g.textAlign='center';g.textBaseline='middle';g.font='900 110px Mont';g.fillText(s,0,8);g.restore()});
 if(i==0)lab='1, 2 OR 3?';if(i==7&&t>a8.so)lab='ALL TOGETHER';if(i==8&&t>=T10)lab='WHO GOES?';
 g.textAlign='center';g.textBaseline='middle';
 if(n>=0){const low=n<=3;g.translate(W/2,y);const fl_=2*ss(UP+.1,UP+.7,t)-2*ss(BACK,BACK+.4,t);g.rotate(PI*fl_);const p=n==0?1.35:1;g.scale(p,p);g.fillStyle='#fff';g.beginPath();g.arc(0,0,100,0,7);g.fill();g.lineWidth=20;g.strokeStyle='#e9dcef';g.beginPath();g.arc(0,0,84,0,7);g.stroke();g.strokeStyle=low?'#e0244a':'#2fbf4a';g.beginPath();g.arc(0,0,84,-PI/2,-PI/2+6.283*Math.max(0,f));g.stroke();g.fillStyle=low?'#e0244a':'#1b1420';g.font='900 96px Mont';g.fillText(n,0,6);g.scale(1/p,1/p);g.rotate(-PI*fl_);g.translate(-W/2,-y)}
 if(lab){g.font='900 64px Mont';const w=g.measureText(lab).width+72;const t0=i==7?a8.so:i==8?T10:-1,p=t0>0?1+.35*Math.exp(-(t-t0)*9):1;g.translate(W/2,400);g.scale(p,p);g.fillStyle=i==7?'#e0244a':'#1b1420';g.beginPath();g.roundRect(-w/2,-50,w,100,26);g.fill();g.fillStyle='#fff';g.fillText(lab,0,4)}
 g.restore()}
