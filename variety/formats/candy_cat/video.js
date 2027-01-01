// CANDY CAT: two machines pour red and blue candies into one jar, first to GOAL wins, a cat bats some away. Real simulation; change SEED with search.py.
const R=30,GOAL=15,JL=325,JR=695,RIM=985,FL=1392,GAP=.32,LEAD=.75;
const RAMPS=[[90,655,400,735],[930,655,620,735]],PIN=[510,835,50];
const SX=775,SY=938;
const pawAt=(t,sw)=>{let k=0;for(const s of sw){const q=(t-s)/.72;if(q>0&&q<1)k=Math.max(k,q<.4?ssq(q/.4):ssq((1-q)/.6))}return[SX-k*385,SY-Math.sin(k*3.14)*26-k*12,k]},ssq=x=>x*x*(3-2*x),pinA=t=>1.9*Math.sin(t*1.55)+t*.25;
function sim(seed,rec){const r=RNG(seed),b=[],ev=[],P=[],sc=[0,0],tl=[],sw=[];let t=0,nx=[0,GAP/2],end=0;if(r()<.5)nx.reverse();for(let s=2.5+r()*.6;s<22;s+=1+r()*1.3)sw.push(s);
 const dt=1/480;while(t<24){t+=dt;
  if(!end)for(const k of[0,1])if(t>=nx[k]){nx[k]+=GAP*(.9+r()*.2);b.push({k,x:k?800:220,y:655-R-22,vx:(k?-1:1)*(150+r()*60),vy:60,a:0,in:0,on:1,id:b.length})}
  const pw=pawAt(t,sw),p2=pawAt(t-dt,sw),pv=[(pw[0]-p2[0])/dt,(pw[1]-p2[1])/dt],a=pinA(t),av=(a-pinA(t-dt))/dt;
  for(const m of b){if(!m.on)continue;m.vy+=1500*dt;const s=Math.hypot(m.vx,m.vy);if(s>1250){m.vx*=1250/s;m.vy*=1250/s}m.px=m.x;m.py=m.y;m.x+=m.vx*dt;m.y+=m.vy*dt;m.c=[]}
  const A=b.filter(m=>m.on);
  for(let it=0;it<3;it++){for(const m of A){
    const H=(px,py,rad,e,ux,uy,kd)=>{const dx=m.x-px,dy=m.y-py,d=Math.hypot(dx,dy);if(d>=rad+R||!d)return;const X=dx/d,Y=dy/d;if(!it)m.c.push([X,Y,e,ux,uy,m.vx,m.vy,kd]);m.x=px+X*(rad+R);m.y=py+Y*(rad+R)};
    const S=(x1,y1,x2,y2,w,e,f,kd)=>{const ax=x2-x1,ay=y2-y1,q=cl(((m.x-x1)*ax+(m.y-y1)*ay)/(ax*ax+ay*ay)),px=x1+ax*q,py=y1+ay*q,u=f?f(px,py):[0,0];H(px,py,w,e,u[0],u[1],kd)};
    if(m.y<800)for(const q of RAMPS)S(...q,14,.25,0,'ramp');
    if(Math.abs(m.y-PIN[1])<140)for(let j=0;j<2;j++){const c=Math.cos(a+j*TAU/4)*PIN[2],s=Math.sin(a+j*TAU/4)*PIN[2];S(PIN[0]-c,PIN[1]-s,PIN[0]+c,PIN[1]+s,13,.45,(px,py)=>[-av*(py-PIN[1]),av*(px-PIN[0])],'pin')}
    if(m.y>840&&!m.in){H(pw[0],pw[1],46,.5,pv[0],pv[1],'paw');if(pw[2]>.02)S(pw[0],pw[1],SX+30,SY,24,.2,0,'arm')}
    if(end&&!m.in&&m.y<RIM+6)S(JL-26,RIM-12,JR+26,RIM-12,14,.3,0,'rim');if(m.y>RIM-50){S(JL-9,RIM,JL-9,FL,9,.3,0,'rim');S(JR+9,RIM,JR+9,FL,9,.3,0,'rim')}
    if(m.y>FL-R){if(!it&&m.vy>120)m.c.push([0,-1,.35,0,0,m.vx,m.vy,'floor']);m.y=FL-R}}
   for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const p=A[i],q=A[j],dx=q.x-p.x,dy=q.y-p.y;if(Math.abs(dx)>2*R||Math.abs(dy)>2*R)continue;const d=Math.hypot(dx,dy);if(d<2*R&&d>0){const X=dx/d,Y=dy/d,o=(2*R-d)/2;p.x-=X*o;p.y-=Y*o;q.x+=X*o;q.y+=Y*o;if(!it){const v=(q.vx-p.vx)*X+(q.vy-p.vy)*Y;if(v<-160){p.c.push([-X,-Y,.35,q.vx,q.vy,p.vx,p.vy,'ball',.5]);q.c.push([X,Y,.35,p.vx,p.vy,q.vx,q.vy,'ball',.5])}}}}}
  for(const m of A){m.vx=(m.x-m.px)/dt;m.vy=(m.y-m.py)/dt;
   for(const[X,Y,e,ux,uy,ox,oy,kd]of m.c){const vn=(ox-ux)*X+(oy-uy)*Y;if(vn<-110){const want=(ux*X+uy*Y)-e*vn*(kd=='ball'?.5:1)+(kd=='ball'?vn*.5:0)+(r()-.5)*40,cur=m.vx*X+m.vy*Y;if(want>cur){m.vx+=(want-cur)*X;m.vy+=(want-cur)*Y}ev.push([t,kd,m.k,-vn])}}
   if(!m.in&&m.y>RIM+R&&m.x>JL&&m.x<JR){m.in=1;if(!end){sc[m.k]++;m.n=sc[m.k];ev.push([t,'in',m.k,sc[m.k]]);tl.push([t,m.k,sc[0],sc[1]]);if(sc[m.k]==GOAL){end=t;while(sw.length&&sw[sw.length-1]>t)sw.pop()}}}
   const f=m.in?.9975:.9999;m.vx*=f;m.vy*=m.in?.9985:1;
   if(!m.in&&m.y>FL-R-3){m.vx+=(m.x<510?-1:1)*700*dt}m.a+=m.vx*dt/R;if(m.x<-60||m.x>1140)m.on=0}
  if(rec&&Math.round(t*480)%4==0)P.push(b.map(m=>m.on?[m.x,m.y,m.a]:null));
  if(end&&t>end+4.5)break}
 return{ev,P,tl,end,sw,sc,b}}

const SEED=147,S=sim(SEED,true),WIN=S.sc[0]==GOAL?0:1,TIE=S.tl.find(x=>x[2]==GOAL-1&&x[3]==GOAL-1)[0];
// video time -> simulation time: starts LEAD s in (candies already rolling), slow motion only for the last ball
const SL=TIE+.04,SR=.36,V0=SL-LEAD,V1=V0+(S.end-SL)/SR,st=t=>t<V0?t+LEAD:t<V1?SL+(t-V0)*SR:S.end+(t-V1),vt=s=>s<SL?s-LEAD:s<S.end?V0+(s-SL)/SR:V1+s-S.end;
const TW=V1,GR=TW+.75,EAT=GR+.55,BLU=EAT+.35,DUR=Math.round(Math.max(TL.T||0,TW+3.9)*30)/30;
const D=STYLE('clay',1),RED='#ee3f38',BLUE='#2f74e0',CO=[RED,BLUE],CREAM='#fff3dc',PINK='#ff8fa3',INK='#234a43';D.c[0]='#cf2f66';
const EV=S.ev.map(e=>[vt(e[0]),...e.slice(1)]).filter(e=>e[0]>=0&&e[0]<TW+1);S.sw.forEach(s=>EV.push([vt(s),'swipe']));EV.push([TW,'win',WIN],[GR,'grab'],[EAT,'eat'],[BLU,'blue'],[V0,'slow']);EV.sort((a,b)=>a[0]-b[0]);
window.T0={inJar:[0,1].map(k=>S.b.filter(m=>m.in&&m.k==k).length),sc:S.sc,eaten:EATEN,TW,TIE:V0,GR,EAT,BLU,DUR};
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),cl(k))).toString(16).padStart(2,'0')).join('');
const ell=(x,y,a,b,n=40)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*TAU)*a,y+Math.sin(i/n*TAU)*b]);
const shot=(w,h,f)=>{g.clearRect(0,0,W,H);f();const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(cv,0,0);return c};
const SPR=CO.map((c,k)=>[0,1,2].map(v=>{D.bg(v*.2);return shot(120,120,()=>D.fill(SH.circle(60,54,R-4),c,{seed:k*5+v+1}))}));
const noodle=(pts,w,col)=>{const q=[];const n=18;for(let i=0;i<=n;i++){const u=i/n*(pts.length-1),j=Math.min(pts.length-2,Math.floor(u)),k=u-j,P=i=>pts[cl(i,0,pts.length-1)],f=d=>.5*(2*P(j)[d]+(P(j+1)[d]-P(j-1)[d])*k+(2*P(j-1)[d]-5*P(j)[d]+4*P(j+1)[d]-P(j+2)[d])*k*k+(3*P(j)[d]-P(j-1)[d]-3*P(j+1)[d]+P(j+2)[d])*k*k*k);q.push([f(0),f(1)])}
 const sh=(c,w,dy)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();q.forEach((p,i)=>i?g.lineTo(p[0],p[1]+dy):g.moveTo(p[0],p[1]+dy));g.stroke()};
 g.save();g.shadowColor='rgba(70,30,50,.3)';g.shadowBlur=18;g.shadowOffsetY=10;sh(mix(col,'#000000',.16),w,0);g.shadowColor='transparent';sh(col,w*.84,-w*.05);sh(mix(col,'#ffffff',.45),w*.22,-w*.2);g.restore()};
const flower=(x,y,r,c,c2,sd)=>{for(let i=0;i<5;i++)D.fill(SH.circle(x+Math.cos(i*TAU/5)*r,y+Math.sin(i*TAU/5)*r,r*.62,20),c,{flat:true,seed:sd+i});circ(x,y,r*.55,c2)};
const BACK=(()=>{D.bg(0);return shot(W,H,()=>{D.bg(0);
 g.save();g.globalAlpha=.5;for(let j=0;j<11;j++)for(let i=0;i<6;i++)flower(60+i*190+(j%2)*95,60+j*135,17,'#b9dccb','#d9efe3',j*7+i);g.restore();
 // plant behind, left
 for(const[a,l,c]of[[-1.15,210,'#5fae86'],[-.75,250,'#4f9c77'],[-.35,255,'#6cba92'],[.05,235,'#4f9c77'],[.42,190,'#5fae86']]){const x=150,y=1225,p=[];for(let i=0;i<=20;i++){const k=i/20,w=Math.sin(k*3.14)*30;p.push([k*l,w])}for(let i=20;i>=0;i--)p.push([i/20*l,-Math.sin(i/20*3.14)*30]);D.fill(p.map(([u,v])=>{const q=a-TAU/4+.35;return[x+Math.cos(q)*u-Math.sin(q)*v,y+Math.sin(q)*u+Math.cos(q)*v]}),c,{seed:l})}
 D.fill([[75,1235],[225,1235],[203,1385],[97,1385]],'#e0a06a',{seed:3});D.fill(SH.rect(62,1205,176,46,18),'#edb480',{seed:4});
 // table and cloth
 D.fill(SH.rect(-60,1398,1200,70,30),'#d98f5f',{seed:6});D.fill(SH.rect(-60,1455,1200,560,0),'#fff3dc',{seed:7});
 for(let i=0;i<7;i++)for(let j=0;j<5;j++)if((i+j)%2==0)D.fill(SH.rect(-10+i*160,1478+j*115,150,105,22),'#ffc857',{seed:i*5+j+9});
 // ramps
 for(const q of RAMPS)noodle([[q[0],q[1]+4],[(q[0]+q[2])/2,(q[1]+q[3])/2+4],[q[2],q[3]+4]],36,'#8e7dbe');
 // hanging sign
 D.stroke([[420,420],[440,470]],9,'#8e7dbe');D.stroke([[600,420],[580,470]],9,'#8e7dbe');D.fill(SH.rect(385,462,250,150,34),'#ffc857',{seed:12});D.text('first to',510,505,50,'plain',{maxw:200});D.text(''+GOAL,510,567,74,'plain')})})();
const GLOBE=CO.map((c,k)=>shot(W,H,()=>{const x=k?850:170,y=452;D.fill(SH.circle(x,y,92),mix(c,'#ffffff',.72),{seed:20+k});g.save();g.beginPath();g.arc(x,y,90,0,TAU);g.clip();const r=RNG(4+k);for(let j=0;j<5;j++)for(let i=0;i<5;i++)g.drawImage(SPR[k][(i+j)%3],x-60-96+i*47+(j%2)*23+r()*6,y-50+j*38-45);g.restore();g.save();g.globalAlpha=.55;g.strokeStyle='#fff';g.lineWidth=13;g.lineCap='round';g.beginPath();g.arc(x,y,72,3.5,4.4);g.stroke();g.restore();D.fill(SH.rect(x-34,y-122,68,34,16),c,{seed:31})}));
D.bg(0);const PINS=shot(160,160,()=>{D.fill(SH.rect(20,70,120,20,10),'#ffc857',{seed:41});D.fill(SH.rect(70,20,20,120,10),'#ffc857',{seed:42});D.fill(SH.circle(80,80,15),'#ff8fa3',{seed:43})});
const at=s=>{const x=cl(s*120-1,0,S.P.length-1.001),i=Math.floor(x),k=x-i,a=S.P[i],b=S.P[i+1];return a.map((m,j)=>m&&b[j]?[lerp(m[0],b[j][0],k),lerp(m[1],b[j][1],k),lerp(m[2],b[j][2],k)]:null)};
const ball=(k,x,y,a,v=0,sc=1)=>{g.save();g.translate(x,y);g.scale(sc,sc);g.drawImage(SPR[k][v],-60,-54);g.rotate(a);g.fillStyle=g.strokeStyle='rgba(255,246,228,.92)';g.lineWidth=7;g.lineCap='round';if(k)circ(9,7,6.5,g.fillStyle);else{g.beginPath();g.moveTo(-13,7);g.lineTo(13,7);g.stroke()}g.restore()};
const EATEN=(()=>{const p=at(st(GR));let b=-1;p.forEach((m,i)=>{if(m&&S.b[i].k==WIN&&!S.b[i].in&&m[0]>JL&&m[0]<JR+20&&m[1]>800&&(b<0||Math.hypot(m[0]-640,m[1]-940)<Math.hypot(p[b][0]-640,p[b][1]-940)))b=i});return b})(),EP=at(st(GR))[EATEN];
const scoreAt=s=>{let q=[0,0],l=[-9,-9];for(const x of S.tl)if(x[0]<=s){q=[x[2],x[3]];l[x[1]]=x[0]}return[q,l]};
const MX=862,HY=1088;
function cat(t,u,paw,look,happy){const k=cl((t-BLU)/.55),q=t-EAT,sq=q>0&&q<.5?Math.sin(q/.5*3.14)*.09:0,br=Math.sin(u*3)*3,C=CREAM,N=CO[WIN];g.save();g.translate(MX,1395);g.scale(1+sq,1-sq);g.translate(-MX,-1395);
 const part=(y0,c=C,n=N)=>mix(c,n,cl((t-BLU)*2.4-(1395-y0)/900));// colour climbs from the feet to the ears
 noodle([[935,1350],[1000,1290],[985+Math.sin(u*4)*14,1185],[1010+Math.sin(u*4)*22,1110]],42,part(1290,'#ffb870',mix(N,'#000000',.15)));
 D.fill(ell(MX,1285,96,112),part(1290),{seed:51});D.fill(ell(MX,1300,56,70),part(1300,'#ffffff',mix(N,'#ffffff',.6)),{seed:52,flat:true});
 for(const d of[-1,1])D.fill(ell(MX+d*50,1380,46,24),part(1380),{seed:54+d});
 const y=HY+br,hc=part(1080),pc=part(1030,'#ffb870',mix(N,'#000000',.15));
 for(const d of[-1,1]){D.fill([[MX+d*92,y-40],[MX+d*84,y-138],[MX+d*20,y-82]],hc,{seed:57+d});D.fill([[MX+d*78,y-66],[MX+d*76,y-114],[MX+d*42,y-84]],PINK,{seed:59+d,flat:true})}
 D.fill(ell(MX,y,104,88),hc,{seed:61});D.fill(ell(MX,y-66,15,24),pc,{seed:62,flat:true});for(const d of[-1,1])D.fill(ell(MX+d*32,y-62,10,18),pc,{seed:63+d,flat:true});
 const dx=look[0]-MX,dy=look[1]-y,l=Math.hypot(dx,dy)||1,bl=((u+1.3)%2.9)<.1;
 for(const d of[-1,1]){const ex=MX+d*42,ey=y-8;if(bl||happy==2){g.strokeStyle=INK;g.lineWidth=8;g.lineCap='round';g.beginPath();g.arc(ex,ey+8,18,3.5,5.9);g.stroke()}else{circ(ex,ey,25,'#fff');circ(ex+dx/l*9,ey+dy/l*9,15,'#1f2e33');circ(ex+dx/l*9-5,ey+dy/l*9-6,5,'#fff')}}
 D.fill([[MX-11,y+20],[MX+11,y+20],[MX,y+32]],PINK,{seed:66});const open=t>GR+.2&&t<EAT+.05;
 if(open)D.fill(ell(MX,y+52,25,24*cl((t-GR-.2)/.2)+2),'#8f2f45',{seed:67,flat:true});else{g.strokeStyle=INK;g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(MX-14,y+36,14,.2,2.7);g.stroke();g.beginPath();g.arc(MX+14,y+36,14,.4,2.9);g.stroke()}
 g.strokeStyle='rgba(35,74,67,.55)';g.lineWidth=4;for(const d of[-1,1])for(const w of[-1,1]){g.beginPath();g.moveTo(MX+d*66,y+28+w*6);g.lineTo(MX+d*116,y+24+w*17);g.stroke()}
 g.restore();return part}
function draw(t){const u=D.time(t),s=st(t),p=at(s),pw=pawAt(s,S.sw);let paw=[pw[0],pw[1]];const sb=scoreAt(s+1e-4),[sc,last]=sb;
 const M1=[MX-8,HY+62];let held=null;
 if(t>GR-.4&&EP){const A=[SX,SY],G=[EP[0],EP[1]-18];if(t<GR){const k=ss(GR-.4,GR,t);paw=[lerp(A[0],G[0],k),lerp(A[1],G[1],k)-Math.sin(k*3.14)*60]}else if(t<EAT){const k=ss(GR,EAT,t);paw=[lerp(G[0],M1[0]-20,k),lerp(G[1],M1[1]+14,k)-Math.sin(k*3.14)*150];held=[paw[0],paw[1]+(1-k)*18-k*14]}else{const k=ss(EAT+.1,EAT+.5,t);paw=[lerp(M1[0]-20,A[0],k),lerp(M1[1]+14,A[1]-10+Math.sin(t*9)*12,k)]}}
 D.bg(u);
 // camera: still, then close on the jar for the last ball, then on the cat
 const z1=ss(V0-.1,V0+.35,t)*(1-ss(TW+.25,TW+.7,t)),z2=ss(TW+.3,TW+.85,t),z=1+.3*z1+.5*z2,cx=lerp(lerp(540,520,z1),718,z2),cy=lerp(960,1150,z2);
 const sx=540,sy=960,sh=t>TW&&t<TW+.3?Math.sin(t*90)*9*(1-(t-TW)/.3):0;g.save();g.translate(sx+sh,sy);g.scale(z,z);g.translate(-cx,-cy);g.drawImage(BACK,0,0);
 // jar, back
 g.save();g.fillStyle='rgba(255,255,255,.42)';g.beginPath();g.roundRect(JL-14,RIM,JR-JL+28,FL-RIM+12,[10,10,46,46]);g.fill();g.restore();
 const near=p.map((m,i)=>m&&!S.b[i].in?[Math.hypot(m[0]-MX,m[1]-HY),m]:null).filter(Boolean).filter(a=>a[1][1]>640).sort((a,b)=>a[0]-b[0])[0];
 const look=held||(t>EAT?[MX-30,HY+300]:near?near[1]:[510,900]);const done=t>EAT+.9;
 g.save();g.translate(PIN[0],PIN[1]);g.rotate(pinA(s));g.drawImage(PINS,-80,-80);g.restore();
 p.forEach((m,i)=>{if(!m||(t>=GR&&i==EATEN))return;ball(S.b[i].k,m[0],m[1],m[2],i%3)});
 // machines in front of the candies coming out
 for(const k of[0,1]){const x=k?850:170,b=cl(1-(s-last[k])/.28),f=Math.sin(b*3.14)*.1;g.save();g.translate(x,650);g.scale(1+f,1+f*.6);g.translate(-x,-650);g.drawImage(GLOBE[k],0,0);D.fill(SH.rect(x-92,548,184,106,30),CO[k],{seed:22+k});D.text(''+sc[k],x,604,88,'plain',{color:mix(CO[k],'#000000',.35)});g.restore()}
 const part=cat(t,u,paw,look,done?2:0);
 // jar, front
 g.save();g.lineCap=g.lineJoin='round';g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=18;g.beginPath();g.moveTo(JL-9,RIM+4);g.lineTo(JL-9,FL-30);g.quadraticCurveTo(JL-9,FL+6,JL+30,FL+6);g.lineTo(JR-30,FL+6);g.quadraticCurveTo(JR+9,FL+6,JR+9,FL-30);g.lineTo(JR+9,RIM+4);g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=14;g.beginPath();g.moveTo(JL+26,RIM+60);g.lineTo(JL+26,RIM+215);g.stroke();g.restore();
 for(const x of[JL-9,JR+9])D.fill(ell(x,RIM,19,13),'#8e7dbe',{seed:x});
 {const L=eo((t-TW)/.14);if(L>0){g.globalAlpha=L;D.fill(SH.rect(JL-40,RIM-26-(1-L)*130,JR-JL+80,30,14),'#8e7dbe',{seed:80});g.globalAlpha=1}}
 noodle([[800,1205],[742,1085],[lerp(748,772,pw[2]),965-(paw[1]<900?40:0)],paw],44,part(1150));D.fill(ell(paw[0],paw[1],45,40),part(1010),{seed:71});for(const d of[-1,0,1]){g.strokeStyle='rgba(35,74,67,.4)';g.lineWidth=4;g.beginPath();g.moveTo(paw[0]-26,paw[1]+d*13);g.lineTo(paw[0]-40,paw[1]+d*15);g.stroke()}
 if(held)ball(WIN,held[0]-22,held[1]-20,t*4,0,1-.9*cl((t-EAT+.12)/.12));
 // candies popping up where a point is scored
 for(const x of S.tl){const q=s-x[0];if(q<0||q>.45)continue;const c=CO[x[1]];g.save();g.globalAlpha=1-q/.45;for(let i=0;i<7;i++){const a=i/7*TAU+x[0]*9,d=30+q*190;circ((x[1]?JR-60:JL+60)+Math.cos(a)*d,RIM+10+Math.sin(a)*d*.7,9*(1-q),c)}g.restore()}
 g.restore();
 // burst when it is won
 if(t>TW&&t<TW+1.6){const r=RNG(9),q=t-TW;for(let i=0;i<46;i++){const a=r()*TAU,v=300+r()*900,d=(1-Math.exp(-q*2.6))/2.6,x=510+Math.cos(a)*v*d,y=820+Math.sin(a)*v*d+q*q*520,w=13+r()*12;g.save();g.globalAlpha=cl((1.6-q)*2);g.translate(x,y);g.rotate(q*6*(r()-.5)+a);g.fillStyle=[CO[WIN],'#ffc857','#ffffff','#8e7dbe'][i%4];g.beginPath();g.roundRect(-w,-w*.45,w*2,w*.9,w*.4);g.fill();g.restore()}}
 const o=1-ss(2.15,2.4,t);if(o>0){g.save();g.translate(0,-(1-o)*500);const bp=i=>1+.05*Math.max(0,Math.sin(t*6.5+i*3.14));D.text('red',248,240,142,'title',{color:RED,scale:bp(0),rot:-.03});D.text('or',468,252,66,'title');D.text('blue?',738,240,142,'title',{color:BLUE,scale:bp(1),rot:.03,maxw:400});D.text('pick one!',512,372,74,'hi',{maxw:440});g.restore()}
 if(t>=2.4&&t<TW-.02)D.caps(t,250,92);
 if(t>=TW){const q=back((t-TW)/.3);D.fill(SH.rect(90,150+(1-q)*-400,870,320,60),CREAM,{seed:90});D.text(['red','blue'][WIN]+' wins!',525,250,150,'title',{color:CO[WIN],scale:q,maxw:800});if(t<BLU-.1)D.text(Math.max(...sc)+' to '+Math.min(...sc),525,390,84,'title',{a:cl((t-TW-.3)*6)});else D.text('did you pick it?',525,395,96,'hi',{scale:back((t-BLU-.1)/.3),maxw:800,color:'#8a5bd0'})}
 D.post(u)}
