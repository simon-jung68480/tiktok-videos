// SIMULATION: a ball must break out of rotating rings before the clock ends. No voice. Change SEED0, colours, ring count, gap, gravity, question.
const N=8,CX=W/2,CY=815,RB=26,GAP=.62,R0=130,DR=41,SEED0=1,LIMIT=15;
const rad=i=>R0+i*DR,sp=i=>(i%2?-1:1)*(1.5-.1*i),ang0=i=>i*2.1;
function sim(seed,rec){const r=RNG(seed);let x=0,y=-20,a=r()*TAU,vx=Math.cos(a)*620,vy=Math.sin(a)*620,k=0,t=0;const dt=1/480,ev=[],P=[],br=[];
 while(t<LIMIT+2.6){vy+=900*dt;x+=vx*dt;y+=vy*dt;t+=dt;if(k<N){const d=Math.hypot(x,y),R=rad(k);if(d+RB>R-7){const th=Math.atan2(y,x),c=ang0(k)+sp(k)*t;let q=(th-c)%TAU;if(q>Math.PI)q-=TAU;if(q<-Math.PI)q+=TAU;if(Math.abs(q)<GAP/2+.04*0){br.push(t);ev.push([t,'break',k]);k++}else{const nx=x/d,ny=y/d,vn=vx*nx+vy*ny;if(vn>0){vx-=2*vn*nx;vy-=2*vn*ny;const s=Math.hypot(vx,vy),w=Math.min(1050,Math.max(720,s))/s;const j=(r()-.5)*.25,cs=Math.cos(j),sn=Math.sin(j);[vx,vy]=[(vx*cs-vy*sn)*w,(vx*sn+vy*cs)*w];ev.push([t,'hit',k]);}const o=R-7-RB-.5;x=nx*o;y=ny*o}}}if(rec)P.push([x,y])}
 return{ev,P,br}}
let best=0;for(let s=SEED0;s<SEED0+6000;s++){const b=sim(s).br;if(b.length<N)continue;let mg=b[0];for(let i=1;i<N;i++)mg=Math.max(mg,b[i]-b[i-1]);if(b[N-1]>LIMIT-.95&&b[N-1]<LIMIT-.12&&mg<4.2&&b[0]<2){best=s;break}}
const S=sim(best,true),END=S.br[N-1],DUR=END+1.9,EV=S.ev.filter(e=>e[0]<DUR);
const bg=vgrad('#120a2e','#05030f'),G=[...Array(12)].map((_,i)=>glowDot(hsl(i*30,95,60,.7)));
const pos=t=>S.P[Math.min(S.P.length-1,Math.floor(t*480))]||[0,-20];
function draw(t){g.drawImage(bg,0,0);const hits=S.ev.filter(e=>e[1]=='hit'&&e[0]<=t),nb=hits.length,lb=S.br.filter(b=>b<=t),k=lb.length,last=hits[nb-1],pu=last?Math.exp(-(t-last[0])*12):0,sh=k?Math.exp(-(t-lb[k-1])*9)*16:0;
 g.save();g.translate(CX+Math.sin(t*90)*sh,CY+Math.cos(t*77)*sh);
 for(let i=0;i<N;i++){const h=(i*38+t*30)%360,c=ang0(i)+sp(i)*t,R=rad(i);if(i>=k){g.lineCap='round';g.lineWidth=14+(i==k?pu*10:0);g.strokeStyle=hsl(h,95,i==k?62+pu*25:52,i==k?1:.75);g.beginPath();g.arc(0,0,R,c+GAP/2+.03,c-GAP/2-.03+TAU);g.stroke()}else{const q=t-S.br[i];if(q<.7){const r=RNG(i+5);for(let j=0;j<46;j++){const a=j/46*TAU+r()*.1,v=200+r()*500;g.globalAlpha=1-q/.7;circ(Math.cos(a)*(R+v*q),Math.sin(a)*(R+v*q)+q*q*500,9*(1-q),hsl(h,95,65))}g.globalAlpha=1}}}
 for(let i=22;i>0;i--){const p=pos(Math.max(0,t-i*.014));g.globalAlpha=(1-i/23)*.55;circ(p[0],p[1],RB*(1-i/26),hsl((t*120-i*7)%360,95,62))}g.globalAlpha=1;
 const p=pos(t);g.restore();glow(G[Math.floor(t*4)%12],CX+p[0],CY+p[1],110+pu*60,.8);circ(CX+p[0],CY+p[1],RB+pu*5,'#fff');
 const left=Math.max(0,LIMIT-t),won=t>END;
 text('CAN IT ESCAPE',W/2,210,96,'#fff',{scale:.9+.1*back(t/.3)});text('IN 15 SECONDS?',W/2,312,96,'#ffe03a',{scale:.9+.1*back(t/.3)});
 if(!won){const u=left<5?1+.12*Math.exp(-((LIMIT-t)%1<.001?0:(1-((LIMIT-t)%1)))*6):1;text(left.toFixed(2),W/2,1350,140,left<5?'#ff3355':'#fff',{scale:u})}
 else{text('ESCAPED!',W/2,790,190,'#ffe03a',{maxw:820,scale:back((t-END)/.35)});text((LIMIT-END).toFixed(2)+' s left',W/2,940,84,'#fff',{a:cl((t-END-.2)*5)});confetti(t,END,W/2,860,120)}
 pill('BOUNCES '+nb,W/2,1475,50,'#6ff0ff')}
