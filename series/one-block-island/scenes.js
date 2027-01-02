// ---- One Block Island: cast
const FC=['smile','run','idle','scared','left','right'],PI=Math.PI,sn=Math.sin,cs=Math.cos;
const finn=avatar({skin:0xf2bd92,shirt:0xffffff,pants:0x2b5fae,shoe:0xf2bd92,hair:0xc8622a,acc:0xffffff,faces:FC});S.add(finn);
{const b=finn.p.body;b.children[6].visible=false;b.children[7].visible=false;const hc=finn.p.head.children;hc[hc.length-1].visible=false;
 for(let i=0;i<3;i++){const s=box(1.24,.2,.72,0xe23b3b,.04);s.position.set(0,1.3+i*.4,0);b.add(s)}
 for(const a of[finn.p.aL,finn.p.aR]){for(let i=0;i<2;i++){const s=box(.44,.17,.44,0xe23b3b,.03);s.position.y=-.2-i*.38;a.add(s)}const h=new T.Object3D();h.position.y=-1.1;a.add(h);a.h=h}}
const mkHat=()=>{const g=new T.Group(),c=0xf0cf6a,b=box(2,.13,2,c,.05),k=box(1.34,.7,1.34,c,.14),r=box(1.38,.2,1.38,0x12b5a5,.05);k.position.y=.38;r.position.y=.16;g.add(b,k,r);return g};
const hat=mkHat();hat.position.set(0,1.18,0);finn.p.head.add(hat);
// bird
const bird=grp();{const w=mat(0xffffff,{emissive:0x333333}),o=mat(0xff9a1f),b=box(.8,.72,1.15,w,.16);b.position.y=.62;const tl=box(.5,.16,.5,0x8fa3b8,.05);tl.position.set(0,.75,-.75);
 const h=new T.Group();h.position.set(0,1.02,.42);const hb=box(.62,.6,.6,w,.14);hb.position.y=.2;const bk=box(.28,.2,.62,o,.05);bk.position.set(0,.14,.5);h.add(hb,bk);for(const s of[-1,1]){const e=new T.Mesh(new T.SphereGeometry(.13,12,10),mat(0xffffff,{emissive:0x555555}));e.position.set(s*.22,.32,.27);const p=new T.Mesh(new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:0x1b1420}));p.position.set(s*.22,.32,.38);const br=box(.26,.07,.08,0x1b1420,0);br.position.set(s*.22,.47,.36);br.rotation.z=s*.35;h.add(e,p,br)}
 const wg=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.4,.8,0);const q=box(1.1,.12,.75,0xb9c6d4,.05);q.position.x=s*.5;const tp=box(.3,.13,.6,0x39424f,.04);tp.position.x=s*1.1;g.add(q,tp);bird.add(g);return g});
 for(const s of[-1,1]){const l=box(.1,.34,.1,o,0);l.position.set(s*.2,.17,0);const f=box(.28,.07,.34,o,.02);f.position.set(s*.2,.03,.08);bird.add(l,f)}bird.add(b,tl,h);bird.h=h;bird.wg=wg;
 const bh=mkHat();bh.scale.setScalar(.5);bh.position.y=.5;h.add(bh);bird.hat=bh;
 bird.set=(x,y,z,ry,fl,t,o={})=>{bird.visible=true;bird.position.set(x,y,z);bird.rotation.set(0,ry,0);h.rotation.set(o.hx||0,o.hy||0,0);bh.visible=!!o.hat;wg.forEach((g,i)=>{const s=i?1:-1;g.rotation.set(0,0,0);if(fl)g.rotation.z=s*sn(t*24)*.8;else{g.rotation.z=-s*1.35;g.position.x=s*.44}})}}
// shark
const shark=grp();{const c=mat(0x4f78a8),w=mat(0xf4f7fb),dk=0x3b5f8c,b=box(2,1.5,3,c,.3);b.position.set(0,.1,-.6);const bl=box(1.8,.5,2.9,w,.18);bl.position.set(0,-.65,-.6);const ta=box(1.2,1.05,1.7,c,.25);ta.position.set(0,.1,-2.7);
 const tf=new T.Group();tf.position.set(0,.1,-3.5);for(const s of[1,-1]){const f=box(.25,1.5,.8,dk,.08);f.position.set(0,s*.6,-.3);f.rotation.x=-s*.55;tf.add(f)}
 const df=new T.Mesh(new T.ConeGeometry(.95,1.7,4),mat(dk));df.scale.x=.3;df.rotation.y=0;df.position.set(0,1.55,-.7);df.castShadow=true;
 for(const s of[-1,1]){const f=box(1.3,.18,.8,dk,.06);f.position.set(s*1.4,-.35,-.3);f.rotation.set(0,s*.4,-s*.35);shark.add(f)}
 const up=new T.Group();up.position.set(0,.05,.8);const u=box(2.05,.95,2,c,.25);u.position.set(0,.42,.75);const ui=box(1.7,.12,1.7,0xd8475a,.03);ui.position.set(0,-.06,.75);up.add(u,ui);
 const lo=new T.Group();lo.position.set(0,-.2,.8);const l=box(1.9,.45,1.8,w,.15);l.position.set(0,-.25,.65);const li=box(1.55,.1,1.5,0xd8475a,.03);li.position.set(0,0,.65);lo.add(l,li);
 const th=(g,y,d)=>{for(let i=0;i<5;i++){const q=new T.Mesh(new T.ConeGeometry(.17,.38,4),mat(0xffffff,{emissive:0x444444}));q.position.set(-.7+i*.35,y,1.52);if(d)q.rotation.x=PI;g.add(q)}for(const s of[-1,1])for(let i=0;i<3;i++){const q=new T.Mesh(new T.ConeGeometry(.16,.34,4),mat(0xffffff,{emissive:0x444444}));q.position.set(s*.82,y,.2+i*.45);if(d)q.rotation.x=PI;g.add(q)}};th(up,-.18,1);th(lo,.12,0);
 const ey=[-1,1].map(s=>{const e=new T.Group(),a=new T.Mesh(new T.SphereGeometry(.36,16,12),mat(0xffffff,{emissive:0x555555})),p=new T.Mesh(new T.SphereGeometry(.18,12,10),new T.MeshBasicMaterial({color:0x1b1420}));p.position.set(0,.02,.26);e.add(a,p);e.position.set(s*.62,1.02,1.1);up.add(e);return e});
 shark.add(b,bl,ta,tf,df,up,lo);
 shark.set=(x,y,z,ry,rx,jaw,t,o={})=>{shark.visible=true;shark.position.set(x,y,z);shark.rotation.order='YXZ';shark.rotation.set(rx,ry,o.rz||0);shark.scale.setScalar(o.s||1.15);up.rotation.x=-jaw*.55;lo.rotation.x=jaw*.45;tf.rotation.y=sn(t*9)*.5;ey.forEach((e,i)=>e.rotation.set(o.ex||0,o.ey||0,o.spin?t*14*(i?1:-1):0));if(o.spin)ey.forEach((e,i)=>e.children[1].position.set(cs(t*16+i)*.16,sn(t*16+i)*.16,.26));else ey.forEach(e=>e.children[1].position.set(0,.02,.26))}}
// ---- the sea
const wU={t:{value:0},wh:{value:V(-9,0,7)},ws:{value:0},is:{value:[0,1,2,3,4].map(()=>V(0,0,0))},sk:{value:new T.Color()},al:{value:1}};
const sea=new T.Mesh(new T.PlaneGeometry(2,2,200,200),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:wU,
 vertexShader:`uniform float t,ws;uniform vec3 wh;varying vec3 P;varying float r;void main(){vec4 w=modelMatrix*vec4(position,1.);r=distance(w.xz,wh.xz);w.y+=sin(w.x*.55+t*1.5)*.07+sin(w.z*.7-t*1.2)*.07-ws*9.*exp(-r*.24);P=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform float t,ws,al;uniform vec3 wh,sk;uniform vec3 is[5];varying vec3 P;varying float r;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 vec3 L(vec3 c){return pow(c,vec3(2.2));}
 void main(){float d=distance(P,cameraPosition);vec2 c=floor(P.xz/.9);float n=sin(c.x*.5+t*1.3+sin(c.y*.21)*2.)+sin(c.y*.62-t*1.05+c.x*.17)+h(c)*.9;float fl=1.-smoothstep(40.,130.,d);n*=fl;
  vec3 col=L(vec3(.04,.60,.78));col=mix(col,L(vec3(.10,.72,.84)),step(.5,n));col=mix(col,L(vec3(.35,.86,.90)),step(1.55,n));col=mix(col,L(vec3(.02,.50,.70)),step(n,-1.)*fl);
  if(h(c+floor(t*2.5))>.992&&d<90.)col=vec3(1.);
  float a=mix(.44,.97,smoothstep(6.,24.,length(P.xz)));
  vec2 f=floor(P.xz/.3)*.3+.15;float hh=h(f);for(int i=0;i<5;i++)if(is[i].z>.5){vec2 q=abs(f-is[i].xy);float m=max(q.x,q.y)-1.3;if(m<.34+.26*sin(t*2.4+hh*3.)){col=vec3(1.);a=.95;}}
  if(ws>.01){float an=atan(P.z-wh.z,P.x-wh.x);float b=sin(an*3.+log(r+.6)*5.5+t*9.);float k=ws*(1.-smoothstep(13.,26.,r));col=mix(col,b>.72?vec3(1.):b>0.?L(vec3(.16,.76,.88)):L(vec3(.02,.44,.66)),k);col=mix(col,L(vec3(.0,.12,.25)),ws*(1.-smoothstep(.6,2.6,r)));a=mix(a,.98,k);}
  col=mix(col,sk,smoothstep(90.,520.,d));gl_FragColor=vec4(col,a*al);
  #include <colorspace_fragment>
 }`}));
{const p=sea.geometry.attributes.position;for(let i=0;i<p.count;i++){const f=u=>Math.sign(u)*Math.pow(Math.abs(u),2.4)*640;const x=f(p.getX(i)),y=f(p.getY(i));p.setXYZ(i,x,0,-y)}}sea.frustumCulled=false;sea.renderOrder=5;S.add(sea);
// ---- stone and castle
const brT=ctex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);for(let r=0;r<4;r++)for(let c=-1;c<3;c++){const q=rnd(r*7+c*3+2);g.fillStyle=['#fffaf0','#f1e7d6','#e9dcc7'][Math.floor(q*3)];g.fillRect(c*128+(r%2)*64+4,r*64+4,120,56)}g.fillStyle='rgba(150,110,80,.5)';for(let r=0;r<4;r++)g.fillRect(0,r*64,256,4)});brT.wrapS=brT.wrapT=T.RepeatWrapping;
const stone=(w,h,d,c=0xf3d9b4)=>{const mk=(a,b)=>{const t=brT.clone();t.repeat.set(a/4,b/4);t.needsUpdate=true;return mat(c,{map:t})};const X=mk(d,h),Y=mk(w,d),Z=mk(w,h);const m=new T.Mesh(new T.BoxGeometry(w,h,d),[X,X,Y,Y,Z,Z]);m.castShadow=m.receiveShadow=true;return m};
const BS=2.6,b0=grp();{const b=stone(BS,BS,BS);b.position.y=-BS/2;const r=box(BS+.14,.42,BS+.14,0xff7d5c,.06);r.position.y=-.2;b0.add(b,r);
 const sh=stone(3.6,10.2,3.6);sh.position.y=-BS-5.1;b0.add(sh)}
const WY=-4.3,win=new T.Group();win.position.set(0,WY,1.8);b0.add(win);
{const fr=box(2,2.4,.3,0xff7d5c,.08),dk=new T.Mesh(new T.PlaneGeometry(1.5,1.9),new T.MeshBasicMaterial({color:0xffe08a,fog:false}));dk.position.z=.17;win.add(fr,dk);const sl=box(2.3,.22,.7,0xffffff,.05);sl.position.set(0,-1.25,.25);win.add(sl);
 win.lv=[-1,1].map(s=>{const g=new T.Group();g.position.set(s*.75,0,.2);const p=new T.Mesh(new T.PlaneGeometry(.75,1.9),new T.MeshBasicMaterial({color:0xffc83a,side:T.DoubleSide,fog:false}));p.position.x=-s*.375;const a=box(.06,1.9,.08,0x9a4a34,0),b=box(.75,.08,.08,0x9a4a34,0),c=box(.07,1.9,.08,0x9a4a34,0);a.position.x=-s*.72;c.position.x=-s*.03;b.position.x=-s*.375;g.add(p,a,b,c);win.add(g);return g});win.op=k=>win.lv.forEach((g,i)=>g.rotation.y=(i?1:-1)*k*1.9);
 win.gl=glow(0xffc040,5,.5);win.gl.position.z=.6;win.add(win.gl)}
// the hand and its sign
const hnd=new T.Group();win.add(hnd);{const gr=mat(0x3fc98a,{emissive:0x0a3020}),arm=box(.34,.34,2,gr,.1);arm.position.z=-.6;const pm=box(.6,.5,.4,gr,.12);pm.position.z=.45;hnd.add(arm,pm);for(let i=0;i<3;i++){const f=box(.15,.2,.5,0x8ff0bd,.06);f.position.set(-.2+i*.2,.2,.62);hnd.add(f)}
 const bd=new T.Group();const st=box(.14,1.5,.14,0x8a5a34,.03),p=box(3.5,1.9,.16,0xfff3d6,.08),tx=new T.Mesh(new T.PlaneGeometry(3.3,1.75),new T.MeshBasicMaterial({map:ctex(1000,530,(g,w,h)=>{g.fillStyle='#fff3d6';g.fillRect(0,0,w,h);g.strokeStyle='#d8344a';g.lineWidth=26;g.strokeRect(20,20,w-40,h-40);g.fillStyle='#d8344a';g.textAlign='center';g.textBaseline='middle';g.font='900 190px Mont';g.fillText('PUT IT',500,165);g.fillText('BACK!',500,370)})}));st.position.y=.1;p.position.y=1.5;tx.position.set(0,1.5,.1);bd.add(st,p,tx);bd.position.z=.62;hnd.add(bd)}
const cas=grp(),roofs=[];
{const put=(m,x,y,z)=>{m.position.set(x,y,z);cas.add(m);return m},roof=(x,y,z,r,h,c)=>{const m=new T.Mesh(new T.ConeGeometry(r,h,4),mat(c,{flatShading:true}));m.rotation.y=PI/4;m.castShadow=true;put(m,x,y+h/2,z);const p=box(.25,3,.25,0xffd24a,0);put(p,x,y+h+1,z);const f=box(2.2,1.2,.12,0xffd24a,0);put(f,x+1.2,y+h+1.9,z);roofs.push(f)},
 mer=(y,w,c)=>{put(stone(w,1.6,w,c),0,y,0);const n=Math.round(w/2.4);for(let i=0;i<n;i++)for(const s of[-1,1]){const a=(i+.5)/n*w-w/2;put(stone(1.3,1.5,1,c),a,y+1.5,s*(w/2-.5));put(stone(1,1.5,1.3,c),s*(w/2-.5),y+1.5,a)}},
 wd=(x,y,z,s=1)=>{put(box(1.9*s,2.6*s,.3,0xff7d5c,.05),x,y,z);put(box(1.3*s,2*s,.34,0x3a4a78,0),x,y,z+.02)};
 mer(-13.2,7,0xffc9a0);put(stone(5.8,18,5.8),0,-23,0);wd(0,-19,2.95);wd(0,-26,2.95);
 mer(-32.4,18,0xffc9a0);put(stone(15.5,25,15.5),0,-45.5,0);for(const x of[-4.6,0,4.6])wd(x,-39,7.8,1.1);
 {const sh=new T.Mesh(new T.CylinderGeometry(3.2,3.2,.5,8),mat(0xffd24a,{emissive:0x5a3a00}));sh.rotation.x=PI/2;put(sh,0,-48,7.9);const q=new T.Mesh(new T.CylinderGeometry(2.4,2.4,.6,24),mat(0x17a3b8));q.rotation.x=PI/2;put(q,0,-48,7.95);for(let i=0;i<5;i++){const b=box(.35,3.2,.2,0xffffff,.05);b.rotation.z=(i-2)*.42;put(b,-sn((i-2)*.42)*.5,-48.2+cs((i-2)*.42)*.3,8.35)}}
 for(const x of[-1,1])for(const z of[-1,1]){put(stone(5,34,5),x*9.5,-43,z*9.5);put(stone(6,1.4,6,0xffc9a0),x*9.5,-26,z*9.5);roof(x*9.5,-25.3,z*9.5,4.6,9,0x15b0a6);wd(x*9.5,-31,z*9.5+2.55);wd(x*9.5,-40,z*9.5+2.55)}
 mer(-58.6,36,0xffc9a0);put(stone(33,30,33),0,-74,0);for(const x of[-11,11])for(const y of[-65,-73])wd(x,y,16.6,1.5);
 put(box(11,15,.8,0xff7d5c,.2),0,-82,16.8);put(box(8.4,13,1,0x7a4632,.1),0,-83,16.9);for(let i=0;i<4;i++)put(box(.3,13,1.2,0xffd24a,0),-3+i*2,-83,16.95);
 for(const x of[-1,1])for(const z of[-1,1]){put(stone(8,42,8),x*18,-69,z*18);put(stone(9.4,2,9.4,0xffc9a0),x*18,-48,z*18);roof(x*18,-47,z*18,7.2,14,0xff6f6f);for(const y of[-54,-64,-74])wd(x*18,y,z*18+4.05,1.2)}
 put(stone(48,5,48,0xe8c79a),0,-89.5,0);
 const hc=[0xff8fa3,0xffd35c,0x7fd8c4,0xffffff,0xb79cf0];for(let i=0;i<46;i++){const a=i*2.399,r=36+rnd(i)*62,w=5+rnd(i+3)*4,h=5+rnd(i+5)*9,x=cs(a)*r,z=sn(a)*r;if(Math.abs(x)<9&&z>0)continue;put(stone(w,h,w,hc[i%5]),x,-92+h/2,z);const m=new T.Mesh(new T.ConeGeometry(w*.85,4,4),mat(hc[(i+2)%5],{flatShading:true}));m.rotation.y=PI/4;put(m,x,-90+h,z)}
 const gd=new T.Mesh(new T.PlaneGeometry(1600,1600),mat(0xffffff,{map:(()=>{const q=ctex(256,256,g=>{for(let i=0;i<16;i++)for(let j=0;j<16;j++){g.fillStyle=['#f5dca0','#f0d290','#eac880','#8fd6d8'][rnd(i*17+j*5)>.93?3:Math.floor(rnd(i*9+j*31)*3)];g.fillRect(i*16,j*16,16,16)}});q.wrapS=q.wrapT=T.RepeatWrapping;q.repeat.set(30,30);return q})()}));gd.rotation.x=-PI/2;gd.position.y=-92;gd.receiveShadow=true;cas.add(gd);
 const rd=box(8,.3,90,0xfff0d0,0);put(rd,0,-91.8,66)}
// waterfalls
const wfT=ctex(64,256,g=>{for(let i=0;i<8;i++)for(let j=0;j<16;j++){g.fillStyle=['#ffffff','#9fe8f2','#5fd0e2'][Math.floor(rnd(i*5+j*13)*3)];g.fillRect(i*8,j*16,8,16)}});wfT.wrapS=wfT.wrapT=T.RepeatWrapping;
const wfs=[[0,-14,3.6,18,2,-24],[-4,-33,9.1,25,2.4,0],[4.4,-33,9.1,25,1.8,0],[-7.5,-59.5,18.2,32,3.4,0],[8,-59.5,18.2,32,2.6,0]].map(([x,y,z,h,w],i)=>{const t=wfT.clone();t.needsUpdate=true;t.repeat.set(1,h/8);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity:.9}));m.geometry.translate(0,-h/2,0);m.position.set(x+(i?0:1.9),y,z);S.add(m);m.tx=t;return m});
const falls=(t,WLv)=>wfs.forEach((m,i)=>{m.visible=WLv<m.position.y-4;m.tx.offset.y=t*1.6+i*.3});
// ---- crates and what grows on them
const crT=ctex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle='#d8d8d8';for(let i=1;i<4;i++)g.fillRect(0,i*64-4,256,8);g.fillStyle='#efefef';g.fillRect(0,0,36,256);g.fillRect(220,0,36,256);g.fillStyle='#8a8a8a';for(const x of[18,238])for(const y of[32,96,160,224]){g.beginPath();g.arc(x,y,7,0,7);g.fill()}});
const mkCr=c=>{const g=grp();const m=new T.Mesh(new RB(2.5,1.7,2.5,2,.1),mat(c,{map:crT}));m.castShadow=m.receiveShadow=true;m.position.y=-.85;g.add(m);return g};
const CP=[[2.75,0],[-2.75,0],[0,-2.75],[2.75,-2.75]],cr=[0xff9a3c,0x6fd66a,0xff7fb0,0xffd84a].map(mkCr);
const fl=new T.Group();cr[1].add(fl);{const so=box(2.1,.25,2.1,0x8a5636,.05);so.position.y=.08;fl.add(so);fl.f=[];for(let i=0;i<9;i++){const g=new T.Group(),h=.7+rnd(i)*.7,s=box(.1,h,.1,0x2fa84a,0);s.position.y=h/2;const c=[0xff4f6d,0xffd23c,0xb06bff,0xffffff][i%4],p=box(.46,.46,.2,c,.08),k=box(.2,.2,.24,0xff9a1f,.04);p.position.y=k.position.y=h;p.rotation.z=.78;k.position.z=.03;g.add(s,p,k);g.position.set((i%3-1)*.68,.2,(Math.floor(i/3)-1)*.68);fl.add(g);fl.f.push(g)}}
const chr=new T.Group();cr[0].add(chr);{const w=0xffffff,a=box(1.5,.14,1.3,0x19c2d8,.04);a.position.set(0,.6,.2);const b=box(1.5,1.6,.14,0x19c2d8,.04);b.position.set(0,1.3,-.55);b.rotation.x=-.35;chr.add(a,b);for(let i=0;i<3;i++){const q=box(.24,1.62,.16,w,.02);q.position.set((i-1)*.5,1.3,-.54);q.rotation.x=-.35;chr.add(q)}for(const x of[-.7,.7])for(const z of[-.35,.75]){const l=box(.14,.6,.14,0xd79a5a,.02);l.position.set(x,.3,z);chr.add(l)}}
const plm=new T.Group();cr[2].add(plm);{for(let i=0;i<7;i++){const b=box(.55-i*.02,.85,.55-i*.02,i%2?0xa8703f:0x94602f,.06);b.position.set(sn(i*.25)*.35,.4+i*.78,0);b.rotation.z=-.05*i;plm.add(b)}plm.lv=new T.Group();plm.lv.position.set(.35,5.6,0);plm.add(plm.lv);for(let i=0;i<8;i++){const g=new T.Group();g.rotation.y=i*.785;for(let j=0;j<3;j++){const q=box(1.05,.13,.75-j*.16,j%2?0x38b856:0x2aa04a,.03);q.position.set(.5+j*.9,.25-j*j*.22,0);q.rotation.z=-.15-j*.28;g.add(q)}plm.lv.add(g)}for(let i=0;i<3;i++){const c=box(.45,.45,.45,0x6b3f22,.15);c.position.set(cs(i*2.1)*.45,-.25,sn(i*2.1)*.45);plm.lv.add(c)}}
const umb=new T.Group();cr[3].add(umb);{const p=box(.12,3.2,.12,0xffffff,0);p.position.y=1.6;umb.add(p);for(let i=0;i<8;i++){const m=new T.Mesh(new T.ConeGeometry(1.9,1,8,1,false,i*PI/4,PI/4),mat(i%2?0xffffff:0xff5a5a,{side:T.DoubleSide,flatShading:true}));m.position.y=3.3;m.castShadow=true;umb.add(m)}}
const bounce=x=>x<=0?.001:x<.35?1.25*eo(x/.22)*(x<.22?1:1-.2*ss(.22,.35,x)):1;
// crate k: t0 arrival
const crate=(k,t,t0,o={})=>{const c=cr[k],u=(t-t0)/.34;c.visible=t>=t0&&!(t>o.end);if(!c.visible){wU.is.value[k+1].z=0;return}const[x,z]=CP[k];const q=cl(u);c.position.set(lerp(x*1.5+(k?x*1.2:0),x,q),(1-q)*0+hop(q)*3.4+(u<1?0:sn(t*2+k)*.06-.28*Math.exp(-(u-1)*3)*cs((u-1)*9)),lerp(z*2+(o.fz??6)*(1-q),z,q));c.rotation.set((1-q)*4,0,(1-q)*3);wU.is.value[k+1].set(c.position.x,c.position.z,u>=1?1:0)};
// rod, line, bobber
const rod=grp(),rs=[...Array(8)].map((_,i)=>{const b=box(.15-i*.012,.15-i*.012,1,i<2?0x3a2a20:0xe8b04a,0);rod.add(b);return b}),ln=new T.Mesh(new T.CylinderGeometry(.025,.025,1,6),new T.MeshBasicMaterial({color:0xffffff}));rod.add(ln);
const bob=new T.Group();rod.add(bob);{const a=new T.Mesh(new T.SphereGeometry(.28,16,12),mat(0xff3b3b)),b=new T.Mesh(new T.SphereGeometry(.285,16,12,0,7,PI/2,PI/2),mat(0xffffff));bob.add(a,b)}
const _a=V(0,0,0),_b=V(0,0,0);
const fish=(tip,tg,bend,o={})=>{rod.visible=true;finn.updateMatrixWorld(true);finn.p.aL.h.getWorldPosition(_a);finn.p.aR.h.getWorldPosition(_b);const A=_a.clone().lerp(_b,.5),C=A.clone().lerp(tip,.5);C.y+=bend;const P=u=>V(0,0,0).addScaledVector(A,(1-u)*(1-u)).addScaledVector(C,2*u*(1-u)).addScaledVector(tip,u*u);
 rs.forEach((b,i)=>{const p=P(i/8),q=P((i+1)/8);b.position.copy(p).lerp(q,.5);b.lookAt(q);b.scale.z=p.distanceTo(q)*1.06});ln.visible=!!tg;bob.visible=!!tg&&!o.nobob;if(tg){ln.position.copy(tip).lerp(tg,.5);ln.scale.y=tip.distanceTo(tg);ln.quaternion.setFromUnitVectors(V(0,1,0),tg.clone().sub(tip).normalize());bob.position.copy(tg)}};
const hands=(u=1.25)=>{finn.p.aL.rotation.set(-u,0,.42);finn.p.aR.rotation.set(-u,0,-.42)};
// plug
const plug=grp();{const r=mat(0x2f3550),a=new T.Mesh(new T.CylinderGeometry(1.25,.95,1.1,24),r),b=new T.Mesh(new T.CylinderGeometry(1.5,1.5,.35,24),mat(0x454d70));b.position.y=.7;a.castShadow=b.castShadow=true;const k=new T.Mesh(new T.TorusGeometry(.5,.12,10,24),mat(0xffd24a,{emissive:0x5a3a00}));k.position.y=1.3;plug.add(a,b,k);for(let i=0;i<5;i++){const c=new T.Mesh(new T.TorusGeometry(.2,.07,8,16),mat(0xe8eef5));c.position.y=1.9+i*.32;c.rotation.y=i%2*PI/2;plug.add(c)}
 const tg=box(2.3,1.2,.1,0xffe04a,.05),tx=new T.Mesh(new T.PlaneGeometry(2.2,1.1),new T.MeshBasicMaterial({map:ctex(600,300,(g,w,h)=>{g.fillStyle='#ffe04a';g.fillRect(0,0,w,h);g.fillStyle='#1b1420';g.textAlign='center';g.textBaseline='middle';g.font='900 116px Mont';g.fillText('DO NOT',300,88);g.fillText('PULL',300,212)})}));tx.position.z=.06;tg.add(tx);tg.position.set(0,-.05,1.35);tg.rotation.z=-.06;plug.add(tg)}
// splash
const dr=[...Array(110)].map((_,i)=>{const b=box(.3,.3,.3,mat(i%3?0xffffff:0x7fe3f0,{emissive:0x335555}),0);S.add(b);return b});let dn=0;
const spl=(t,t0,x,z,pw=1,n=26,y0=-.9,cols)=>{const u=t-t0;if(u<0||u>1.1)return;for(let i=0;i<n&&dn<110;i++){const b=dr[dn++],a=rnd(i+t0*7)*6.28,s=(1.2+rnd(i+3)*3.2)*pw,vy=(5+rnd(i+9)*8)*Math.sqrt(pw);b.position.set(x+cs(a)*s*u*1.4,y0+vy*u-14*u*u,z+sn(a)*s*u*1.4);b.visible=b.position.y>y0-.6;b.rotation.set(u*9+i,u*7,0);b.scale.setScalar((.5+rnd(i)*1.2)*Math.sqrt(pw)*(1-u*.5))}};
// ---- show / light / camera
const ALL=[finn,bird,shark,sea,b0,cas,rod,plug,...cr,...wfs];
let WL=-.9;
const show=(...o)=>{show0(clouds);ALL.forEach(x=>x.visible=o.includes(x));dr.forEach(b=>b.visible=false);dn=0;WL=-.9;wU.ws.value=0;wU.al.value=1;wU.is.value.forEach((v,i)=>v.set(0,0,i?0:1));finn.scale.setScalar(1);finn.position.set(0,0,0);finn.rotation.set(0,0,0);hat.visible=true;win.op(0);hnd.visible=false;win.gl.material.opacity=.5;win.gl.renderOrder=0;win.gl.scale.setScalar(5);[fl,chr,plm,umb].forEach(x=>x.scale.setScalar(1));finn.p.lL.visible=true;plug.scale.setScalar(1);plug.rotation.set(0,0,0);
 setSky(0x1c9fe6,0xd2f4ff,90,620);wU.sk.value.set(0xd2f4ff);hemi.color.set(0xffffff);hemi.groundColor.set(0x8fd0d8);sun.color.set(0xfff0cf);light(9,20,12,0,0,0,12,2.7,1.55);clouds.position.y=0;clouds.rotation.y=.4};
const SEA=(t)=>{wU.t.value=t;if(WL>-3){win.gl.renderOrder=6;win.gl.material.opacity=.55;win.gl.scale.setScalar(4.2)};sea.position.y=WL};
const F=(pose,a,b,f)=>{finn.pose(pose,a,b);finn.face(f)};
const base=[finn,bird,shark,sea,b0];
const circ=(t,r,sp,y=-2.15,ph=0)=>{const a=-t*sp+ph;shark.set(cs(a)*r,y,sn(a)*r,PI-a+0,0,0,t);shark.rotation.y=Math.atan2(sn(a),-cs(a))};
const proj=(x,y,z)=>{const v=V(x,y,z).project(cam);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]};
const A=B.map(b=>b.a);
// times
const TT={two:A[2].block-.52,g:A[4].garden,c:A[4].chair,tr:A[4].tree,pop:A[5].pops,dn:A[6].goes,sea:A[6].whole-.08,rv:A[7].it-.05,zo:A[8].look-.1,re:A[8].the,who:A[8].so-.06,op:A[8].lives,sg:A[8].under};
const first=(t,u)=>{show(...base);SEA(t);F('idle',t,0,'scared');finn.p.head.rotation.y=sn(t*2.2)*.45;finn.p.aL.rotation.z=-.35;finn.p.aR.rotation.z=.35;finn.p.aL.rotation.x=sn(t*9)*.2;circ(t,4.8,1.15,-2.25,3.55);bird.visible=false;look(V(4.6-u*.6,9.6-u*.3,15.6-u*.9),V(.1,-1.35,0),50)};
const chomp=(t,t0,x,z)=>{const u=t-t0;if(u<-.42||u>.55)return;shark.set(x,u<0?lerp(-9,-3.3,ss(-.42,0,u)):u<.14?-3.3+.5*sn(u/.14*PI):lerp(-3.3,-10,ss(.14,.55,u)),z,PI+(x<0?-.5:.5),-PI/2,u<0?1.25:1.25*(1-ss(0,.09,u)),t,{s:1.55});spl(t,t0-.22,x,z,1.3,34);spl(t,t0+.02,x,z,1.1,30,-.2)};
const SC=[
// 1 one block, a shark
(t,u,a)=>{if(t<a.one-.08)first(t,u);
 else if(t<a.that-.06){const k=t-a.one+.08;show(...base);SEA(t);F('idle',t,0,'idle');circ(t,4.8,1.15,-2.25,3.55);bird.visible=false;look(V(0,30+k*26,24+k*16),V(0,-1,0),44)}
 else{const k=t-a.that+.06;show(...base);SEA(t);F('idle',t,0,'scared');finn.p.head.rotation.x=.25;finn.p.aL.rotation.z=-.5;finn.p.aR.rotation.z=.5;const q=eo(k/.35);bird.visible=false;shark.set(1.0,lerp(-5,-.75,q),4.2,PI-.25+PI,-.5,.55+.35*sn(t*11),t,{s:1.05,ex:.2});shark.rotation.y=.25;spl(t,a.that-.05,1,4.2,1,30);look(V(-2.6+k*.3,3.6,16-k*.9),V(.5,.95,1),44)}},
// 2 rod and bird
(t,u,a)=>{show(...base,rod);SEA(t);if(t<a.bird-.1){F('idle',t,0,'smile');hands(1.3);finn.rotation.y=.35;bird.set(0,4.08,0,.3,0,t,{hy:sn(t*4)*.4});circ(t,7,1);fish(V(3.4,5.2+sn(t*3)*.1,4),V(3.5,1.9+sn(t*3)*.12,4.1),.7);look(V(-1.6+u*.5,3.6,11.6-u*.5),V(1.0,2.9,0),50)}
 else{const k=t-a.never+.05,g=ss(0,.16,k);F('idle',t,0,k>0?'scared':'left');hands(1.3);finn.rotation.y=.1;finn.p.head.rotation.set(k>0?-.15:0,k>0?0:-.1,0);hat.visible=k<=.05;shark.visible=false;
  const up=k<=0?0:ss(0,.45,k);bird.set(lerp(0,-1.75,up),k<=0?4.1:lerp(4.1,2.9,up)+hop(up)*1.6+(up>=1?sn(t*9)*.08:0),lerp(0,.4,up),lerp(.1,.45,up),k>0,t,{hat:k>.05,hy:up>=1?sn(t*12)*.12:0,hx:k<0?ss(-.25,0,k)*.6:0});fish(V(2.4,5,3),null,.5);look(V(.3-u*.15,4.3,10.2-.4*k),V(-.2,3.55,0),46)}},
// 3 first catch
(t,u,a)=>{show(...base,rod,cr[0]);chr.scale.setScalar(.001);SEA(t);const t0=TT.two,sw=t-B[2].s;bird.set(0,4.08,0,.3,0,t,{hat:1,hy:sn(t*3)*.4});hat.visible=false;shark.visible=false;
 if(t<t0){const q=ss(0,.3,sw);F('idle',t,0,t>a.catch?'run':'smile');const pl=t>a.catch-.05?1:0;hands(1.3+pl*.55);finn.rotation.y=.45;finn.p.body.rotation.x=-pl*.16;const dp=pl?-.5+sn(t*30)*.1:sn(t*4)*.06;cr[0].visible=false;fish(V(3+pl*-.5,5-pl*.7,4),V(lerp(3,3.4,q),lerp(4,-.75,q)+dp,lerp(4,6.2,q)),.6+pl*1.3);spl(t,B[2].s+.3,3.4,6.2,.5,14);spl(t,a.catch,3.4,6.2,.6,16);look(V(-3.4,5,14-sw*.4),V(1.5,2.1,1.5),50)}
 else{crate(0,t,t0,{fz:8});const q=cl((t-t0)/.34),ld=t0+.34;spl(t,t0-.03,6,7,1.1,26);spl(t,ld,2.75,0,1.1,30);if(t<ld+.02){F('reach',0,1,'scared')}else{const j=Math.abs(sn((t-ld)*7));F(j>.15?'jump':'idle',t,0,'smile');finn.position.y=j*1;finn.p.head.rotation.y=.4}rod.visible=false;FX.shake=t>ld?.12*Math.exp(-(t-ld)*8):0;
  if(t<a.now-.05)look(V(1,4.8,15.5),V(1.3,1.7,0),48);else{const k=t-a.now;if(j2(t,a.has))finn.position.x=lerp(0,2.75,ss(a.has-.1,a.has+.2,t));look(V(-4+k,8.5,14-k*.6),V(1.3,1.7,0),46)}}},
// 4 three four five
(t,u,a)=>{show(...base,...cr);SEA(t);shark.visible=false;hat.visible=false;const T3=[-9,a.three-.1,a.four-.1,a.five-.1],gr=[a.chair-.05,a.garden-.05,a.palm-.05,a.five+.25],it=[chr,fl,plm,umb];cr.forEach((c,i)=>{crate(i,t,T3[i]-.16,{fz:i==1?5:0});it[i].scale.setScalar(bounce(t-gr[i]));if(i)spl(t,T3[i]+.18,...CP[i],.9,20)});
 [1,2,3].forEach(i=>{const k=t-T3[i]-.18;if(k>0)FX.shake=Math.max(FX.shake,.14*Math.exp(-k*9))});const rl=t>a.chair+.12;
 if(t<a.garden-.1){const j=Math.abs(sn((t-a.three)*6));F('jump',0,0,'smile');finn.position.y=j*.8;finn.rotation.y=(t-a.three)*2.2;bird.set(-.2,4.3+j*.8,0,.3,1,t,{hat:1});look(V(5.5-u*3.4,10.5-u*.4,16.5),V(0,1.2,-.8),48)}
 else if(t<a.chair-.1){const k=t-a.garden;F('reach',0,.7,'smile');finn.rotation.y=-1.15;finn.p.head.rotation.x=.25;bird.set(2.75,3.65+.1,-2.75,-.4,0,t,{hat:1});look(V(-5.6+k*.6,3.4,8.2),V(-1.5,1.2,-.2),46)}
 else{F('idle',t,0,'smile');if(rl){finn.position.set(2.75,-.32,.15);finn.p.lL.rotation.x=finn.p.lR.rotation.x=-1.45;finn.p.aL.rotation.set(-2.9,0,-.5);finn.p.aR.rotation.set(-2.9,0,.5);finn.p.body.rotation.x=-.2;finn.rotation.y=.1}bird.set(rl&&t<a.palm?0:-2.6,rl&&t<a.palm?.05:1.5,0,.3,0,t,{hat:1});const k=t-a.chair;if(t<a.palm-.1)look(V(2+k*.6,3.1,13.5),V(1.55,1.7,0),44);else look(V(1.4-k*1.1,4.6+k*.5,19.5),V(.2,2.7,-1),44)}},
// 5 crunch
(t,u,a)=>{show(...base,...cr);SEA(t);shark.visible=false;hat.visible=false;bird.set(.1,5+sn(t*5)*.2,.3,.2,1,t,{hat:1,hx:.4});crate(1,t,-9,{end:a.garden+.04});crate(0,t,-9,{end:a.chair+.04});crate(2,t,-9,{end:a.tree+.04});crate(3,t,-9,{end:a.tree+.04});
 if(t<a.garden-.45){if(t<a.eats-.1){const k=t-B[4].s;F('idle',t,0,'scared');finn.rotation.y=-.5;const q=eo((t-a.crunch+.06)/.16);shark.set(-3.2+.9*k,-.1-.3*(1-q),3.5,1.05,-.22,1.2*Math.abs(cs((t-a.crunch)*8)),t,{s:1.25});FX.shake=.16*Math.exp(-k*5);spl(t,a.crunch-.03,-3.4,3.6,1.1,30);look(V(1.9-k*.2,3.3,12.8-k),V(-1.1,1.9,1),50)}
  else{F('idle',t,0,'scared');finn.p.aL.rotation.z=-2.4;finn.p.aR.rotation.z=2.4;const k=t-a.eats+.1;shark.set(-7+k*6,-2,1.4,PI/2,0,0,t,{s:1.35});look(V(-1,12,15),V(-.6,0,0),46)}}
 else if(t<a.back-.1){const at=t<a.chair-.4?[a.garden,-2.75,0]:t<a.tree-.4?[a.chair,2.75,0]:[a.tree,.6,-2.75];chomp(t,...at);const k=t-at[0];if(k>0)FX.shake=.3*Math.exp(-k*9);if(k>0&&k<.09)FX.flash=.35*(1-k/.09);F('idle',t,0,k<-.1?(at[1]<0?'left':'right'):'scared');finn.rotation.y=at[1]<-1?-.5:at[1]>1?.5:0;finn.p.aL.rotation.z=-2.3-sn(t*25)*.2;finn.p.aR.rotation.z=2.3+sn(t*25)*.2;
  if(at[1]<-1)look(V(-1.6,4.4,14),V(-1.3,2,0),50);else if(at[1]>1)look(V(2.2,2.2,13),V(1.3,2,0),50);else look(V(-2.5,7.5,14.5),V(0,2.1,-1),50)}
 else{const k=t-a.back+.1;F('idle',t,0,'idle');finn.p.lL.rotation.x=-.9;finn.p.aL.rotation.z=-1.35;finn.p.aR.rotation.z=1.35;finn.p.body.rotation.z=sn(t*5)*.08;bird.set(-.05,4.08,0,.2,0,t,{hat:1});
  shark.set(3.1,-1,2.6,-.55,-.55,t>a.to?.9*hop(cl((t-a.to)/.4)):0,t,{s:1,ey:-.3});if(t>a.to){const q=t-a.to;cr[1].visible=true;cr[1].children[0].visible=false;cr[1].position.set(2.6-q*1.2,.9+q*5-q*q*7,3.6);cr[1].scale.setScalar(.45);cr[1].rotation.set(0,0,q*5)}look(V(1+k*.2,4.4,15.5-k),V(.8,2,0),48)}
 if(!(t>a.to)){cr[1].children[0].visible=true;cr[1].scale.setScalar(1)}},
// 6 something heavy
(t,u,a)=>{show(...base,rod);SEA(t);shark.visible=false;hat.visible=false;const P0=TT.pop,G=V(-5.2,-1,6.4);finn.rotation.y=-.55;
 if(t<a.pull-.5){const hk=t>a.hook?1:0,q=ss(a.hook,a.hook+.25,t);F('idle',t,0,hk?'run':'idle');hands(1.3+q*.3);finn.p.body.rotation.x=-.12*q;bird.set(0,4.08,0,.2,0,t,{hat:1,hx:q*.4});fish(V(lerp(-3,-3.6,q),lerp(5.2,2.6,q)+hk*sn(t*40)*.06,lerp(3.6,4.4,q)),G,.7+q*1.9,{nobob:0});spl(t,a.hook,G.x,G.z,.7,18);if(hk)FX.shake=.05;
  if(t<a.something-.05)look(V(3.2,4.3,12.5-u*.6),V(-1.5,2.2,1.5),52);else look(V(1.6,6.4,-5.6),V(-2.1,1.5,3),52)}
 else if(t<P0-.12){const hd=t>a.harder-.45;const s=sn(t*38);F('idle',t,0,hd?'scared':'run');hands(1.45);finn.p.body.rotation.x=-.32-(hd?.16:0)+s*.02;finn.p.body.position.z=-.15;finn.p.lL.rotation.x=-.35;finn.p.lR.rotation.x=-.1;bird.set(0,hd?4.0:4.08,hd?-.9:0,.2,hd,t,{hat:1});fish(V(-3.3,2.1+s*.07,4),G,2.6,{nobob:1});FX.shake=hd?.13:.05;wU.ws.value=hd?.06:0;spl(t,Math.floor(t*3)/3,G.x,G.z,.35,9);
  const k=t-a.pull;if(hd)look(V(-1.7+k*.1,2.7,6.9),V(-.55,3.1,0),52);else look(V(.6,3.4+k*.3,14.6),V(-1.9,2.1,1),50)}
 else{const k=t-P0+.12;F('idle',t,0,'scared');finn.p.aL.rotation.set(-2.6,0,-.5);finn.p.aR.rotation.set(-2.6,0,.5);finn.p.body.rotation.x=-.3*Math.exp(-k*3);rod.visible=false;plug.visible=true;const q=cl(k/.8);plug.position.set(lerp(G.x,-1,q),-1+13*k-10*k*k,lerp(G.z,3.4,q));plug.rotation.set(-.35+k*.3,-.3+k*.3,sn(k*6)*.4);bird.set(1.6,4.6,0,-.4,1,t,{hat:1,hx:-.2});spl(t,P0-.12,G.x,G.z,2,60);if(k<.1)FX.flash=.7*(1-k/.1);FX.shake=.3*Math.exp(-k*5);wU.ws.value=.1;look(V(.6-k*.4,2.8,17),V(-1.9,2.5,1),52)}},
// 7 the plug, the drain
(t,u,a)=>{show(...base,plug);SEA(t);hat.visible=false;shark.visible=false;
 if(t<TT.sea){F('hold',0,0,t>a.plug+.1?'scared':'idle');finn.rotation.y=0;plug.scale.setScalar(.82);plug.position.set(0,4.05,.15);plug.position.y=4.1;bird.visible=false;finn.p.head.rotation.x=0;wU.ws.value=.1;look(V(-.9+u*.5,3.5,11.2-u*1.4),V(0,3.15,0),47)}
 else{plug.visible=false;const k=t-TT.sea,T2=a.down-.12;wU.ws.value=ss(0,.5,k)*.95+.05;const w=wU.wh.value;F('idle',t,0,'left');finn.rotation.y=-.9;finn.p.head.rotation.x=.3;bird.set(.9,4.5,0,-.9,1,t,{hat:1,hx:.3});
  if(t<T2){const an=t*5.2,r=6.5-k*1.6;shark.set(w.x+cs(an)*r,-1.35-k*.3,w.z+sn(an)*r,-an,0,.6,t,{s:1.15,spin:1});look(V(-3.5+k*.4,23-k*1.5,22),V(-4.2,-.6,4.2),50)}
  else{const q=t-T2;WL=-.9-q*q*2.2-q*1.1;sea.position.y=WL;const an=t*8,r=Math.max(.6,3.6-q*3.4);shark.set(w.x+cs(an)*r,WL-1.5-q*4.5,w.z+sn(an)*r,-an,.5,.9,t,{s:1,spin:1});look(V(5,4.8+q*.4,17),V(-1.9,-.1,1),54)}}},
// 8 the top of a castle
(t,u,a)=>{show(finn,bird,sea,b0);SEA(t);hat.visible=false;const R0=TT.rv;F('idle',t,0,'scared');finn.p.aL.rotation.z=-.6-sn(t*6)*.2;finn.p.aR.rotation.z=.6+sn(t*6)*.2;
 if(t<R0){const k=t-B[7].s;WL=-4.2-k*3;finn.p.head.rotation.x=.35;bird.set(1.9,1.6+sn(t*6)*.1,.9,-.5,1,t,{hat:1,hx:.3});look(V(3.4-k*.5,2.6,14.5),V(.1,-.6,0),48)}
 else{cas.visible=true;const D=a.castle-R0+.15,k=(t-R0)/D,q=ss(0,1,k),e=q*q*(3-2*q);WL=lerp(-7.5,-95,Math.pow(cl(k*1.02),1.7));finn.p.head.rotation.x=.3;bird.set(2.2,1.6,.6,-.5,1,t,{hat:1});sea.visible=WL>-92;falls(t,WL);const d=lerp(15,142,e);light(40,70,60,0,-45,0,75,2.7,1.5);sun.shadow.bias=-.001;look(V(lerp(3,38,e),lerp(2,-18,e),d),V(0,lerp(-.4,-35,e),0),48);if(t>a.castle-.05){const z=t-a.castle+.05;FX.flash=.3*cl(1-z/.15);cam.position.z-=z*3}}
 sea.position.y=WL},
// 9 who lives there
(t,u,a)=>{if(t>=TT.re-.05&&t<TT.who){const k=t-TT.re+.05;first(k*.45+.02,k*.45);const q=ss(.25,.9,k);look(V(4.6-q*1.2,9.6-q*3.2,15.6-q*3),V(.1,lerp(-1.35,-2.75,q),q*1.5),50);return}
 show(finn,bird,b0,cas);hat.visible=false;falls(t,-99);F('idle',t,0,'scared');
 if(t<TT.re){const q=eo((t-TT.zo)/.6);light(9,20,26,0,-4,0,18,2.6,1.5);bird.set(1.9,.6,1,-.5,1,t,{hat:1});finn.p.head.rotation.x=.3;win.gl.material.opacity=.6+.2*sn(t*9);look(V(lerp(9,1.2,q),lerp(-6,-3.4,q),lerp(42,8.4,q)),V(0,lerp(-7,-3.9,q),1),46)}
 else{light(9,20,26,0,-4,0,18,2.6,1.5);const k=t-TT.who;finn.p.body.rotation.x=.42;finn.p.head.rotation.x=.45;finn.p.aL.rotation.set(-.4,0,-.5);finn.p.aR.rotation.set(-.4,0,.5);finn.position.z=.25;const o=eo((t-TT.op)/.3);win.op(o);hnd.visible=t>TT.sg-.05;const s=eo((t-TT.sg+.05)/.3);hnd.position.set(0,-.55,lerp(-2,.55,s));hnd.rotation.z=sn(t*13)*.1*s;hnd.scale.setScalar(lerp(.3,1.12,s));if(t>TT.sg)FX.shake=.1*Math.exp(-(t-TT.sg)*7);bird.set(2.5,.3+sn(t*5)*.15,1.2,-.6,1,t,{hat:1,hx:.4});win.gl.material.opacity=.5+.25*sn(t*8)+o*.2;look(V(.9+k*.15,-2.6,22.5-k*.6),V(.2,-1.45,0),47)}}
];
function j2(t,x){return t>x-.1}
function hud(t,i){const a=A[i];let n=1,t0=-9;const ev=[[TT.two+.34,2],[A[3].three+.08,3],[A[3].four+.08,4],[A[3].five+.08,5],[TT.g,4],[TT.c,3],[TT.tr,1]];ev.forEach(([x,v])=>{if(t>=x){n=v;t0=x}});
 let big=null;if(i==7&&t>TT.rv){const k=cl((t-TT.rv)/(a.castle-TT.rv));big=Math.round(Math.pow(99999,Math.pow(k,1.1)));n=big;if(k>=1)t0=a.castle}if(i==8){n=99999;if(t>=TT.re-.05&&t<TT.who)n=1}
 const lab=i==0&&t<a.one-.08?'WOULD YOU SURVIVE?':i==8&&t>=TT.re-.05&&t<TT.who?'THE FIRST SECOND':i==8&&t>=TT.who?'WHO LIVES HERE?':'';
 g.save();g.textAlign='center';g.textBaseline='middle';const s=n>=1000?n.toLocaleString('en-US'):''+n,p=1+.3*Math.exp(-Math.max(0,t-t0)*8)*(t0>0?1:0);g.font='900 92px Mont';const w=g.measureText(s).width,bw=w+330;
 g.translate(W/2,205);g.rotate(sn(t*2)*.012);g.strokeStyle='#e9d3a0';g.lineWidth=12;for(const x of[-bw/2+50,bw/2-50]){g.beginPath();g.moveTo(x,-60);g.lineTo(x,-300);g.stroke()}
 g.fillStyle='#7a4322';g.beginPath();g.roundRect(-bw/2,-62,bw,132,22);g.fill();g.fillStyle='#b9713d';g.beginPath();g.roundRect(-bw/2,-70,bw,128,22);g.fill();g.fillStyle='rgba(90,45,20,.35)';g.fillRect(-bw/2+20,-28,bw-40,4);g.fillRect(-bw/2+20,18,bw-40,4);
 g.fillStyle='#fff3d6';g.font='900 46px Mont';g.textAlign='left';g.fillText('BLOCKS',-bw/2+34,-4);g.textAlign='right';g.font='900 92px Mont';g.translate(bw/2-34,-4);g.scale(p,p);g.fillStyle=t0==TT.g||t0==TT.c||t0==TT.tr?(t-t0<.5?'#ff3b3b':'#ffe03a'):'#ffe03a';g.fillText(s,0,2);g.restore();
 if(i==8&&t>=TT.re-.05&&t<TT.who){g.save();g.strokeStyle='#fff';g.lineWidth=26;g.strokeRect(13,13,W-26,H-26);const[x,y]=proj(0,WY,1.8),q=eo((t-A[8].light+.05)/.35);g.strokeStyle='#ff2f4f';g.lineWidth=16;g.lineCap='round';g.beginPath();g.arc(x,y,112,-1.2,-1.2+6.5*q);g.stroke();g.restore()}
 if(lab){g.save();g.textAlign='center';g.textBaseline='middle';g.font='900 62px Mont';const w=g.measureText(lab).width+70;g.translate(W/2,345);g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2,-46,w,92,24);g.fill();g.fillStyle='#0b6f94';g.fillText(lab,0,4);g.restore()}}
