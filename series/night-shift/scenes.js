// ===== Night Shift at Block Burger : cast =====
const tagT=ctex(256,128,g=>{g.fillStyle='#fff3d0';g.fillRect(0,0,256,128);g.fillStyle='#241a30';g.font='900 100px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText('MIA',128,70)});
const mkMia=()=>{const mia=avatar({skin:0xc98a5e,shirt:0x19b5a5,pants:0x2b2f45,shoe:0xffffff,hair:0x1d1626,acc:0xe8384f,faces:['idle','smile','scared','left','right','run']});
{const b=mia.p.body.children,h=mia.p.head.children;b[6].visible=false;b[7].visible=false;for(const i of[3,4,5,6,7])h[i].visible=false;
 const ap=box(1.0,1.15,.08,0xe8384f,.04);ap.position.set(0,1.62,.36);const bg=box(.66,.36,.05,0xffd23c,.02);bg.position.set(.14,1.95,.42);const bt=new T.Mesh(new T.PlaneGeometry(.6,.3),new T.MeshBasicMaterial({map:tagT}));bt.position.set(.14,1.95,.45);mia.p.body.add(bt);mia.p.body.add(ap,bg);
 const cp=box(1.24,.36,1.2,0xe8384f,.1);cp.position.set(0,1.32,-.02);const vz=box(1.1,.1,.55,0xb8202f,.04);vz.position.set(0,1.2,.78);const pt=box(.42,1.1,.4,0x1d1626,.1);pt.position.set(0,.45,-.85);pt.rotation.x=.18;const s1=box(.16,.75,.4,0x1d1626,.05);s1.position.set(-.6,.62,.2);const s2=s1.clone();s2.position.x=.6;
 const ea=box(.16,.4,.4,0x22242e,.06);ea.position.set(.7,.6,.1);const mc=box(.07,.07,.62,0x22242e,.02);mc.position.set(.68,.35,.42);const mt=box(.14,.14,.14,0xffd23c,.04);mt.position.set(.6,.33,.72);mia.p.head.add(cp,vz,pt,s1,s2,ea,mc,mt)}
S.add(mia);return mia};const mia=mkMia(),mia2=mkMia();mia2.scale.x=-1;
const burger=(w,seed=0)=>{const g=new T.Group();const L=[[1,.2,1,0xe39a45,.09,.1],[1.04,.13,1.04,0x6b3a22,.05,.27],[1.08,.05,1.08,0xffc62e,.02,.37],[1.1,.07,1.1,0x6ccf3f,.03,.43],[.98,.09,.98,0xe8402f,.04,.51],[1.02,.44,1.02,0xf0ac52,.17,.79]];L.forEach(q=>{const b=box(q[0]*w,q[1]*w,q[2]*w,q[3],q[4]*w);b.position.y=q[5]*w;g.add(b)});for(let i=0;i<14;i++){const s=box(.07*w,.03*w,.045*w,0xfff2cf,0);s.position.set((rnd(i+seed)-.5)*.72*w,1.02*w,(rnd(i+9+seed)-.5)*.72*w);s.rotation.y=i;g.add(s)}return g};
// giant: head = burger 5.4 wide
const bob=new T.Group(),bh=new T.Group();{const red=mat(0xe8384f),wh=mat(0xfff4e0),nv=mat(0x2a2f55);
 const L=(x,y,w,h,m,m2)=>{const p=new T.Group();p.position.set(x,y,0);const a=box(w,h*.68,w,m,.2);a.position.y=-h*.34;const b=box(w*1.25,h*.36,w*1.35,m2,.3);b.position.set(0,-h*.84,.1);p.add(a,b);bob.add(p);return p};
 bob.lL=L(-1,2.8,1.4,2.8,nv,wh);bob.lR=L(1,2.8,1.4,2.8,nv,wh);bob.aL=L(-2.5,6,1.05,3.6,red,wh);bob.aR=L(2.5,6,1.05,3.6,red,wh);
 const t=box(4,3.6,2.8,red,.35);t.position.y=4.5;bob.add(t);const bw=box(1.5,.6,.4,0xffd23c,.12);bw.position.set(0,5.9,1.5);bob.add(bw);for(const y of[4.9,4.1,3.3]){const b=box(.32,.32,.2,0xffd23c,.1);b.position.set(0,y,1.42);bob.add(b)}
 bh.position.y=6.3;bh.add(burger(5.4));bob.add(bh)}
const mouthT=k=>ctex(512,200,g=>{g.lineCap='round';g.lineJoin='round';g.strokeStyle='#2a1020';g.lineWidth=20;if(k=='grin'){g.fillStyle='#3a1020';g.beginPath();g.moveTo(30,30);g.quadraticCurveTo(256,70,482,30);g.quadraticCurveTo(400,190,256,190);g.quadraticCurveTo(112,190,30,30);g.fill();g.save();g.clip();g.fillStyle='#fff';for(let i=0;i<9;i++)g.fillRect(34+i*52,30,44,58);g.fillStyle='#ff6a7a';g.beginPath();g.ellipse(256,190,100,45,0,0,7);g.fill();g.restore();g.stroke()}else{g.beginPath();g.moveTo(110,60);g.quadraticCurveTo(256,150,402,60);g.stroke()}});
const mT={grin:mouthT('grin'),smile:mouthT('smile')};const mouth=new T.Mesh(new T.PlaneGeometry(3.2,1.05),new T.MeshBasicMaterial({map:mT.grin,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));mouth.position.set(0,3.62,2.79);bh.add(mouth);
const eyes=new T.Group();const pup=[];for(const x of[-1.15,1.15]){const e=box(1.35,1.4,.3,new T.MeshBasicMaterial({color:0xfffbe8,fog:false}),.14);e.position.set(x,4.75,2.72);const p=box(.68,.86,.2,new T.MeshBasicMaterial({color:0x1b1020,fog:false}),.09);p.position.set(x,4.75,2.86);const s=box(.2,.2,.1,new T.MeshBasicMaterial({color:0xffffff,fog:false}),0);s.position.set(.16,.2,.1);p.add(s);p.x0=x;eyes.add(e,p);pup.push(p)}bh.add(eyes);
const lids=[-1.15,1.15].map(x=>{const l=box(1.55,.36,.45,0x8a4a1c,.1);l.position.set(x,5.6,2.75);bh.add(l);return l});
const pupils=(x,y)=>pup.forEach(p=>p.position.set(p.x0+x*.32,4.75+y*.28,2.86));
S.add(bob);
const eyeG=eyes.clone();S.add(eyeG); // eyes alone, in the dark
const hand=new T.Group();{const w=mat(0xfff4e0);const pa=box(2.0,.6,1.9,w,.25);hand.add(pa);for(let i=0;i<3;i++){const f=box(.56,.48,1.1,w,.2);f.position.set(-.68+i*.68,.12,1.3);f.rotation.x=-.25;hand.add(f)}const th=box(.5,.5,1,w,.2);th.position.set(1.15,.25,.4);th.rotation.y=.7;hand.add(th);const sl=box(1.5,.9,4,0xe8384f,.2);sl.position.set(0,-.1,-2.8);hand.add(sl)}S.add(hand);
const bun=burger(1.05,3);S.add(bun);
// ===== kitchen =====
const kit=grp();const K=(w,h,d,c,x,y,z,r=.05)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);b.castShadow=y<4.5&&h<5;kit.add(b);return b};
{const ft=ctex(256,256,g=>{g.fillStyle='#f6ead2';g.fillRect(0,0,256,256);g.fillStyle='#c93046';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128)});ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(5,5);const f=new T.Mesh(new T.PlaneGeometry(16,16),mat(0xffffff,{map:ft}));f.rotation.x=-Math.PI/2;f.position.set(0,0,2);f.receiveShadow=true;kit.add(f);
 const wt=ctex(256,256,g=>{g.fillStyle='#d8efe8';g.fillRect(0,0,256,256);g.strokeStyle='#a9cfc6';g.lineWidth=6;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*64);g.lineTo(256,i*64);g.moveTo(i*64,0);g.lineTo(i*64,256);g.stroke()}});wt.wrapS=wt.wrapT=T.RepeatWrapping;
 const wall=(w,h,x,y,z,ry)=>{const t=wt.clone();t.repeat.set(w/3,h/3);t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(w,h),mat(0xffffff,{map:t}));m.position.set(x,y,z);m.rotation.y=ry;m.receiveShadow=true;kit.add(m)};
 wall(5,8,-5.5,4,-6,0);wall(5,8,5.5,4,-6,0);wall(6,2.4,0,1.2,-6,0);wall(6,1.4,0,7.3,-6,0);wall(16,8,-8,4,2,Math.PI/2);wall(16,8,8,4,2,-Math.PI/2);wall(16,8,0,4,10,Math.PI);
 const ce=new T.Mesh(new T.PlaneGeometry(16,16),mat(0x8fb5ae));ce.rotation.x=Math.PI/2;ce.position.set(0,8,2);kit.add(ce);
 K(6.5,.25,.5,0xe8384f,0,2.4,-5.9);K(6.5,.25,.5,0xe8384f,0,6.6,-5.9);K(.25,4.2,.5,0xe8384f,-3.1,4.5,-5.9);K(.25,4.2,.5,0xe8384f,3.1,4.5,-5.9);
 K(16,.2,1.8,0xdfe6ee,0,2.0,-5.1);K(16,1.9,1.5,0x3a5f7a,0,.95,-5.1);
 K(1.6,1.0,1,0x30343f,-4.4,2.6,-5);for(let i=0;i<5;i++)K(.32,.75+rnd(i)*.4,.32,[0xe8384f,0xffd23c,0x6ccf3f][i%3],3.7+i*.45,2.5,-5.2);
 // side counters + menu boards on the front wall
 K(1.8,2,7,0x3a5f7a,7,1,3);K(2,.2,7.2,0xdfe6ee,7,2.05,3);for(let i=0;i<4;i++){K(.9,.9,.9,[0xffd23c,0xe8384f][i%2],7,2.6,.6+i*1.5)}
 K(12,2,1.6,0x3a5f7a,0,1,8.8);K(12.2,.2,1.8,0xdfe6ee,0,2.05,8.8);for(let i=0;i<3;i++){K(3.4,2.2,.2,0x2a1f3d,-3.8+i*3.8,5.4,9.8);for(let j=0;j<3;j++)K(2.2-j*.4,.18,.1,[0xffd23c,0xffffff,0x35c9ff][j],-3.8+i*3.8,6-j*.5,9.65,0)}
 for(let i=0;i<6;i++)K(.7,.8+rnd(i)*.7,.7,[0xe8384f,0xffd23c,0xffffff][i%3],-4.6+i*1.8,2.7,8.7);
 for(const x of[-2.6,2.6]){K(.06,1.4,.06,0x222222,x,7.3,-1.5);K(1.1,.4,1.1,0xffd23c,x,6.6,-1.5,.15)}}
const lamps=[-2.6,2.6].map(x=>{const g=glow(0xffd890,3.5,.55);g.position.set(x,6.3,-1.5);kit.add(g);return g});
// speaker box
const spk=new T.Group();{spk.add(box(2.0,2.4,.5,0x30343f,.12));const c=new T.Mesh(new T.CylinderGeometry(.72,.72,.12,28),mat(0x15171d));c.rotation.x=Math.PI/2;c.position.set(0,.25,.27);spk.add(c);const d=new T.Mesh(new T.CylinderGeometry(.34,.34,.16,24),mat(0x555b6b));d.rotation.x=Math.PI/2;d.position.set(0,.25,.32);spk.add(d);spk.cone=d;const l=box(.24,.24,.12,new T.MeshBasicMaterial({color:0xff3344}),.05);l.position.set(-.6,-.85,.27);const n=box(.8,.24,.12,0xffd23c,.05);n.position.set(.3,-.85,.27);spk.add(l,n);spk.led=l}spk.position.set(4.7,4.9,-5.8);kit.add(spk);
const waves=[0,1,2].map(i=>{const r=new T.Mesh(new T.TorusGeometry(1,.05,8,40),new T.MeshBasicMaterial({color:0xffe03a,transparent:true}));S.add(r);return r});
// freezer
const frz=new T.Group();{const fr=box(4.4,6.6,.4,0x7e8ea0,.1);fr.position.y=3.3;const d=new T.Group();d.position.set(-1.8,3.2,.3);const p=box(3.6,6,.35,0xc6d6e4,.12);p.position.x=1.8;const q=box(2.9,5.2,.1,0xaebfd0,.05);q.position.set(1.8,0,.2);const ha=box(.24,1.6,.3,0x4a5868,.08);ha.position.set(3.2,-.2,.4);const tx=new T.Mesh(new T.PlaneGeometry(2.5,.95),new T.MeshBasicMaterial({map:ctex(512,196,g=>{g.fillStyle='#1c66c9';g.fillRect(0,0,512,196);g.fillStyle='#fff';g.font='900 104px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText('FREEZER',256,104)})}));tx.position.set(1.8,1.6,.28);d.add(p,q,ha,tx);for(let i=0;i<14;i++){const ic=box(.12+rnd(i)*.12,.3+rnd(i+3)*.6,.14,0xe8f8ff,.03);ic.position.set(.2+i*.25,2.75-rnd(i+3)*.2,.24);d.add(ic)}frz.add(fr,d);frz.d=d;frz.ha=ha}
frz.position.set(-7.9,0,1.5);frz.rotation.y=Math.PI/2;kit.add(frz);
const mist=[...Array(16)].map((_,i)=>{const s=glow(0xbfe8ff,3,.25);S.add(s);return s});
// rules paper
const paperT=(n,L)=>ctex(900,1100,(g,w,h)=>{g.fillStyle='#fdf6e0';g.fillRect(0,0,w,h);g.fillStyle='#e8384f';g.fillRect(0,0,w,190);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 96px Mont';g.fillText('NIGHT RULES',w/2,100);g.fillStyle='#e8384f';g.font='900 130px Mont';g.fillText('RULE '+n,w/2,320);g.fillStyle='#241a30';g.font='900 88px Mont';L.forEach((x,i)=>g.fillText(x,w/2,490+i*138));});
const paper=new T.Group();const pm=[paperT(1,['NEVER ANSWER','THE DRIVE','THROUGH AFTER','MIDNIGHT']),paperT(2,['NEVER','OPEN','THE','FREEZER'])];const pp=new T.Mesh(new T.PlaneGeometry(3.6,4.4),new T.MeshBasicMaterial({map:pm[0]}));const pb=box(3.9,4.7,.12,0x8a5a34,.05);pb.position.z=-.08;const pin=box(.3,.3,.2,0x35c9ff,.1);pin.position.set(0,2.1,.1);paper.add(pp,pb,pin);S.add(paper);
// ===== exterior =====
const ext=grp();const neonT=ctex(1024,300,g=>{g.fillStyle='#2a1030';g.fillRect(0,0,1024,300);g.strokeStyle='#ffd23c';g.lineWidth=14;g.strokeRect(16,16,992,268);g.font='900 112px Mont';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff3a60';g.shadowBlur=40;g.fillStyle='#ff5a76';g.fillText('BLOCK BURGER',512,156);g.shadowBlur=0;g.fillStyle='#ffe6ea';g.font='900 111px Mont';g.fillText('BLOCK BURGER',512,154)});
let neon;{const E=(w,h,d,c,x,y,z,r=.1)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);ext.add(b);return b};
 const gr=new T.Mesh(new T.PlaneGeometry(300,300),mat(0x343a5c));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;ext.add(gr);const rd=new T.Mesh(new T.PlaneGeometry(300,9),mat(0x20243c));rd.rotation.x=-Math.PI/2;rd.position.set(0,.02,8);rd.receiveShadow=true;ext.add(rd);for(let i=-12;i<13;i++)E(2.4,.06,.35,0xffd23c,i*6,.05,8,0);
 E(18,8,8,0xd8c0a8,0,4,-4);E(18.8,.7,8.8,0xe8384f,0,8.1,-4);E(18.2,1,.3,0xe8384f,0,.6,.1);
 for(const x of[-5.6,0,5.6]){const w=box(4.4,2.6,.2,new T.MeshBasicMaterial({color:0xffd98a}),.05);w.position.set(x,2.7,.1);ext.add(w);E(.15,2.6,.3,0x7a3a4a,x,2.7,.12,0)}
 for(let i=0;i<9;i++){const a=E(2,.3,1.8,i%2?0xfff4e0:0xe8384f,-8+i*2,4.35,.9,.05);a.rotation.x=.35}
 neon=new T.Mesh(new T.PlaneGeometry(11,3.0),new T.MeshBasicMaterial({map:neonT}));neon.position.set(0,6.4,.5);ext.add(neon);E(11.4,3.4,.4,0x1a0c22,0,6.4,.25);
 E(6,.8,4.6,0x8a8fa8,0,8.7,-3.5);
 for(const x of[-15,15]){E(.4,11,.4,0x4a5070,x,5.5,4);E(2.4,.4,1,0x4a5070,x,11,4.6)}
 for(let i=0;i<16;i++){const x=(i-7.5)*13,h=8+rnd(i)*20;E(9,h,8,0x1f2548,x,h/2,-42-rnd(i+4)*20);for(let j=0;j<5;j++){const w=box(1,1.2,.1,new T.MeshBasicMaterial({color:0xffd98a}),0);w.position.set(x-3+rnd(i+j*7)*6,2+rnd(i*3+j)*(h-4),-37.9-rnd(i+4)*20);ext.add(w)}}
 const ob=E(1.6,3.4,.8,0x30343f,-10.8,1.7,4.4);const ob2=box(1.2,1,.1,new T.MeshBasicMaterial({color:0x6ff0b0}),.05);ob2.position.set(-10.8,2.5,4.85);ext.add(ob2)}
const footT=[-1,1].map(x=>{const f=box(1.7,.12,1.9,0x3a3f5a,.03);f.position.set(x,9.16,-3.4);ext.add(f);return f});
const cracks=[...Array(12)].map((_,i)=>{const b=box(.5+rnd(i)*.6,.3+rnd(i+1)*.3,.5,0x8a8fa8,.05);b.position.set((rnd(i+5)-.5)*5.6,9.25,-3.4+(rnd(i+8)-.2)*2);b.rotation.set(i,i*2,0);ext.add(b);return b});
const stars=grp();for(let i=0;i<120;i++){const a=(rnd(i)-.5)*6.28,e=.08+rnd(i+40)*1.1,r=330;const s=new T.Mesh(new T.BoxGeometry(1.4,1.4,1.4),new T.MeshBasicMaterial({color:0xffffff,fog:false}));s.position.set(Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r,-Math.cos(a)*Math.cos(e)*r);stars.add(s)}
const moon=box(26,26,4,new T.MeshBasicMaterial({color:0xfff0c0,fog:false}),2);moon.position.set(-72,165,-290);stars.add(moon);const mg=glow(0xfff0c0,95,.35);mg.position.set(-72,165,-286);stars.add(mg);
const X=[mia,bob,eyeG,hand,bun,kit,paper,ext,stars,...waves,...mist];
const lp=new T.PointLight(0xffd9a0,0,30,1.2);S.add(lp);
const show1=(...o)=>{show0(...o);X.forEach(b=>b.visible=o.includes(b));mia.rotation.set(0,0,0);mia.scale.setScalar(1);mia.p.head.rotation.set(0,0,0);mia.p.aL.position.x=-.82;mia.p.aR.position.x=.82;bob.position.set(0,0,0);bob.rotation.set(0,0,0);bob.scale.setScalar(1);bh.rotation.set(0,0,0);[bob.aL,bob.aR,bob.lL,bob.lR].forEach(a=>a.rotation.set(0,0,0));bob.aL.rotation.z=-.12;bob.aR.rotation.z=.12;mouth.material.map=mT.smile;pupils(0,0);lids.forEach(l=>{l.position.y=5.6;l.visible=true});frz.d.rotation.set(0,0,0);frz.d.position.z=.3;lp.intensity=0;lp.color.set(0xffd9a0);pp.material.map=pm[0];cracks.forEach(c=>c.visible=false);footT.forEach(f=>f.visible=false);frz.ha.rotation.x=0;bun.scale.setScalar(1);bun.rotation.set(0,0,0);paper.rotation.set(0,0,0);paper.scale.setScalar(1);lamps.forEach(l=>l.material.opacity=.55)};
const nite=()=>setSky(0x0a0d33,0x3b2a7a,60,190);
const inLight=(k=1)=>{nite();hemi.color.set(0xfff0dc);hemi.groundColor.set(0xa07a80);sun.color.set(0xffe2b8);light(4,12,9,0,0,-1,14,1.7*k,1.55*k);lp.position.set(0,6,2);lp.intensity=18*k};
const cold=(k=1)=>{nite();hemi.color.set(0xd4deff);hemi.groundColor.set(0x7a7098);sun.color.set(0xdfe6ff);light(3,8,14,0,0,-1,14,2.0*k,1.7*k)};
const outLight=()=>{nite();hemi.color.set(0xb0b8ff);hemi.groundColor.set(0x6a4a70);sun.color.set(0xffd8c0);light(14,30,34,0,8,0,30,2.2,1.35);rim.color.set(0x6f8cff);rim.position.set(-20,20,-30);rim.target.position.set(0,8,0);rim.intensity=1.6};
const atWin=(y=-5.9,z=-9.3)=>{bob.visible=true;bob.position.set(0,y,z)};
const ph=(a,b,t)=>(t-a)/(b-a);
const phone=(q=1)=>{mia.p.aR.rotation.x=-2.75*q;mia.p.aR.rotation.z=.16*q};
// ===== part 2 : pickle, freezer interior, front door =====
pm.push(paperT(3,['IF YOU SEE','YOURSELF AT','THE DOOR, DO','NOT LET HER IN']));
pm.push(ctex(900,1100,(g,w,h)=>{g.fillStyle='#fffdf4';g.fillRect(0,0,w,h);g.fillStyle='#241a30';g.textAlign='center';g.textBaseline='middle';g.font='900 110px Mont';g.fillText('ORDER 1',w/2,130);g.fillRect(70,220,w-140,10);g.font='900 120px Mont';g.fillText('1 BURGER',w/2,370);g.fillStyle='#3f9a2a';g.font='900 128px Mont';g.fillText('NO PICKLES',w/2,560);g.fillStyle='#e8384f';g.save();g.translate(w/2,800);g.scale(2.1,2.1);g.beginPath();g.moveTo(0,60);g.bezierCurveTo(-110,-10,-60,-85,0,-35);g.bezierCurveTo(60,-85,110,-10,0,60);g.fill();g.restore()}));
const pik=new T.Group();{const gr=mat(0x6cbf3a),dk=mat(0x3f8a26),lt=mat(0x9be05a),rd=mat(0xe8384f);
 const pb=new T.Group();pik.add(pb);pik.b=pb;const bd=box(.92,1.35,.8,gr,.3);bd.position.y=1.0;pb.add(bd);
 for(let i=0;i<16;i++){const b=box(.12,.12,.12,i%2?lt:dk,.05),a=rnd(i)*4.2+1.1,y=.55+rnd(i+20)*.95;b.position.set(Math.sin(a+Math.PI/2-1.1)*.44,y,-Math.abs(Math.cos(a))*.38);pb.add(b)}
 for(const q of[[-.3,1.5,.3],[.32,.52,.38],[-.3,.6,.38]]){const b=box(.12,.12,.1,lt,.05);b.position.set(...q);pb.add(b)}
 const sc=box(1.04,.22,.92,rd,.09);sc.position.y=.76;const st=box(.24,.5,.12,rd,.05);st.position.set(.28,.53,.46);const stem=box(.16,.26,.16,dk,.05);stem.position.y=1.78;stem.rotation.z=.25;pb.add(sc,st,stem);
 pik.pu=[];pik.ey=[];for(const x of[-.21,.21]){const e=box(.32,.38,.1,new T.MeshBasicMaterial({color:0xffffff,fog:false}),.05);e.position.set(x,1.23,.4);const p=box(.17,.23,.06,new T.MeshBasicMaterial({color:0x14101c,fog:false}),.03);p.position.set(0,0,.06);const h=box(.06,.06,.03,new T.MeshBasicMaterial({color:0xffffff,fog:false}),0);h.position.set(.035,.055,.04);p.add(h);e.add(p);pb.add(e);pik.pu.push(p);pik.ey.push(e)}
 const mk=k=>ctex(256,128,g=>{g.strokeStyle='#14300c';g.fillStyle='#14300c';g.lineWidth=16;g.lineCap=g.lineJoin='round';g.beginPath();if(k=='smile'){g.moveTo(60,30);g.quadraticCurveTo(128,150,196,30);g.closePath();g.fill();g.stroke()}else if(k=='o'){g.ellipse(128,64,30,36,0,0,7);g.fill()}else{g.moveTo(40,64);for(let i=1;i<=6;i++)g.lineTo(40+i*29,i%2?44:84);g.stroke()}});
 pik.M={smile:mk('smile'),o:mk('o'),brr:mk('brr')};const mo=new T.Mesh(new T.PlaneGeometry(.46,.23),new T.MeshBasicMaterial({map:pik.M.brr,transparent:true,fog:false}));mo.position.set(0,.96,.47);pb.add(mo);pik.mo=mo;
 const lim=(x,y,h)=>{const p=new T.Group();p.position.set(x,y,0);const a=box(.15,h,.15,dk,.05);a.position.y=-h/2;const f=box(.22,.18,.26,lt,.06);f.position.set(0,-h,.03);p.add(a,f);pb.add(p);return p};
 pik.aL=lim(-.5,1.0,.45);pik.aR=lim(.5,1.0,.45);pik.lL=lim(-.2,.38,.28);pik.lR=lim(.2,.38,.28)}S.add(pik);
const pk=(t,m='brr',shiver=0,px=0,py=0)=>{pik.mo.material.map=pik.M[m];const s=Math.sin(t*75)*.025*shiver;pik.b.position.x=s;const bl=(t%2.3)<.1?.1:1;pik.ey.forEach(e=>e.scale.y=bl);pik.pu.forEach(p=>p.position.set(px*.07,py*.07,.06));pik.aL.rotation.set(-.3,0,shiver?.75:-.3);pik.aR.rotation.set(-.3,0,shiver?-.75:.3);if(shiver){pik.aL.rotation.x=pik.aR.rotation.x=-1.0}};
// freezer interior
const ice=grp();{const I=(w,h,d,c,x,y,z,r=.08)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);ice.add(b);return b};
 const it=ctex(256,256,g=>{g.fillStyle='#bfe3f7';g.fillRect(0,0,256,256);g.strokeStyle='#8fc3e2';g.lineWidth=8;g.strokeRect(0,0,256,256);g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<14;i++)g.fillRect(rnd(i)*230,rnd(i+30)*230,14+rnd(i+4)*30,10)});it.wrapS=it.wrapT=T.RepeatWrapping;
 const P=(w,h,x,y,z,rx,ry)=>{const q=it.clone();q.repeat.set(w/2.5,h/2.5);q.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(w,h),mat(0xffffff,{map:q}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=true;ice.add(m)};
 P(9,7.5,0,3.75,-6,0,0);P(11,7.5,-4.5,3.75,-.5,0,Math.PI/2);P(11,7.5,4.5,3.75,-.5,0,-Math.PI/2);P(9,11,0,0,-.5,-Math.PI/2,0);P(9,11,0,7.5,-.5,Math.PI/2,0);
 P(2.7,7.5,-3.15,3.75,5,0,Math.PI);P(2.7,7.5,3.15,3.75,5,0,Math.PI);P(3.6,1.3,0,6.85,5,0,Math.PI);
 for(const x of[-1.9,1.9])I(.25,6.3,.5,0x8aa4b8,x,3.1,4.9);I(4,.25,.5,0x8aa4b8,0,6.25,4.9);
 const wp=new T.Mesh(new T.PlaneGeometry(20,14),new T.MeshBasicMaterial({color:0xffc46b,fog:false}));wp.position.set(0,4,14);wp.rotation.y=Math.PI;ice.add(wp);
 for(const x of[-3.6,3.6])for(let j=0;j<3;j++){I(1.6,.16,8,0x7f9bb4,x,1.6+j*1.9,-1.6);for(let i=0;i<4;i++){const s=.8+rnd(i*3+j)*.5;I(1.1,s,1.2,[0xffd23c,0xe8384f,0xf4f8ff,0x35c9ff][(i+j)%4],x,1.7+j*1.9+s/2,-4.6+i*1.9);I(1.16,.14,1.26,0xffffff,x,1.7+j*1.9+s,-4.6+i*1.9)}}
 for(let i=0;i<34;i++){const h=.4+rnd(i+2)*1.4;const c=new T.Mesh(new T.ConeGeometry(.12+rnd(i)*.1,h,6),mat(0xe8f8ff,{emissive:0x3a6a88}));c.rotation.x=Math.PI;c.position.set((rnd(i+7)-.5)*8.4,7.5-h/2,-5.6+rnd(i+13)*10);ice.add(c)}
 I(2.4,1.2,2,0xdff3ff,0,.6,-2.6,.12);I(2.0,.7,.1,0x1c66c9,0,.62,-1.58,.03);I(1.4,1.1,1.3,0xffd23c,-1.9,.55,-3.6);I(1.2,.8,1.2,0xe8384f,1.9,.4,-3.4)}
const flakes=[...Array(40)].map((_,i)=>{const b=box(.07,.07,.07,new T.MeshBasicMaterial({color:0xffffff}),0);b.castShadow=false;S.add(b);return b});
const inGlow=new T.Mesh(new T.PlaneGeometry(3.7,6.1),new T.MeshBasicMaterial({map:ctex(256,420,g=>{const r=g.createRadialGradient(128,240,10,128,220,240);r.addColorStop(0,'#ffffff');r.addColorStop(.5,'#8fdcff');r.addColorStop(1,'#2f7fd0');g.fillStyle=r;g.fillRect(0,0,256,420)}),fog:false}));inGlow.position.set(0,3.2,.215);frz.add(inGlow);
// hearts
const hT=ctex(128,128,g=>{g.fillStyle='#ff4f78';g.translate(64,72);g.beginPath();g.moveTo(0,46);g.bezierCurveTo(-90,-10,-46,-72,0,-28);g.bezierCurveTo(46,-72,90,-10,0,46);g.fill()});
const hearts=[...Array(12)].map(()=>{const s=new T.Sprite(new T.SpriteMaterial({map:hT,transparent:true,fog:false}));S.add(s);return s});
const heart=(t,x,y,z,sp,sc)=>hearts.forEach((h,i)=>{h.visible=true;const q=(t*.55+rnd(i))%1;h.position.set(x+(rnd(i+3)-.5)*sp+Math.sin(t*3+i)*.2,y+q*sp*.75,z+(rnd(i+5)-.5)*1.5);h.scale.setScalar(sc*Math.sin(Math.PI*q)*(.6+rnd(i+8)*.6)+.001)});
// front door
const dr=grp();{const D=(w,h,d,c,x,y,z,r=.06)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);dr.add(b);return b};
 const ft=ctex(256,256,g=>{g.fillStyle='#f6ead2';g.fillRect(0,0,256,256);g.fillStyle='#c93046';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128)});ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(5,4);const f=new T.Mesh(new T.PlaneGeometry(18,14),mat(0xffffff,{map:ft}));f.rotation.x=-Math.PI/2;f.position.set(0,0,7);f.receiveShadow=true;dr.add(f);
 D(7,9,.4,0x2f7f86,-5.6,4.5,0);D(7,9,.4,0x2f7f86,5.6,4.5,0);D(4.4,2.4,.4,0x2f7f86,0,7.9,0);D(7,1.6,.5,0xe8384f,-5.6,.8,.02);D(7,1.6,.5,0xe8384f,5.6,.8,.02);
 for(const x of[-2,2])D(.36,6.8,.7,0xffd23c,x,3.4,.05);D(4.36,.36,.7,0xffd23c,0,6.7,.05);const dd=new T.Group();dd.position.set(-1.85,0,0);dr.add(dd);dr.d=dd;const Q=m=>{m.position.x+=1.85;dd.add(m)};Q(D(3.7,.6,.3,0xd8dfe8,0,.3,0));Q(D(.18,1.5,.3,0xf4f8ff,1.45,3,.25));
 const gl=new T.Mesh(new T.PlaneGeometry(3.7,6),new T.MeshBasicMaterial({color:0x9fd0ff,transparent:true,opacity:.1,depthWrite:false}));gl.position.set(0,3.5,.05);Q(gl);for(const x of[-.9,-.45]){const s=new T.Mesh(new T.PlaneGeometry(.16,5),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.1,depthWrite:false}));s.position.set(x,3.6,.08);s.rotation.z=-.3;Q(s)}
 const sg=new T.Mesh(new T.PlaneGeometry(1.9,.7),new T.MeshBasicMaterial({map:ctex(512,190,g=>{g.fillStyle='#e8384f';g.fillRect(0,0,512,190);g.fillStyle='#fff';g.font='900 110px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText('CLOSED',256,100)})}));sg.position.set(0,5.9,.12);Q(sg);
 for(let i=0;i<3;i++){D(1.7,1.2,.15,[0xffd23c,0xffffff,0x35c9ff][i],-4.6,3+i*1.5,.3)}D(1.6,2.2,.15,0xffffff,4.5,4.6,.3);D(1.2,1.2,.1,0xffd23c,4.5,4.8,.42);
 const gd=new T.Mesh(new T.PlaneGeometry(80,60),mat(0x343a5c));gd.rotation.x=-Math.PI/2;gd.position.set(0,-.02,-30.2);dr.add(gd);D(.4,9,.4,0x4a5070,-3.4,4.5,-12);D(10,.1,1.2,0x20243c,0,.02,-9)}
const X2=[mia2,pik,ice,dr,...flakes,...hearts];
const show=(...o)=>{show1(...o);X2.forEach(b=>b.visible=o.includes(b));inGlow.visible=true;pik.scale.setScalar(1);pik.rotation.set(0,0,0);pik.b.position.set(0,0,0);pik.b.rotation.set(0,0,0);pik.lL.rotation.set(0,0,0);pik.lR.rotation.set(0,0,0);for(const m of[mia2]){m.rotation.set(0,0,0);m.p.head.rotation.set(0,0,0);m.p.aL.position.x=-.82;m.p.aR.position.x=.82}hand.rotation.set(0,0,0);bh.position.y=6.3;X3.forEach(b=>b.visible=o.includes(b));dr.d.rotation.y=0;lp2.intensity=0;wcM.visible=o.includes(wc);shd.scale.setScalar(1);shd.rotation.set(0,0,0);wcL.material.opacity=1};
const FL=1.0;
const frost=(k=1)=>{setSky(0x2a6fb0,0x9fd8ff,14,60);hemi.color.set(0xe6f6ff);hemi.groundColor.set(0x6f9fd0);sun.color.set(0xd8f0ff);light(2.5,9,7,0,1,-2,8,1.5*k,1.5*k);lp.color.set(0xffc070);lp.position.set(0,3,4.4);lp.intensity=14*k};
const snow=t=>flakes.forEach((f,i)=>{f.visible=true;const q=(t*(.1+rnd(i)*.12)+rnd(i+6))%1;f.position.set((rnd(i+1)-.5)*7+Math.sin(t+i)*.3,6.5*(1-q),(rnd(i+2)-.5)*8-.5);f.rotation.set(t+i,t*2,0)});
const fog=(t,x,y,z,sx,sz,o=.3)=>mist.forEach((m,i)=>{m.visible=true;const q=(t*.35+rnd(i))%1;m.position.set(x+(rnd(i+2)-.5)*sx,y+q*1.2,z+(rnd(i+6)-.5)*sz);m.scale.setScalar(1.6+q*3);m.material.opacity=o*(1-q)});
const cut=(a,g=.3)=>t=>g*(t>=a-.06?1-ss(a-.05,a+.12,t):0);
const bang=(t,K)=>{let b=0;K.forEach(x=>{if(t>=x)b=Math.max(b,Math.exp(-(t-x)*10))});return b};
const KN=[-.03,.25,.95,1.17,1.8,2.0,2.3,2.62];
const holdP=(m,q=1)=>{m.p.aL.rotation.set(-1.35*q,0,.38);m.p.aR.rotation.set(-1.35*q,0,-.38)};
// ===== part 3 : mirror copy, split view, washroom, shade =====
const lp2=new T.PointLight(0x6f9cff,0,30,1.2);S.add(lp2);
pm.push(paperT(4,['NEVER','LEAVE A','MIRROR','EMPTY']));
const PT=['body','lL','lR','aL','aR','head'];
const mir=()=>{PT.forEach(k=>{mia2.p[k].position.copy(mia.p[k].position);mia2.p[k].rotation.copy(mia.p[k].rotation)});mia2.position.set(mia.position.x,mia.position.y,-mia.position.z);mia2.rotation.y=Math.PI-mia.rotation.y};
const dance=(m,t,q=1)=>{m.pose('idle',0);const s=Math.sin(t*9),c=Math.cos(t*9),p=m.p;p.body.position.y=Math.abs(s)*.22*q;p.body.rotation.z=s*.16*q;p.head.rotation.z=-s*.28*q;p.aL.rotation.set(0,0,-1.75-s*.95);p.aR.rotation.set(0,0,1.75-s*.95);p.lL.rotation.z=-.12-Math.max(0,s)*.5;p.lR.rotation.z=.12+Math.max(0,-s)*.5};
// split view: camera on +x, inside is z>0 (left of the picture), outside z<0
const spl=grp();{const D=(w,h,d,c,x,y,z,r=.06)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);spl.add(b);return b};
 const ft=ctex(256,256,g=>{g.fillStyle='#f6ead2';g.fillRect(0,0,256,256);g.fillStyle='#c93046';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128)});ft.wrapS=ft.wrapT=T.RepeatWrapping;ft.repeat.set(4,4);const f=new T.Mesh(new T.PlaneGeometry(16,12),mat(0xffffff,{map:ft}));f.rotation.x=-Math.PI/2;f.position.set(3,0,6);f.receiveShadow=true;spl.add(f);
 const o=new T.Mesh(new T.PlaneGeometry(90,60),mat(0x3a4270));o.rotation.x=-Math.PI/2;o.position.set(-20,0,-30);o.receiveShadow=true;spl.add(o);
 D(.4,12,12,0x2f9a94,-4.4,6,6.1);D(.5,1.6,12,0xe8384f,-4.35,.8,6.1);D(.5,.25,12,0xffd23c,-4.3,1.7,6.1);for(let i=0;i<3;i++){D(.2,1.5,1.9,0x2a1f3d,-4.1,3.6+i*1.9,2.4);D(.1,.18,1.2,[0xffd23c,0xff8a9a,0x9fe8ff][i],-3.98,3.9+i*1.9,2.4,0);D(.1,.18,.8,0xffffff,-3.98,3.45+i*1.9,2.4,0)}
 D(3.6,.3,.34,0xffd23c,0,.15,0);D(3.6,.36,.34,0xffd23c,0,7.4,0);D(.36,7.4,.34,0xffd23c,-1.9,3.7,0);D(.4,14,.5,0x24767a,-3.2,7,0);
 for(let i=0;i<7;i++){const h=9+rnd(i)*12;D(6,h,5.4,0x1f2548,-30,h/2,-4-i*6);for(let j=0;j<7;j++){const w=box(.1,1,.8,new T.MeshBasicMaterial({color:0xffd98a}),0);w.position.set(-26.9,1.5+rnd(i*5+j)*(h-3),-4-i*6+(rnd(i+j*3)-.5)*4);spl.add(w)}}
 const mo=box(1,5,5,new T.MeshBasicMaterial({color:0xfff0c0,fog:false}),.4);mo.position.set(-60,33,-15);spl.add(mo);const mg=glow(0xfff0c0,20,.4);mg.position.set(-58,33,-15);spl.add(mg)}
const pane=new T.Mesh(new T.BoxGeometry(3.6,7,.05),new T.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.35,depthWrite:false}));pane.position.set(0,3.75,0);spl.add(pane);
// washroom + its reflection
const wcT=(a,b)=>{const t=ctex(256,256,g=>{g.fillStyle=a;g.fillRect(0,0,256,256);g.strokeStyle=b;g.lineWidth=7;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*64);g.lineTo(256,i*64);g.moveTo(i*64,0);g.lineTo(i*64,256);g.stroke()}});t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const wT1=wcT('#c9a7f0','#a67fd6'),wT2=wcT('#7fd8e6','#ffffff');
const mkWc=()=>{const g=grp();const D=(w,h,d,c,x,y,z,r=.06)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);b.castShadow=false;g.add(b);return b};
 const P=(w,h,x,y,z,rx,ry,t)=>{const q=t.clone();q.repeat.set(w/3,h/3);q.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(w,h),mat(0xffffff,{map:q,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=true;g.add(m)};
 P(10,10,0,0,5,-Math.PI/2,0,wT2);P(10,8,-5,4,5,0,Math.PI/2,wT1);P(10,8,5,4,5,0,-Math.PI/2,wT1);P(10,8,0,4,10,0,Math.PI,wT1);
 for(let i=0;i<3;i++){D(2.5,5.2,.25,[0xe8384f,0xffd23c,0x19b5a5][i],-3+i*3,3.0,9.4,.08);D(.2,.5,.2,0xffffff,-2.2+i*3,3,9.2)}D(10,.4,.6,0x5a3c8a,0,5.9,9.4);
 D(5.4,.3,1.7,0xf4f8ff,0,1.85,.95,.1);D(5,1.7,1.3,0x5a3c8a,0,.85,.8);D(1.7,.12,1.0,0x9fc6d8,0,2.0,1.0,.05);D(.16,.55,.16,0xc0ccd8,0,2.25,.35);D(.16,.14,.5,0xc0ccd8,0,2.5,.5);
 D(.36,.7,.36,0x35c9ff,1.75,2.35,.7,.08);D(.2,.25,.2,0xffffff,1.75,2.8,.7,.04);D(.45,.45,.45,0xe8384f,-1.9,2.2,.7,.08);for(let i=0;i<5;i++){const l=D(.18,.6,.12,0x4fbf4a,-1.9+(i-2)*.11,2.65,.7,.05);l.rotation.z=(2-i)*.3}
 return g};
const wc=mkWc(),wcM=mkWc();wcM.scale.z=-1;
const wcW=new T.Group();wc.add(wcW);{const D=(w,h,d,c,x,y,z,r=.06)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);b.castShadow=false;wcW.add(b);return b};
 const X=(w,h,x,y)=>{const q=wT1.clone();q.repeat.set(w/3,h/3);q.needsUpdate=true;const m=new T.Mesh(new T.BoxGeometry(w,h,.12),mat(0xffffff,{map:q}));m.position.set(x,y,0);wcW.add(m)};
 X(2.7,8,-3.65,4);X(2.7,8,3.65,4);X(4.6,2.1,0,1.05);X(4.6,1.9,0,7.05);
 for(const x of[-2.3,2.3])D(.3,4.3,.35,0xffd23c,x,4.1,0);D(4.9,.3,.35,0xffd23c,0,6.2,0);D(4.9,.3,.35,0xffd23c,0,2.05,0)}
const wcL=box(3.2,.28,.3,new T.MeshBasicMaterial({color:0xfffbe0,fog:false,transparent:true}),.1);wcL.position.set(0,6.75,.3);wc.add(wcL);
const mgl=new T.Mesh(new T.PlaneGeometry(4.5,4.1),new T.MeshBasicMaterial({color:0xaee2ff,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide}));mgl.position.set(0,4.1,.02);wc.add(mgl);for(const x of[-1.5,-1.0]){const s=new T.Mesh(new T.PlaneGeometry(.2,4),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.16,depthWrite:false}));s.position.set(x,4.1,.04);s.rotation.z=-.35;s.scale.y=.85;wc.add(s)}
// the thing that moves in
const shd=new T.Group();{const k=mat(0x1a1030,{emissive:0x0c0620});const b=(w,h,d,x,y,z,r=.2,m=k)=>{const q=box(w,h,d,m,r);q.position.set(x,y,z);q.castShadow=false;shd.add(q);return q};
 b(2.0,2.6,1,0,1.4,0);b(2.1,1.9,1.6,0,3.5,0,.3);const wm=new T.MeshBasicMaterial({color:0xfffbe0,fog:false}),bm=new T.MeshBasicMaterial({color:0x14081c,fog:false});shd.e=[-.48,.48].map(x=>b(.6,.7,.1,x,3.75,.82,.05,wm));shd.pu=[-.48,.48].map(x=>b(.2,.26,.08,x,3.75,.9,.04,bm));
 const m=new T.Mesh(new T.PlaneGeometry(1.5,.55),new T.MeshBasicMaterial({map:mT.grin,transparent:true,fog:false}));m.position.set(0,3.05,.84);shd.add(m);shd.m=m;const c=box(1.5,.34,1.3,0xe8384f,.1);c.position.set(.25,4.6,0);c.rotation.z=-.18;const vz=box(1.3,.1,.6,0xb8202f,.04);vz.position.set(.25,4.5,.85);vz.rotation.z=-.18;shd.add(c,vz);
 shd.h=[-1.35,1.35].map(x=>{const h=new T.Group();h.add(box(.7,.7,.25,k,.1));for(let i=0;i<3;i++){const f=box(.18,.45,.2,k,.06);f.position.set(-.24+i*.24,.5,0);h.add(f)}h.position.set(x,2.6,1);shd.add(h);return h})}S.add(shd);
const note=new T.Group();{const m=new T.Mesh(new T.PlaneGeometry(2.0,1.45),new T.MeshBasicMaterial({map:ctex(800,580,g=>{g.fillStyle='#fffdf4';g.fillRect(0,0,800,580);g.strokeStyle='#e8384f';g.lineWidth=18;g.strokeRect(20,20,760,540);g.fillStyle='#241a30';g.textAlign='center';g.textBaseline='middle';g.font='900 128px Mont';g.fillText('1 NIGHT',400,130);g.fillText('OFF',400,285);g.fillStyle='#e8384f';g.fillText('PLEASE',400,440)})}));m.position.z=.05;note.add(box(2.06,1.5,.06,0xfffdf4,.02),m)}S.add(note);
const tear=[0,1].map(()=>{const b=box(.1,.17,.06,new T.MeshBasicMaterial({color:0x5cc8ff,fog:false}),.04);mia2.p.head.add(b);return b});
const buns=[...Array(16)].map((_,i)=>{const b=burger(.95,i*3);S.add(b);return b});
const tbl=new T.Group();{const a=box(6.4,.2,1.8,0xdfe6ee,.05);a.position.y=1.45;const b=box(6,1.35,1.4,0x3a5f7a,.05);b.position.y=.68;tbl.add(a,b)}S.add(tbl);
const X3=[spl,wc,shd,note,tbl,...tear,...buns];
const splL=()=>{setSky(0x0a0d33,0x4a3a9a,70,260);hemi.color.set(0xe4dcff);hemi.groundColor.set(0x806a90);sun.color.set(0xfff0e0);light(11,9,4,0,2,0,9,1.5,1.25);lp.color.set(0xffb45a);lp.position.set(2.5,4.5,4);lp.intensity=26;lp2.position.set(2.5,4,-4);lp2.intensity=34};
const drL=()=>{cold(.75);light(3,9,10,0,2,1,12,1.3,1.1);lp.position.set(0,4.6,.4);lp.color.set(0xa8c8ff);lp.intensity=10};
const wcLt=(k=1)=>{setSky(0x2a2050,0x5a4a90,40,120);hemi.color.set(0xf2ecff);hemi.groundColor.set(0x9a88b8);sun.color.set(0xfff4e4);light(3,9,9,0,2,0,12,1.35*k,1.35*k);lp.color.set(0xfff0d0);lp.position.set(0,6.2,1.2);lp.intensity=9*k;wcL.material.opacity=.2+.8*cl(k)};
const SC=[
// 1 hook: two Mias, nose to nose
(t,u,A)=>{const c2=A.also-.1;const b=bang(t,[.02]);if(t<c2){show(spl,mia,mia2);splL();mia.position.set(0,0,1.45);mia.rotation.y=Math.PI-.62;mia.pose('reach',0,1);mia.face('scared');mia.p.aL.rotation.set(-1.7,0,-.5);mia.p.aR.rotation.set(-1.7,0,-.55);mia.p.head.rotation.x=.05*Math.sin(t*5);mir();mia2.face('scared');const k=ph(0,c2,t);look(V(lerp(8.8,7.4,k),3.5,lerp(.5,-.2,k)),V(0,2.85,0),50,lerp(-.05,.02,k));FX.shake=.16*b}
 else{show(dr,stars,mia,mia2);drL();mia.position.set(-1.45,0,3.0);mia.rotation.y=Math.PI-.15;mia.pose('idle',t);const k=ph(c2,B[1].s,t);mia2.pose('idle',t);mia2.position.set(.25,0,-1.0);const q=ss(c2+.15,c2+.6,t);mia2.face(q>.5?'smile':'idle');mia2.p.head.rotation.z=.3*q;mia2.p.aL.rotation.set(-1.7,0,-.1);mia2.p.aR.rotation.set(-1.7,0,.1);look(V(.7,3.3,lerp(5.2,3.9,k)),V(.12,2.95,-.9),50,.04);FX.flash=cut(c2)(t);FX.shake=.05}},
// 2 copies everything
(t,u,A)=>{const a=A.left-.08,b=A.right-.08,c=A.silly-.1;
 if(t<a){show(spl,mia,mia2);splL();mia.position.set(0,0,1.75);mia.rotation.y=Math.PI-.6;mia.pose('idle',t);mia.face(u>.9?'left':'idle');const s=Math.sin((t-B[1].s)*5.2);mia.p.body.rotation.x=.16*s;mia.p.head.rotation.x=.3*s;mia.p.aL.rotation.x=mia.p.aR.rotation.x=-1.1-.8*s;mir();mia2.face(u>.9?'left':'idle');const k=ph(B[1].s,a,t);look(V(lerp(9,9.4,k),lerp(4.8,3.6,k),lerp(-1.6,1.0,k)),V(0,2.7,0),50,.04);FX.flash=.3*(1-ss(0,.15,u))}
 else if(t<b){show(dr,stars,mia,mia2);drL();mia.position.set(-1.3,0,1.9);mia.rotation.y=Math.PI;mia.pose('idle',t);const q=eo((t-a-.05)/.2);mia.p.aL.rotation.z=-2.6*q-.2*Math.sin(t*16);mir();mia2.position.x=.3;mia2.position.z=-1.2;mia2.face('idle');const k=ph(a,b,t);look(V(.5,3.4,lerp(6.4,5.8,k)),V(-.05,3.0,-.6),52,-.04);FX.flash=cut(a,.25)(t)}
 else if(t<c){show(dr,stars,mia,mia2);drL();mia.position.set(1.4,0,1.9);mia.rotation.y=Math.PI;mia.pose('idle',t);const q=eo((t-b-.05)/.2);mia.p.aR.rotation.z=2.6*q+.2*Math.sin(t*16);mir();mia2.position.x=-.3;mia2.position.z=-1.2;mia2.face('idle');const k=ph(b,c,t);look(V(-.5,3.4,lerp(6.4,5.8,k)),V(.05,3.0,-.6),52,.04);FX.flash=cut(b,.25)(t)}
 else{show(spl,mia,mia2);splL();mia.position.set(0,0,1.75);mia.rotation.y=Math.PI-.95;dance(mia,t);mia.face('smile');mir();mia2.face('smile');const k=ph(c,B[2].s,t);look(V(lerp(10.2,9.4,k),3.4,0),V(0,2.7,0),50,.05*Math.sin(t*9));FX.flash=cut(c)(t)}},
// 3 she stops, the other does not
(t,u,A)=>{const a=A.but-.06,b=A.keeps-.1;if(t<b){show(spl,mia,mia2);splL();const f=Math.min(t,A.stops);mia.position.set(0,0,1.75);mia.rotation.y=Math.PI-.95;dance(mia,f);mir();dance(mia2,t);if(t>A.stops){mia.face('scared')}else mia.face('smile');mia2.face('smile');
  if(t<a){const k=ph(B[2].s,a,t);look(V(lerp(9.4,8.8,k),3.4,0),V(0,2.7,0),50,0)}else{const k=ph(a,b,t);look(V(lerp(4.6,3.9,k),3.3,1.0),V(0,2.75,1.8),52,-.05);FX.flash=cut(a,.25)(t)}}
 else{show(dr,stars,mia,mia2);drL();mia.position.set(-1.55,0,3.0);mia.rotation.y=Math.PI-.15;mia.pose('idle',t);mia2.position.set(.15,0,-1.6);dance(mia2,t,1.2);mia2.face('smile');const k=ph(b,B[3].s,t);look(V(.6,3.3,lerp(6.6,5.0,k)),V(.05,2.95,-1),52,.03);FX.flash=cut(b)(t);FX.dark=.15*k}},
// 4 name tag
(t,u,A)=>{const a=A.tag-.12,b=A.backwards-.12;
 if(t<a){show(dr,stars,mia2);drL();mia2.position.set(0,0,-1.2);mia2.pose('idle',t);mia2.face('smile');const k=ss(B[3].s,a,t);look(V(.1,lerp(3.3,2.6,k),lerp(4.6,2.0,k)),V(lerp(0,-.1,k),lerp(2.9,2.2,k),-1.2),46,-.03);FX.flash=.25*(1-ss(0,.15,u))}
 else if(t<b){show(dr,stars,mia2);dr.visible=false;drL();mia2.position.set(0,0,-1.2);mia2.pose('idle',t);mia2.face('smile');const k=ph(a,b,t);look(V(-.05,1.95,lerp(1.5,1.1,k)),V(-.12,1.75,-1.2),46,.05);FX.flash=cut(a)(t)}
 else{show(dr,stars,mia,mia2);dr.visible=false;drL();mia.position.set(-.86,0,-1.2);mia.pose('idle',t);mia.face('scared');mia.p.head.rotation.y=.3;mia2.position.set(.86,0,-1.2);mia2.pose('idle',t);mia2.face('smile');mia2.p.head.rotation.z=.18;const k=ph(b,B[4].s,t);look(V(0,2.8,lerp(5.0,4.4,k)),V(0,2.4,-1.2),50,-.03);FX.flash=cut(b)(t)}},
// 5 reflection, tired
(t,u,A)=>{const a=A.reflection-.35,b=A.and-.08;
 if(t<a){show(dr,stars,mia2);drL();mia2.position.set(0,0,-1.1);mia2.pose('idle',t);mia2.face(t>A.monster+.1?'left':'idle');mia2.p.head.rotation.x=.18*ss(A.monster,A.monster+.4,t);mia2.p.head.rotation.y=Math.sin(u*9)*.22*(1-ss(.6,.9,u));const k=ph(B[4].s,a,t);look(V(-.3,3.2,lerp(4.0,3.4,k)),V(0,2.95,-1),48,.03)}
 else if(t<b){show(wc,mia,mia2);wcLt();mia.position.set(-.5,0,2.5);mia.rotation.y=Math.PI;mia.pose('idle',t);mia.p.aR.rotation.set(0,0,2.5+Math.sin(t*14)*.3);mir();mia2.face('smile');const k=ph(a,b,t);look(V(lerp(2.6,2.2,k),4.2,8.0),V(-.05,3.3,0),44,-.03);FX.flash=cut(a)(t)}
 else{show(dr,stars,mia2,...tear);drL();mia2.position.set(0,-.35*ss(b,B[5].s,t),-1.0);mia2.pose('idle',t);mia2.face('left');mia2.p.body.rotation.x=.12;mia2.p.head.rotation.x=.2;mia2.p.head.rotation.z=.2;mia2.p.aL.rotation.x=mia2.p.aR.rotation.x=-.25;const q=(t*1.1)%1;tear.forEach((d,i)=>{d.visible=i==0||q>.3;const y=(q+(i?.5:0))%1;d.position.set([-.24,.24][i],.36-y*.42,.6)});const k=ph(b,B[5].s,t);look(V(.2,2.7,lerp(3.3,2.8,k)),V(-.05,2.2,-1),48,-.04);FX.flash=cut(b,.25)(t)}},
// 6 all her life, one night off
(t,u,A)=>{const c=A.only-.28;const st=(c-B[5].s)/3;const n=Math.floor(cl(u/st,0,2.99));
 if(t<c){show(wc,mia,mia2);wcLt();mia.position.set([-.4,.5,-.3][n],0,2.5);mia.rotation.y=Math.PI+[0,.25,-.2][n];mia.pose('idle',t);const p=mia.p;if(n==0){p.aR.rotation.set(-2.2,0,.0);p.aR.rotation.z=-.35+Math.sin(t*26)*.12;p.head.rotation.z=.12}else if(n==1){p.aL.rotation.z=-1.5;p.aR.rotation.z=1.5;p.aL.rotation.x=p.aR.rotation.x=.2*Math.sin(t*18);p.body.position.y=.08*Math.abs(Math.sin(t*18))}else{p.aL.rotation.set(-2.7,0,.2);p.aR.rotation.set(-2.7,0,-.2);p.head.rotation.z=Math.sin(t*20)*.3}mir();mia2.face(['idle','scared','right'][n]);const x=[2.4,-2.3,2.2][n],uu=u-n*st;look(V(x,4.1,[7.4,6.8,6.2][n]-uu),V([0,.15,0][n],3.4,-.6),44,[-.04,.05,-.03][n]);FX.flash=n?.35*(1-ss(0,.14,uu)):.25*(1-ss(0,.15,u))}
 else{show(dr,stars,mia2,note);drL();mia2.position.set(0,0,-1.6);mia2.pose('idle',t);holdP(mia2);mia2.face(t>A.night?'smile':'left');mia2.p.head.rotation.z=.14*Math.sin(t*4);const q=eo((t-c)/.3);note.position.set(0,lerp(.6,1.75,q),-.42);note.rotation.z=.05*Math.sin(t*7);const k=ph(c,B[6].s,t);look(V(.15,2.7,lerp(4.6,4.0,k)),V(0,1.75,-1),50,.03);FX.flash=cut(c,.25)(t)}},
// 7 door opens, twice as fast
(t,u,A)=>{const a=A.and-.08,b=A.twice-.08;
 if(t<a){show(dr,stars,mia,mia2);drL();lp.color.set(0xffd9a0);lp.intensity=18;const q=ss(B[6].s+.15,A.door,t);dr.d.rotation.y=1.7*q;mia.position.set(1.7,0,2.2);mia.rotation.y=Math.PI+.7;mia.pose('idle',t);mia.p.aR.rotation.x=-1.4;mia2.position.set(0,0,lerp(-2.2,1.6,ss(A.opens+.1,a+.1,t)));mia2.pose('run',t*13);mia2.p.aL.rotation.set(0,0,-2.6);mia2.p.aR.rotation.set(0,0,2.6);mia2.face('smile');const k=ph(B[6].s,a,t);look(V(-.7,3.4,lerp(8.6,7.6,k)),V(.2,2.9,0),50,-.04)}
 else{show(kit,mia,mia2,tbl,stars);inLight();tbl.position.set(0,0,1.7);const N=5+(t-a)*7.5;const two=t>=b;
  [mia,mia2].forEach((m,i)=>{const s=i?1:-1,q=t*(two?26:17)+i*1.6;m.position.set(s*1.42,0,.2);m.rotation.y=-s*.3;m.pose('idle',t);m.face('smile');m.p.aL.rotation.x=-1.3-.7*Math.sin(q);m.p.aR.rotation.x=-1.3+.7*Math.sin(q);m.position.y=.12*Math.abs(Math.sin(q*.5));m.p.head.rotation.z=.12*Math.sin(q*.5)});
  buns.forEach((h,i)=>{const c=i%2,r=i>>1,ap=cl(N-i);h.visible=N>i;h.scale.setScalar(.56);h.position.set((c?.32:-.32)+.04*Math.sin(t*9+r),1.55+r*.55+(1-ap)*1.4,1.7);h.rotation.y=(1-ap)*5+r*.3});
  const k=ph(two?b:a,two?B[7].s:b,t);if(!two){look(V(lerp(-1.2,-.4,k),3.6,lerp(8.4,7.8,k)),V(0,2.9,1),50,.04);FX.flash=cut(a)(t)}else{look(V(lerp(1.8,1.0,k),lerp(2.4,3.0,k),lerp(8.6,8.0,k)),V(0,3.5,1),54,-.05);FX.flash=cut(b,.25)(t);FX.shake=.05}}},
// 8 nobody looks back
(t,u,A)=>{const a=A.and-.08,b=A.back-.22;
 if(t<a){show(wc,mia);wcM.visible=false;wcLt();const k=ph(B[7].s,a,t);mia.position.set(0,0,lerp(4.8,2.4,ss(0,.75,k)));mia.rotation.y=Math.PI;k<.7?mia.pose('run',t*9):mia.pose('idle',t);mia.face(t>A.mirror?'idle':'smile');light(-2,8,-7,0,2,4,10,1.4,1.4);look(V(.3,4.0,lerp(-2.6,-2.0,k)),V(0,3.2,2.5),52,.03)}
 else if(t<b){show(wc,mia);wcLt(.9);mia.position.set(-.85,0,2.6);mia.rotation.y=Math.PI;mia.pose('idle',t);const w=ss(A.nobody-.05,A.nobody+.2,t);mia.p.aL.rotation.z=-2.5*w-.3*Math.sin(t*14)*w;const k=ph(a,b,t);look(V(lerp(.9,.7,k),4.1,lerp(8.2,7.0,k)),V(.1,3.7,0),50,-.03);FX.flash=cut(a)(t);FX.dark=.1}
 else{show(wc,mia);wcM.visible=false;wcLt(.8);light(-2,8,-7,0,2,4,10,1.2,1.2);mia.position.set(0,0,1.9);mia.rotation.y=Math.PI;mia.pose('idle',t);mia.face('scared');const k=ph(b,B[8].s,t);look(V(.2,3.7,lerp(-1.6,-1.2,k)),V(0,3.0,1.9),46,.05);FX.flash=cut(b,.25)(t);FX.shake=.05}},
// 9 rule four
(t,u,A)=>{const a=A.leave-.06,b=A.something-.1,c=A.move-.08;
 if(t<a){show(kit,paper);cold(.8);pp.material.map=pm[4];paper.position.set(0,4.4,-.2);const k=ph(B[8].s,a,t);look(V(lerp(.5,0,k),3.9,lerp(9.2,8.0,k)),V(0,3.75,-.2),50,-.04);FX.flash=.3*(1-ss(0,.15,u))}
 else if(t<b){show(wc);const fl=t>A.empty-.1&&Math.sin(t*41)*Math.sin(t*19)>.1?.35:1;wcLt(.8*fl);const k=ph(a,b,t);look(V(lerp(-.8,-.2,k),4.2,lerp(8.0,6.0,k)),V(0,3.8,0),50,.03);FX.flash=cut(a,.2)(t);FX.dark=.12}
 else{show(wc,mia,shd);const fl=Math.sin(t*33)*Math.sin(t*21)>.45?.6:1;wcLt(.5*fl);mia.position.set(-.82,0,2.7);mia.pose('idle',t);const near=t>=c;mia.face(near?'scared':'right');mia.visible=!near;
  const r=ss(b,b+.45,t),z=ss(c-.05,c+.15,t);shd.position.set(near?lerp(.7,.35,ss(c-.05,c+.15,t)):.7,lerp(-3.2,.5,r),lerp(-3.2,-1.35,z));shd.scale.setScalar(.95);const bl=t>c+.55&&t<c+.67?.1:1;shd.e.forEach(e=>e.scale.y=bl);shd.pu.forEach((p,i)=>{p.position.x=[-.48,.48][i]-.12;p.scale.y=bl});shd.h.forEach((h,i)=>{h.position.y=near?2.75+(i?.35*Math.abs(Math.sin(t*7))*ss(c+.7,c+.9,t):0):1.6;h.position.z=near?1.15:.6});shd.rotation.z=.05*Math.sin(t*3);
  const k=ph(near?c:b,near?TL.T:c,t);if(!near)look(V(.2,3.9,lerp(8.3,7.7,k)),V(.05,3.5,0),50,-.03);else look(V(lerp(.5,.62,k),3.9,lerp(7.4,6.2,k)),V(lerp(.1,.25,k),3.55,0),50,.04);FX.flash=cut(b,.25)(t);FX.shake=near?.18*Math.exp(-(t-c)*5)+.02:.02;FX.dark=.2+(near?.15*k:0)}}
];
// monitor
const scr=new T.Mesh(new T.PlaneGeometry(2.7,1.9),new T.MeshBasicMaterial({map:ctex(540,380,g=>{g.fillStyle='#0d2b22';g.fillRect(0,0,540,380);g.fillStyle='#1c5a44';g.fillRect(0,230,540,150);g.fillStyle='#2f8f6b';g.fillRect(40,110,200,140);g.fillStyle='#9fffd0';g.fillRect(70,150,60,50);g.fillRect(150,150,60,50);for(let i=0;i<5;i++)g.fillRect(20+i*110,310,60,8);g.font='900 40px Mont';g.fillText('CAM 1',370,56);g.fillStyle='#ff3344';g.beginPath();g.arc(345,42,12,0,7);g.fill()})}));scr.position.set(-4.4,4.0,-5.0);kit.add(scr);K(3.0,2.2,.3,0x22242e,-4.4,4.0,-5.2);
function hud(t,i){const s=['2:00 AM','2:00 AM','2:01 AM','2:01 AM','2:02 AM','2:02 AM','2:05 AM','2:59 AM','3:00 AM'][i],col=['#ff4a60','#6fd0ff','#ff4a60','#ffd23c','#6fd0ff','#6fd0ff','#6ff0b0','#ffd23c','#ff4a60'][i],chg=(i==0||i%2)&&i!=7?-9:B[i].s;
 g.save();g.font='900 66px Mont';const w=g.measureText(s).width+100;const p=1+.3*(1-eo((t-chg)/.35));g.translate(W/2,224);g.scale(p,p);g.fillStyle='rgba(10,12,34,.92)';g.beginPath();g.roundRect(-w/2,-56,w,112,18);g.fill();g.lineWidth=6;g.strokeStyle=col;g.stroke();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,4);g.restore();
 const e=B[1].s;if(t<e){g.save();g.globalAlpha=1-ss(e-.2,e,t);g.translate(W/2-20,368);g.rotate(-.03);g.font='900 68px Mont';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e8384f';g.beginPath();g.roundRect(-405,-58,810,116,22);g.fill();g.fillStyle='#fff';g.fillText('WHICH ONE IS REAL?',0,4);g.restore()}}
