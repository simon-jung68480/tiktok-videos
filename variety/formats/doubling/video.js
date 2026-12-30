// DOUBLING: one big ball bounces in a box; at each wall hit every small ball doubles. No voice.
// The big ball moves in a straight line, the small ones have real physics. Change NB (bounces), answers, colours, box. RS is set so that 2^NB balls just fill the box.
const NB=9,X0=60,X1=1020,Y0=520,Y1=1400,BW=X1-X0,BH=Y1-Y0,HR=50,SPD=700,RS=21.6,G0=1500,ANS=['9','25','100'];
const BG='#140b10',INK='#1c0d14',COL=['#ff5a3c','#ff8a2b','#ffc233','#ff4f7b','#fff0d6'];
// path of the big ball: search a start with quick first hits, a long wait before the last one
function path(seed){const r=RNG(seed);let x=X0+HR+60+r()*(BW-2*HR-120),y=Y0+HR+60+r()*(BH-2*HR-120),a=r()*TAU,vx=Math.cos(a)*SPD,vy=Math.sin(a)*SPD,t=0;const P=[[0,x,y,vx,vy]];
 for(let i=0;i<NB;i++){const tx=vx>0?(X1-HR-x)/vx:(X0+HR-x)/vx,ty=vy>0?(Y1-HR-y)/vy:(Y0+HR-y)/vy,d=Math.min(tx,ty);x+=vx*d;y+=vy*d;t+=d;P.push([t,x,y,vx,vy,tx<ty?(vx>0?'R':'L'):(vy>0?'B':'T')]);if(tx<ty)vx=-vx;else vy=-vy;P[P.length-1][3]=vx;P[P.length-1][4]=vy}return P}
let PT;for(let s=1;s<200000;s++){const p=path(s),d=p.slice(1).map((q,i)=>q[0]-p[i][0]);if(d[0]>.5&&d[0]<.85&&d.slice(1,-1).every(v=>v>.48&&v<1.45)&&d[NB-1]>1.28&&p[NB][5]!='B'&&p[0][2]<900){PT=p;break}}
const HT=PT.slice(1).map(p=>p[0]),TF=HT[NB-1],DUR=Math.round((TF+3.9)*30)/30;
const hero=t=>{t=Math.min(t,TF);let i=0;while(i<NB-1&&t>=PT[i+1][0])i++;const p=PT[i],d=t-p[0];return[p[1]+p[3]*d,p[2]+p[4]*d]};
const FR=[],EV=[];HT.forEach((t,i)=>EV.push([t,'double',i+1]));
{const r=RNG(12),dt=1/240,b=[{x:X0+BW*.5,y:Y1-RS-250,vx:140,vy:-300,r:RS,c:0,b:-1}];let k=0,t=0,last=-1;const CS=RS*2+1,gw=Math.ceil(BW/CS)+2,gh=Math.ceil(BH/CS)+2;
 for(let s=0;s<DUR*240+8;s++){if(s%8==0)FR.push(b.map(m=>[m.x,m.y,m.r]));
  t=s*dt;if(k<NB&&t>=HT[k]){const n=b.length;for(let i=0;i<n;i++){const m=b[i],a=r()*TAU,u=k<6?420:k<8?200:60;const c=Math.cos(a),q=Math.sin(a);b.push({x:m.x+c*4,y:m.y+q*4,vx:m.vx*.4+c*u,vy:m.vy*.4+q*u-u*.9,r:2,c:Math.floor(r()*COL.length),b:t});m.vx=m.vx*.4-c*u;m.vy=m.vy*.4-q*u-u*.9}k++}
  const h=hero(t),hv=t<TF?PT[Math.min(k,NB-1)]:[0,0,0,0,0];
  for(const m of b){m.r=Math.min(RS,m.r+dt*RS*3.4);m.vy+=G0*dt;const v=Math.hypot(m.vx,m.vy);if(v>1300){m.vx*=1300/v;m.vy*=1300/v}m.x+=m.vx*dt;m.y+=m.vy*dt}
  for(let it=0;it<8;it++){const gr=Array.from({length:gw*gh},()=>[]);b.forEach((m,i)=>gr[cl(Math.floor((m.x-X0)/CS)+1,0,gw-1)+gw*cl(Math.floor((m.y-Y0)/CS)+1,0,gh-1)].push(i));
   const pair=(p,q)=>{const dx=q.x-p.x,dy=q.y-p.y,R=p.r+q.r,d2=dx*dx+dy*dy;if(d2>=R*R||d2==0)return;const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,o=(R-d)*.42;p.x-=nx*o;p.y-=ny*o;q.x+=nx*o;q.y+=ny*o;const v=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(v<0){const J=-(v<-150?.8:.52)*v;p.vx-=J*nx;p.vy-=J*ny;q.vx+=J*nx;q.vy+=J*ny;if(it==0&&v<-260&&t-last>.03){last=t;EV.push([t,'tap',-v])}}};
   for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const A=gr[gx+gw*gy];if(!A.length)continue;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)pair(b[A[i]],b[A[j]]);for(const[ox,oy]of[[1,0],[-1,1],[0,1],[1,1]]){const X=gx+ox,Y=gy+oy;if(X<0||X>=gw||Y>=gh)continue;for(const i of A)for(const j of gr[X+gw*Y])pair(b[i],b[j])}}
   for(const m of b){if(t<TF){const dx=m.x-h[0],dy=m.y-h[1],d=Math.hypot(dx,dy)||1,R=HR+m.r;if(d<R){const nx=dx/d,ny=dy/d;m.x=h[0]+nx*R;m.y=h[1]+ny*R;const v=(m.vx-hv[3]*.6)*nx+(m.vy-hv[4]*.6)*ny;if(v<0){m.vx-=1.3*v*nx;m.vy-=1.3*v*ny}}}
    if(m.x<X0+m.r){m.x=X0+m.r;if(m.vx<0)m.vx*=-.7}if(m.x>X1-m.r){m.x=X1-m.r;if(m.vx>0)m.vx*=-.7}if(m.y<Y0+m.r){m.y=Y0+m.r;if(m.vy<0)m.vy*=-.3}if(m.y>Y1-m.r){m.y=Y1-m.r;if(m.vy>0){if(it==0&&m.vy>260&&t-last>.03){last=t;EV.push([t,'tap',m.vy])}m.vy*=m.vy>120?-.78:0}}}}
  if(k>=8)for(const m of b){m.vx*=.985;m.vy*=.985}}
 window.COLS=b.map(m=>m.c)}
EV.push([TF+.95,'card',0]);EV.sort((a,b)=>a[0]-b[0]);
// share of the box height reached, for checking the claims
window.fillAt=t=>{const f=FR[Math.floor(t*30)].map(m=>m[1]-m[2]).sort((a,b)=>a-b);return +((Y1-f[Math.floor(f.length*.03)])/BH).toFixed(2)};
console.log('hits '+HT.map(x=>x.toFixed(2))+' walls '+PT.slice(1).map(p=>p[5])+' height '+HT.map((x,i)=>fillAt((HT[i+1]||DUR-.1)-.05)));
const S2=80,spr=COL.map(c=>layer(S2,S2,x=>{const h=S2/2;x.fillStyle=INK;x.beginPath();x.arc(h,h,h-1,0,TAU);x.fill();x.fillStyle=c;x.beginPath();x.arc(h,h,h-6,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(h-13,h-19,10,6,-.6,0,TAU);x.fill()}));
const bg=layer(W,H,x=>{x.fillStyle=BG;x.fillRect(0,0,W,H);const q=x.createRadialGradient(540,960,100,540,960,1200);q.addColorStop(0,'rgba(120,40,50,.55)');q.addColorStop(1,'rgba(20,11,16,0)');x.fillStyle=q;x.fillRect(0,0,W,H)});
const GL=glowDot('rgba(70,225,255,.9)');
const small=(m,c,h,i,t)=>{const r=m[2],d=r+1;g.drawImage(spr[c],m[0]-d,m[1]-d,2*d,2*d);const a=Math.atan2(h[1]-m[1],h[0]-m[0]),e=r*.33,bl=((t*.45+i*.377)%1)<.035?.15:1;g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.ellipse(m[0]+s*e,m[1]-r*.05,r*.27,r*.3*bl,0,0,TAU);g.fill()}g.fillStyle=INK;if(bl==1)for(const s of[-1,1]){g.beginPath();g.arc(m[0]+s*e+Math.cos(a)*r*.11,m[1]-r*.05+Math.sin(a)*r*.12,r*.15,0,TAU);g.fill()}};
function draw(t){g.drawImage(bg,0,0);const k=HT.filter(x=>x<=t).length,lt=k?HT[k-1]:-9,q=t-lt,pu=Math.exp(-q*8),h=hero(t),sh=pu*(k==NB?22:5+k),done=t>=TF;
 g.save();g.translate(Math.sin(t*95)*sh,Math.cos(t*83)*sh);
 rr(X0-14,Y0-14,BW+28,BH+28,34,'#22121a',done?'#ffc233':'#ff8a2b',12);
 if(k&&!done){const w=PT[k][5];g.globalAlpha=pu;g.strokeStyle='#7deaff';g.lineWidth=26;g.lineCap='round';g.beginPath();if(w=='L'||w=='R'){const x=w=='L'?X0-10:X1+10;g.moveTo(x,Y0);g.lineTo(x,Y1)}else{const y=w=='T'?Y0-10:Y1+10;g.moveTo(X0,y);g.lineTo(X1,y)}g.stroke();g.globalAlpha=1}
 text(''+k,540,960,640,'#4a2531',{out:0,scale:1+pu*.18});
 const F=FR[Math.min(FR.length-1,Math.floor(t*30+.01))];F.forEach((m,i)=>small(m,COLS[i],h,i,t));
 if(!done){for(let i=14;i>0;i--){const p=hero(Math.max(0,t-i*.013));g.globalAlpha=.05*(15-i)*.7;circ(p[0],p[1],HR*(1-i*.045),'#46e1ff')}g.globalAlpha=1;glow(GL,h[0],h[1],150+pu*80,.75);circ(h[0],h[1],HR,INK);circ(h[0],h[1],HR-6,'#46e1ff');circ(h[0]-15,h[1]-18,11,'rgba(255,255,255,.85)');text('x2',h[0],h[1]+4,46,INK,{out:0})}
 if(!k){const m=F[0],p=1+.12*Math.sin(t*14);g.strokeStyle='#fff';g.lineWidth=7;g.beginPath();g.arc(m[0],m[1],44*p,0,TAU);g.stroke();text('1 BALL',m[0],m[1]+92,58,'#fff')}
 if(k&&q<.45){const p=PT[k];g.globalAlpha=1-q/.45;g.strokeStyle='#7deaff';g.lineWidth=12*(1-q/.45)+2;g.beginPath();g.arc(p[1],p[2],HR+q*500,0,TAU);g.stroke();g.globalAlpha=1}
 g.restore();
 text('HOW MANY BOUNCES',510,205,92,'#fff',{maxw:860,scale:1+.02*Math.sin(t*7)});text('TO FILL THE BOX?',510,305,92,'#ffc233',{maxw:860,scale:1+.02*Math.sin(t*7)});
 ANS.forEach((a,i)=>{const x=510+(i-1)*285,ok=done&&i==0,no=done&&i>0,z=ok?1+.1*back((t-TF)/.3)+.03*Math.sin(t*12):1+.05*Math.max(0,Math.sin(t*5-i*1.1));g.save();g.globalAlpha=no?.3:1;g.translate(x,422);g.scale(z,z);rr(-125,-50,250,100,34,ok?'#3ddc84':'#46e1ff',INK,8);g.restore();text(a,x,425,70,INK,{out:0,scale:z,a:no?.4:1})});
 if(!done){text(t<HT[1]?'EACH WALL HIT = BALLS x2':k+(k>1?' BOUNCES':' BOUNCE')+'  =  '+2**k+' BALLS',510,1462,64,t<HT[1]?'#7deaff':'#fff',{maxw:840,scale:1+pu*.12});
  if(k==NB-1&&q>.25)text('STILL HALF EMPTY',540,700,100,'#fff',{maxw:820,scale:back((q-.25)/.25)})}
 else{const u=t-TF;if(u<.3){g.fillStyle=`rgba(255,255,255,${.5*(1-u/.3)})`;g.fillRect(0,0,W,H)}
  const z=back((u-.95)/.3);if(u>.95){g.save();g.translate(540,900);g.scale(z,z);rr(-400,-235,800,470,50,'rgba(28,13,20,.93)','#ffc233',10);g.restore();text('JUST 9!',540,775,170,'#ffc233',{maxw:700,scale:z});text('1 BALL BECAME 512',540,905,68,'#fff',{maxw:700,scale:z});
   const v=cl((u-1.6)*5);if(v>0){text('25 BOUNCES WOULD MAKE',540,1000,52,'#7deaff',{maxw:700,a:v});text('OVER 33 MILLION',540,1070,70,'#7deaff',{maxw:700,a:v,scale:back((u-1.6)/.3)})}}
  text(u<.95?'9 BOUNCES  =  512 BALLS':'WHAT DID YOU GUESS?',510,1462,72,'#fff',{maxw:840,a:1,scale:1+.025*Math.sin(t*9)});confetti(t,TF+.05,540,900,110)}
}
