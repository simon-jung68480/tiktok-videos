// MONTH RACE: twelve labelled marbles race through the four seasons, real physics; the end card gives every month its rank. Change SEED (search.mjs), the course, labels and look.
const M=[['JAN','#4aa8ff','JANUARY'],['FEB','#b06bff','FEBRUARY'],['MAR','#19c08a','MARCH'],['APR','#ff8fc7','APRIL'],['MAY','#5fcf3a','MAY'],['JUN','#ffc21a','JUNE'],['JUL','#ff4545','JULY'],['AUG','#ff8a1f','AUGUST'],['SEP','#12b5c9','SEPTEMBER'],['OCT','#c2571a','OCTOBER'],['NOV','#8b93a8','NOVEMBER'],['DEC','#e0258a','DECEMBER']],R=42,X0=70,X1=950,CX=510,GO=2.3,FIN=5000;
// course: bars [x1,y1,x2,y2,half thickness], pegs [x,y,r,bounce], crosses [x,y,arm,speed,arms]
const BARS=[[X0,820,655,955,16],[X1,1130,365,1265,16],[X0,4330,290,4510,16],[X1,4330,730,4510,16]];
const PEGS=[];for(let r=0;r<4;r++)for(let i=0;i<(r%2?4:3);i++)PEGS.push([X0+(r%2?110:220)+i*220,1830+r*215,26,.4]);
for(const[a,b]of[[260,2860],[760,2860],[510,3040],[240,3240],[780,3240],[510,3430]])PEGS.push([a,b,62,1.05]);
const CROSS=[[510,420,170,2.6,1],[285,1500,108,-3.6,3],[735,1500,108,3.6,3],[285,3800,115,-3.4,2],[735,3800,115,3.4,2],[510,4090,125,3.8,2],[510,4760,130,4,2]];
function sim(seed,rec){const r=RNG(seed),n=M.length,o=[...Array(n)].map((_,i)=>i);for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
 const b=o.map((k,i)=>({x:160+(i%6)*140+(r()-.5)*20,y:(i<6?200:310)+r()*12,vx:(r()-.5)*600,vy:0,a:0,k})).sort((a,b)=>a.k-b.k);
 const dt=1/600,ev=[],P=[],fin=Array(n).fill(0),lead=[];let t=0;
 const hit=(m,px,py,rad,e,ux,uy,kind)=>{const dx=m.x-px,dy=m.y-py,d=Math.hypot(dx,dy);if(d>=rad+R||d==0)return;const nx=dx/d,ny=dy/d;m.x=px+nx*(rad+R);m.y=py+ny*(rad+R);const vn=(m.vx-ux)*nx+(m.vy-uy)*ny;if(vn<0){const q=e+(r()-.5)*.08;m.vx-=(1+q)*vn*nx;m.vy-=(1+q)*vn*ny;if(vn<-170)ev.push([t,kind,m.k,-vn])}};
 const seg=(m,x1,y1,x2,y2,w,e,f,kind)=>{const ax=x2-x1,ay=y2-y1,q=cl(((m.x-x1)*ax+(m.y-y1)*ay)/(ax*ax+ay*ay)),px=x1+ax*q,py=y1+ay*q,u=f?f(px,py):[0,0];hit(m,px,py,w,e,u[0],u[1],kind)};
 while(t<26){t+=dt;for(const m of b){m.vy+=1500*dt;const s=Math.hypot(m.vx,m.vy);if(s>1150){m.vx*=1150/s;m.vy*=1150/s}m.x+=m.vx*dt;m.y+=m.vy*dt;m.a+=m.vx*dt/R;
   if(m.x<X0+R){m.x=X0+R;m.vx=Math.abs(m.vx)*.6}if(m.x>X1-R){m.x=X1-R;m.vx=-Math.abs(m.vx)*.6}if(m.y<130+R&&m.vy<0)m.vy*=-.5;
   if(t<GO&&m.y<700)seg(m,X0,620,X1,620,14,.62,0,'hit');
   for(const s of BARS)if(m.y>s[1]-90&&m.y<s[3]+90)seg(m,...s,.35,0,'hit');
   for(const p of PEGS)if(Math.abs(p[1]-m.y)<120)hit(m,p[0],p[1],p[2],p[3],0,0,p[2]>30?'bump':'peg');
   for(const c of CROSS)if(Math.abs(c[1]-m.y)<c[2]+60)for(let j=0;j<c[4];j++){const a=c[3]*t+j*Math.PI/c[4],q=Math.cos(a)*c[2],w=Math.sin(a)*c[2];seg(m,c[0]-q,c[1]-w,c[0]+q,c[1]+w,14,.4,(px,py)=>[-c[3]*(py-c[1]),c[3]*(px-c[0])],'spin')}
   if(m.y>FIN&&!fin[m.k])fin[m.k]=t;if(m.y>FIN+420-R){m.y=FIN+420-R;m.vy*=-.35;m.vx*=.98}}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const p=b[i],q=b[j],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);if(d<2*R&&d>0){const nx=dx/d,ny=dy/d,o=(2*R-d)/2;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;const v=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(v<0){const J=-.93*v;p.vx-=J*nx;p.vy-=J*ny;q.vx+=J*nx;q.vy+=J*ny;if(v<-170)ev.push([t,'ball',p.k,-v])}}}
  const s=Math.round(t*600);if(s%60==0&&!fin.some(f=>f))lead.push([+t.toFixed(2),b.map(m=>m.k).sort((i,j)=>b[j].y-b[i].y)]);
  if(rec&&s%5==0)P.push(b.map(m=>[m.x,m.y,m.a,m.vx,m.vy]));
  if(fin.every(f=>f)&&t>Math.max(...fin)+1.2)break}
 return{ev,P,fin,lead}}
const SEED=807,S=sim(SEED,true),f2=[...S.fin].sort((a,b)=>a-b),WIN=S.fin.indexOf(f2[0]),MARGIN=f2[1]-f2[0],RANK=M.map((_,i)=>i).sort((a,b)=>S.fin[a]-S.fin[b]);
// slow motion only in the last metres: the race itself is never changed
const SL=f2[0]-.42,SR8=.3,SE=f2[1]+.03,VE=SL+(SE-SL)/SR8,st=t=>t<SL?t:t<VE?SL+(t-SL)*SR8:SE+(t-VE),vt=s=>s<SL?s:s<SE?SL+(s-SL)/SR8:VE+s-SE;
const TW=vt(f2[0]),TC=VE+.12,DUR=Math.round(Math.max(TL.T||0,TC+3.7)*30)/30,EV=S.ev.map(e=>[vt(e[0]),e[1],e[2],e[3]]).filter(e=>e[0]<TC+.3);EV.push([GO,'go'],[TW,'win',WIN],[TC,'card'],[SL,'slow']);EV.sort((a,b)=>a[0]-b[0]);
window.race=[M[WIN][0],MARGIN,'SL',SL,'TW',TW,'TC',TC,RANK.map(i=>M[i][0]).join(' '),f2.map(x=>x.toFixed(2)).join(' '),S.lead.filter((_,i)=>i%4==0).map(l=>l[0]+':'+l[1].slice(0,4).map(i=>M[i][0]).join(',')+' w'+(l[1].indexOf(WIN)+1)).join(' | ')];
const at=s=>{const x=cl(s*120-1,0,S.P.length-1.001),i=Math.floor(x),k=x-i,a=S.P[i],b=S.P[i+1];return a.map((m,j)=>[lerp(m[0],b[j][0],k),lerp(m[1],b[j][1],k),lerp(m[2],b[j][2],k),m[3],m[4]])};
const CAM=[];{let c=-430;for(let i=0;i<S.P.length;i++){const s=i/120,l=Math.max(...S.P[i].map(m=>m[1]));const w=s<GO?-430:Math.min(l-1080,FIN-1180);c+=(Math.max(w,c-2)-c)*(s<GO?0:.045);CAM.push(c)}}
const cam=s=>{const x=cl(s*120-1,0,CAM.length-1.001),i=Math.floor(x);return lerp(CAM[i],CAM[i+1],x-i)};
const ALL=M.map((_,i)=>i),order=s=>{const p=at(s),f=S.fin;return[...ALL].sort((a,b)=>(f[a]<=s&&f[a]?f[a]:99)-(f[b]<=s&&f[b]?f[b]:99)||p[b][1]-p[a][1])};
const OR=[];for(let i=0;i<DUR*30+2;i++)OR.push(order(st(i/30)));
const slot=(k,t)=>{let q=0;for(let j=0;j<9;j++)q+=OR[cl(Math.floor(t*30)-j,0,OR.length-1)].indexOf(k);return q/9};
const INK='#16123a',ball=(k,x,y,r,a=0)=>{const c=M[k][1];circ(x,y,r,INK);circ(x,y,r*.91,c);g.save();g.beginPath();g.arc(x,y,r*.91,0,TAU);g.clip();g.translate(x,y);g.rotate(a);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(-r,-r*1.3,2*r,r*.75);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(-r,r*.55,2*r,r);g.restore();text(M[k][0],x,y+r*.05,r*.8,'#fff',{out:r*.2,oc:INK,maxw:r*1.62})};
const line=(x1,y1,x2,y2,w,c)=>{g.strokeStyle=c;g.lineWidth=w*2;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
const block=(x1,y1,x2,y2,w,c,d)=>{line(x1,y1+16,x2,y2+16,w+4,INK);line(x1,y1,x2,y2,w+4,INK);line(x1,y1+12,x2,y2+12,w-2,d);line(x1,y1,x2,y2,w-2,c)};
// seasons: [top, colour, stripe, name, name y, bar colour]
const ZN=[[-900,'#2b2566','#332c76'],[660,'#8fd0ff','#a3d9ff','WINTER',1080],[1660,'#a9e88f','#b8edA0','SPRING',1970],[2700,'#ffd54a','#ffde6e','SUMMER',3130],[3620,'#ff9a52','#ffa865','AUTUMN',3960],[FIN,'#241d5c','#2c2469']];
const flake=(x,y,r,a,c,w)=>{for(let i=0;i<3;i++){const u=a+i*Math.PI/3,q=Math.cos(u)*r,v=Math.sin(u)*r;line(x-q,y-v,x+q,y+v,w,c)}};
const petal=(x,y,r,a,c,n=5)=>{for(let i=0;i<n;i++)circ(x+Math.cos(a+i*TAU/n)*r*.72,y+Math.sin(a+i*TAU/n)*r*.72,r*.5,c)};
const leaf=(x,y,r,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*.9,r,0);g.quadraticCurveTo(0,r*.9,-r,0);g.fill();g.restore()};
const spark=(x,y,q,c,sz)=>{if(q<0||q>1)return;for(let i=0;i<14;i++){const a=i*TAU/14,d=eo(q)*sz;g.globalAlpha=1-q;line(x+Math.cos(a)*d*.7,y+Math.sin(a)*d*.7,x+Math.cos(a)*d,y+Math.sin(a)*d,5,c)}g.globalAlpha=1};
function decor(t,y0){const r=RNG(5);for(let i=0;i<110;i++){const wx=70+r()*880,wy=690+r()*(FIN-740),sz=16+r()*16,ph=r()*TAU,sp=.6+r();const y=wy+Math.sin(t*sp+ph)*24,x=wx+Math.cos(t*sp*.8+ph)*22;if(y<y0-60||y>y0+H+60)continue;
  if(wy<1640)flake(x,y,sz,t*sp+ph,'rgba(255,255,255,.75)',2.5);else if(wy<1680||(wy>2660&&wy<2720)||(wy>3580&&wy<3640))continue;else if(wy<2660)petal(x,y,sz*.8,t*sp+ph,'rgba(255,255,255,.55)');else if(wy<3580)circ(x,y,sz*.55,'rgba(255,255,255,.4)');else leaf(x,y,sz*1.15,t*sp+ph,['rgba(190,60,20,.5)','rgba(255,225,120,.6)'][i%2])}}
function world(t){const s=st(t),y0=cam(s),V=(y,h=200)=>y+h>y0&&y-h<y0+H;g.save();g.translate(0,-y0);
 for(let i=0;i<ZN.length;i++){const a=ZN[i][0],b=i+1<ZN.length?ZN[i+1][0]:a+2500;if(b<y0||a>y0+H)continue;g.fillStyle=ZN[i][1];g.fillRect(0,a,W,b-a);g.save();g.beginPath();g.rect(0,a,W,b-a);g.clip();g.fillStyle=ZN[i][2];for(let y=Math.floor((y0-400)/160)*160;y<y0+H+400;y+=160){g.beginPath();g.moveTo(0,y+300);g.lineTo(W,y);g.lineTo(W,y+80);g.lineTo(0,y+380);g.fill()}g.restore();if(ZN[i][3])text(ZN[i][3],CX,ZN[i][4],190,'rgba(255,255,255,.62)',{out:0,maxw:800})}
 decor(t,y0);
 if(y0<300){const r=RNG(3);for(let i=0;i<40;i++)circ(r()*W,-420+r()*1050,2+r()*3,`rgba(255,255,255,${.3+.3*Math.sin(t*4+i)})`)}
 if(V(FIN+300,700)){const r=RNG(9);for(let i=0;i<10;i++){const x=120+r()*780,y=FIN+170+r()*560,o=r();spark(x,y,((t*.9+o)%1)*1.2,hsl(r()*360,95,68),150)}}
 for(let j=0;j<18;j++)for(let i=0;i<3;i++){g.fillStyle=(i+j)%2?'#fff':INK;g.fillRect(X0+j*880/18,FIN+R+i*46,880/18+1,46)}
 if(V(FIN+300,400))text('2027',CX,FIN+R+290,230,'#ffe03a',{oc:INK});
 for(const x of[X0-52,X1]){g.fillStyle=INK;g.fillRect(x,y0-10,52,H+20);g.fillStyle='#5146a8';g.fillRect(x+7,y0-10,38,H+20)}
 if(s<GO+.3){const o=eo((s-GO)/.25)*460;block(X0,620,CX-8-o,620,14,'#ffe03a','#d79b00');block(CX+8+o,620,X1,620,14,'#ffe03a','#d79b00')}
 for(const b of BARS)if(V(b[1]))block(...b,'#fff',b[1]<2000?'#a9c8ee':'#e8b48f');
 const now=at(s);
 for(const p of PEGS)if(V(p[1])){const[x,y,r]=p;if(r>30){let pu=0;for(const m of now)pu=Math.max(pu,cl(1-(Math.hypot(m[0]-x,m[1]-y)-r-R)/30));const q=r+pu*7;circ(x,y+13,q,INK);circ(x,y,q,INK);g.save();g.beginPath();g.arc(x,y,q-5,0,TAU);g.clip();for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff':['#ff4d6d','#1fa7e8'][(y/10|0)%2];g.beginPath();g.moveTo(x,y);g.arc(x,y,q,t*1.4+i*TAU/6,t*1.4+(i+1)*TAU/6);g.fill()}g.restore();circ(x,y,q*.22,'#fff')}
  else{circ(x,y+10,r,INK);circ(x,y,r,INK);circ(x,y,r-4,'#ff7fb6');petal(x,y,r*.8,t+x,'#fff');circ(x,y,r*.34,'#ffc21a')}}
 for(const c of CROSS)if(V(c[1])){const win=c[1]>1000&&c[1]<2000,col=c[1]<1000?'#ffe03a':win?'#ffffff':'#ffe08a';for(let q=0;q<2;q++)for(let j=0;j<c[4];j++){const a=c[3]*s+j*Math.PI/c[4],x=Math.cos(a)*c[2],y=Math.sin(a)*c[2];if(!q)line(c[0]-x,c[1]-y+10,c[0]+x,c[1]+y+10,18,INK);line(c[0]-x,c[1]-y,c[0]+x,c[1]+y,q?11:18,q?col:INK);if(q&&j==c[4]-1){circ(c[0],c[1],20,INK);circ(c[0],c[1],13,win?'#4aa8ff':'#ff4d6d')}}}
 for(let j=8;j>0;j--){const q=at(Math.max(0,s-j*.022));q.forEach((m,k)=>{g.globalAlpha=.05*(9-j)*cl((Math.hypot(m[3],m[4])-250)/400);circ(m[0],m[1],R*(1-j*.07),M[k][1])})}g.globalAlpha=1;
 const od=OR[cl(Math.floor(t*30),0,OR.length-1)];[...od].reverse().forEach(k=>ball(k,now[k][0],now[k][1],R,now[k][2]));g.restore()}
const crown=(x,y,s)=>{g.beginPath();g.moveTo(x-s,y);g.lineTo(x-s*1.1,y-s*.95);g.lineTo(x-s*.5,y-s*.45);g.lineTo(x,y-s*1.2);g.lineTo(x+s*.5,y-s*.45);g.lineTo(x+s*1.1,y-s*.95);g.lineTo(x+s,y);g.closePath();g.fillStyle='#ffc400';g.strokeStyle=INK;g.lineWidth=s*.16;g.lineJoin='round';g.stroke();g.fill()};
function draw(t){world(t);const o=cl((t-GO)/.35);
 if(o<1){g.save();g.translate(0,-o*o*700);text('PICK YOUR',CX,270,130,'#fff',{maxw:820,oc:INK});text('MONTH',CX,425,200,'#ffe03a',{maxw:820,oc:INK,scale:1+.035*Math.sin(t*10)});g.restore();
  const f=cl(1-t/GO);g.globalAlpha=1-o;rr(110,1130,800,44,22,INK,'#fff',5);if(f>0)rr(118,1138,Math.max(28,784*f),28,14,f<.4?'#ff3355':'#3ad07a');g.globalAlpha=1;
  g.globalAlpha=.88*(1-o);rr(110,1192,800,232,40,INK);g.globalAlpha=1;
  text('WHICH ONE',CX,1258,84,'#fff',{maxw:820,oc:INK,a:1-o});text('WINS 2027?',CX,1355,104,'#ffe03a',{maxw:820,oc:INK,a:1-o})}
 if(t>GO&&t<TC){const y=lerp(60,265,back((t-GO-.1)/.4));rr(105,y-72,810,144,72,'rgba(22,18,58,.92)');circ(183,y,65,'#ffe03a');for(let k=0;k<M.length;k++){const q=slot(k,t);if(q<4.4){g.globalAlpha=cl((4.4-q)*4);ball(k,183+q*163,y,lerp(55,46,cl(q)));g.globalAlpha=1}}}
 if(t>=SL&&t<TC){const a=cl((t-SL)*6);g.strokeStyle=`rgba(22,18,58,${.55*a})`;g.lineWidth=60;g.strokeRect(0,0,W,H)}
 if(t>=TW&&t<TW+.25){g.fillStyle=`rgba(255,255,255,${.35*(1-(t-TW)/.25)})`;g.fillRect(0,0,W,H)}
 if(t>=TC){const q=t-TC;g.fillStyle=`rgba(22,18,58,${.93*cl(q*7)})`;g.fillRect(0,0,W,H);{const r=RNG(12);for(let i=0;i<12;i++){const x=80+r()*920,y=100+r()*1700,u=r();spark(x,y,((q*.7+u)%1)*1.2,hsl(r()*360,90,60),190)}}
  const z=back(q/.35);ball(WIN,CX,395-Math.abs(Math.sin(q*6))*18,125*z);if(z>0)crown(CX,290-Math.abs(Math.sin(q*6))*18,62*z);
  text(M[WIN][2]+' WINS!',CX,600,130,'#ffe03a',{maxw:820,scale:z,oc:INK});text('BY '+MARGIN.toFixed(2)+' SECONDS',CX,700,54,'#fff',{maxw:820,a:cl(q*5-.8)});
  text('WHERE DID YOURS FINISH?',CX,805,64,'#ff9fd0',{maxw:820,a:cl(q*5-1.5)});
  RANK.forEach((k,i)=>{const a=eo((q-.45-i*.05)/.25);if(a<=0)return;const c=i%3,x=205+c*305,y=930+Math.floor(i/3)*132+(1-a)*60;g.globalAlpha=a;rr(x-138,y-58,276,116,40,i?'rgba(255,255,255,.13)':'rgba(255,224,58,.4)');g.globalAlpha=1;if(a>.5){text(String(i+1),x-72,y+3,62,i?'#fff':'#ffe03a',{out:10,oc:INK});ball(k,x+52,y,50)}});confetti(t,TC,CX,500,90)}
 else if(t>GO&&t<TW)caps(t,t>SL-.4?620:1400)}
