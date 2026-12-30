// BODY RECAP: five yearly totals of an average adult, one bright scene each, with a mystery counter running from the first frame and explained at the end.
// Change FACTS, titles and colours. The counter is real: Earth's mean orbital speed, 29.78 km/s x time since the first frame.
const DUR=TL.T+.4,KM=t=>Math.floor(29.78*t),S=B.map(b=>b.s),BP=.6,EV=[];
for(let t=0;t<S[3];t+=BP)EV.push([t+.02,'beat',t<S[2]?1:.6]);
for(const i of [2,3,4,5,6])EV.push([S[i],'cut',i]);
const R1=B[1].a['36'],END=B[6].a.started+.35;EV.push([R1,'ding',0],[END,'win',0]);
const BL=[0,.38,.76,1.14,1.52].map(d=>S[3]+.25+d);for(const b of BL)EV.push([b,'blink',0]);EV.push([S[4]+.1,'in',0],[S[4]+1.05,'out',0]);
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,',');
const beat=t=>{const q=(t%BP)/BP;return Math.exp(-q*7)+.55*Math.exp(-Math.pow((q-.3)*14,2))};
const rays=(c1,c2,t,cy=780)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.fillStyle=c2;for(let i=0;i<14;i++){const a=i/14*TAU+t*.18;g.beginPath();g.moveTo(W/2,cy);g.lineTo(W/2+Math.cos(a)*1700,cy+Math.sin(a)*1700);g.lineTo(W/2+Math.cos(a+.22)*1700,cy+Math.sin(a+.22)*1700);g.fill()}};
const INK='#2a0d2e';
const heart=(x,y,s,c='#ff2f5e',face=1,t=0)=>{g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,95);g.bezierCurveTo(-150,0,-120,-105,-55,-105);g.bezierCurveTo(-20,-105,0,-80,0,-60);g.bezierCurveTo(0,-80,20,-105,55,-105);g.bezierCurveTo(120,-105,150,0,0,95);g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=9;g.lineJoin='round';g.stroke();g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-58,-68,20,12,-.6,0,TAU);g.fill();
 if(face){for(const k of [-1,1]){circ(k*30,-22,13,INK);circ(k*30+4,-27,5,'#fff')}g.strokeStyle=INK;g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(0,2,18,.2,Math.PI-.2);g.stroke()}g.restore()};
const big=(s,sub,p,c='#fff')=>{text(s,W/2-15,1090,170,c,{maxw:860,scale:.7+.3*back(p),oc:INK});if(sub)text(sub,W/2-15,1215,50,'#fff',{maxw:820,oc:INK,a:cl(p*2)})};
const NOTE='average adult, rounded';
const PO=[540,560],U=[9.9,4.6],V=[-9.9,4.6],iso=(a,b,z=0)=>[PO[0]-15+(a*U[0]+b*V[0])-124,PO[1]+a*U[1]+b*V[1]+z],poly=(p,c)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();if(c){g.fillStyle=c;g.fill()}};
function scene(i,t){const u=t-S[i],b=beat(t);
 if(i<=1){rays('#ff8a5c','#ff9d6e',t);const r=t>=R1,q=cl((t-R1)/.5);
  for(let j=0;j<3;j++){const w=((t/BP+j/3*0)%1+j)/3;g.globalAlpha=(1-w)*.6;g.strokeStyle='#fff';g.lineWidth=14*(1-w);g.beginPath();g.arc(W/2-15,740,200+w*330,0,TAU);g.stroke()}g.globalAlpha=1;
  heart(W/2-15,745,2.05+.32*b);
  text('HOW MANY HEARTBEATS',W/2-15,345,86,'#fff',{maxw:860,oc:INK});text('DID YOU HAVE IN 2026?',W/2-15,443,92,'#ffe03a',{maxw:860,oc:INK});
  if(!r)['3.6M','36M','360M'].forEach((s,j)=>{const x=230+j*295,y=1150+Math.sin(t*7+j)*8;rr(x-128,y-68,256,136,40,['#6a4cff','#00a88f','#e0357a'][j],INK,9);text(s,x,y+4,76,'#fff',{out:0,maxw:220})});
  else big('36,000,000',NOTE,q*1.2,'#ffe03a')}
 if(i==2){rays('#19b8b0','#27c6bd',t);const f=ss(.1,B[2].a.pool-S[2]+.1,u),D=88;
  text('ENOUGH BLOOD TO FILL',W/2-15,330,76,'#fff',{maxw:860,oc:INK});
  // pool: deck, cavity, liquid
  poly([iso(-4,-4),iso(54,-4),iso(54,29),iso(-4,29)],'#ffe9c4');poly([iso(0,0),iso(50,0),iso(50,25),iso(0,25)],'#0c7f9c');
  g.save();poly([iso(0,0),iso(50,0),iso(50,25),iso(0,25)]);g.clip();
  poly([iso(0,0),iso(50,0),iso(50,0,D),iso(0,0,D)],'#bfeffa');poly([iso(0,0),iso(0,25),iso(0,25,D),iso(0,0,D)],'#96dcec');
  g.strokeStyle='rgba(20,110,140,.35)';g.lineWidth=3;for(let a=2.5;a<50;a+=2.5){g.beginPath();g.moveTo(...iso(a,0));g.lineTo(...iso(a,0,D));g.stroke()}for(let a=2.5;a<25;a+=2.5){g.beginPath();g.moveTo(...iso(0,a));g.lineTo(...iso(0,a,D));g.stroke()}
  poly([iso(0,0,D),iso(50,0,D),iso(50,25,D),iso(0,25,D)],'#5cc3da');
  if(f>0){const z=D*(1-f)+6;poly([iso(0,0,z),iso(50,0,z),iso(50,25,z),iso(0,25,z)],'#ff3b62');for(let k=1;k<8;k++){g.setLineDash([16,10]);g.lineDashOffset=-t*20;g.strokeStyle=k%2?'rgba(255,255,255,.75)':'rgba(255,214,90,.85)';g.lineWidth=5;g.beginPath();g.moveTo(...iso(0,k*3.125,z+Math.sin(t*6+k)*3));g.lineTo(...iso(50,k*3.125,z+Math.sin(t*6+k+1)*3));g.stroke()}g.setLineDash([]);const c=iso(25,12.5,z);for(let k=0;k<3;k++){const w=(t*1.6+k/3)%1;g.globalAlpha=1-w;g.strokeStyle='#ffc2cf';g.lineWidth=6;g.beginPath();g.ellipse(c[0],c[1],40+w*170,18+w*78,0,0,TAU);g.stroke()}g.globalAlpha=1}
  g.restore();g.lineWidth=9;g.strokeStyle='#fff';poly([iso(0,0),iso(50,0),iso(50,25),iso(0,25)]);g.stroke();
  const c=iso(25,12.5,D*(1-f)+6);g.strokeStyle='#ff3b62';g.lineCap='round';g.lineWidth=34+14*b;g.beginPath();g.moveTo(c[0],520);g.lineTo(c[0],c[1]);g.stroke();g.strokeStyle='#ff8aa3';g.lineWidth=9;g.setLineDash([26,30]);g.lineDashOffset=-t*900;g.beginPath();g.moveTo(c[0]-8,520);g.lineTo(c[0]-8,c[1]);g.stroke();g.setLineDash([]);
  heart(c[0],490,.95+.2*b);
  for(const [a,d,h] of [[-2,10,'#ff9d2e'],[12,27,'#6a4cff'],[40,27,'#ff9d2e'],[52,8,'#e0357a']]){const p=iso(a,d);rr(p[0]-7,p[1]-24,14,24,7,h);circ(p[0],p[1]-31,8,'#8a5a3c')}
  big('A 50 m POOL','2.5 million liters',u/.35,'#ffe03a')}
 if(i==3){rays('#ffc928','#ffd34f',t);const op=Math.min(1,...BL.map(k=>Math.abs(t-k-.07)/.085)),lx=Math.sin(t*3)*30;
  text('BLINKS IN 2026',W/2-15,345,92,'#fff',{maxw:860,oc:INK});
  for(const k of [-1,1]){const x=W/2-15+k*205,y=720;g.save();g.beginPath();g.ellipse(x,y,180,Math.max(8,215*op),0,0,TAU);g.fillStyle='#fff';g.fill();g.clip();circ(x+lx,y-30,102,k<0?'#2f8bff':'#2f8bff');circ(x+lx,y-30,56,INK);circ(x+lx+32,y-66,24,'#fff');g.restore();g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.ellipse(x,y,180,Math.max(8,215*op),0,0,TAU);g.stroke();g.lineCap='round';for(let j=-2;j<=2;j++){const a=-Math.PI/2+j*.36,h=Math.max(8,215*op),d=op>.35?1:-1;g.beginPath();g.moveTo(x+Math.cos(a)*180,y+Math.sin(a)*h*d);g.lineTo(x+Math.cos(a)*225,y+(Math.sin(a)*h-46)*d);g.stroke()}}
  big(fmt(5e6*eo(u/1.2)),NOTE,u/.35)}
 if(i==4){rays('#5b7bff','#6b89ff',t);const f=u<1.05?ss(.05,1,u):1-ss(1.05,1.9,u),s=.88+.24*f;text('BREATHS IN 2026',W/2-15,345,92,'#fff',{maxw:860,oc:INK});
  const X=W/2-15,Y=720;for(let j=0;j<26;j++){const q=RNG(j+3),a=(q()-.5)*1.5,w=(q()+u*1.1)%1,d=u<1.05?1-w:w;g.globalAlpha=.85*Math.sin(Math.PI*w);circ(X+Math.sin(a)*d*330,Y-250-Math.cos(a)*d*110,7+q()*9,'#fff')}g.globalAlpha=1;
  g.lineCap='round';g.lineJoin='round';const tr=()=>{g.beginPath();g.moveTo(X,Y-240);g.lineTo(X,Y-70);g.moveTo(X,Y-70);g.lineTo(X-95,Y-5);g.moveTo(X,Y-70);g.lineTo(X+95,Y-5);g.stroke()};
  for(const k of [-1,1]){g.save();g.translate(X+k*30,Y+20);g.scale(k*s,s);g.beginPath();g.moveTo(25,-120);g.bezierCurveTo(70,-230,170,-190,215,-60);g.bezierCurveTo(270,90,280,220,215,232);g.bezierCurveTo(150,240,90,190,40,150);g.bezierCurveTo(10,110,30,30,25,-120);g.fillStyle='#ff86a8';g.strokeStyle=INK;g.lineWidth=14;g.stroke();g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.ellipse(165,-90,20,46,-.5,0,TAU);g.fill();g.restore()}
  g.strokeStyle=INK;g.lineWidth=62;tr();g.strokeStyle='#ffd3de';g.lineWidth=36;tr();
  for(const k of [-1,1]){circ(X+k*150,Y+70,17,INK);circ(X+k*150+5,Y+63,6,'#fff')}
  big('6,000,000+',NOTE,u/.35)}
 if(i>=5){const v=t-S[5];g.fillStyle='#160b3d';g.fillRect(0,0,W,H);const sp=i==5?1:1;for(let j=0;j<120;j++){const q=RNG(j+50),y=q()*H,d=.3+q()*1.4,x=((q()*W*1.3-v*520*d)%(W*1.3)+W*1.3)%(W*1.3)-100;g.globalAlpha=.35+.5*q();g.fillStyle='#fff';g.fillRect(x,y,i==5?5:26*d,3+d*2)}g.globalAlpha=1;
  if(i==6){const w=t-S[6],e=eo(w/.5),cx=W/2-15,cy=1010;glow(SG,cx,cy,330,1);circ(cx,cy,105,'#ffc62e');circ(cx,cy,92,'#ffdf6b');
   g.save();g.translate(cx,cy);g.scale(1,.42);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=5;g.setLineDash([14,16]);g.beginPath();g.arc(0,0,400,0,TAU);g.stroke();g.setLineDash([]);g.restore();
   const a0=-2.6+w*1.15;for(let j=50;j>0;j--){const a=a0-j*.022;g.globalAlpha=(1-j/51)*.8;circ(cx+Math.cos(a)*400,cy+Math.sin(a)*168,20*(1-j/60),'#7fe3ff')}g.globalAlpha=1;
   const x=cx+Math.cos(a0)*400,y=cy+Math.sin(a0)*168,R=48+14*Math.sin(a0);
   if(Math.sin(a0)<0&&Math.abs(x-cx)<150){/* passes behind the sun */}g.save();if(Math.sin(a0)<0){g.beginPath();g.rect(0,0,W,H);g.arc(cx,cy,105,0,TAU,true);g.clip()}
   circ(x,y,R,'#1c6fe0');g.save();g.beginPath();g.arc(x,y,R,0,TAU);g.clip();for(const c of [[-.4,-.3,.42],[.35,.2,.4],[-.1,.7,.3],[.5,-.6,.25]])circ(x+c[0]*R,y+c[1]*R,c[2]*R,'#3fbf62');g.restore();g.restore();
   text('YOU',x,y-R-34,46,'#fff',{oc:INK})}}
}
const SG=glowDot('rgba(255,170,40,.9)');
function counter(t){const i5=S[5],q=ss(i5,i5+.3,t),q6=ss(S[6],S[6]+.35,t);
 const y=lerp(lerp(212,760,q),545,q6),s=lerp(1,2.5,q)*(t<i5?1:1+.05*Math.sin((t-i5)*14)*(1-q6)*q)*lerp(1,.92,q6),x=W/2-15;
 g.save();g.translate(x,y);g.scale(s,s);rr(-165,-46,330,92,30,'#160b3d',q>.5?'#ffe03a':'#fff',6);g.restore();
 text(KM(t)+' km',x,y+3,58*s,'#ffe03a',{out:0,maxw:300*s});
 if(t<i5)text('?',x+215,y,74,'#fff',{oc:INK,rot:Math.sin(t*6)*.2,scale:1+.12*Math.sin(t*9)});
 if(q>0&&q6<1)text('WHAT IS THIS?',x,y-230,92,'#fff',{a:q*(1-q6),maxw:820});
 if(q6>0){text('YOUR TRIP',x,250,92,'#fff',{a:q6,maxw:820});text('AROUND THE SUN',x,350,84,'#ffe03a',{a:q6,maxw:820});
  if(t<END)text('30 km every second',x,700,50,'#fff',{a:q6})}
 if(t>=END){const e=(t-END)/.35;text('ALL OF 2026:',x,1300,64,'#fff',{a:cl(e*2)});text('940,000,000 km',x,1395,112,'#ffe03a',{maxw:860,scale:.7+.3*back(e)})}}
function draw(t){let i=0;while(i<6&&t>=S[i+1])i++;const u=t-S[i],w=.24;
 if(i>=2&&i<=5&&u<w){scene(i-1,t);g.save();g.beginPath();g.arc(W/2-15,780,1250*ss(0,w,u),0,TAU);g.clip();scene(i,t);g.restore()}else scene(i,t);
 counter(t);if(t<END)caps(t,1385)}
