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
const show=(...o)=>{show3(...o);Y4.forEach(b=>b.visible=o.includes(b));pip.scale.setScalar(PS);pip.rotation.set(0,0,0);pip.p.head.rotation.set(0,0,0);tower.position.set(0,0,0);start.visible=true;if(o.includes(base)&&o.includes(tower)){tower.position.copy(TP);start.visible=false}im4.count=100;tower.children.forEach(c=>{if(c!=start){c.visible=true}});lava.position.y=o.includes(base)?-9:-40;grass.forEach(b=>b.visible=false);for(const c of[max,nw,sam,...[e1,e2,e3]])c.rotation.order='YXZ';isl.visible=true};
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
const SC=[
// 1 : no floor
(t,u,A)=>{const c0=A.in;
 if(t<c0){show(shaft,max,sam,nw,abyss,...streak);deep();shaft.visible=true;const v=30;rise(t,v);abyss.position.set(0,-46,0);abyss.scale.setScalar(60);wind(t,46);
  max.position.set(-.1,lerp(.6,-.8,ph(0,c0,t)),.9);flail(max,t,0);max.rotation.set(-1.35,0,Math.sin(t*3)*.18);max.face('scared');sam.position.set(-2.2,-7,-1.2);flail(sam,t,2);sam.rotation.set(-1.2,0,.6+t*.5);sam.face('scared');nw.position.set(2.0,-9,1.6);flail(nw,t,4);nw.rotation.set(-1.3,0,-.5-t*.5);nw.face('scared');
  look(V(.6,8.8,1.6),V(0,-1,-.9),62,Math.sin(t*2.4)*.12);FX.shake=.07}
 else{show(room,sam,max,nw,g101,gGlow,abyss);deep();setSky(0x0c1c5a,0x1a6aa8,25,120);pt.material.uniforms.t.value=t;g101.position.set(0,-.2,-7.2);gGlow.position.set(0,4,-7.6);abyss.position.set(0,-30,-4);abyss.scale.setScalar(50);const d0=A.game;
  rt.forEach(q=>{const k=Math.max(0,t-d0-q.d*.35);q.p.position.set(q.x,-.35-k*k*26,q.z);q.p.rotation.set(k*2.5*(q.d-.5),0,k*3*(rnd(q.d*90)-.5))});
  const f=Math.max(0,t-A.floor-.05),y=-f*f*24;[[-2.4,sam],[0,max],[2.4,nw]].forEach(([x,c],i)=>{c.position.set(x,y,.4);const h=t>d0+.25;if(h)flail(c,t*1.4,i*2);else c.pose('idle',t+i);c.face(h?'scared':'smile')});
  const k=ph(c0,B[1].s,t);look(V(lerp(1.6,.7,k),lerp(4.6,3.6,k),lerp(12.4,11.2,k)),V(0,2.6-ss(A.floor,B[1].s+.1,t)*2,0),50,.03);cut(c0,t);if(t>d0)FX.shake=.07}},
// 2 : door 101 then the fall
(t,u,A)=>{const s=B[1].s,F=A.and-.05;
 if(t<A.open-.05){show(tp,sam,max,nw,g101,gGlow,lava);ped.visible=false;gt100.visible=false;gold();goldLight();pt.visible=false;pt.material.uniforms.t.value=t;g101.position.set(0,.4,-14.2);gGlow.visible=false;[[-2.3,sam],[0,max],[2.3,nw]].forEach(([x,c],i)=>{c.position.set(x,.4+Math.abs(Math.sin((t+i*.12)*8))*.3,-9.2);c.pose('hold');c.face('smile')});confetti(t,s-.3,-9);const k=ph(s,A.open,t);look(V(lerp(-1.4,-.7,k),2.7,lerp(1.8,.7,k)),V(0,3.3,-9.4),56,.04);cut(s,t,.35)}
 else if(t<F){pt.visible=true;show(tp,sam,max,nw,g101,gGlow,lava);ped.visible=false;gt100.visible=false;setSky(0x1a2a90,0x3fb0d8,40,200);hemi.color.set(0xd8f4ff);goldLight();rim.color.set(0x60e8ff);rim.intensity=2.2;pt.material.uniforms.t.value=t*1.6;g101.position.set(0,.4,-14.2);const o=eo((t-A.open)/.4);pt.scale.set(o||.01,1,1);gGlow.position.set(0,4,-13.4);gGlow.scale.setScalar(10+14*o);const w=ph(A['101'],F,t);[[-2.0,sam],[0,max],[2.0,nw]].forEach(([x,c],i)=>{c.position.set(x*(1-w*.25),.4,lerp(-8.8,-13,w)-(i==1?.5:0));c.rotation.y=Math.PI;w>0?c.pose('run',t*14+i):c.pose('idle',t)});const k=ph(A.open,F,t);look(V(lerp(2.6,.6,k),lerp(2.2,3,k),lerp(-.6,-3.6,k)),V(0,3.9,-13),62,-.03);cut(A.open-.05,t);if(w>.8)FX.flash=ss(.8,1,w)*.8}
 else{pt.scale.set(1,1,1);show(shaft,max,sam,nw,abyss,p90,p50,...streak);deep();rise(t,34,1);wind(t,52);const nn=t>A.fifty-.45;abyss.position.set(0,-30,-6);abyss.scale.setScalar(46);
  [[-1.7,-3.3,sam,1],[.1,-.75,max,-1],[1.8,-3.0,nw,1]].forEach(([x,y,c,d],i)=>{flail(c,t,i*2);c.position.set(x+Math.sin(t*2+i)*.2,y-1.6+Math.sin(t*3+i*2)*.3,0);c.rotation.set(.25*Math.sin(t*2.2+i),d*(.35+.3*Math.sin(t*2)),d*(.25+.35*Math.sin(t*2.6+i)));c.face('scared')});
  [[p90,A.ninety+.12],[p50,A.fifty+.12]].forEach(([p,tw])=>{const q=(t-tw)/.33;p.position.set(0,3.9+1.0*q+2.2*q*q*q,-3);p.rotation.z=.05*q});
  const k=ph(F,B[2].s,t);look(V(nn?-1.4:1.4,lerp(2.2,1.6,k),lerp(13,11.4,k)),V(0,1.5,0),50,nn?-.08:.08);cut(F,t,.8,.2);FX.shake=.08}},
// 3 : stage one
(t,u,A)=>{const L=A.land+.08;
 if(t<A.one-.1){show(...BASE,max,sam,nw);morning();trio(-9);const f=Math.max(0,L-t);[sam,max,nw].forEach((c,i)=>{const g=Math.max(0,L+i*.09-t);c.position.y=g*g*40+g*14;if(g>0){flail(c,t,i)}else{c.pose('idle',t);const q=1-ss(0,.45,t-L-i*.09);c.scale.set(1+.22*q,1-.35*q,1+.22*q)}c.face('scared')});
  rocks.forEach((b,i)=>{const q=t-L;if(q<0||q>.9)return;b.visible=true;const a=rnd(i)*6.28;b.position.set([-2,0,2][i%3]+Math.cos(a)*q*5,.2+q*6*rnd(i+2)-q*q*9,-9+Math.sin(a)*q*4);b.scale.setScalar(.45*(1-q))});
  const k=ph(B[2].s,A.one,t);look(V(lerp(2.4,1.6,k),lerp(3.6,3.2,k),lerp(4,2.8,k)),V(0,3.4,-10),58,.03);cut(B[2].s,t,.5);if(t>L)FX.shake=.22*(1-ss(L,L+.5,t))}
 else if(t<A.right-.05){show(...BASE);morning();const k=ph(A.one-.1,A.right,t);look(V(0,5.5,lerp(-6.4,-8,k)),V(0,7.7,-16.4),60,.04);cut(A.one-.1,t)}
 else{show(...BASE,max,sam,nw);morning();trio(-9,Math.PI);[sam,max,nw].forEach((c,i)=>{c.pose('idle',t+i);c.p.head.rotation.x=-.45*ss(A.right,A.back+.2,t)});const k=ph(A.right,B[3].s,t);look(V(lerp(1.6,.6,k),lerp(3,1.6,k),lerp(-1.4,.8,k)),V(0,lerp(6,15,ss(0,.8,k)),-30),62,-.03);cut(A.right-.05,t)}},
// 4 : someone is there
(t,u,A)=>{
 if(t<A.a-.05){show(...BASE,max,sam,nw,pip,tag);morning();trio(-7.8);[sam,max,nw].forEach((c,i)=>{c.pose('idle',t+i);c.face('idle')});pAt(0,0,.1,'scared');pip.rotation.y=Math.PI;shiver(t);const k=ph(B[3].s,A.a,t);look(V(lerp(1.6,1.0,k),lerp(3.6,3.2,k),lerp(7.6,6,k)),V(0,2.3,-3),56,.03);cut(B[3].s,t)}
 else if(t<A.too-.05){show(...BASE,pip,tag);morning();sun.position.set(-8,14,-20);sun.intensity=1.7;hemi.intensity=1.9;pAt(0,0,0,t<A.player?'left':'scared',2.95);pip.rotation.y=Math.PI;shiver(t);const k=ph(A.a,A.too,t);look(V(lerp(.7,.2,k),2.0,lerp(-6.2,-5,k)),V(0,1.75,0),46,-.03);cut(A.a-.05,t)}
 else{show(...BASE,pip,max);morning();max.position.set(0,0,-8);max.pose('idle',t);max.face('idle');pAt(0,0,-.7,'scared');tag.visible=false;pip.rotation.y=Math.PI;shiver(t);pip.p.head.rotation.x=.35;const k=ph(A.too,B[4].s,t);look(V(lerp(1.5,.9,k),lerp(7.6,8.6,k),lerp(2.6,1.9,k)),V(0,-.6,-2.7),58,.05*Math.sin(t*3));cut(A.too-.05,t);FX.dark=.2}},
// 5 : six years
(t,u,A)=>{
 if(t<A.thousands-.06){show(...BASE,pip,tag);const k=ph(B[4].s,A.thousands-.06,t),n=k*6,c=.5+.5*Math.cos(n*6.283);morning();skyU.a.value.set(0x0a0a30).lerp(new T.Color(0x2b7dea),c);skyU.b.value.set(0x3b2f6a).lerp(new T.Color(0xffd9b0),c);S.fog.color.copy(skyU.b.value);light(Math.sin(n*6.283)*16,14,-12,0,0,0,10,lerp(.6,2.2,c),lerp(1.1,1.8,c));pAt(0,0,0,'idle',2.95);pip.pose('idle',t);pip.rotation.y=Math.PI;pip.p.head.rotation.x=.2;pip.p.body.position.y=-.72;pip.p.lL.rotation.x=pip.p.lR.rotation.x=-1.5;tag.position.y-=.45;
  grass.forEach((b,i)=>{const q=cl(k*1.5-rnd(i+11)*.6);b.visible=q>0;b.scale.y=.01+q*1.5;b.position.y=.27*q});look(V(lerp(2.2,1.2,k),2.3,lerp(-5.8,-5.2,k)),V(0,1.45,0),48,.03);cut(B[4].s,t)}
 else if(t<A.nobody-.05){show(...BASE,pip,tag,e1,e2,e3);morning();grass.forEach(b=>{b.visible=true;b.scale.y=1.4;b.position.y=.3});pAt(-.75,0,.3,'left');pip.pose('idle',t);pip.rotation.y=Math.PI*.55;pip.p.head.rotation.y=.6*Math.sin(t*9);
  [e1,e2,e3].forEach((c,i)=>{const q=((t*1.75+i/3)%1),z=lerp(9,-15,q);c.visible=true;const j=z<-1.2&&z>-6.2?hop((z+6.2)/5):0;c.position.set(.65,(z>1.6?0:0)+j*1.6,z);c.rotation.y=Math.PI;j>0?c.pose('jump'):c.pose('run',t*20+i);c.face('run');if(z>2.2)c.visible=false});
  const k=ph(A.thousands,A.nobody,t);look(V(lerp(10.5,9.8,k),3.6,lerp(-1.4,-2.6,k)),V(0,1.5,-2),56,-.04);cut(A.thousands-.06,t);FX.shake=.05}
 else{show(...BASE,pip,tag);eve();grass.forEach(b=>{b.visible=true;b.scale.y=1.5;b.position.y=.3});pAt(0,0,.2,'idle');pip.pose('idle',t);pip.rotation.y=Math.PI;pip.p.head.rotation.x=.3;const k=ph(A.nobody,B[5].s,t);look(V(lerp(1,3,k),lerp(5,8.5,k),lerp(6.5,12,k)),V(0,1.2,-1.5),52,.03);cut(A.nobody-.05,t);FX.dark=.25}},
// 6 : Max turns around
(t,u,A)=>{
 if(t<A.instead-.05){show(...BASE,max);eve();max.position.set(0,0,-11);max.rotation.y=Math.PI;const go=t<A.race-.05;max.pose('idle',t);max.p.head.rotation.x=-.4;tGlow.visible=true;tGlow.position.set(0,146+TP.y,TP.z);tGlow.scale.setScalar(70);const k=ph(B[5].s,A.instead,t);look(V(lerp(1.6,.9,k),lerp(1.2,.7,k),lerp(-4,-5.4,k)),V(0,lerp(7,16,ss(.15,.9,k)),-34),64,lerp(.05,-.03,k));cut(B[5].s,t)}
 else{show(...BASE,max);eve();sun.position.set(6,14,12);const r=ss(A.he-.05,A.around,t);max.position.set(0,0,-10);max.rotation.y=Math.PI*(1-r);max.pose('idle',t);max.face(t>A.around-.1?'smile':'idle');const k=ph(A.instead,B[6].s,t);look(V(lerp(-.9,-.1,k),2.8,lerp(-3.2,-4.4,k)),V(0,2.75,-10),46,.04*(1-k));cut(A.instead-.05,t,.2)}},
// 7 : jump
(t,u,A)=>{const op=ss(A.opens,A.arms+.1,t);const wide=(c,o,i=0)=>{c.pose('idle',t+i);c.p.aL.rotation.set(-1.05*o,0,-.75*o-.07);c.p.aR.rotation.set(-1.05*o,0,.75*o+.07);c.p.body.rotation.x=.12*o};
 if(t<A.jump-.08){show(...BASE,max,sam,nw,pip,tag);eve();trio(-7.3);sam.position.z=nw.position.z=-8.6;sam.position.x=-2.5;nw.position.x=2.5;wide(max,op);wide(sam,0,1);wide(nw,0,2);max.face('smile');sam.face('smile');nw.face('smile');pAt(-.95,0,.2,'scared');pip.pose('idle',t);pip.rotation.y=Math.PI-.1;tag.visible=false;const k=ph(B[6].s,A.jump,t);look(V(lerp(.1,-.1,k),3.1,lerp(6.4,4.9,k)),V(.05,2.2,-7),54,-.03);cut(B[6].s,t)}
 else if(t<A.we-.08){show(...BASE,pip);eve();light(-6,12,-18,0,0,0,10,2.0,1.7);pAt(0,0,-.5,'scared');tag.visible=false;pip.rotation.y=Math.PI;shiver(t);const k=ph(A.jump,A.we,t);look(V(.25,1.9,lerp(-4.3,-3.6,k)),V(0,1.78,-.5),42,.05);cut(A.jump-.08,t);FX.shake=.03}
 else{show(...BASE,max,sam,nw);eve();trio(-7.4);[sam,max,nw].forEach((c,i)=>{wide(c,ss(A.we-.1+i*.12,A.we+.25+i*.12,t),i);c.face('smile');c.p.aL.rotation.z*=.35;c.p.aR.rotation.z*=.35;c.p.aL.rotation.x*=1.25;c.p.aR.rotation.x*=1.25});const k=ph(A.we,B[7].s,t);look(V(lerp(-1.2,-.3,k),2.7,lerp(4.6,3.2,k)),V(0,2.5,-7.4),50,.04);cut(A.we-.08,t)}},
// 8 : the leap
(t,u,A)=>{const J0=A.leap-.1,J1=A.and+.15,TL0=A.tower-.05;
 if(t<A.leap-.3){show(...BASE,pip);eve();light(10,10,-6,0,0,-1,8,2.3,1.6);const st=ss(A.step-.15,A.step+.25,t);pAt(0,0,lerp(0,-.95,st),'scared');tag.visible=false;pip.pose('idle',0);pip.rotation.y=Math.PI;pip.p.lR.rotation.x=-.8*Math.sin(st*Math.PI);const k=ph(B[7].s,A.leap,t);look(V(lerp(4.1,3.7,k),1.0,lerp(-4.7,-4.3,k)),V(0,1.0,-.9),46,.05);cut(B[7].s,t)}
 else if(t<TL0){show(...BASE,max,sam,nw,pip,tag);eve();trio(-7.4);sam.position.set(-1.9,0,-8.2);nw.position.set(1.9,0,-8.2);const q=cl((t-J0)/(J1-J0+.35));const c=ss(.92,1,q);[sam,max,nw].forEach((m,i)=>{m.pose('reach',0,1);m.face(c?'smile':'scared')});const y=lerp(0,1.15,q)+hop(q)*2.0,z=lerp(-1,-6.35,q);pAt(0,y,z,q<.5?'scared':'smile',2.7);pip.pose('jump');pip.rotation.y=Math.PI;const k=ph(A.leap-.3,TL0,t);look(V(lerp(15.5,12.6,k),lerp(3.4,4,k),lerp(-2.6,-5,k)),V(0,2.0+y*.25,lerp(-3.9,-4.9,k)),54,-.05);cut(A.leap-.3,t);if(q>=1)FX.flash=Math.max(FX.flash,.5*(1-ss(J1+.35,J1+.55,t)))}
 else{show(...BASE,max,sam,nw,pip,tag,...beams4);eve(.1);setSky(0x120f48,0xc2487e,90,460);const k=ph(TL0,B[8].s,t);const l=ss(TL0,A.up,t);lit(l);trio(-9,Math.PI);max.position.z=-9;[sam,max,nw].forEach((c,i)=>{c.pose('hold');c.position.y=Math.abs(Math.sin((t+i*.13)*8))*.4});pAt(0,3.3+max.position.y,-9,'smile',2.75);pip.rotation.y=Math.PI;pip.pose('hold');pip.p.lL.rotation.x=pip.p.lR.rotation.x=-1.3;tag.visible=false;beams4.forEach(b=>{b.visible=t>A.lights;b.position.set(TP.x+b.k*30,120,TP.z-10);b.rotation.z=-b.k*(.25+.12*Math.sin(t*3))});confetti(t,TL0,-10);look(V(lerp(.8,0,k),lerp(2.0,1.4,k),lerp(3,5,k)),V(0,lerp(9,19,ss(0,.7,k)),-34),66,.02);cut(TL0,t,.6);if(t>A.up)FX.flash=Math.max(FX.flash,.35*(1-ss(A.up,A.up+.25,t)))}},
// 9 : the top is gone
(t,u,A)=>{const s=B[8].s,hap=()=>{setSky(0x120f48,0xc2487e,90,460);lit(1)};const ride=(ry)=>{pAt(max.position.x,3.32,max.position.z-.12,'smile',2.7);pip.rotation.y=ry;pip.p.lL.rotation.x=pip.p.lR.rotation.x=-1.3};
 if(t<A.it-.05){show(...BASE,max,sam,nw,pip,tag);eve(.15);hap();trio(-9);[sam,max,nw].forEach((c,i)=>{c.pose('hold');c.face('smile');c.position.y=Math.abs(Math.sin((t+i*.13)*7))*.35});pip.pose('hold');ride(0);pip.position.y+=max.position.y;tag.position.y+=max.position.y;confetti(t,s-.4,-9);const k=ph(s,A.it,t);look(V(lerp(1.4,.4,k),2.2,lerp(3.4,2.2,k)),V(0,3.2,-9),56,.04);cut(s,t)}
 else if(t<A.but-.05){show(...BASE,max,pip,tag);eve(.3);hap();sam.visible=nw.visible=false;max.position.set(0,0,-9);max.pose('idle',t);max.face('smile');pip.pose('idle',t);ride(0);pip.p.aL.rotation.z=-2.6-Math.sin(t*12)*.2;pip.p.aL.position.x=-.65;tag.visible=false;const k=ph(A.it,A.but,t);look(V(lerp(-.8,-.2,k),3.9,lerp(-1.4,-2.5,k)),V(0,3.45,-9),57,-.03);cut(A.it-.05,t,.2)}
 else if(t<A.now+.18){show(...BASE,max,sam,nw,pip,tag);eve();setSky(0x0c0833,0x6a2a80,90,460);trio(-9);[sam,max,nw].forEach((c,i)=>{c.pose('idle',t+i);c.face('scared');c.p.head.rotation.x=-.32});pip.pose('idle',t);ride(0);pip.face('scared');tag.visible=false;pip.p.head.rotation.x=-.25;const k=ph(A.but,A.now+.18,t);look(V(.4,4.6,lerp(-.6,-1.4,k)),V(0,3.1,-9),56,.05);cut(A.but-.05,t,.3);FX.dark=.25;FX.shake=.06}
 else{const e=ph(A.now+.18,TL.T,t);show(...BASE,hole,holeG,...debris);eve();setSky(0x0c0833,0x6a2a80,120,560);const N0=58;im4.count=N0;const yc=N0*SP+TP.y+2;tower.children.forEach((c,i)=>{if(i>=1&&i<=15)c.visible=(i-1)*10+2<N0*SP-6;else if(i>15&&c!=start)c.visible=false});spots.forEach(b=>b.visible=b.n<N0);
  hole.visible=holeG.visible=true;hole.material.uniforms.t.value=t*.8;const hs=5.2+Math.sin(t*3)*.15;hole.scale.set(hs,hs*.8,1);hole.position.set(0,yc+37,TP.z-14);holeG.position.set(0,yc+37,TP.z-16);holeG.scale.setScalar(95);
  debris.forEach((b,i)=>{const q=(rnd(i+3)+t*.09)%1,a=rnd(i)*6.28+t*.5,r=lerp(13,5,q);b.position.set(Math.cos(a)*r,yc+2+q*32,TP.z+Math.sin(a)*r);b.rotation.set(t+i,t*.7+i,0);b.scale.setScalar(1.15-q*.7)});
  look(V(lerp(6,2,e),lerp(44,56,eo(e)),lerp(46,34,eo(e))),V(0,yc+13,TP.z),58,lerp(.06,-.02,e));cut(A.now+.18,t,.5,.2);FX.shake=.18*(1-ss(A.gone,A.gone+.9,t));FX.dark=.15}}
];
function hud(t,i){const A=B[i].a;let s,col='#fff',chg=B[i].s;
 if(i==0){s='STAGE 101';col='#ff3355'}
 else if(i==1){const f=A.and;if(t<f){s='STAGE 101';col='#6ff0ff'}else{s='STAGE '+Math.max(1,Math.round(t<A.ninety?lerp(101,90,ph(f,A.ninety,t)):t<A.fifty?lerp(90,50,ph(A.ninety,A.fifty,t)):lerp(50,2,ph(A.fifty,B[2].s,t))));col='#ff3355'}}
 else if(i==2){s='STAGE 1';col='#ffc93c'}
 else if(i==3){const f=t>A.a-.05;s=f?'PLAYER 4':'STAGE 1';col='#ffe03a';if(f)chg=A.a-.05}
 else if(i==4){const n=Math.min(6,1+Math.floor(6*ph(B[4].s,A.thousands-.06,t)));s='YEAR '+n;chg=n<6?-9:A.thousands-.4;col=n<6?'#fff':'#ff8a7a'}
 else if(i==5||i==6){s='PLAYERS: 3/4'}
 else if(i==7){const f=t>A.and+.45;s=f?'PLAYERS: 4/4':'PLAYERS: 3/4';if(f){col='#ffe03a';chg=A.and+.45}}
 else{const f=t>A.now+.18;s=f?'TOP: MISSING':'PLAYERS: 4/4';col=f?'#ff3355':'#ffe03a';if(f)chg=A.now+.18}
 g.save();g.font='900 62px Mont';const w=g.measureText(s).width+100;const p=1+.3*(1-eo((t-chg)/.35))*(i>0?1:0);g.translate(W/2,224);g.scale(p,p);g.fillStyle='rgba(16,10,34,.88)';g.beginPath();g.roundRect(-w/2,-54,w,108,28);g.fill();g.lineWidth=6;g.strokeStyle=col;g.stroke();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,4);g.restore();
 if(i==0&&t<A.in){g.save();g.globalAlpha=1-ss(.82,.96,t);g.translate(W/2,360);g.rotate(-.05);g.font='900 74px Mont';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ff3355';g.beginPath();g.roundRect(-165,-55,330,110,22);g.fill();g.fillStyle='#fff';g.fillText('PART 4',0,4);g.restore()}}
