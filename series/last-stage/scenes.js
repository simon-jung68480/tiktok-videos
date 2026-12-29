const sam=avatar({skin:0xeab48e,shirt:0x6a4bb0,pants:0x3a2b58,shoe:0xf0e8ff,hair:0xf2d16b,acc:0xb58cff,faces:['smile','run','idle','scared','left','right']});
const mk=(sk,sh,hr,ac)=>avatar({skin:sk,shirt:sh,pants:0x2a3350,shoe:0xffffff,hair:hr,acc:ac,faces:['run','smile']});
const e1=mk(0xd89a6a,0xe8384f,0x222222,0xffd23c),e2=mk(0x8a5a3a,0x35b85a,0x5a2a10,0xffffff),e3=mk(0xf0c8a0,0xffd23c,0x7a3a1a,0x35c9ff);
const X=[sam,e1,e2,e3];S.add(...X);
const conf=[...Array(110)].map((_,i)=>{const b=box(.22,.22,.05,[0xffd23c,0xff5fa2,0x35c9ff,0x7be04f][i%4],0);b.castShadow=false;S.add(b);return b});
const rocks=[...Array(40)].map((_,i)=>{const s=.3+rnd(i)*.9,b=box(s,s,s,[0x8a6cff,0x5a4a9a,0xffb52e][i%3],0);S.add(b);return b});
const sg2=max.p.sg.clone();S.add(sg2);
// exit gate + gate 101
const doorTex=(a,b)=>ctex(512,256,g=>{g.fillStyle=a;g.fillRect(0,0,512,256);g.fillStyle='#fff';g.font='900 170px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText(b,256,136)});
const exitG=gate('0',0x18b36a);S.add(exitG);exitG.children.filter(c=>c.geometry.type=='PlaneGeometry').forEach(p=>p.material=new T.MeshBasicMaterial({map:doorTex('#18b36a','EXIT')}));
const portal=(c1,c2)=>new T.Mesh(new T.PlaneGeometry(6.2,6.6),new T.ShaderMaterial({transparent:true,side:T.DoubleSide,uniforms:{t:{value:0},a:{value:new T.Color(c1)},b:{value:new T.Color(c2)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t;uniform vec3 a,b;varying vec2 u;void main(){vec2 p=floor(u*vec2(16.,17.))/16.-.5;float d=length(p);float w=.5+.5*sin(d*18.-t*6.+atan(p.y,p.x)*2.);gl_FragColor=vec4(mix(a,b,w)+.35*smoothstep(.45,0.,d),.93);\n#include <colorspace_fragment>\n}'}));
const g101=gate('101',0x13b8d8);S.add(g101);const pt=portal(0x0b5bd8,0x5ff5ff);pt.position.set(0,3.3,0);g101.add(pt);const gGlow=glow(0x4fe0ff,22,.5);S.add(gGlow);
const slot=new T.Group();{const r=new T.Mesh(new T.TorusGeometry(.95,.09,8,40),new T.MeshBasicMaterial({color:0xffe03a}));r.rotation.x=Math.PI/2;const c=new T.Mesh(new T.CylinderGeometry(.95,.95,5,32,1,true),new T.MeshBasicMaterial({color:0xffe03a,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide,fog:false}));c.position.y=2.5;const q=new T.Mesh(new T.PlaneGeometry(2.3,2.3),new T.MeshBasicMaterial({map:ctex(256,256,g=>{g.fillStyle='#ffe03a';g.strokeStyle='#120a22';g.lineWidth=22;g.lineJoin='round';g.font='900 220px Mont';g.textAlign='center';g.textBaseline='middle';g.strokeText('?',128,138);g.fillText('?',128,138)}),transparent:true,fog:false}));q.position.y=2.1;slot.add(r,c,q);slot.q=q}S.add(slot);
const show3=(...o)=>{show0(...o);[...X,...conf,...rocks,sg2,exitG,g101,gGlow,slot].forEach(b=>b.visible=o.includes(b));ped.visible=gt100.visible=true;for(const c of[max,nw,...X]){c.rotation.set(0,0,0);c.p.head.rotation.set(0,0,0);c.scale.setScalar(1);c.p.aL.position.x=-.82;c.p.aR.position.x=.82}nw.position.y=0};
const goldLight=()=>{light(9,18,14,0,0,-6,20,2.7,1.6);rim.color.set(0xffd070);rim.position.set(-8,6,-20);rim.target.position.set(0,1,0);rim.intensity=1.2};
const gold=()=>{setSky(0x2f7dff,0xffcf6a,40,200);hemi.color.set(0xfff0d0);hemi.groundColor.set(0xc08850);sun.color.set(0xffe2a0)};
const warm=()=>{setSky(0x4a3aa8,0xff9f8a,30,150);hemi.color.set(0xffe0e0);hemi.groundColor.set(0x8a5a80);sun.color.set(0xffd9b0);topLight();sun.intensity=2.4;hemi.intensity=1.55;rim.intensity=.5};
const creepy=()=>{setSky(0x0c0620,0x5e1638,12,75);hemi.color.set(0xc9b0ff);hemi.groundColor.set(0x6a3a70);sun.color.set(0xffc9a0);topLight();sun.intensity=1.2;hemi.intensity=.95};
const confetti=(t,t0,z)=>conf.forEach((b,i)=>{const q=t-t0;if(q<0)return;b.visible=true;const a=rnd(i)*6.28,v=2+rnd(i+1)*4;const d=1-Math.exp(-q*2.2);b.position.set(Math.cos(a)*v*d*1.3,2.5+d*(3+rnd(i+2)*5)-q*q*.7,z+Math.sin(a)*v*d);b.rotation.set(t*(3+rnd(i)*4)+i,t*3,i)});
const beamRun=(c,z,t,ph)=>{const f=(((z-9)/4.2)%1+1)%1,j=f>.25&&f<.75?hop((f-.25)/.5):0;c.position.set(0,j*1.2,z);j>.05?c.pose('jump'):c.pose('run',t*15+ph);return j};
const towIM=tower.children[0],towCol=tower.children.slice(1,16),towTop=tower.children.slice(16);
// ===== Episode 4 : sets =====
const pip=avatar({skin:0xf2dcb4,shirt:0x8fe36a,pants:0x3f7f8f,shoe:0xffffff,hair:0x8a5a34,acc:0xfff4d0,faces:['scared','smile','idle','left','right']});pip.p.sg.visible=false;S.add(pip);const PS=.62;
const tag=new T.Sprite(new T.SpriteMaterial({map:ctex(512,200,g=>{g.fillStyle='rgba(16,10,34,.9)';g.beginPath();g.roundRect(10,10,492,180,50);g.fill();g.strokeStyle='#ffe03a';g.lineWidth=12;g.stroke();g.fillStyle='#ffe03a';g.font='900 130px Mont';g.textAlign='center';g.textBaseline='middle';g.fillText('YOU',256,108)}),transparent:true,fog:false,depthTest:false}));tag.scale.set(1.35,.53,1);S.add(tag);
// shaft
const shaft=grp();const rings=[...Array(13)].map((_,r)=>{const g=new T.Group();for(let i=0;i<10;i++){const a=i/10*6.283+r*.31,b=box(3+rnd(r*10+i)*2.4,1.3+rnd(i+r)*2.6,2.4,new T.Color().setHSL(.5+.045*((r*3+i)%7),.75,.42+.12*rnd(i*3+r)),.12);b.castShadow=false;b.position.set(Math.cos(a)*9.5,(rnd(i+r*7)-.5)*4,Math.sin(a)*9.5);b.rotation.y=-a+Math.PI/2;g.add(b)}shaft.add(g);return g});
const abyss=glow(0x37e6ff,26,.9);S.add(abyss);
const streak=[...Array(34)].map((_,i)=>{const b=box(.05,3.2,.05,new T.MeshBasicMaterial({color:0xd8fbff,transparent:true,opacity:.55}),0);b.castShadow=false;S.add(b);return b});
const plate=(s,c)=>{const g=new T.Group();g.add(box(6.4,3.3,.5,c,.15));const p=new T.Mesh(new T.PlaneGeometry(6,3),new T.MeshBasicMaterial({map:numTex(s,'#'+new T.Color(c).getHexString())}));p.position.z=.27;g.add(p);S.add(g);return g};
const p90=plate('90',0xe8384f),p50=plate('50',0x7a3cff);
// door room : a tile floor over nothing
const room=grp();const rt=[];for(let r=0;r<5;r++)for(let c=0;c<5;c++){const p=plat(2.4,.7,2.4,(r+c)%2?0x13b8d8:0xf4fbff);room.add(p);rt.push({p,x:(c-2)*2.42,z:(r-2)*2.42,d:rnd(r*5+c)})}
// base : stage one
const base=grp();const E4=(w,h,d,c,x,y,z,r=.08)=>{const b=box(w,h,d,c,r);b.position.set(x,y,z);base.add(b);return b};
const isl=plat(13,1.4,12,0x3ecf6b);isl.position.set(0,-.7,-12);base.add(isl);E4(11.5,3,10.5,0x8a5a34,0,-2.9,-12,.3);E4(7,3,7,0x74482a,0,-5.6,-12,.3);
const stb=plat(3.2,1.1,3.2,0xffd23c);stb.position.set(0,-.55,0);base.add(stb);E4(2.4,2,2.4,0x9a6a3a,0,-2,0,.2);
const g1=gate('1',0xff7a1a);g1.position.set(0,0,-16.4);base.add(g1);
const tree=(x,y,z,s,k)=>{const g=new T.Group();const a=box(.7,2.4,.7,0x7a4a28,.05);a.position.y=1.2;const b=box(2.8,1.8,2.8,k?0xff8fc0:0x2fae5a,.2);b.position.y=3;const c=box(1.9,1.3,1.9,k?0xffb0d4:0x49c972,.2);c.position.y=4.3;g.add(a,b,c);g.position.set(x,y,z);g.scale.setScalar(s);base.add(g)};
tree(-5,0,-14.5,1,0);tree(5.1,0,-15.4,.9,1);
[[-13,-3,-16,6,0],[14,-1,-22,7,1],[-17,3,-34,8,1],[18,5,-42,8,0],[-11,-5,4,4,1],[12,-5,2,5,0]].forEach(([x,y,z,w,k],i)=>{const p=plat(w,1.2,w,0x3ecf6b);p.position.set(x,y-.6,z);base.add(p);E4(w*.75,2.4,w*.75,0x8a5a34,x,y-2.2,z,.3);tree(x-.6,y,z-.4,.8,k)});
const flow=[...Array(16)].map((_,i)=>{const b=E4(.22,.3,.22,[0xff5fa2,0xffd23c,0xffffff][i%3],(rnd(i)-.5)*11,.15,-7.3-rnd(i+4)*9,.03);return b});
const grass=[...Array(22)].map((_,i)=>{const a=rnd(i)*6.28,b=E4(.13,.55+rnd(i+2)*.6,.13,i%4?0x3aa84e:0xff8fc0,0,.2,0,.02);b.position.set(Math.sign(Math.cos(a))*(1.05+rnd(i+5)*.4),.25,(rnd(i+8)-.5)*2.9);return b});
const TP=V(0,-9,-78);
const spots=[...Array(34)].map((_,i)=>{const n=i*3,a=n*.42,s=glow(new T.Color().setHSL((n*.0125+.52)%1,.9,.6),13,.9);s.position.set(Math.cos(a)*19+TP.x,n*SP+4+TP.y,Math.sin(a)*19+TP.z);s.n=n;S.add(s);return s});
const beams4=[-1,0,1].map(k=>{const m=new T.Mesh(new T.CylinderGeometry(2.6,1.2,240,16,1,true),new T.MeshBasicMaterial({color:[0xff7ab8,0xffe08a,0x6fe8ff][k+1],transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));S.add(m);m.k=k;return m});
const debris=[...Array(46)].map((_,i)=>{const s=1.2+rnd(i)*3.2,b=box(s,s,s,[0x6a4bd0,0x5a3cc0,0xff5fa2,0xffd23c,0x35c9ff][i%5],.15);b.castShadow=false;S.add(b);return b});
const hole=portal(0x12041f,0xa03cff);S.add(hole);const holeG=glow(0xb050ff,70,.8);S.add(holeG);
const Y4=[pip,tag,shaft,abyss,room,base,p90,p50,hole,holeG,...streak,...spots,...beams4,...debris];
const im4=tower.children[0];
const show4=(...o)=>{show3(...o);Y4.forEach(b=>b.visible=o.includes(b));pip.scale.setScalar(PS);pip.rotation.set(0,0,0);pip.p.head.rotation.set(0,0,0);tower.position.set(0,0,0);start.visible=true;if(o.includes(base)&&o.includes(tower)){tower.position.copy(TP);start.visible=false}im4.count=100;tower.children.forEach(c=>{if(c!=start){c.visible=true}});lava.position.y=o.includes(base)?-9:-40;grass.forEach(b=>b.visible=false);for(const c of[max,nw,sam,...[e1,e2,e3]])c.rotation.order='YXZ';isl.visible=true};
const BASE=[base,tower,lava,clouds];
const morning=()=>{setSky(0x2b7dea,0xffd9b0,70,420);hemi.color.set(0xffffff);hemi.groundColor.set(0x9a90b0);sun.color.set(0xfff0d0);light(12,20,14,0,0,-7,20,2.5,1.6)};
const eve=(k=0)=>{setSky(0x1b1a5c,0xff8a7a,70,420);hemi.color.set(0xe0d0ff);hemi.groundColor.set(0x7a5a88);sun.color.set(0xffcfa0);light(12,16,16,0,0,-7,20,2.2,1.4+k);rim.color.set(0xff8fc0);rim.position.set(-8,8,-24);rim.target.position.set(0,1,-7);rim.intensity=1.2};
const deep=()=>{setSky(0x0c1c5a,0x0a4a86,14,75);hemi.color.set(0xd0f4ff);hemi.groundColor.set(0x38b8d8);sun.color.set(0xffffff);light(6,14,14,0,0,0,18,2.1,1.6);rim.color.set(0x4fe0ff);rim.position.set(0,-14,-4);rim.target.position.set(0,0,0);rim.intensity=1.8};
const flail=(c,t,q)=>{c.pose('idle',0);const p=c.p,s=Math.sin(t*17+q);p.aL.rotation.set(-2.6+s*.35,0,-.55);p.aR.rotation.set(-2.6-s*.35,0,.55);p.lL.rotation.set(-.5+s*.5,0,-.18);p.lR.rotation.set(.35-s*.5,0,.18)};
const wind=(t,v)=>streak.forEach((b,i)=>{b.visible=true;const a=rnd(i)*6.28,r=3+rnd(i+3)*4;b.position.set(Math.cos(a)*r,((t*v+rnd(i+6)*34)%34)-17,Math.sin(a)*r);b.rotation.set(0,0,0)});
const rise=(t,v,front=0)=>rings.forEach((r,i)=>{r.position.y=((t*v+i*6)%78+78)%78-52;r.rotation.y=i*.4;r.children.forEach(b=>{const a=i*.4,z=-b.position.x*Math.sin(a)+b.position.z*Math.cos(a);b.visible=!(front&&z>-1)})});
const ph=(a,b,t)=>cl((t-a)/(b-a));
const cut=(x,t,g=.3,d=.14)=>{if(t>=x)FX.flash=Math.max(FX.flash,g*(1-ss(x,x+d,t)))};
const pAt=(x,y,z,f,yt=2.95)=>{pip.position.set(x,y,z);pip.face(f);tag.visible=true;tag.position.set(x,y+yt,z)};
const shiver=(t)=>{pip.pose('idle',t);pip.p.aL.rotation.set(-1.1,0,.75);pip.p.aR.rotation.set(-1.1,0,-.75);pip.position.x+=Math.sin(t*47)*.018};
const trio=(z=-7.6,ry=0)=>{[[-2.05,sam],[0,max],[2.05,nw]].forEach(([x,c])=>{c.position.set(x,0,z);c.rotation.y=ry})};
const lit=(k)=>spots.forEach(s=>{s.visible=k*100>s.n;});

// ===== Episode 5 : the bridge =====
const NB=34,DZ=3.6,bzz=i=>2-i*DZ,by=z=>6*Math.sin(Math.PI*cl((2-z)/(NB*DZ)));
const brg=grp();
const slabs=[...Array(NB)].map((_,i)=>{const h=new T.Group(),c=new T.Color().setHSL((.52+i*.055)%1,.82,.58);const b=plat(9.4,.8,3.5,c);b.position.set(0,-.4,-1.75);h.add(b);
 const n=99-i,d=new T.Mesh(new T.PlaneGeometry(6,3),new T.MeshLambertMaterial({transparent:true,map:ctex(512,256,g=>{g.fillStyle='rgba(18,10,34,.86)';g.beginPath();g.roundRect(20,18,472,220,40);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 58px Mont';g.fillText('STAGE',256,64);g.font='900 150px Mont';g.fillText(n,256,160)})}));d.rotation.x=-Math.PI/2;d.position.set(0,.03,-1.75);h.add(d);
 if(i%3==1)for(const x of[-4.5,4.5]){const p=box(.35,1.7,.35,0xffffff,.05);p.position.set(x,.8,-1.75);const l=box(.6,.6,.6,new T.MeshBasicMaterial({color:0xffe27a}),.1);l.castShadow=false;l.position.set(x,1.9,-1.75);h.add(p,l)}
 brg.add(h);return h});
const lay=(f)=>slabs.forEach((h,i)=>{const o=f(i);h.visible=!!o;if(!o)return;const z=bzz(i)+1.75;h.position.set(o.x||0,by(bzz(i))+(o.y||0),z);h.rotation.set(o.a||0,0,o.r||0)});
const flat=()=>lay(()=>({}));
const LG=new T.Group();{for(const x of[-6,6]){const b=box(1.3,13,1.3,0xffc21a,.12);b.position.set(x,6.5,0);LG.add(b);const q=box(2,1.6,2,0xff7a1a,.12);q.position.set(x,.8,0);LG.add(q)}const b=box(14.4,4.6,1.2,0xffa51a,.15);b.position.y=14;LG.add(b);const p=new T.Mesh(new T.PlaneGeometry(12,4),new T.MeshBasicMaterial({map:ctex(768,256,g=>{g.fillStyle='#3a1a6a';g.fillRect(0,0,768,256);g.fillStyle='#ffe27a';g.textAlign='center';g.textBaseline='middle';g.font='900 104px Mont';g.fillText('THE LAST',384,72);g.fillText('STAGE',384,186)})}));p.position.set(0,14,.65);LG.add(p);LG.t=p}const lgT=LG.t;
const dl=box(5.4,11.6,.5,0x7a3cff,.1),dr=box(5.4,11.6,.5,0x7a3cff,.1);LG.add(dl,dr);const lp=new T.Mesh(new T.PlaneGeometry(10.8,11.6),new T.MeshBasicMaterial({color:0xfff6cf,fog:false}));lp.position.set(0,5.8,-.6);LG.add(lp);const lgg=glow(0xffe08a,40,.9);S.add(LG,lgg);
const endP=plat(18,1.2,14,0x3ecf6b);endP.position.set(0,-.62,bzz(NB)-5);brg.add(endP);const GZ=bzz(NB)-8;
const gateAt=k=>{LG.position.set(0,0,GZ);dl.position.set(-2.7-5.2*k,5.8,-.1);dr.position.set(2.7+5.2*k,5.8,-.1);dl.scale.x=dr.scale.x=1-.7*k;lgg.position.set(0,6,GZ+1);lgg.scale.setScalar(14+34*k);lgg.material.opacity=.25+.6*k};
const cs=new T.InstancedMesh(new RB(1,1,1,1,.2),mat(0xffffff),90);{const m=new T.Matrix4(),q=new T.Quaternion();for(let i=0;i<90;i++){const a=rnd(i)*6.28,r=14+rnd(i+7)*150;m.compose(V(Math.cos(a)*r,-19-rnd(i+3)*9,-50+Math.sin(a)*r),q,V(16+rnd(i+1)*22,5,12+rnd(i+2)*16));cs.setMatrixAt(i,m)}cs.frustumCulled=false}S.add(cs);
// crowd
const NC=150,cIM=(g,m)=>{const x=new T.InstancedMesh(g,m,NC);x.frustumCulled=false;x.castShadow=true;return x};
const cw=grp(),cB=cIM(new RB(1.2,1.25,.68,1,.1),mat(0xffffff)),cL=[0,1].map(()=>cIM(new T.BoxGeometry(.5,1.14,.5),mat(0xffffff))),cAr=[0,1].map(()=>cIM(new T.BoxGeometry(.38,1.15,.38),mat(0xffffff))),cH=cIM(new RB(1.16,1.1,1.1,1,.14),mat(0xffffff)),cR=cIM(new RB(1.28,.5,1.24,1,.1),mat(0xffffff)),cF=cIM(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:face('smile'),transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));cF.castShadow=false;cw.add(cB,...cL,...cAr,cH,cR,cF);
for(let i=0;i<NC;i++){const c=new T.Color(),sk=[0xf0c8a0,0xd89a6a,0x8a5a3a,0xb87446,0xf2dcb4][i%5];cB.setColorAt(i,c.setHSL(rnd(i),.8,.56));cAr.forEach(a=>a.setColorAt(i,c));cL.forEach(l=>l.setColorAt(i,c.setHSL(rnd(i+9),.45,.32)));cH.setColorAt(i,c.set(sk));cR.setColorAt(i,c.set([0x2b1a14,0xd94f2b,0xf2d16b,0x7a3a1a,0x222222,0xff8fc0,0x35c9ff][Math.floor(rnd(i+4)*7)]))}
const _m=new T.Matrix4(),_p=new T.Matrix4(),_r=new T.Matrix4(),_t=new T.Matrix4();
// f(i) -> {x,y,z,ry,run,up,s} or null
const crowd=(t,f)=>{cw.visible=true;const all=[cB,...cL,...cAr,cH,cR,cF];for(let i=0;i<NC;i++){const o=f(i);if(!o){_m.makeScale(0,0,0);all.forEach(k=>k.setMatrixAt(i,_m));continue}
 const w=t*(o.run?14:7)+i*1.7,sn=Math.sin(w),y=o.y+(o.run?Math.abs(Math.cos(w))*.2:o.up?Math.abs(sn)*.45:0),s=o.s||(.82+rnd(i+6)*.25);_p.makeRotationY(o.ry||0).setPosition(o.x,y,o.z).scale(V(s,s,s));
 const put=(M,x,y,z,rx,py)=>{_m.copy(_p).multiply(_t.makeTranslation(x,py,z)).multiply(_r.makeRotationX(rx)).multiply(_t.makeTranslation(0,y-py,0));M.setMatrixAt(i,_m)};
 put(cB,0,1.72,0,0,1.72);const a=o.run?sn*1:0;put(cL[0],-.31,.57,0,a,1.14);put(cL[1],.31,.57,0,-a,1.14);const ar=o.up?-2.8:0;put(cAr[0],-.8,1.68,0,ar||-a,2.2);put(cAr[1],.8,1.68,0,ar||a,2.2);put(cH,0,2.91,0,0,2.91);put(cR,0,3.5,-.04,0,3.5);put(cF,0,2.89,.57,0,2.89)}
 all.forEach(k=>k.instanceMatrix.needsUpdate=true)};
// stairs + torn summit
const st=grp(),steps=[...Array(22)].map((_,i)=>{const b=plat(9,1.6,2.45,0xffffff);b.material.forEach(m=>m.color.setHSL((i*.0455)%1,.8,.58));st.add(b);return b}),posts=[...Array(12)].map((_,i)=>{const b=box(1.1,7,1.1,i%2?0x6a4bd0:0x5a3cc0,.15);st.add(b);return b});
const torn=grp();{const a=plat(9,1.2,7,0xffb52e);a.position.y=-.6;torn.add(a);for(let i=0;i<26;i++){const s=.7+rnd(i)*1.5,b=box(s,s*1.3,s,[0xffb52e,0x6a4bd0,0xff5fa2][i%3],.08);const an=i/26*6.283;b.position.set(Math.cos(an)*4.9,-.7-rnd(i+3)*.8,Math.sin(an)*3.9);b.rotation.y=rnd(i)*3;torn.add(b)}const c=box(7,16,5.4,0x5a3cc0,.2);c.position.y=-9;torn.add(c)}
// sign
const bsg=new T.Group();const wtex=[[],['NEVER'],['NEVER','CLIMB'],['NEVER','CLIMB','ALONE']].map(l=>mkSign(l,'#0d6b4f'));{const p=box(.2,3.2,.2,0x8a5a34,.03);p.position.y=1.5;const b=box(4,2.5,.2,0xf3dfb4,.06);b.position.y=3.1;const m=new T.MeshLambertMaterial({map:wtex[0]});const q=new T.Mesh(new T.PlaneGeometry(3.85,2.34),m);q.position.set(0,3.1,.11);const m2=new T.MeshLambertMaterial({map:signTex});const q2=new T.Mesh(new T.PlaneGeometry(3.85,2.34),m2);q2.position.set(0,3.1,-.11);q2.rotation.y=Math.PI;bsg.add(p,b,q,q2);bsg.w=m}S.add(bsg);
const Y5=[brg,LG,lgg,cs,cw,st,torn,bsg];
const show=(...o)=>{show4(...o);Y5.forEach(b=>b.visible=o.includes(b));if(o.includes(brg))lava.visible=false;for(const c of[max,sam,nw,pip])c.position.set(0,0,0);bsg.rotation.set(0,0,0);g1.scale.setScalar(1);g1.position.z=-16.4;lgT.visible=true};
const SKY=[brg,cs,clouds];
const noon=()=>{setSky(0x2f86ff,0xffe0c0,60,330);hemi.color.set(0xffffff);hemi.groundColor.set(0xa08cc0);sun.color.set(0xfff0d0)};
const golden=()=>{setSky(0x4a55d8,0xffc08a,60,360);hemi.color.set(0xfff0e8);hemi.groundColor.set(0xa07a90);sun.color.set(0xffe0b0)};
const storm=()=>{setSky(0x120c48,0x8a3a98,60,420);hemi.color.set(0xe0d0ff);hemi.groundColor.set(0x7a5a98);sun.color.set(0xffd0c0)};
const tw=(N0,x,y,z)=>{tower.visible=true;start.visible=false;tower.position.set(x,y,z);im4.count=Math.max(1,Math.floor(N0));tower.children.forEach((c,i)=>{if(i>=1&&i<=15)c.visible=(i-1)*10+2<N0*SP-4;else if(i>15)c.visible=c!=start&&N0>=100})};
const holeAt=(t,x,y,z,s,g=18)=>{hole.visible=holeG.visible=true;hole.material.uniforms.t.value=t;hole.position.set(x,y,z);hole.scale.set(s,s*.8,1);holeG.position.set(x,y,z-2);holeG.scale.setScalar(s*g)};
const four=(z,ry,dx=2.05)=>{[[-dx,sam],[0,max],[dx,nw]].forEach(([x,c])=>{c.visible=true;c.position.set(x,by(z),z);c.rotation.y=ry})};
const pipAt=(x,y,z,ry,f)=>{pip.visible=true;pip.position.set(x,y,z);pip.rotation.y=ry;pip.face(f)};
const ridden=(ry)=>{pipAt(max.position.x,max.position.y+3.32,max.position.z-.12*Math.cos(ry),ry,'smile');pip.p.lL.rotation.x=pip.p.lR.rotation.x=-1.3};
const SC=[
// 1 : the tower is being eaten
(t,u,A)=>{const c0=A.block-.06;
 if(t<c0){show(...BASE,...debris);base.visible=false;lava.visible=false;cs.visible=true;storm();const N0=lerp(80,70,t/c0);tw(N0,0,-60,-40);const yc=N0*SP-57;light(14,30,24,0,yc,-40,40,2.4,1.5);holeAt(t*.9,0,yc+34,-54,6.4);
  debris.forEach((b,i)=>{b.visible=true;const q=(rnd(i+3)+t*.45)%1,a=rnd(i)*6.28+t*.8,r=lerp(15,4,q);b.position.set(Math.cos(a)*r,yc-6+q*36,-40+Math.sin(a)*r);if(i==0){const w=cl((t+.25)/1.0);b.position.set(lerp(2,-2.2,w),lerp(yc+4,yc+13,w),lerp(-30,5,w))}b.rotation.set(t*2+i,t+i,0);b.scale.setScalar(i?1.3-q*.6:.75)});
  const k=t/c0;look(V(lerp(3,-1,k),yc+lerp(4,8,k),lerp(17,8,k)),V(0,yc+14,-42),62,lerp(.1,-.05,k));FX.shake=.18}
 else{show(clouds,p90,...debris);cs.visible=true;storm();const N0=lerp(69,64,ph(c0,B[1].s,t));tw(N0,0,-60,-6);const yc=N0*SP-57;light(10,30,10,0,yc,-6,40,2.6,1.5);const k=ph(c0,B[1].s,t);
  debris.forEach((b,i)=>{b.visible=true;const q=(rnd(i+3)+t*.7)%1,a=rnd(i)*6.28+t*.6,r=lerp(14,7,q);b.position.set(Math.cos(a)*r,yc-8+q*32,-6+Math.sin(a)*r);b.rotation.set(t*2+i,t+i,0);b.scale.setScalar(.8)});
  p90.visible=false;look(V(lerp(3,-3,k),yc+27,lerp(9,5,k)),V(0,yc-6,-7),64,lerp(-.2,.15,k));cut(c0,t,.45);FX.shake=.2}},
// 2 : run up, no monster
(t,u,A)=>{const c0=A.but-.06;
 if(t<c0){show(st,sam,max,nw,pip,clouds,...rocks);cs.visible=true;storm();const d=t*8.5,sy=x=>{const q=x/2.4,f=Math.floor(q);return(f+ss(.55,1,q-f))*.8};const b0=Math.floor(d/2.4)-9;
  steps.forEach((b,i)=>{const k=b0+((i-b0)%22+22)%22;b.position.set(0,k*.8-.8,-(k+.5)*2.4)});posts.forEach((b,i)=>{const n=6,j=Math.floor(i/2),k0=Math.floor(d/7.2)-2,k=k0+((j-k0)%n+n)%n;b.position.set(i%2?6:-6,k*2.4+1,-k*7.2)});
  [[-2.4,.3,sam],[0,1.9,max],[2.4,.6,nw],[1.25,4.3,pip]].forEach(([x,z,c],i)=>{const q=d+z;c.position.set(x,sy(q),-q);c.pose('run',t*17+i*1.4);c.rotation.y=Math.PI;c.face(c==pip?'scared':'run')});
  light(8,16,-10,0,d/3,-d,18,2.5,1.7);rocks.forEach((b,i)=>{b.visible=true;const q=(rnd(i+3)+t*.6)%1;b.position.set((rnd(i)>.5?1:-1)*(4.6+rnd(i+4)*7),d/3-6+q*26,-d-12+rnd(i+1)*22);b.scale.setScalar(1.2);b.rotation.set(t*3+i,t,i)});
  const k=ph(B[1].s,c0,t);look(V(lerp(2.6,1.2,k),d/3+lerp(5.8,5.0,k),-d-lerp(13.2,11.8,k)),V(0,d/3+1.7,-d+.6),56,.05);cut(B[1].s,t,.4);FX.shake=.06}
 else{show(torn,sam,max,nw,pip,clouds,...rocks);cs.visible=true;storm();light(6,20,12,0,0,0,14,2.3,1.6);rim.color.set(0xc070ff);rim.position.set(0,20,-14);rim.target.position.set(0,0,0);rim.intensity=2;
  const sh=ss(A.no-.05,A.no+.25,t);[[-2.6,-.2,sam],[-.1,.3,max],[2.5,-.2,nw],[1.15,2.1,pip]].forEach(([x,z,c],i)=>{c.position.set(x,0,z);c.pose('idle',t+i);c.p.aL.rotation.set(-.55*sh,0,-.9*sh);c.p.aR.rotation.set(-.55*sh,0,.9*sh);const lk=t<A.find?1:1-ss(A.find,A.no,t);c.p.head.rotation.x=-.45*lk;c.p.head.rotation.y=(1-lk)*Math.sin(t*5+i)*.35;c.face(t<A.no?'scared':i%2?'left':'right')});
  rocks.forEach((b,i)=>{b.visible=true;const q=(rnd(i+3)+t*.5)%1,a=rnd(i)*6.28,r=6+rnd(i+1)*6;b.position.set(Math.cos(a)*r,-8+q*22,Math.sin(a)*r-3);b.scale.setScalar(1);b.rotation.set(t*2+i,t,i)});
  const k=ph(c0,B[2].s,t);look(V(lerp(-2.2,-.6,k),lerp(6.6,5.2,k),lerp(13,11.6,k)),V(0,1.6,0),54,lerp(-.06,.02,k));cut(c0,t,.4)}},
// 3 : flying, landing
(t,u,A)=>{const c0=A.landing-.1;
 if(t<c0){show(clouds,...debris,...rocks);storm();light(8,-6,24,0,20,0,40,2.6,1.9);holeAt(t,0,46,-14,5.2,14);const go=(b,i,sc)=>{b.visible=true;const q=(rnd(i+3)+t*.62)%1,a=rnd(i)*6.28+t*.5,r=lerp(13,1.5,q*q);b.position.set(Math.cos(a)*r,lerp(-4,45,q),lerp(4,-14,q)+Math.sin(a)*r*.6);b.rotation.set(t*2.4+i,t*1.4+i,0);b.scale.setScalar(sc*(1.1-q*.6));if(b.position.z>3.5)b.position.x+=(b.position.x<0?-5:5);if(b.position.z>8)b.visible=false};debris.forEach((b,i)=>go(b,i,1.1));rocks.forEach((b,i)=>go(b,i+60,1.3));
  const k=ph(B[2].s,c0,t);look(V(lerp(1.5,-1,k),lerp(0,5,k),lerp(15,11,k)),V(0,lerp(20,28,k),-7),64,lerp(-.1,.12,k));cut(B[2].s,t,.4);FX.shake=.07}
 else{show(...SKY);noon();light(14,26,16,0,3,-16,30,2.6,1.6);const L=c0+.12;let sh=0;lay(i=>{const q=t-(L+i*.125);if(q<-.38)return null;if(q>=0&&q<.12)sh=1-q/.12;return q<0?{y:60*q*q*1.6-q*14,r:q*.7*(i%2?1:-1)}:{y:-.35*Math.sin(Math.min(1,q/.2)*Math.PI)}});endP.visible=false;
  rocks.forEach((b,i)=>{const j=i%14,q=t-(L+j*.125);if(q<0||q>.6)return;b.visible=true;b.position.set((i%2?1:-1)*(4.6+q*6*rnd(i)),by(bzz(j))+q*5-q*q*14,bzz(j)+(rnd(i+3)-.5)*3);b.scale.setScalar(.6*(1-q))});
  const k=ph(c0,B[3].s,t);look(V(lerp(7.5,2.5,k),lerp(5.5,9.5,k),lerp(13,8,k)),V(0,lerp(1.5,3,k),lerp(-5,-20,k)),58,.04);cut(c0,t,.4);FX.shake=.16*sh}},
// 4 : nobody steals it
(t,u,A)=>{const c0=A.the-.06,c1=A.changing-.06;endP.visible=false;
 if(t<c0){show(...SKY,max,pip,sam,nw);noon();lay(i=>i<8?{}:null);four(-4,0);sam.position.set(-1.95,by(-5.4),-5.4);nw.position.set(1.95,by(-5.4),-5.4);const ai=t>A.stealing;[sam,max,nw].forEach((c,i)=>{c.pose('idle',t+i);c.p.head.rotation.y=.5*Math.sin(t*4+i);c.face(ai?'smile':i%2?'left':'right')});max.p.head.rotation.set(-.25,.12,0);pip.pose('idle',t);ridden(0);pip.position.x=0;pip.p.aL.rotation.z=-2.6;pip.face(ai?'smile':'idle');light(8,14,16,0,1,-4,12,2.5,1.7);const k=ph(B[3].s,c0,t);look(V(lerp(-1.6,-.5,k),4.6,lerp(5.4,4.4,k)),V(0,3.9,-4),56,.04);cut(B[3].s,t,.3)}
 else{show(...SKY,...debris);noon();const e=ph(c0,B[4].s,t),nn=lerp(6,NB,ss(0,1,e)),N0=lerp(62,30,e);lay(i=>{const q=nn-i;return q<0?null:q<1?{y:(1-q)*7,r:(1-q)*.4}:{}});tw(N0,0,-44,-128);const yT=N0*SP-41;
  debris.forEach((b,i)=>{b.visible=true;const q=(rnd(i+3)+t*.55)%1,j=Math.min(NB-1,Math.floor(nn)),z1=bzz(j);b.position.set((rnd(i)-.5)*lerp(26,6,q),lerp(yT,by(z1),q)+Math.sin(q*Math.PI)*26,lerp(-128,z1,q)+(rnd(i+5)-.5)*8);b.rotation.set(t*2+i,t+i,0);b.scale.setScalar(1.2)});
  light(20,40,24,0,4,-30,50,2.6,1.6);
  if(t<c1){const k=ph(c0,c1,t);look(V(lerp(5,3,k),lerp(6,8,k),lerp(16,12,k)),V(0,lerp(12,10,k),-60),60,.03);cut(c0,t,.45)}
  else{const k=ph(c1,B[4].s,t);look(V(lerp(44,34,k),lerp(38,44,k),lerp(18,8,k)),V(0,2,-58),56,-.1);cut(c1,t,.35)}}},
// 5 : the stages fold down
(t,u,A)=>{const c0=A.then-.06,c1=A.every-.1;const fall=(a,b)=>{const q=cl((t-a)/(b-a));return Math.PI/2*(1-q*q*q)};endP.visible=true;
 if(t<c0){show(...SKY);noon();const S0=A.down+.1;lay(i=>i==0?{a:fall(A.folds,S0)}:null);endP.visible=false;const q=t-S0;light(8,18,16,0,1,1,12,2.5,1.7);const k=ph(B[4].s,c0,t);look(V(lerp(1.8,.6,k),lerp(3.4,5.6,ss(A.folds,S0,t)),lerp(13,10.6,k)),V(0,lerp(1.9,1,ss(A.folds,S0,t)),3),52,-.03);cut(B[4].s,t,.35);
  if(q>0){FX.shake=.3*(1-ss(0,.35,q));rocks.forEach((b,i)=>{if(q>.6)return;b.visible=true;const a=rnd(i)*6.28;b.position.set(Math.cos(a)*(4+q*7),q*6*rnd(i+2)-q*q*9,1+Math.sin(a)*(2+q*6));b.scale.setScalar(.5*(1-q/.6))})}}
 else if(t<c1){show(...SKY,max,pip);noon();endP.visible=false;const S0=A['98']+.5;lay(i=>i==0?{}:i==1?{a:fall(A['98']-.02,S0)}:null);max.position.set(-2.9,by(2),1.2);max.rotation.y=Math.PI*.9;max.pose('idle',t);pip.pose('idle',t);pipAt(-1.3,by(2),2.9,Math.PI*.9,'smile');const h=t>S0;if(h){max.pose('hold');pip.pose('hold');max.position.y+=hop(cl((t-S0)/.35))*.8;pip.position.y+=hop(cl((t-S0)/.35))*.8}light(8,18,16,0,1,-1,12,2.5,1.7);const k=ph(c0,c1,t);look(V(lerp(3.6,2.6,k),lerp(3.2,4.2,k),lerp(14,12.6,k)),V(-.6,1.9,-1),56,.05);cut(c0,t,.35);const q=t-S0;if(q>0)FX.shake=.3*(1-ss(0,.35,q))}
 else{show(...SKY,LG);noon();const L=c1-.12;lay(i=>{if(i<2)return{};const a=L+i*.042,q=cl((t-a)/.26);return{a:Math.PI/2*(1-q*q)}});gateAt(0);LG.visible=true;light(14,30,20,0,3,-30,44,2.6,1.6);const k=ph(c1,B[5].s,t);const z=lerp(11,-22,k*k*.8+k*.2);look(V(lerp(2.5,0,k),by(z)+lerp(6.4,6,k),z),V(0,by(z-22)+1,z-22),64,.06*Math.sin(t*5));cut(c1,t,.4);FX.shake=.12}},
// 6 : climb -> bridge
(t,u,A)=>{const c0=A.now-.06,c1=A.wide-.06;endP.visible=true;
 if(t<c0){show(clouds,tGlow);golden();tw(100,0,0,-46);light(20,40,40,0,40,-46,70,2.2,1.5);const k=ph(B[5].s,c0,t);look(V(lerp(4,2,k),lerp(4,9,k),0),V(0,lerp(70,95,k),-46),64,.05);tGlow.position.set(0,150,-46);tGlow.scale.setScalar(80);cut(B[5].s,t,.3)}
 else if(t<c1){show(...SKY,LG,lgg,sam,max,nw,pip);golden();flat();gateAt(.12);LG.scale.setScalar(1.3);const z0=-1-(t-c0)*2;four(z0,Math.PI);[sam,max,nw].forEach((c,i)=>c.pose('run',t*10+i));pip.pose('hold');ridden(Math.PI);light(16,30,20,0,3,-20,40,2.6,1.6);const k=ph(c0,c1,t);look(V(lerp(1.2,0,k),lerp(4.6,13,ss(0,1,k)),lerp(7.5,12,k)),V(0,lerp(4.6,5,k),lerp(-24,-46,k)),60,lerp(.05,0,k));cut(c0,t,.5)}
 else{show(...SKY,sam,max,nw,pip);golden();flat();const z=-30+(t-c1)*3.4;four(z,0,2.9);sam.position.x=-2.9;max.position.x=-.95;nw.position.x=2.75;[sam,max,nw].forEach((c,i)=>{c.pose('run',t*11+i*2);c.face('smile')});pip.pose('run',t*15);pipAt(.9,by(z),z+.5,0,'smile');light(10,20,18,0,by(z),z,16,2.6,1.7);const k=ph(c1,B[6].s,t);look(V(lerp(2.2,.4,k),by(z)+lerp(3.6,3,k),z+lerp(14,12.6,k)),V(0,by(z)+2.3,z),55,-.03);cut(c1,t,.3)}},
// 7 : they come back
(t,u,A)=>{const c0=A.they-.06,c1=A.around+.65;
 if(t<c0){show(...BASE,e1,e2,e3);morning();g1.scale.setScalar(.72);g1.position.z=-17.5;const s=B[6].s;[e1,e2,e3].forEach((c,i)=>{const z=-5.5-(t-s)*5.2-[0,1.5,-1.3][i];c.position.set([-.2,-2.1,2][i],0,z);c.rotation.y=Math.PI;c.pose('run',t*17+i*2);c.face('run')});crowd(t,i=>{const z=-9-((i*1.05+t*5.4)%30);return i>14||z>-7?null:{x:(rnd(i)-.5)*5.4,y:0,z:z,ry:Math.PI,run:1}});const k=ph(s,c0,t);look(V(lerp(3,1.6,k),lerp(4.6,3.6,k),lerp(1,-3.4,k)),V(0,3.2,-16),58,.04);cut(s,t,.35);FX.shake=.05}
 else if(t<c1){show(...BASE,e1,e2,e3);morning();g1.scale.setScalar(.72);g1.position.z=-17.5;const r=ss(A.turn,A.around+.15,t);[e1,e2,e3].forEach((c,i)=>{const q=ss(A.turn+i*.1,A.around+.15+i*.1,t);c.position.set([0,-2.5,2.5][i],0,[-10,-12,-12.6][i]);c.rotation.y=Math.PI*(1-q)*(i==1?-1:1);c.pose('idle',t+i);c.face('smile')});const k=ph(c0,c1,t);look(V(lerp(-1,-.2,k),2.9,lerp(-2.4,-3.7,k)),V(0,2.6,-10),52,-.03);cut(c0,t,.25)}
 else{show(...SKY,LG,e1,e2,e3);golden();flat();gateAt(0);LG.visible=true;const s=t-c1;[e1,e2,e3].forEach((c,i)=>{const z=-14+s*6-i*1.4;c.position.set([0,-2.4,2.4][i],by(z),z);c.pose('run',t*17+i);c.face('smile')});crowd(t,i=>{const z=-19-i*.66+s*6;return z<bzz(NB)?null:{x:((i*.382+.1)%1-.5)*7.6,y:by(z),z,ry:0,run:1}});light(14,30,26,0,3,-24,44,2.6,1.7);const k=ph(c1,B[7].s,t);look(V(lerp(3.4,1.6,k),lerp(8,10.5,k),lerp(9,13,k)),V(0,5,-26),60,.04);cut(c1,t,.45);FX.shake=.07}},
// 8 : the sign
(t,u,A)=>{const c0=A.and-.06,c1=A.never-.12;
 if(t<c0){show(...SKY,max,pip);golden();flat();max.position.set(0,by(-1),-1);max.pose('sign',0,ss(B[7].s,A.takes+.1,t)*.55);max.face('idle');pip.pose('idle',t);pipAt(1.75,by(-1),-.4,-.3,'smile');pip.p.head.rotation.x=-.2;light(8,16,16,0,1,-1,12,2.5,1.7);const k=ph(B[7].s,c0,t);look(V(lerp(-1.4,-.5,k),3.4,lerp(8.4,7.2,k)),V(.2,2.9,-1),52,.04);cut(B[7].s,t,.3)}
 else if(t<c1){show(...SKY,max,pip,bsg);golden();flat();const q=eo((t-c0-.1)/.9);bsg.position.set(0,by(0),0);bsg.rotation.y=Math.PI*(1-q)*3;bsg.position.y+=hop(cl((t-c0)/.9))*1.1;bsg.w.map=wtex[0];max.position.set(-2.95,by(0),-.2);max.rotation.y=.5;max.pose('reach',0,.9);max.face('smile');pip.pose('hold');pipAt(2.75,by(0)+Math.abs(Math.sin(t*8))*.35,.2,-.3,'smile');light(8,16,16,0,1,-1,12,2.5,1.7);const k=ph(c0,c1,t);look(V(lerp(1.6,.4,k),3.4,lerp(12.8,11.6,k)),V(0,2.6,0),56,-.04);cut(c0,t,.3);const l=c0+.9;if(t>l)FX.shake=.18*(1-ss(l,l+.3,t))}
 else{show(...SKY,max,sam,nw,pip,bsg);golden();flat();const n=t>A.alone-.03?3:t>A.climb-.03?2:t>A.never-.03?1:0;bsg.position.set(0,by(0),0);bsg.w.map=wtex[n];const tw0=[0,A.never,A.climb,A.alone][n];const p=n?1+.06*(1-ss(tw0,tw0+.2,t)):1;bsg.scale.setScalar(p);const al=ss(A.alone-.1,A.alone+.2,t);max.position.set(-2.75,by(0),-.5);max.pose('idle',t);max.p.aR.rotation.set(-.9,0,.3);max.face('smile');sam.position.set(lerp(-6,-1.5,al),by(0),-1.9);nw.position.set(lerp(6,1.6,al),by(0),-1.9);sam.pose('idle',t);nw.pose('idle',t+1);sam.position.y+=1.1*al;nw.position.y+=1.1*al;sam.face('smile');nw.face('smile');sam.visible=nw.visible=al>.01;pip.pose('idle',t);pipAt(2.65,by(0),.1,-.35,'smile');pip.p.aL.rotation.z=0;pip.p.aR.rotation.z=2.5+Math.sin(t*13)*.25;light(8,16,16,0,1,-1,12,2.5,1.7);const k=ph(c1,B[8].s,t);look(V(lerp(-.4,.1,k),3.1,lerp(9.2,11,k)),V(0,3.0,0),54,.02);cut(c1,t,.3);if(n)FX.shake=.09*(1-ss(tw0,tw0+.18,t))}},
// 9 : open
(t,u,A)=>{const c0=A.so-.08,op=ss(A.is-.35,A.open+.25,t),E=bzz(NB)+3;
 if(t<c0){show(...SKY,LG,lgg,sam,max,nw,pip);golden();flat();gateAt(op);LG.scale.setScalar(1);const z=E-1;four(z,Math.PI);[sam,max,nw].forEach((c,i)=>c.pose('hold'));pip.pose('hold');ridden(Math.PI);const k=ph(B[8].s,c0,t);light(10,20,20,0,2,z-4,22,2.4,1.5);look(V(lerp(1.6,0,k),by(z)+lerp(2.2,3.6,k),z+lerp(9,13,k)),V(0,lerp(8,7,k),GZ),62,lerp(.05,0,k));cut(B[8].s,t,.35);FX.flash=Math.max(FX.flash,.18*op)}
 else{show(...SKY,LG,lgg,sam,max,nw,pip,e1,e2,e3);golden();flat();gateAt(1);LG.scale.setScalar(1);lgT.visible=false;lgg.scale.setScalar(26);const z=E;const gy=by(z);const e=ph(c0,TL.T,t);
  crowd(t,i=>{if(i>95)return null;const r=Math.floor(i/9),c=i%9;return{x:(c-4)*1.75+(rnd(i)-.5)*.5,y:0+r*.0,z:z-4.6-r*1.05,ry:0,up:rnd(i+2)>.35,s:.88}});
  [[-1.9,0,sam],[-.0,.5,max],[1.95,0,nw],[-3.7,-1.5,e1],[3.8,-1.5,e2],[5.0,-3,e3]].forEach(([x,dz,c],i)=>{c.position.set(x,gy,z+dz);c.pose('idle',t+i);c.face('smile');if(c!=max){c.p.aL.rotation.z=-2.5-Math.sin(t*9+i)*.3;c.position.y+=Math.abs(Math.sin(t*6+i))*.25}});
  const h=ss(A.who-.1,A.you+.2,t);max.p.aR.rotation.set(-1.35*h,0,.1*h);max.p.body.rotation.x=.08*h;pip.pose('idle',t);pipAt(-.95,gy,z+2.0,0,'smile');pip.p.aL.rotation.z=-2.5-Math.sin(t*12)*.3;
  confetti(t,A.so,z-1);conf.forEach((b,i)=>{b.position.y+=gy});light(8,18,20,0,1,z-2,20,2.7,1.8);const k=ss(0,1,e);look(V(lerp(1.5,-.2,k),gy+lerp(3.6,7.4,k),z+lerp(9.4,14.5,k)),V(0,gy+lerp(2.7,4.0,k),z-1),lerp(54,58,k),lerp(-.05,0,k));cut(c0,t,.45)}}
];
function hud(t,i){const A=B[i].a;let s,col='#fff',chg=B[i].s;const n=(a,b,k)=>Math.round(lerp(a,b,cl(k)));
 if(i<=3){const v=i==0?n(80,64,t/B[1].s):i==1?n(63,52,ph(B[1].s,B[2].s,t)):i==2?n(51,38,ph(B[2].s,B[3].s,t)):n(37,30,ph(B[3].s,B[4].s,t));s='STAGES LEFT: '+v;col=i<3?'#ff5a6e':'#ffc93c'}
 else if(i==4){const f=t>A.every-.1;s='BRIDGE: '+(f?n(2,100,ph(A.every-.1,B[5].s-.25,t)):t>A['98']+.5?2:t>A.down+.1?1:0)+'%';col='#ffc93c'}
 else if(i==5){const f=t>A.now-.06;s=f?'BRIDGE: 100%':'STAGES: 100';col=f?'#6ff0a0':'#fff';if(f)chg=A.now-.06}
 else if(i==6){const f=t>A.around+.65;s='PLAYERS: '+(f?n(4,1000,ph(A.around+.65,B[7].s-.2,t)):4);col='#ffe03a';if(f)chg=A.around+.65}
 else if(i==7){s='PLAYERS: 1000';col='#ffe03a'}
 else{const f=t>A.with+.5;s=f?'THE END':t>A.open-.1?'LAST STAGE: OPEN':'PLAYERS: 1000';col='#ffe03a';if(f)chg=A.with+.5}
 g.save();g.font='900 62px Mont';const w=g.measureText(s).width+100;const p=1+.3*(1-eo((t-chg)/.35))*(i>4?1:0);g.translate(W/2,224);g.scale(p,p);g.fillStyle='rgba(16,10,34,.88)';g.beginPath();g.roundRect(-w/2,-54,w,108,28);g.fill();g.lineWidth=6;g.strokeStyle=col;g.stroke();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,4);g.restore();
 if(i==0){g.save();g.globalAlpha=1-ss(1.3,1.5,t);g.translate(W/2,360);g.rotate(-.05);g.font='900 74px Mont';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ff3355';g.beginPath();g.roundRect(-250,-55,500,110,22);g.fill();g.fillStyle='#fff';g.fillText('THE FINALE',0,4);g.restore()}}
