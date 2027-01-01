// ---- Pick a Door: cast
const FC=['smile','run','idle','scared','left','right'];
const numT=(s,bg,fg)=>ctex(256,256,g=>{g.fillStyle=bg;g.fillRect(0,0,256,256);g.strokeStyle=fg;g.lineWidth=14;g.strokeRect(12,12,232,232);g.fillStyle=fg;g.font='900 190px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,138)});
const plate=(c,n)=>{const b=box(1.14,1.14,.1,0xffffff,.05);b.position.set(0,1.82,-.73);const p=new T.Mesh(new T.PlaneGeometry(1.06,1.06),new T.MeshLambertMaterial({map:numT(n,'#ffffff','#1b1420'),emissive:0x333333}));p.rotation.y=Math.PI;p.position.set(0,1.82,-.79);c.p.body.add(b,p)};
const jack=avatar({skin:0xe8b088,shirt:0x2fbf4a,pants:0x23305e,shoe:0xffffff,hair:0x5a3418,acc:0xf2f2f2,faces:FC});
const p1=avatar({skin:0x8a5a3a,shirt:0xffffff,pants:0xff7a2a,shoe:0xff7a2a,hair:0x1b1420,acc:0xff7a2a,faces:FC});for(const x of[-.5,.5]){const b=box(.5,.5,.5,0x1b1420,.2);b.position.set(x,1.55,-.1);p1.p.head.add(b)}
const p3=avatar({skin:0xf2d0b0,shirt:0x7a4be0,pants:0x2b2340,shoe:0xffd23c,hair:0xff8a2a,acc:0x7a4be0,faces:FC});{const b=box(1.3,.25,.2,0xffffff,.05);b.position.set(0,.95,.58);p3.p.head.add(b)}
plate(jack,'2');plate(p1,'1');plate(p3,'3');S.add(jack,p1,p3);
// ---- interiors
const beach=ctex(384,800,(g,w,h)=>{g.fillStyle='#6fd0ff';g.fillRect(0,0,w,h);g.fillStyle='#fff3a8';g.beginPath();g.arc(270,150,62,0,7);g.fill();g.fillStyle='#1f9ad8';g.fillRect(0,380,w,160);g.fillStyle='#fff';for(let i=0;i<5;i++)g.fillRect(20+i*80,420+(i%2)*40,46,8);g.fillStyle='#ffe09a';g.fillRect(0,530,w,270);g.fillStyle='#8a5a34';g.fillRect(70,300,26,300);g.fillStyle='#2fa84a';for(const a of[-.9,-.3,.35,.95]){g.save();g.translate(83,300);g.rotate(a);g.fillRect(-16,-130,32,130);g.restore()}g.fillStyle='#ff4a5a';g.fillRect(200,600,110,60)});
const disco=ctex(384,800,(g,w,h)=>{g.fillStyle='#2a0f5e';g.fillRect(0,0,w,h);['#ff4ab0','#35e0ff','#ffe03a'].forEach((c,i)=>{g.globalAlpha=.5;g.fillStyle=c;g.beginPath();g.moveTo(60+i*130,0);g.lineTo(i*130-60,600);g.lineTo(120+i*130,600);g.fill()});g.globalAlpha=1;for(let i=0;i<6;i++)for(let j=0;j<4;j++){g.fillStyle=['#ff4ab0','#35e0ff','#ffe03a','#7be04f'][(i*3+j)%4];g.fillRect(i*64,600+j*50,60,46)}g.fillStyle='#fff';g.font='900 130px Mont';g.fillText('♪',150,300);g.beginPath();g.arc(192,110,54,0,7);g.fill()});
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
const D1=mkDoor(0xf0323c,'1',beach),D2=mkDoor(0x1f78f0,'2',disco),D3=mkDoor(0xffc21a,'3',blackT),DS=[D1,D2,D3],DX=[-4.55,0,4.55],DZ=-11;
// ---- main set: a checkerboard in the sky
const st=grp(),TS=2.4,NX=13,NZ=17,fl=new T.InstancedMesh(new T.BoxGeometry(TS*.985,1,TS*.985),mat(0xffffff),NX*NZ);fl.frustumCulled=false;fl.castShadow=fl.receiveShadow=true;st.add(fl);
for(let i=0;i<NX*NZ;i++)fl.setColorAt(i,new T.Color((i%NX+Math.floor(i/NX))%2?0x2a2140:0xffffff));
const fm_=new T.Matrix4(),fq=new T.Quaternion(),fe=new T.Euler();
const floor=(F,J=2.2)=>{for(let r=0;r<NZ;r++)for(let c=0;c<NX;c++){const i=r*NX+c,z=-16.8+r*TS,q=Math.max(0,z-F+(rnd(i)-.5)*J);fe.set(q*.16*(rnd(i+5)-.3),0,q*.2*(rnd(i+9)-.5));fq.setFromEuler(fe);fm_.compose(V((c-6)*TS,-.5-q*q*.42,z),fq,V(1,1,1));fl.setMatrixAt(i,fm_)}fl.instanceMatrix.needsUpdate=true};
const far=[...Array(26)].map((_,i)=>{const g=new T.Group(),c=[0xf0323c,0x1f78f0,0xffc21a,0x2fbf4a,0xff7ab8,0x7a4be0][i%6];const a=box(3.9,8,.8,new T.Color(c).multiplyScalar(.7).getHex(),.1),b=box(3,7.2,.9,c,.05);a.castShadow=b.castShadow=false;const k=box(.4,.4,1.2,0xffe08a,.1);k.position.set(1.1,0,0);g.add(a,b,k);const an=rnd(i)*6.283,R=38+rnd(i+50)*45;g.position.set(Math.cos(an)*R,-16+rnd(i+99)*62,Math.sin(an)*R);g.v=rnd(i+4);st.add(g);return g});
const ct_=ctex(512,64,g=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#ff5fa2':'#fff0e0';g.fillRect(i*32,0,32,64)}});ct_.wrapS=T.RepeatWrapping;ct_.repeat.x=2;
const cur=[-1,1].map(s=>{const m=new T.Mesh(new T.BoxGeometry(.5,17,34),mat(0xffffff,{map:ct_}));m.castShadow=m.receiveShadow=true;m.s=s;st.add(m);return m});
const isl=[-1,1].map(s=>{const g=new T.Group();for(let i=0;i<9;i++){const b=box(TS*.985,1,TS*.985,i%2?0x2a2140:0xffffff,.02);b.position.set((i%3-1)*TS,-.5,(Math.floor(i/3)-1)*TS);g.add(b)}g.position.set(s*20.6,0,0);st.add(g);return g});
// door signs: heat, notes, dots
const heat=[...Array(16)].map(()=>{const s=glow(0xff5a20,2,.5);S.add(s);return s});
const notT=ctex(128,128,g=>{g.fillStyle='#fff';g.strokeStyle='#123a8a';g.lineWidth=10;g.lineJoin='round';const P=()=>{g.beginPath();g.ellipse(40,98,20,15,-.3,0,7);g.ellipse(96,86,20,15,-.3,0,7)};P();g.stroke();g.fill();for(const k of[0,1]){g.strokeStyle=k?'#fff':'#123a8a';g.lineWidth=k?11:20;g.beginPath();g.moveTo(56,96);g.lineTo(56,32);g.lineTo(112,20);g.lineTo(112,84);g.stroke()}P();g.fill()});
const notes=[...Array(10)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:notT,transparent:true,depthWrite:false,fog:false}));S.add(s);return s});
const dots=[...Array(3)].map(()=>{const b=new T.Mesh(new T.SphereGeometry(.3,16,12),new T.MeshBasicMaterial({color:0xffffff}));S.add(b);return b});
const hot=(t)=>heat.forEach((s,i)=>{const k=(t*.7+i/16)%1;s.visible=true;s.position.set(DX[0]+(i%2?1:-1)*(1.7+rnd(i)*.6)+Math.sin(t*3+i)*.3,k*9,DZ+1);s.scale.setScalar(1+2*(1-k));s.material.opacity=.6*(1-k)});
const song=(t)=>notes.forEach((s,i)=>{const k=(t*.55+i/10)%1;s.visible=true;s.position.set(DX[1]+(i%2?1:-1)*(1.7+rnd(i)*.9)+Math.sin(t*4+i)*.3,2.6+k*6.5,DZ+1.2+k);s.scale.setScalar(.5+1.1*Math.sin(Math.PI*k));s.material.opacity=Math.sin(Math.PI*k)});
// ---- the dark room with three levers
const rm=grp();{const w=new T.Mesh(new T.BoxGeometry(18,20,26),new T.MeshLambertMaterial({color:0x3a2c6a,side:T.BackSide}));w.position.set(0,9.9,5);w.receiveShadow=true;rm.add(w)}rm.position.set(300,0,0);
const LC=[0xff3d4a,0x35e07a,0x4aa8ff],lev=LC.map((c,i)=>{const g=new T.Group(),p=box(2.5,4.4,.4,0x6a5aa8,.1),s=box(.5,2.6,.3,0x120a22,.05);s.position.set(0,-.3,.12);const h=new T.Group();h.position.set(0,-.3,.2);const a=box(.28,2,.28,0xd8d8ee,.05);a.position.y=1;const k=new T.Mesh(new T.SphereGeometry(.48,18,14),mat(c));k.position.y=2;h.add(a,k);h.rotation.x=.75;g.add(p,s,h);const n=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:ctex(256,256,g=>{g.fillStyle='#fff';g.font='900 230px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,128,140)}),transparent:true}));n.position.set(0,3.3,.2);const gl=glow(c,5,.6);gl.position.set(0,1.6,1.3);g.add(n,gl);g.position.set((i-1)*3.1,6,-7.6);g.n=n;g.gl=gl;g.k=k;g.c=c;g.h=h;rm.add(g);return g});
const lamp=new T.PointLight(0xffffff,0,40,1.2);S.add(lamp);
// ---- helpers
const show=(...o)=>{show0(...o);[st,rm,jack,p1,p3,D1,D2,D3].forEach(x=>x.visible=o.includes(x));heat.concat(notes,dots).forEach(x=>x.visible=false);lamp.intensity=0;S.fog.color.set(0xffffff);for(const c of[jack,p1,p3]){c.rotation.set(0,0,0);c.scale.setScalar(1);c.p.head.rotation.set(0,0,0)}cur.forEach(c=>{c.visible=true;c.position.set(c.s*15.9,8,0);c.rotation.z=0})};
const lit=(t,tx=0,tz=0,e=24)=>{setSky(0xff6f78,0xffdcb0,45,190);hemi.groundColor.set(0xd88a90);light(10,26,16,tx,0,tz,e,2.5,1.6);rim.color.set(0xff9ac8);rim.position.set(-10,8,-24);rim.target.position.set(0,3,0);rim.intensity=.7;far.forEach((g,i)=>{g.rotation.set(Math.sin(t*.3+i)*.3,t*.4*(g.v-.5)+i,Math.sin(i)*.4)})};
const at=(c,x,y,z,ry,k,a=0,b=0,f)=>{c.visible=true;c.position.set(x,y,z);c.rotation.y=ry;c.pose(k,a,b);if(f)c.face(f)};
const rest=(t,o=[{},{},{}])=>DS.forEach((d,i)=>d.set({x:DX[i],z:DZ,...o[i]}));
const sing=t=>({sy:1+Math.abs(Math.sin(t*7))*.035,rz:Math.sin(t*7)*.03});
const PI=Math.PI;
const SC=[
// 1 three doors
(t,u,A)=>{show(st,jack);lit(t);floor(lerp(12,10,u/2.6));rest(t,[{rz:Math.sin(t*40)*.008},sing(t),{}]);hot(t);song(t);
 if(t<A.ten){const k=u/A.ten;at(jack,0,0,lerp(6.2,3.6,eo(k)),PI,k<.75?'run':'idle',t*15);look(V(lerp(.9,.5,k),lerp(5.9,6.1,k),lerp(14,13,eo(k))),V(.1,lerp(4.3,4.6,k),-8),58,.02)}
 else if(t<A.pick){const k=(t-A.ten)/(A.pick-A.ten);at(jack,0,0,3.6,0,'idle',t,0,k<.5?'left':'right');jack.p.head.rotation.y=k<.5?-.5:.5;jack.rotation.y=.05;look(V(.3,3.1,lerp(10.6,9.9,k)),V(0,2.7,3.6),46,-.03);floor(1.2)}
 else{jack.visible=false;const k=(t-A.pick)/(B[1].s-A.pick);DS.forEach((d,i)=>{const q=cl((t-A.pick-i*.17)/.4);d.position.y=hop(q)*1.1});look(V(0,2.0,lerp(7.5,5.6,eo(k))),V(0,4.7,DZ),58)}},
// 2 hot, singing, nothing
(t,u,A)=>{show(st);lit(t,0,-8);floor(12);const tw_=A.two-.3,th=A.three-.3;rest(t,[{rz:Math.sin(t*44)*.014,sx:1+Math.sin(t*9)*.02},sing(t),{}]);
 if(t<tw_){hot(t);const k=u/(tw_-B[1].s);look(V(DX[0]+lerp(1.9,1.1,k),2.4,lerp(1.4,.3,k)),V(DX[0],5.5,DZ),54,.04);FX.red=.08+.05*Math.sin(t*9)}
 else if(t<th){song(t);const k=(t-tw_)/(th-tw_);look(V(lerp(-2.2,-1.3,k),3.6,lerp(1.2,.6,k)),V(0,5.6,DZ),54,-.05)}
 else{const k=(t-th)/(B[2].s-th);dots.forEach((d,i)=>{const q=ss(A.says+i*.16,A.says+i*.16+.15,t);d.visible=q>0;d.scale.setScalar(Math.max(.01,q));d.position.set(DX[2]+(i-1)*.95,9.75,DZ+.9)});look(V(DX[2]+.2,3.4,lerp(3,1.6,k)),V(DX[2],6.7,DZ),54)}},
// 3 the floor falls
(t,u,A)=>{show(st,jack);lit(t);const w=A.what-.05;rest(t,[{rz:Math.sin(t*40)*.008},sing(t),{}]);
 if(t<w){const k=u/(w-B[2].s),zj=lerp(8,.5,k),F=zj+4.2;floor(F,6);at(jack,Math.sin(t*4)*.5,0,zj,PI,'run',t*19,0,'scared');jack.p.aL.rotation.x-=1.2;jack.p.aR.rotation.x-=1.2;look(V(lerp(2.6,1.8,k),lerp(13,11.8,k),zj-5.6),V(0,-.4,zj+2.6),60,.08);FX.shake=.07}
 else{const k=(t-w)/(B[3].s-w);floor(1.5);hot(t);song(t);at(jack,0,0,-1.5,PI,'idle',t);jack.p.head.rotation.y=Math.sin(t*3.2)*.7;look(V(0,lerp(3.4,3.8,k),lerp(7.5,6.2,k)),V(0,4.9,DZ),57,Math.sin(t*2)*.015)}},
// 4 door two has legs
(t,u,A)=>{show(st,jack);lit(t);floor(1.5);const b=A.but-.05,h=A.has-.05,l=A.legs-.02;
 if(t<b){const k=u/(b-B[3].s);rest(t,[{},sing(t),{}]);at(jack,0,0,lerp(-1,-7,k),PI,'run',t*17);look(V(lerp(3,2.4,k),2.6,lerp(4.4,-.6,k)),V(.1,lerp(3.8,4.4,k),DZ),56,.05)}
 else if(t<h){const e=eo((t-b-.16)/.16),k=(t-b)/(h-b);rest(t,[{},{eye:e,py:-.9,px:.15},{}]);at(jack,-.1,0,-8.1,PI,'reach',0,1);jack.p.aL.rotation.x=0;jack.p.head.rotation.x=-.45*e;look(V(-3.4,1.5,lerp(-2.6,-3.1,k)),V(0,5.4,DZ),66,-.06)}
 else{const up=eo((t-h)/.24),q=Math.max(0,t-l-.05),x=q*q*9+q*3,s=Math.sin(t*24);rest(t,[{},{x,up,eye:1,px:-.8,py:-.5,ry:q>0?1.25:0,w:q>0?s*.9:0,y:q>0?Math.abs(Math.cos(t*24))*.35:0,z:DZ+2*ss(0,.3,q)},{}]);at(jack,-1.9,0,-6.6,PI-.5,'jump',0,0);jack.p.body.rotation.x=-.15;jack.position.y=.12;look(V(-.4+Math.min(2,x*.25),1.5,lerp(3.2,3.8,u/3)),V(.3+Math.min(3,x*.4),6.4,DZ),64,.03);FX.shake=q>0?.06:0}},
// 5 door one jumps over him, they look at his back
(t,u,A)=>{show(st,jack);lit(t);floor(6);const c=A.they-.06,bk=A.back-.3;
 if(t<c){const j0=A.jumps-.15,k=cl((t-j0)/(c-j0)),run=t<j0?(j0-t)*9:0,x=lerp(-7.5,7.5,k)-run,s=Math.sin(t*22);D1.set({x,z:-3,up:1,ry:1.1,eye:1,px:.5,py:-.9,y:hop(k)*4.6,w:k>0&&k<1?.95:s*.8,rz:0});D2.set({x:3.5,z:DZ,up:1,eye:1,px:-.4,py:-.5});D3.set({x:-3.5,z:DZ,up:1,eye:1,px:.4,py:-.5});at(jack,0,0,-3,0,'idle',t,0,'scared');jack.p.body.position.y=-.35*ss(0,.25,k);jack.p.body.rotation.x=.3*ss(0,.25,k);jack.p.aL.rotation.set(-2.6,0,.3);jack.p.aR.rotation.set(-2.6,0,-.3);jack.p.lL.rotation.x=-.5;jack.p.lR.rotation.x=.4;look(V(1,1.5,lerp(10.2,9.4,k)),V(0,6,-3),66,.03);FX.shake=.05}
 else{const e=1;DS.forEach((d,i)=>{const j=[0,2,1][i];const q=eo((t-c-j*.06)/.25);d.set({x:[-4.7,0,4.7][i],z:-6.5,up:1,eye:e,px:[.6,0,-.6][i],py:-.95,rx:.16*q,y:(1-q)*1.5})});at(jack,0,0,1.2,0,'idle',t,0,'right');
  if(t<bk){const k=(t-c)/(bk-c);jack.p.head.rotation.y=.55;look(V(-.5,2.3,lerp(11.2,10.4,k)),V(0,5.2,-3),60,-.03)}
  else{const k=(t-bk)/(B[5].s-bk);look(V(0,lerp(9.2,9.5,k),lerp(4.2,3,k)),V(0,10.1,-6.5),60)}}},
// 6 the numbers
(t,u,A)=>{show(st,jack);lit(t,0,0,26);floor(40);const b=A.there-.1,c=A.three-.72;DS.forEach((d,i)=>d.set({x:[-4.7,0,4.7][i],z:-9,up:1,eye:1,py:-.8}));
 if(t<b){const k=u/(b-B[5].s);at(jack,0,0,0,0,'idle',t,0,'right');jack.p.head.rotation.y=.9*Math.sin(t*6);jack.p.body.rotation.y=.25*Math.sin(t*6);look(V(lerp(-1.3,-.8,k),2.8,lerp(-6.2,-4.6,eo(k))),V(0,1.55,0),52,.05);D2.visible=D1.visible=D3.visible=false}
 else{const s=t<c?-1:1,who=s<0?p1:p3,t0=s<0?b:c,e=s<0?c:B[6].s,k=(t-t0)/(e-t0);jack.visible=false;DS.forEach(d=>d.visible=false);const q=Math.max(0,t-t0-.1);cur[s<0?0:1].position.y=8-q*q*88;if(q*q*88>25)cur[s<0?0:1].visible=false;at(who,s*20.6,0,0,s*PI/2,'idle',t,0,s<0?'left':'right');who.p.head.rotation.y=-1.15*ss(.25,.55,q);who.p.head.rotation.y*=s;look(V(s*lerp(3.5,12.6,eo(k*1.25)),3.4,-2.2),V(s*20.6,2.1,0),50,.03*s)}},
// 7 nobody is picking a door
(t,u,A)=>{show(st,jack,p1,p3);lit(t);floor(8);cur.forEach(c=>c.visible=false);const k=u/(B[7].s-B[6].s);DS.forEach(d=>d.visible=false);
 [[p1,-2.5],[jack,0],[p3,2.5]].forEach(([c,x],i)=>{at(c,x,0,i==1?1.6:2,PI-x*.06,'idle',t+i,0,'scared');c.p.head.rotation.x=-.5;c.p.head.rotation.y=Math.sin(t*5+i*2)*.25});
 look(V(lerp(-1.2,.8,k),lerp(9.2,8.4,k),lerp(-8.4,-7.4,k)),V(0,2.1,1.5),59,lerp(.05,-.03,k));FX.dark=.12},
// 8 the doors pick a player
(t,u,A)=>{show(st,jack,p1,p3);lit(t);floor(8);cur.forEach(c=>c.visible=false);const pk=A.picking-.1,pl=A.player-.05;
 [[p1,-2.7],[jack,0],[p3,2.7]].forEach(([c,x],i)=>{at(c,x,0,2.2,PI,'idle',t+i);c.p.head.rotation.x=-.35});
 DS.forEach((d,i)=>{const q=eo((t-pk-i*.13)/.25);d.set({x:[-4.9,0,4.9][i],z:-8.5,up:1,eye:1,px:[.6,0,-.5][i],py:-.8,rx:.1,arm:.25,arm2:PI-.0-(1-q)*2.7,card:q>.02?q:0,y:Math.abs(Math.sin((t-pk)*8+i))*.25*(t>pk?1:0)})});
 if(t<pl){const k=u/(pl-B[7].s);look(V(0,2.6,lerp(13.6,12.4,k)),V(0,7.9,-6),66)}
 else{const k=(t-pl)/(B[8].s-pl);look(V(3.6,lerp(7.4,7.9,k),lerp(4.6,3.2,eo(k))),V(5.4,12,-8.5),66,-.05)}},
// 9 into door three, the levers
(t,u,A)=>{const jk=A.jack-.05,ins=A.inside-.05,lv=A.three,tr=A.it;const th=A.levers-.3;
 if(t<ins){show(st,jack,p1,p3);lit(t);floor(8);cur.forEach(c=>c.visible=false);const op=eo((t-A.door)/.3)*2;const k0=cl((t-A.takes+.1)/(ins-A.takes+.04));
  D1.set({x:-4.9,z:-8.5,eye:1,py:-.6,open:op});D2.set({x:0,z:-8.5,eye:1,py:-.6,open:op});D3.set({x:4.9,z:-8.5,eye:1,py:-.9,px:-.4,open:k0>=1?0:op,arm:.5,ax:-1.4*ss(0,.3,k0)*(1-ss(.8,1,k0)),arm2:.5});
  at(p1,lerp(-2.7,-4.9,ss(0,.6,k0)),0,lerp(2.2,-7.6,k0),PI,'run',t*16);at(p3,lerp(2.7,0,ss(0,.6,k0)),0,lerp(2.2,-7.6,k0),PI,'run',t*16+1);
  at(jack,lerp(0,4.9,k0),hop(k0)*4.2,lerp(2.2,-8.2,k0),PI*(1-k0),k0>0?'jump':'idle',t,0,'scared');if(k0>0){jack.rotation.z=k0*2.2*(1-k0)*2;jack.p.lL.rotation.x=Math.sin(t*26);jack.p.lR.rotation.x=-Math.sin(t*26)}if(k0>=1)jack.visible=false;
  if(t<jk)look(V(0,3,lerp(12.6,11.6,u)),V(.3,5,-7),62);else look(V(3,3.4,lerp(5,3,(t-jk)/(ins-jk))),V(4.3,5.7,-8.5),64,.05)}
 else{show(rm,jack);setSky(0x0a0618,0x0a0618,60,300);const on=i=>ss(th+i*.16,th+i*.16+.1,t),all=(on(0)+on(1)+on(2))/3;hemi.color.set(0xa090ff);hemi.groundColor.set(0x3a2a6a);light(302-300+2,14,16,300,2,-4,14,.25+1.1*all,.28+1.0*all);rim.intensity=0;
  lev.forEach((g,i)=>{const q=on(i);g.n.material.opacity=q;g.n.visible=q>.02;g.gl.material.opacity=q*(.5+.12*Math.sin(t*5+i*2));g.k.material.emissive.set(g.c).multiplyScalar(.75*q);g.h.rotation.x=.75+Math.sin(t*3+i)*.03});lamp.position.set(300,4,6);
  if(t<th){const k=(t-ins)/(th-ins);at(jack,300,0,0,0,'idle',t,0,t<A.it+.1?'left':'right');jack.p.head.rotation.y=t<A.it+.1?-.45:.45;lamp.intensity=14;look(V(300.3,2.9,lerp(8.2,7.2,k)),V(300,2.8,0),48,.04);FX.dark=.25}
  else if(t<A.seconds+.35){const k=(t-th)/(A.seconds+.35-th);at(jack,300,0,1,PI,'idle',t);jack.p.head.rotation.x=-.3;lamp.intensity=10;look(V(300+lerp(-1.4,-.5,k),3.2,lerp(11.4,10.4,k)),V(300,5,-7),60,.02)}
  else{const q=t-A.seconds-.35,k=q/(TL.T-A.seconds-.35);at(jack,300,0,2.6,0,'idle',t,0,t>A.your?'smile':'scared');const w=ss(0,.25,t-A.your);jack.p.aR.rotation.x=-1.45*w;jack.p.aR.rotation.z=.07-.3*w;lamp.intensity=22;lamp.position.set(301,5,9);look(V(300,3.6,lerp(13.2,12.2,eo(k))),V(300,4.55,-4),58)}}}
];
const ZERO=B[8].a.inside-.05,T10=B[8].a.ten;
function hud(t,i){const y=224;let n,f,lab='';if(t<ZERO){const r=10*(1-t/ZERO);n=Math.ceil(r-.001);f=r/10}else if(t<T10){n=-1}else{const r=10-(t-T10)*.9;n=Math.ceil(r);f=r/10}
 if(i<2)lab='PICK 1, 2 OR 3';if(i==2)lab=t>B[2].a.what-.05?'WHICH ONE?':'PICK 1, 2 OR 3';if(i==7)lab=t>B[7].a.picking-.1?'PICK A PLAYER':'PICK A DOOR';if(i==6)lab='PICK A DOOR';if(i==8&&t>T10)lab='WHICH LEVER?';
 g.save();g.textAlign='center';g.textBaseline='middle';
 if(n>=0){const low=n<=3,frac=1;g.translate(W/2,y);g.fillStyle='#fff';g.beginPath();g.arc(0,0,100,0,7);g.fill();g.lineWidth=20;g.strokeStyle='#e9dcef';g.beginPath();g.arc(0,0,84,0,7);g.stroke();g.strokeStyle=low?'#e0244a':'#2fbf4a';g.beginPath();g.arc(0,0,84,-PI/2,-PI/2+6.283*Math.max(0,f));g.stroke();g.fillStyle=low?'#e0244a':'#1b1420';g.font='900 96px Mont';g.fillText(n,0,6);g.translate(-W/2,-y)}
 if(lab){g.font='900 64px Mont';const w=g.measureText(lab).width+72;const t0=i==7&&t>B[7].a.picking-.1?B[7].a.picking-.1:i==8?T10:-1,p=t0>0?1+.35*Math.exp(-(t-t0)*9):1;g.translate(W/2,400);g.scale(p,p);g.fillStyle=i==7&&t0>0?'#e0244a':'#1b1420';g.beginPath();g.roundRect(-w/2,-50,w,100,26);g.fill();g.fillStyle='#fff';g.fillText(lab,0,4)}
 g.restore()}
