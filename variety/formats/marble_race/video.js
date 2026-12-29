// MARBLE RACE: five colours, real physics, one winner. Change SEED (search.mjs finds a close race), the course, the colours and the look.
const M=[['RED','#ff4040'],['BLUE','#2f7bff'],['YELLOW','#ffc400'],['GREEN','#19b85a'],['PINK','#ff5fc0']],R=38,X0=70,X1=950,CX=510,GO=2.3,FIN=5160;
// course: bars [x1,y1,x2,y2,half thickness], pegs [x,y,r,bounce], crosses [x,y,arm,speed,arms]
const BARS=[[X0,820,690,960,16],[X1,1130,330,1270,16],[X0,3520,385,3740,16],[X1,3520,635,3740,16]];
const PEGS=[];for(let r=0;r<5;r++)for(let i=0;i<(r%2?4:3);i++)PEGS.push([X0+(r%2?110:220)+i*220,1520+r*170,24,.55]);
for(const[a,b]of[[260,4300],[760,4300],[510,4480],[235,4680],[785,4680],[510,4870]])PEGS.push([a,b,62,1.05]);
const CROSS=[[510,400,170,2.6,1],[290,2560,125,3.2,2],[730,2560,125,-3.2,2],[510,2870,125,3.6,2],[270,3200,125,-3.4,2],[750,3200,125,3.4,2],[510,4010,150,4,2]];
function sim(seed,rec){const r=RNG(seed),n=M.length,o=[...Array(n)].map((_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
 const b=o.map((k,i)=>({x:170+i*170+(r()-.5)*40,y:200+r()*60,vx:(r()-.5)*500,vy:0,a:0,k})).sort((a,b)=>a.k-b.k);
 const dt=1/600,ev=[],P=[],fin=Array(n).fill(0),lead=[];let t=0,last=-9;
 const hit=(m,px,py,rad,e,ux,uy,kind)=>{const dx=m.x-px,dy=m.y-py,d=Math.hypot(dx,dy);if(d>=rad+R||d==0)return;const nx=dx/d,ny=dy/d;m.x=px+nx*(rad+R);m.y=py+ny*(rad+R);const vn=(m.vx-ux)*nx+(m.vy-uy)*ny;if(vn<0){const q=e+(r()-.5)*.08;m.vx-=(1+q)*vn*nx;m.vy-=(1+q)*vn*ny;if(vn<-170)ev.push([t,kind,m.k,-vn])}};
 const seg=(m,x1,y1,x2,y2,w,e,f,kind)=>{const ax=x2-x1,ay=y2-y1,q=cl(((m.x-x1)*ax+(m.y-y1)*ay)/(ax*ax+ay*ay)),px=x1+ax*q,py=y1+ay*q,u=f?f(px,py):[0,0];hit(m,px,py,w,e,u[0],u[1],kind)};
 while(t<24){t+=dt;for(const m of b){m.vy+=1500*dt;const s=Math.hypot(m.vx,m.vy);if(s>1150){m.vx*=1150/s;m.vy*=1150/s}m.x+=m.vx*dt;m.y+=m.vy*dt;m.a+=m.vx*dt/R;
   if(m.x<X0+R){m.x=X0+R;m.vx=Math.abs(m.vx)*.6}if(m.x>X1-R){m.x=X1-R;m.vx=-Math.abs(m.vx)*.6}if(m.y<130+R&&m.vy<0)m.vy*=-.5;
   if(t<GO&&m.y<700)seg(m,X0,620,X1,620,14,.62,0,'hit');
   for(const s of BARS)if(m.y>s[1]-90&&m.y<s[3]+90)seg(m,...s,.35,0,'hit');
   for(const p of PEGS)if(Math.abs(p[1]-m.y)<120)hit(m,p[0],p[1],p[2],p[3],0,0,p[2]>30?'bump':'peg');
   for(const c of CROSS)if(Math.abs(c[1]-m.y)<c[2]+60)for(let j=0;j<c[4];j++){const a=c[3]*t+j*Math.PI/c[4],q=Math.cos(a)*c[2],w=Math.sin(a)*c[2];seg(m,c[0]-q,c[1]-w,c[0]+q,c[1]+w,14,.4,(px,py)=>[-c[3]*(py-c[1]),c[3]*(px-c[0])],'spin')}
   if(m.y>FIN&&!fin[m.k])fin[m.k]=t;if(m.y>FIN+420-R){m.y=FIN+420-R;m.vy*=-.35;m.vx*=.98}}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const p=b[i],q=b[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){const nx=dx/d,ny=dy/d,o=(2*R-d)/2;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;const v=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(v<0){const J=-.93*v;p.vx-=J*nx;p.vy-=J*ny;q.vx+=J*nx;q.vy+=J*ny;if(v<-170)ev.push([t,'ball',p.k,-v])}}}
  const s=Math.round(t*600);if(s%60==0&&!fin.some(f=>f))lead.push([+t.toFixed(2),b.map(m=>m.k).sort((i,j)=>b[j].y-b[i].y).join('')]);
  if(rec&&s%5==0)P.push(b.map(m=>[m.x,m.y,m.a,m.vx,m.vy]));
  if(fin.every(f=>f)&&t>Math.max(...fin)+1.2)break}
 return{ev,P,fin,lead}}
const SEED=2141,S=sim(SEED,true),WIN=S.fin.indexOf(Math.min(...S.fin)),f2=[...S.fin].sort((a,b)=>a-b),MARGIN=f2[1]-f2[0];
// slow motion only in the last metres: the race itself is never changed
const SL=12.6,SR8=.3,SE=f2[1]+.03,VE=SL+(SE-SL)/SR8,st=t=>t<SL?t:t<VE?SL+(t-SL)*SR8:SE+(t-VE),vt=s=>s<SL?s:s<SE?SL+(s-SL)/SR8:VE+s-SE;
const TW=vt(f2[0]),TC=VE+.12,DUR=Math.max(TL.T,TC+2.1),EV=S.ev.map(e=>[vt(e[0]),e[1],e[2],e[3]]).filter(e=>e[0]<TC+.3);EV.push([GO,'go'],[TW,'win',WIN],[TC,'card'],[SL,'slow']);EV.sort((a,b)=>a[0]-b[0]);
const at=s=>{const x=cl(s*120-1,0,S.P.length-1.001),i=Math.floor(x),k=x-i,a=S.P[i],b=S.P[i+1];return a.map((m,j)=>[lerp(m[0],b[j][0],k),lerp(m[1],b[j][1],k),lerp(m[2],b[j][2],k),m[3],m[4]])};
const CAM=[];{let c=-430;for(let i=0;i<S.P.length;i++){const s=i/120,l=Math.max(...S.P[i].map(m=>m[1]));const w=s<GO?-430:Math.min(l-1010,FIN-1180);c+=(Math.max(w,c-2)-c)*(s<GO?0:.045);CAM.push(c)}}
const cam=s=>{const x=cl(s*120-1,0,CAM.length-1.001),i=Math.floor(x);return lerp(CAM[i],CAM[i+1],x-i)};
const order=s=>{const p=at(s),f=S.fin;return[0,1,2,3,4].sort((a,b)=>(f[a]<=s&&f[a]?f[a]:99)-(f[b]<=s&&f[b]?f[b]:99)||p[b][1]-p[a][1])};
const OR=[];for(let i=0;i<DUR*30+2;i++)OR.push(order(st(i/30)));
const slot=(k,t)=>{let q=0,w=0;for(let j=0;j<9;j++){const i=cl(Math.floor(t*30)-j,0,OR.length-1);q+=OR[i].indexOf(k);w++}return q/w};
const INK='#1d1740',ball=(k,x,y,r,a=0,lx=0,ly=1)=>{const c=M[k][1];circ(x,y,r,INK);circ(x,y,r*.9,c);g.save();g.beginPath();g.arc(x,y,r*.9,0,TAU);g.clip();g.translate(x,y);g.rotate(a);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=r*.24;g.beginPath();g.moveTo(-r,-r*.15);g.quadraticCurveTo(-r*.3,-r*.8,0,0);g.quadraticCurveTo(r*.3,r*.8,r,r*.15);g.stroke();g.restore();
 for(const d of[-1,1]){circ(x+d*r*.32,y-r*.08,r*.25,'#fff');circ(x+d*r*.32+lx*r*.1,y-r*.08+ly*r*.1,r*.13,INK)}circ(x-r*.42,y-r*.55,r*.12,'rgba(255,255,255,.85)')};
const ZN=[[-900,'#ffe3b8','#ffd89c'],[660,'#bfeedd','#aee6d2'],[1420,'#cfe0ff','#bed4ff'],[2360,'#ffd3dc','#ffc3cf'],[3400,'#e2d4ff','#d6c4ff'],[4160,'#ffe8a3','#ffdf86'],[FIN,'#ffffff','#f1edff']];
const line=(x1,y1,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w*2;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const block=(x1,y1,x2,y2,w,c,d)=>{line(x1,y1+16,x2,y2+16,w+4,INK);line(x1,y1,x2,y2,w+4,INK);line(x1,y1+12,x2,y2+12,w-2,d);line(x1,y1,x2,y2,w-2,c)};
function world(t){const s=st(t),y0=cam(s),V=(y,h=200)=>y+h>y0&&y-h<y0+H;g.save();g.translate(0,-y0);
 for(let i=0;i<ZN.length;i++){const a=ZN[i][0],b=i+1<ZN.length?ZN[i+1][0]:a+2500;if(b<y0||a>y0+H)continue;g.fillStyle=ZN[i][1];g.fillRect(0,a,W,b-a);g.fillStyle=ZN[i][2];g.save();g.beginPath();g.rect(0,a,W,b-a);g.clip();for(let y=Math.floor((y0-400)/160)*160;y<y0+H+400;y+=160){g.beginPath();g.moveTo(0,y+300);g.lineTo(W,y);g.lineTo(W,y+80);g.lineTo(0,y+380);g.fill()}g.restore()}
 for(let j=0;j<18;j++)for(let i=0;i<3;i++){g.fillStyle=(i+j)%2?'#fff':INK;g.fillRect(X0+j*880/18,FIN+R+i*46,880/18+1,46)}
 if(V(FIN+300))text('FINISH',CX,FIN+R+215,110,INK,{out:0});
 for(const x of[X0-52,X1])  {g.fillStyle=INK;g.fillRect(x,y0-10,52,H+20);g.fillStyle='#4a3f8f';g.fillRect(x+7,y0-10,38,H+20)}
 if(s<GO+.3){const o=eo((s-GO)/.25)*460;block(X0,620,CX-8-o,620,14,'#ff8a2b','#c65a0c');block(CX+8+o,620,X1,620,14,'#ff8a2b','#c65a0c')}
 for(const b of BARS)if(V(b[1]))block(...b,'#fff','#b9b3dd');
 for(const p of PEGS)if(V(p[1])){const big=p[2]>30;let pu=0;if(big)for(const m of at(s)){pu=Math.max(pu,cl(1-(Math.hypot(m[0]-p[0],m[1]-p[1])-p[2]-R)/30))}const r=p[2]+pu*7;circ(p[0],p[1]+14,r,INK);circ(p[0],p[1],r,INK);circ(p[0],p[1],r-5,big?(pu>.3?'#fff':'#ff6a3d'):'#fff');if(big){circ(p[0],p[1],r*.62,INK);circ(p[0],p[1],r*.62-5,'#ffe03a')}}
 for(const c of CROSS)if(V(c[1]))for(let q=0;q<2;q++)for(let j=0;j<c[4];j++){const a=c[3]*s+j*Math.PI/c[4],x=Math.cos(a)*c[2],y=Math.sin(a)*c[2];if(!q)line(c[0]-x,c[1]-y+10,c[0]+x,c[1]+y+10,18,INK);line(c[0]-x,c[1]-y,c[0]+x,c[1]+y,q?11:18,q?'#17c3d6':INK);if(q&&j==c[4]-1){circ(c[0],c[1],20,INK);circ(c[0],c[1],13,'#ffe03a')}}
 const p=at(s);for(let j=9;j>0;j--){const q=at(Math.max(0,s-j*.022));q.forEach((m,k)=>{g.globalAlpha=.05*(10-j)*cl((Math.hypot(m[3],m[4])-250)/400);circ(m[0],m[1],R*(1-j*.07),M[k][1])})}g.globalAlpha=1;
 p.forEach((m,k)=>{const v=Math.max(300,Math.hypot(m[3],m[4]));ball(k,m[0],m[1],R,m[2],m[3]/v,m[4]/v)});g.restore();return p}
const crown=(x,y,s)=>{g.beginPath();g.moveTo(x-s,y);g.lineTo(x-s*1.1,y-s*.95);g.lineTo(x-s*.5,y-s*.45);g.lineTo(x,y-s*1.2);g.lineTo(x+s*.5,y-s*.45);g.lineTo(x+s*1.1,y-s*.95);g.lineTo(x+s,y);g.closePath();g.fillStyle='#ffc400';g.strokeStyle=INK;g.lineWidth=s*.16;g.lineJoin='round';g.stroke();g.fill()};
function draw(t){world(t);const o=cl((t-GO)/.35);
 if(o<1){g.save();g.translate(0,-o*o*700);text('PICK ONE',CX,300,170,'#fff',{maxw:820,oc:INK,scale:1+.035*Math.sin(t*10)});text('BEFORE THEY DROP',CX,435,84,'#ffe03a',{maxw:820,oc:INK});g.restore();
  const f=cl(1-t/GO);g.globalAlpha=1-o;rr(110,1130,800,44,22,INK);if(f>0)rr(118,1138,Math.max(28,784*f),28,14,f<.4?'#ff3355':'#19b85a');
  M.forEach((m,k)=>{const r=k<3?0:1,x=CX+(r?(k-3.5)*330:(k-1)*285);g.save();g.font='900 52px Mont';rr(x-(r?140:130),1215+r*105,r?280:260,86,30,m[1],INK,8);g.restore();text(m[0],x,1261+r*105,50,k==2?INK:'#fff',{out:0})});g.globalAlpha=1}
 if(t>GO&&t<TC){const y=lerp(60,265,back((t-GO-.1)/.4));rr(105,y-72,810,144,72,'rgba(29,23,64,.92)');circ(183,y,64,'#ffe03a');for(let k=0;k<5;k++){const q=slot(k,t);ball(k,183+q*163,y,lerp(54,44,cl(q)),0,-1,0)}}
 if(t>=SL&&t<TC){const a=cl((t-SL)*6);g.strokeStyle=`rgba(29,23,64,${.55*a})`;g.lineWidth=60;g.strokeRect(0,0,W,H)}
 if(t>=TW&&t<TW+.25){g.fillStyle=`rgba(255,255,255,${.35*(1-(t-TW)/.25)})`;g.fillRect(0,0,W,H)}
 if(t>=TC){const q=t-TC;g.fillStyle=`rgba(29,23,64,${.86*cl(q*7)})`;g.fillRect(0,0,W,H);g.save();g.translate(CX,760);for(let i=0;i<14;i++){g.rotate(TAU/14);g.fillStyle=`rgba(255,255,255,${.07*cl(q*4)})`;g.save();g.rotate(q*.35);g.beginPath();g.moveTo(0,0);g.lineTo(-130,-1300);g.lineTo(130,-1300);g.fill();g.restore()}g.restore();
  const z=back(q/.35),b=Math.abs(Math.sin(q*6))*26;ball(WIN,CX,770-b,210*z,0,Math.sin(q*3)*.6,.3);if(z>0)crown(CX,770-b-185*z,105*z);confetti(t,TC,CX,760,120);
  text(M[WIN][0]+' WINS!',CX,1090,150,M[WIN][1]=='#ffc400'?'#ffe03a':'#ff8bd3',{maxw:820,scale:z,oc:INK});text('BY '+MARGIN.toFixed(2)+' SECONDS',CX,1205,66,'#fff',{maxw:820,a:cl(q*5-.8)});text('DID YOU PICK IT?',CX,1330,92,'#ffe03a',{maxw:820,a:cl(q*5-2),scale:1+.03*Math.sin(t*9)})}
 else if(t>GO&&t<TW)caps(t,t>SL-.4?620:1400)}
