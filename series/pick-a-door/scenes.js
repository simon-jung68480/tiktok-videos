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
 const ins=new T.Mesh(new T.PlaneGeometry(DW-.95,DH-.4),new T.MeshBasicMaterial({map:inner,fog:false}));ins.position.set(0,DH/2,-.28);b.add(ins);g.bk=bk;g.ins=ins;g.b=b;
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
const PI=Math.PI;
const pg=new T.SphereGeometry(.42,16,12);{const p=pg.attributes.position;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize();const k=.27+.24*Math.pow(Math.abs(Math.sin(v.x*3.1+.6)*Math.sin(v.y*3.1+.9)*Math.sin(v.z*3.1+.5)),.35);p.setXYZ(i,v.x*k,v.y*k,v.z*k)}pg.computeVertexNormals()}
const heap=grp();{for(let i=0;i<150;i++){const b=new T.Mesh(pg,mat([0xfff8e2,0xffefb8,0xffdf80][i%3],{emissive:0x443a20}));const a=rnd(i)*6.283,r=Math.sqrt(rnd(i+8))*5.2;b.position.set(Math.cos(a)*r,(1-r/5.4)*1.1*rnd(i+3)+.15,Math.sin(a)*r*.6);b.rotation.set(i,i,i);b.scale.setScalar(1+rnd(i+5)*.6);b.castShadow=b.receiveShadow=true;heap.add(b)}}
const tick=box(3.6,1.9,.16,0xffffff,.06);{const p=new T.Mesh(new T.PlaneGeometry(3.45,1.75),new T.MeshBasicMaterial({map:ctex(512,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,256);g.strokeStyle='#e0244a';g.lineWidth=16;g.strokeRect(14,14,484,228);g.fillStyle='#e0244a';g.textAlign='center';g.textBaseline='middle';g.font='900 104px Mont';g.fillText('ONLY 1',256,84);g.fillText('PLAYER',256,180)})}));p.position.z=.09;tick.add(p);S.add(tick)}
const far_=t=>far.forEach((g,i)=>{g.rotation.set(Math.sin(t*.3+i)*.3,t*.4*(g.v-.5)+i,Math.sin(i)*.4)});
const lit=(t,tx=0,tz=0,e=24)=>{setSky(0xff6f78,0xffdcb0,45,190);hemi.groundColor.set(0xd88a90);light(10,26,16,tx,0,tz,e,2.5,1.6);rim.color.set(0xff9ac8);rim.position.set(-10,8,-24);rim.target.position.set(0,3,0);rim.intensity=.7;far_(t)};
const at=(c,x,y,z,ry,k,a=0,b=0,f)=>{c.visible=true;c.position.set(x,y,z);c.rotation.y=ry;c.pose(k,a,b);if(f)c.face(f)};
const proj=(x,y,z)=>{const v=V(x,y,z).project(cam);return[(v.x+1)*W/2,(1-v.y)*H/2]};// ---- Pick a Door, part 3: the same room inside the tiny door (portal rendering)
R.localClippingEnabled=true;R.autoClear=false;
const K=12,S_=.28,D=V(0,0,3),G=V(0,-7,14);              // tiny door plane, giant door plane
const inn=p=>p.clone().sub(D).multiplyScalar(K).add(G),outw=p=>p.clone().sub(G).divideScalar(K).add(D);
const armClip=new T.Plane(V(0,0,1),1e5),ghClip=new T.Plane(V(0,0,-1),1e5);
// a hand with real fingers, hanging along -y, palm towards -z
function mkHand(skin,m2){const h=new T.Group(),m=mat(skin,m2||{});const pa=box(.42,.34,.3,m,.08);pa.position.y=-1;h.add(pa);
 h.f=[-.155,-.052,.052,.155].map((x,i)=>{const a=new T.Group();a.position.set(x,-1.14,0);const l=[.13,.155,.15,.12][i],p=box(.094,l+.03,.13,m,.035);p.position.y=-l/2;const b=new T.Group();b.position.y=-l;const q=box(.09,l,.12,m,.035);q.position.y=-l/2+.01;b.add(q);a.add(p,b);a.b=b;h.add(a);return a});
 const th=new T.Group();th.position.set(-.2,-.95,-.06);const t1=box(.12,.26,.13,m,.04);t1.position.y=-.12;th.add(t1);h.add(th);h.th=th;
 h.curl=(c,tx=0,tz=-.55)=>{h.f.forEach((a,i)=>{const q=Array.isArray(c)?c[i]:c;a.rotation.x=q*.95;a.b.rotation.x=q*1.15});th.rotation.set(tx,0,tz)};h.curl(.3);return h}
const JC={skin:0xe8b088,shirt:0x2fbf4a,pants:0x23305e,shoe:0xffffff,hair:0x5a3418,acc:0xf2f2f2,faces:FC};
const fitHand=(c,clip)=>{const[u,l]=c.p.aR.children;l.visible=false;const o=clip?{clippingPlanes:[armClip]}:{};if(clip)u.material=mat(JC.shirt,o);const h=mkHand(JC.skin,o);c.p.aR.add(h);c.h=h;return c};
fitHand(jack,1);
const jk2=fitHand(avatar(JC)),jk3=fitHand(avatar(JC));plate(jk2,'2');plate(jk3,'2');S.add(jk2,jk3);
// giant arm: same arm, 12 times bigger
const gi=new T.Group();{const s=box(.44,3.4,.44,mat(JC.shirt,{clippingPlanes:[ghClip]}),.09);s.position.y=.85;const cf=box(.5,.13,.5,mat(0x1f9338,{clippingPlanes:[ghClip]}),.05);cf.position.y=-.82;gi.h=mkHand(JC.skin,{clippingPlanes:[ghClip]});gi.add(s,cf,gi.h)}
const GH=grp();GH.add(gi);GH.scale.setScalar(K);
// place the giant hand: centre of the palm, downward tilt, side roll
const gha=(x,y,z,dn=0,c=.25,yaw=0,tx=0,tz=-.55)=>{GH.visible=true;GH.matrixAutoUpdate=true;GH.rotation.set(0,PI+yaw,0);gi.rotation.set(-PI/2+dn,0,0);const d=V(0,Math.sin(dn),Math.cos(dn)).applyAxisAngle(V(0,1,0),yaw);GH.position.set(x,y,z).addScaledVector(d,K);gi.h.curl(c,tx,tz)};
// or exactly what Jack's arm does in the tiny door
const ghAuto=(c)=>{jack.updateMatrixWorld(true);const p=V(),q=new T.Quaternion(),s=V();jack.p.aR.matrixWorld.decompose(p,q,s);GH.visible=true;GH.position.copy(inn(p));GH.quaternion.copy(q);gi.rotation.set(0,0,0);gi.h.curl(c);jack.h.curl(c)};
// doors
const GD=mkDoor(0xff5fc8,'?',blackT);GD.traverse(m=>{m.castShadow=m.receiveShadow=false});
const hole=d=>{const m=new T.Mesh(new T.PlaneGeometry(DW-.95,DH-.4),new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide}));m.position.copy(d.ins.position);m.renderOrder=-100;m.visible=false;d.b.add(m);return m};
const hT=hole(TD),hG=hole(GD);GD.bk.material=new T.MeshBasicMaterial({color:0x24103f,fog:false});
const doors=(t,o={})=>{const a={x:0,y:0,z:D.z+.28*S_,eye:1-.95*Math.max(0,1-Math.abs(((t*.37)%1)-.5)*40),px:Math.sin(t*1.3)*.6,py:-.1,open:2.75,...o};TD.set(a);TD.scale.setScalar(S_);GD.set({...a,rz:0});GD.scale.setScalar(S_*K);const p=inn(V(0,0,a.z));GD.position.copy(p)};
import {mergeGeometries as MG} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
{heap.clear();const lob=[[0,0,0,.27],[.24,.08,.05,.2],[-.2,.12,.1,.21],[.02,.24,-.08,.2],[-.05,-.12,.2,.19],[.08,-.05,-.22,.2]].map(q=>{const s=new T.SphereGeometry(q[3],9,7);s.translate(q[0],q[1],q[2]);return s}),pk=MG(lob),ms=[0xfff8e2,0xffefb8,0xffdf80].map(c=>mat(c,{emissive:0x332a14}));for(let i=0;i<230;i++){const b=new T.Mesh(pk,ms[i%3]),a=rnd(i)*6.283,q=Math.sqrt(rnd(i+8));b.position.set(Math.cos(a)*q*2.6,(1-q*q)*1.5*(.35+.65*rnd(i+3))+.15,Math.sin(a)*q*2);b.rotation.set(i,i*2,i);b.scale.setScalar(1+rnd(i+5)*.5);b.castShadow=b.receiveShadow=true;heap.add(b)}}
// ---- portal passes. PM = {n: levels seen through the tiny door} or {out:1} (seen through the giant door)
let PM=null;const cIn=new T.Plane(V(0,0,-1),G.z),cOut=new T.Plane(V(0,0,1),-D.z);
const pass=(p,near,pl)=>{cam.position.copy(p);sky.position.copy(p);cam.near=near;cam.updateProjectionMatrix();cam.updateMatrixWorld();R.clippingPlanes=pl;R.clearDepth();R.render(S,cam)};
const draw=()=>{R.clear();const p0=cam.position.clone(),f0=S.fog.near,f1=S.fog.far,lv=(PM&&PM.lv)||(()=>{});R.shadowMap.needsUpdate=true;
 hT.visible=hG.visible=false;TD.ins.visible=TD.bk.visible=GD.ins.visible=GD.bk.visible=true;
 if(PM&&PM.n){TD.bk.visible=GD.bk.visible=GD.ins.visible=false;const P=[p0];for(let k=1;k<=PM.n;k++)P.push(inn(P[k-1]));
  for(let k=PM.n;k>=0;k--){hT.visible=k<PM.n;TD.ins.visible=k==PM.n;S.fog.near=f0+(k?P[k].distanceTo(V(0,0,0)):0);S.fog.far=f1+(k?P[k].distanceTo(V(0,0,0)):0);lv(k);pass(P[k],k?.4:.03,k?[cIn]:[])}}
 else if(PM&&PM.out){const gh=GH.visible;GD.visible=false;GH.visible=false;lv(-1);pass(outw(p0),.01,[cOut]);GD.visible=true;GH.visible=gh;GD.bk.visible=GD.ins.visible=false;hG.visible=true;lv(0);pass(p0,.1,[])}
 else pass(p0,.05,[]);
 S.fog.near=f0;S.fog.far=f1;cam.position.copy(p0);cam.updateMatrixWorld();R.clippingPlanes=[]};
// ---- helpers
const ALL=[st,fa,jack,jk2,jk3,p1,p3,TD,GD,GH,heap,tick];
const show=(...o)=>{PM=null;show0(...o);ALL.forEach(x=>x.visible=o.includes(x));armClip.constant=ghClip.constant=1e5;heap.scale.setScalar(1);heap.position.set(-4.4,0,-1);tick.scale.setScalar(.5);tick.rotation.set(0,0,0);for(const c of[jack,p1,p3,jk2,jk3]){c.rotation.set(0,0,0);c.scale.setScalar(1);c.p.head.rotation.set(0,0,0);c.p.body.scale.setScalar(1)}};
const W3=(t,...o)=>{show(st,fa,TD,GD,GH,heap,jack,p1,p3,...o);floor(11,2.4);lit(t,0,3,20);doors(t)};
const kneel=(c,x,z,ry,lean=.12,f)=>{at(c,x,0,z,ry,'idle',0,0,f);const b=c.p;b.body.position.y=-.8;b.body.rotation.x=lean;b.lL.rotation.x=b.lR.rotation.x=1.5-lean;b.head.rotation.x=-lean*.7};
// Jack kneels with his right arm in the tiny door (arm exactly at x = 0)
const armIn=(t,dz=0,f='scared',ry=0)=>{kneel(jack,.82,D.z+.72+dz,PI,.1,f);jack.p.aR.rotation.set(-PI/2-.1,0,0);jack.p.aL.rotation.set(-.35,0,-.25);jack.p.head.rotation.y=ry;armClip.constant=-D.z};
// Jack looks through the tiny door with one eye
const peek=(t,x=.19)=>{kneel(jack,x,D.z+2.2,PI,.45,'idle');jack.p.head.rotation.x=-.45;jack.p.aL.rotation.set(-.9,0,-.35);jack.p.aR.rotation.set(-.9,0,.35)};
const fear=(c,t)=>{c.p.aL.rotation.set(-2.6+Math.sin(t*17)*.3,0,-.35);c.p.aR.rotation.set(-2.6-Math.sin(t*17)*.3,0,.35)};
const lk=look,wig=t=>[.25,.02+.8*(.5+.5*Math.sin(t*13)),.9,.95];
const hang_=(c,t)=>{c.pose('idle',t);c.p.lL.rotation.x=.25+Math.sin(t*9)*.45;c.p.lR.rotation.x=.25-Math.sin(t*9)*.45;c.p.aL.rotation.set(-.3,0,-.9-Math.sin(t*8)*.2)};
// c holds the smaller one m by the collar
const holds=(c,m,t,sc)=>{c.p.aR.rotation.set(-1.45,0,-.15);c.h.curl([.55,.8,.9,.95],0,-.1);c.updateMatrixWorld(true);const p=c.p.aR.localToWorld(V(-.1,-1.38,-.14));m.visible=true;hang_(m,t+.3);m.scale.setScalar(sc);m.position.set(p.x,p.y-2.45*sc,p.z);m.rotation.set(0,c.rotation.y+.0,Math.sin(t*5)*.08)};
const b1=B[1].a,b2=B[2].a,b3=B[3].a,b4=B[4].a,b5=B[5].a,b7=B[7].a,b8=B[8].a,PICK=b7.picks-.08,WH=b8.whose-.08;
const SC=[
// 1 the giant hand
(t,u,A)=>{W3(t);const c=A.whose-.08;armIn(t,0,'scared',Math.sin(t*3)*.25);
 const q=eo(u/.5);
 if(t<c){const k=u/c;gha(0,lerp(9.6,8.2,q)+Math.sin(t*2)*.25,lerp(7.5,4.2,q),.12,.12+.12*Math.sin(t*6));heap.visible=false;at(p1,3.3,0,2.2,PI-.2,'idle',t,0,'scared');fear(p1,t);at(p3,-2.2,0,3.4,PI+.2,'idle',t+1,0,'scared');fear(p3,t+1);p1.p.head.rotation.x=p3.p.head.rotation.x=-.3;
  lk(V(lerp(2.6,1.9,k),lerp(2.5,2.9,k),lerp(-8.2,-7.4,k)),V(.1,lerp(6,5.6,k),5),66,.03);FX.shake=.3*Math.exp(-u*5)}
 else{const k=(t-c)/(B[1].s-c);gha(0,9+Math.sin(t*2)*.25,5.6,.1,.15+.12*Math.sin(t*6));heap.visible=false;at(p1,3.3,0,2.8,PI-.1,'idle',t,0,'scared');at(p3,-2.3,0,2.8,PI+.1,'idle',t+1,0,'scared');[p1,p3].forEach((x,i)=>{x.p.head.rotation.x=-.45;x.p.aL.rotation.set(-.6,0,-.5);x.p.aR.rotation.set(-.6,0,.5)});
  lk(V(lerp(-.2,.4,k),lerp(2,2.3,k),lerp(-7.9,-8.5,k)),V(.5,lerp(5.2,4.9,k),4),60,-.03)}},
// 2 run, hide
(t,u,A)=>{W3(t);const c=b1.three-.35;armIn(t);
 if(t<c){const k=u/(c-B[1].s);at(p1,lerp(-1.6,-.6,k)+Math.sin(t*5)*.3,0,lerp(1.5,-3.4,k),PI,'run',t*18,0,'scared');fear(p1,t);p3.visible=false;heap.visible=false;gha(lerp(-.4,-.8,k),7+Math.sin(t*9)*.5,lerp(6,2.5,k),.25,.3+.25*Math.sin(t*9));lk(V(.8,1.9,lerp(-6.6,-8.6,k)),V(-.3,4,2),62,.05*Math.sin(t*3));FX.shake=.07}
 else{p1.visible=false;const q=t-c,h=b1.hides-.08-c,j=cl(q/h);heap.position.set(-3.2,0,-1);heap.scale.set(.95,.95,1);const s=q>h?1:0,pk=ss(h+.3,h+.5,q);at(p3,lerp(.6,-3.2,j),s?lerp(-3.4,-.95,pk):hop(j)*2.2-lerp(0,2.2,Math.max(0,j-.8)*5),-1,s?PI:PI+1.3,s?'idle':'jump',t,0,(t*2%1)>.5&&pk>.9?'left':pk>.9?'right':'scared');
  gha(1.2+Math.sin(t*2)*1,9,3,.15,.2+.15*Math.sin(t*5));const k=q/(B[2].s-c);lk(V(lerp(-.6,-2.2,eo(k)),lerp(3,2.3,k),lerp(-9,-7,eo(k))),V(lerp(-1.2,-2.9,eo(k)),lerp(3.4,2.1,eo(k)),0),54,-.03);FX.shake=s?.15*Math.exp(-(q-h)*8):0}},
// 3 his arm is in the tiny door
(t,u,A)=>{W3(t);const c=A.his-.08;p3.visible=false;heap.visible=false;
 if(t<c){const k=u/(c-B[2].s);p1.visible=false;armIn(t,0,'idle',lerp(-.3,.1,k));if(k>.55)jack.face((t*3%1)>.5?'left':'right');gha(-.5,10.2,3.5,.05,.2+.1*Math.sin(t*5));lk(V(lerp(2.6,2.2,k),2.3,lerp(-1.4,-.6,k)),V(.75,1.9,3.8),50,.03)}
 else{const k=(t-c)/(B[3].s-c);at(p1,-5,0,-4,.4,'idle',t,0,'scared');PM={n:1,lv:k=>{GH.visible=k>0;p3.visible=false}};armIn(t,.05*Math.sin(t*3),'scared',lerp(0,.25,k));ghAuto(.25);lk(V(lerp(-4.6,-2.7,eo(k)),lerp(3.2,2.3,eo(k)),lerp(9.4,7.9,eo(k))),V(.25,1.35,3.2),44,.03)}},
// 4 one finger
(t,u,A)=>{W3(t);const c=A.the-.08;
 if(t<c){const k=u/(c-B[3].s);armIn(t);const w=t>A.moves?wig(t):[.25,.25,.9,.95];heap.visible=false;gha(0,8,4.6,.08,w);at(p1,-3.6,0,-1.5,0,'idle',t,0,'scared');at(p3,3.6,0,-1.8,0,'idle',t,0,'scared');[p1,p3].forEach(x=>{x.p.head.rotation.x=-.4});lk(V(lerp(-9.4,-8.4,k),lerp(4.6,5,k),lerp(-6.4,-5.8,k)),V(.6,5.2,3.4),58,.04)}
 else{armIn(t);const s=.5+.5*Math.sin(t*13);heap.visible=false;gha(0,7.6,3.6,.12,wig(t));const k=(t-c)/(B[4].s-c);at(p1,-2.6,0,.4,.25,'idle',t,0,s>.5?'left':'right');at(p3,2.8,0,.8,-.25,'idle',t,0,s>.5?'left':'right');p1.rotation.y=PI;p3.rotation.y=PI;[p1,p3].forEach(x=>{x.p.head.rotation.x=-.35-.25*s});lk(V(lerp(-.7,.1,k),lerp(2.2,2.5,k),lerp(-7,-6.6,k)),V(.1,4.9,3),62,-.03);FX.shake=.04}},
// 5 he looks inside
(t,u,A)=>{W3(t);const c=b4.inside+.25;GH.visible=false;heap.visible=false;
 if(t<c){const k=u/(c-B[4].s),q=ss(0,.7,k);p1.visible=p3.visible=false;PM={n:1,lv:k=>{p1.visible=p3.visible=k>0}};peek(t,lerp(.9,.19,q));jack.position.z+=lerp(.9,0,q);at(p1,-3.4,0,6.5,PI,'idle',t);at(p3,3.6,0,7,PI,'idle',t);lk(V(lerp(-3,-2.3,k),lerp(2.3,2,k),lerp(7.6,6.3,k)),V(.05,1.45,3.5),44,.03)}
 else{const k=(t-c)/(B[5].s-c),z=eo(k*1.1);PM={n:2,lv:k=>{jack.visible=k>0;p1.visible=p3.visible=k>0}};peek(t,.5);at(p1,-3,0,5,.1,'idle',t,0,'scared');fear(p1,t);p1.p.head.rotation.x=-.5;at(p3,3.9,0,5.6,-.1,'idle',t+1,0,'scared');fear(p3,t+1);p3.p.head.rotation.x=-.5;
  lk(V(lerp(-.2,-.12,z),lerp(2.0,1.45,z),lerp(4.5,3.3,z)),V(lerp(0,.02,z),lerp(1.0,.62,z),lerp(2.2,2.2,z)),lerp(50,44,z),.03*(1-z))}},
// 6 the giant eye
(t,u,A)=>{W3(t);const c=A.there-.08;GH.visible=false;peek(t);
 if(t<c){const k=u/(c-B[5].s);p3.visible=heap.visible=false;jack.visible=false;at(p1,0,0,-1,PI,'idle',t,0,k<.45?'idle':'scared');p1.p.head.rotation.x=-.5*ss(.35,.65,k);p1.p.aL.rotation.set(-.5*ss(.4,.6,k),0,-.6*ss(.4,.6,k));p1.p.aR.rotation.set(-.5*ss(.4,.6,k),0,.6*ss(.4,.6,k));TD.visible=false;GD.visible=false;lk(V(lerp(1,.5,k),lerp(2.3,1.5,k),lerp(-5.2,-4.3,k)),V(0,2.5,-1),50,.04);FX.dark=.25*ss(.4,.9,k)}
 else{const k=(t-c)/(B[6].s-c);heap.visible=false;PM={out:1,lv:l=>{p1.visible=p3.visible=l==0;if(l<0){jack.face(k<.38?'idle':k<.66?'left':k<.72?'idle':'right');const a=V();peek(t);jack.face(k<.4?'idle':k<.7?'left':'right')}else{peek(t);jack.visible=true}}};at(p1,-2.3,0,.6,0,'idle',t,0,'scared');fear(p1,t);p1.p.head.rotation.x=-.4;at(p3,2.6,0,1.2,0,'idle',t+1,0,'scared');fear(p3,t+1);p3.p.head.rotation.x=-.4;lk(V(lerp(.7,.2,k),lerp(2.6,3,k),lerp(-9,-7,k)),V(0,lerp(8.2,8.8,k),8),lerp(66,60,k),-.03);FX.shake=.25*Math.exp(-(t-c)*6)}},
// 7 the same room, forever
(t,u,A)=>{W3(t);GH.visible=false;const L=B[7].s-B[6].s,k=u/L,s=.05+2.9*lerp(k,ss(0,1,k),.5),f=s-Math.floor(s);
 peek(t,.85);at(p1,-3.3,0,6.2,PI+.3,'idle',t,0,'scared');at(p3,4,0,5.4,PI-.4,'idle',t+1,0,'scared');fear(p1,t);fear(p3,t+1);heap.position.set(-4.2,0,-2);
 PM={n:3};const F=V(0,(K*D.y-G.y)/(K-1),(K*D.z-G.z)/(K-1)),o=V(-.2,1.2,1).multiplyScalar(Math.pow(K,f));
 // three zooms of x12: s and s+1 give the same picture
 const p=F.clone().add(o);lk(p,F.clone().addScaledVector(V(.1,.25,0),Math.pow(K,f)*.35),62,.12*Math.sin(u*1.3))},
// 8 he picks up himself
(t,u,A)=>{W3(t);heap.visible=false;const c=A.so-.1,d=PICK,e=A.up+.12;
 if(t<c){const k=u/(c-B[7].s),q=eo((t-A.only+.1)/.25);GH.visible=p1.visible=p3.visible=false;GD.visible=false;at(jack,1.9,0,3.9,PI-.25,'idle',t,0,k<.7?'idle':'smile');jack.p.aR.rotation.set(-2.2*ss(.72,.85,k),0,.3);jack.p.aL.rotation.set(0,0,-.1);doors(t,{open:0});GD.visible=false;TD.rotation.y=PI;tick.visible=q>0;tick.position.set(-.15,lerp(1,4.1,q),2.9);tick.rotation.set(0,PI,Math.sin(t*6)*.05);tick.scale.setScalar(.72*Math.max(.01,q));lk(V(lerp(.5,.8,k),2.7,lerp(-5.6,-5.1,k)),V(.75,2.6,3),52,.03)}
 else if(t<d){const k=(t-c)/(d-c);p3.visible=false;p1.visible=false;armIn(t,0,'smile');gha(.9,lerp(11,5.6,ss(0,1,k)),lerp(8.5,5.9,k),.55,[.35,.45,.6,.7],0,0,-.7);lk(V(lerp(2.4,2,k),lerp(1.6,1.8,k),lerp(-4.6,-4,k)),V(.6,lerp(3.6,3.3,k),4),60,-.04)}
 else if(t<e){const k=(t-d)/(e-d),y=3.4*k*k;at(p1,-2.8,0,4.6,PI+.5,'idle',t,0,'scared');at(p3,4.2,0,5,PI-.5,'idle',t,0,'scared');p1.p.head.rotation.x=p3.p.head.rotation.x=-.2-.3*k;at(jack,.9,y,4,PI,'idle',t,0,'scared');hang_(jack,t);jack.p.aR.rotation.set(-.3,0,.9);jack.h.curl(.2);gha(1.5,y+4.35,6,.75,[.62,.95,1,1],0,0,-.1);lk(V(1.9,2.4,lerp(-6,-6.6,k)),V(.8,lerp(3.2,4.4,k),4),56,.03);FX.shake=.2*Math.exp(-(t-d)*9)}
 else{const k=(t-e)/(B[8].s-e);show(fa,GH,jack);lit(t,0,3,8);at(jack,.9,8,4,PI,'idle',t,0,'smile');hang_(jack,t);jack.rotation.y=PI+.35;gha(1.5,12.35,6,.75,[.62,.95,1,1],0,0,-.1);holds(jack,jk2,t,1/12);jk2.face('smile');holds(jk2,jk3,t,1/144);const q=jk2.position,z=ss(.1,.8,k);lk(V(lerp(.5,q.x+.1,z),lerp(10,q.y+.22,z),lerp(-2.2,q.z-1.0,z)),V(lerp(.8,q.x+.03,z),lerp(10.3,q.y+.25,z),lerp(4,q.z,z)),lerp(52,48,z),.04)}},
// 9 out, tiny, the shoe
(t,u,A)=>{const c=A.but-.08,d=A.and-.1;
 if(t<c){W3(t);heap.visible=false;const k=u/(c-B[8].s),y=lerp(1.5,7,k),z=lerp(5,13.5,k*k);at(p1,-2.4,0,2,0,'idle',t,0,'scared');at(p3,2.6,0,2.4,0,'idle',t,0,'scared');[p1,p3].forEach(x=>{x.p.head.rotation.x=-.4;x.p.aR.rotation.set(-2.7,0,.2+Math.sin(t*12)*.3)});PM={out:1,lv:l=>{p1.visible=p3.visible=l==0;if(l<0){ghClip.constant=1e5;jack.scale.setScalar(1);armIn(t,.55*k,'smile')}else{ghClip.constant=G.z+.6;armClip.constant=1e5;at(jack,0,y,z,PI,'idle',t,0,'scared');hang_(jack,t)}}};gha(.6,y+4.35,z+2,.5,[.62,.95,1,1],0,0,-.1);lk(V(1,1.8,lerp(-7,-5.5,k)),V(0,lerp(5.5,7.4,k),8),62,.03);FX.flash=.8*ss(.75,1,k)}
 else{show(st,fa,TD,jk2,p1);floor(40);lit(t,0,4,7);doors(t,{open:2.75});GD.visible=false;const X=-.95,Z=4.3,s=1/12;
  const land=cl((t-c)/.3);at(jk2,X,hop(1-land*.5)*.35*(land<1?1:0),Z,PI-.1,'idle',t,0,'scared');jk2.scale.setScalar(s);
  if(t<d){const k=(t-c)/(d-c);p1.visible=false;jk2.p.head.rotation.y=Math.sin(t*9)*.6;jk2.p.aL.rotation.z=-.7;jk2.p.aR.rotation.z=.7;jk2.rotation.y=PI/2+.5+PI;lk(V(lerp(X-.45,X-2.3,eo(k)),lerp(.24,.9,eo(k)),Z+lerp(.35,2.6,eo(k))),V(lerp(X,-.45,eo(k)),lerp(.16,.5,eo(k)),lerp(Z,Z-1,eo(k))),lerp(50,60,eo(k)),.02);FX.flash=.8*Math.exp(-(t-c)*9)}
  else{const e=WH,q=ss(0,1,(t-d)/(e-d)),w=t>e?Math.sin(t*3)*.03:0;TD.visible=false;at(p1,X-.31+.02,lerp(2.1,.56,q)+w,Z+.05,PI,'idle',t,0,'idle');p1.p.lR.rotation.x=-.9;p1.p.lL.rotation.x=.12;
   fear(jk2,t);jk2.p.head.rotation.x=-.5;const k=(t-d)/(TL.T-d);lk(V(X+lerp(.25,.12,k),lerp(.13,.17,k),Z-lerp(1.25,1.5,eo(k))),V(X+.02,lerp(.34,.26,q),Z),66,.03);FX.shake=.02*q}}}
];
const card=(x,y,s,q,c)=>{if(q<0)return;const p=1+.5*Math.exp(-q*9);g.save();g.translate(x,y);g.scale(p,p);g.fillStyle='#fff';g.strokeStyle=c;g.lineWidth=14;g.beginPath();g.roundRect(-70,-70,140,140,24);g.fill();g.stroke();g.fillStyle='#1b1420';g.textAlign='center';g.textBaseline='middle';g.font='900 112px Mont';g.fillText(s,0,8);g.restore()};
function hud(t,i){const y=224;let n=-1,f=0,lab='',t0=-1;if(t<PICK){const r=10*(1-t/PICK);n=Math.ceil(r-.001);f=r/10}else if(t<PICK+.6)n=0;else if(t>=WH){const r=10-(t-WH)*.9;n=Math.ceil(r);f=r/10}
 g.save();const A=B[0].a;
 if(i==0){lab='WHOSE HAND?';if(t>A.one-.1)[[p1,A.one,'1',0],[jack,A.two,'2',-.8],[p3,A.three,'3',0]].forEach(([c,w,s,dy])=>{const[x,yy]=proj(c.position.x,4.9+dy,c.position.z);card(cl(x,110,970),yy,s,t-w+.05,'#1b1420')})}
 if(i==8&&t>=WH){lab='WHOSE SHOE?';t0=WH;[[230,b8.one,'1'],[490,b8.two,'2'],[750,b8.three,'3']].forEach(([x,w,s])=>card(x,1570,s,t-w+.05,'#e0244a'))}
 g.textAlign='center';g.textBaseline='middle';
 if(n>=0){const low=n<=3;g.translate(W/2,y);const p=n==0?1.35:1;g.scale(p,p);g.fillStyle='#fff';g.beginPath();g.arc(0,0,100,0,7);g.fill();g.lineWidth=20;g.strokeStyle='#e9dcef';g.beginPath();g.arc(0,0,84,0,7);g.stroke();g.strokeStyle=low?'#e0244a':'#2fbf4a';g.beginPath();g.arc(0,0,84,-PI/2,-PI/2+6.283*Math.max(0,f));g.stroke();g.fillStyle=low?'#e0244a':'#1b1420';g.font='900 96px Mont';g.fillText(n,0,6);g.scale(1/p,1/p);g.translate(-W/2,-y)}
 if(lab){g.font='900 64px Mont';const w=g.measureText(lab).width+72,p=t0>0?1+.35*Math.exp(-(t-t0)*9):1;g.translate(W/2,400);g.scale(p,p);g.fillStyle='#1b1420';g.beginPath();g.roundRect(-w/2,-50,w,100,26);g.fill();g.fillStyle='#fff';g.fillText(lab,0,4)}
 g.restore()}
