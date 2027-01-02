// ONLY ON YELLOW: rhythm game in pixel art. Objects ride a belt and land on a pad on the beat; the hand slaps the table on every yellow one. The last one only SAYS yellow.
// L = landing times (the beat speeds up), SEQ = [object, colour]. Change SEQ and the palette for a new level; N = number of yellows, said by the voice.
const D=STYLE('pixel',1),S=B.map(b=>b.s),PX=365,PY=1050,GAP=275,DUR=17.2;
const [RED,TEAL,YEL,CRM,PUR]=D.c,DK='#1a1030',PAP=D.paper,LO='#2c2044',HI='#7a6f8f';
const SEQ='banana Y,apple R,duck Y,star Y,grapes P,fish T,lemon Y,duck T,cheese Y,banana R,banana Y,star P,star Y,duck Y,apple R,duck Y,duck T,duck Y,duck R,duck Y,lemon Y,banana P,banana Y,star R,cheese Y'.split(',').map(s=>s.split(' '));
const COL={Y:YEL,R:RED,T:TEAL,P:PUR},N=SEQ.filter(s=>s[1]=='Y').length,M=SEQ.length;
const L=[];for(let i=0,t=.9;i<M;i++){L.push(t);t+=i<6?.55:i<14?.44:.36}
const TR=12.72,POPD=TR+.42,CARD=S[5]-.05,EV=[...L.map((t,i)=>[t,SEQ[i][1]=='Y'?'yes':'no',i]),[TR-1.05,'enter'],[TR-.22,'rush'],[TR,'trap'],[POPD,'spring'],[CARD,'card'],[CARD+.95,'q']];
if(N!=14)throw Error('N '+N);
const beat=t=>{if(t<L[0])return(t-L[0])/.55;for(let i=1;i<M;i++)if(t<L[i])return i-1+(t-L[i-1])/(L[i]-L[i-1]);const q=t-L[M-1];return M-1+Math.min(q,.9)/.36-(q>.5?Math.min(.4,q-.5)**2/.36:0)};
const sn=v=>Math.round(v/6)*6,ell=(x,y,a,b,n=32)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*TAU)*a,y+Math.sin(i/n*TAU)*b]);
const path=p=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()};
const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(sn(x),sn(y),sn(w),sn(h))};
const uni=(P,out=CRM,lw=26)=>{g.save();g.lineJoin='round';g.lineWidth=lw;g.strokeStyle=out;for(const[p]of P){path(p);g.stroke()}for(const[p,c]of P){g.fillStyle=c;path(p);g.fill()}g.restore()};
const at=(x,y,f,sx=1,sy=sx,r=0)=>{g.save();g.translate(sn(x),sn(y));g.rotate(r);g.scale(sx,sy);f();g.restore()};
// own 5x7 pixel letters (the font of the pixel style confuses C and O, G and B, 2 and S). k = size of a cell, multiple of 6
const GL={A:'01110 10001 10001 11111 10001 10001 10001',B:'11110 10001 10001 11110 10001 10001 11110',C:'01111 10000 10000 10000 10000 10000 01111',D:'11110 10001 10001 10001 10001 10001 11110',E:'1111 1000 1000 1110 1000 1000 1111',F:'1111 1000 1000 1110 1000 1000 1000',G:'01111 10000 10000 10011 10001 10001 01111',H:'10001 10001 10001 11111 10001 10001 10001',I:'111 010 010 010 010 010 111',K:'10001 10010 10100 11000 10100 10010 10001',L:'1000 1000 1000 1000 1000 1000 1111',M:'10001 11011 10101 10101 10001 10001 10001',N:'10001 11001 11001 10101 10011 10011 10001',O:'01110 10001 10001 10001 10001 10001 01110',P:'11110 10001 10001 11110 10000 10000 10000',R:'11110 10001 10001 11110 10100 10010 10001',S:'01111 10000 10000 01110 00001 00001 11110',T:'11111 00100 00100 00100 00100 00100 00100',U:'10001 10001 10001 10001 10001 10001 01110',V:'10001 10001 10001 10001 01010 01010 00100',W:'10001 10001 10001 10101 10101 11011 10001',Y:'10001 10001 01010 00100 00100 00100 00100','!':'1 1 1 1 1 0 1','?':'01110 10001 00001 00110 00100 00000 00100','=':'0000 0000 1111 0000 1111 0000 0000',
0:'01110 10001 10011 10101 11001 10001 01110',1:'010 110 010 010 010 010 111',2:'01110 10001 00001 00110 01000 10000 11111',3:'11110 00001 00001 01110 00001 00001 11110',4:'00010 00110 01010 10010 11111 00010 00010',5:'11111 10000 11110 00001 00001 10001 01110',6:'01110 10000 10000 11110 10001 10001 01110',7:'11111 00001 00010 00100 00100 00100 00100',8:'01110 10001 10001 01110 10001 10001 01110',9:'01110 10001 10001 01111 00001 00001 01110',' ':'00 00 00 00 00 00 00'};
function px(s,x,y,k=12,c=CRM,out=DK){s=String(s).toUpperCase();const R=[...s].map(a=>GL[a].split(' '));let w=R.reduce((a,r)=>a+(r[0].length+1)*k,-k),x0=sn(x-w/2),y0=sn(y-3.5*k);for(const p of out?[1,0]:[0]){let q=x0;for(const r of R){r.forEach((l,j)=>[...l].forEach((v,i)=>{if(v=='1'){g.fillStyle=p?out:c;const o=p?12:0;g.fillRect(q+i*k-o,y0+j*k-o,k+2*o,k+2*o+(p?6:0))}}));q+=(r[0].length+1)*k}}return w}
const CAP=(TL.W||[]).flatMap(c=>{const w=c.w,T=w.map(a=>a[0]).join(' ');if(T.length<14&&!/YELLOW/.test(T))return[[w[0][1],c.end,T]];const h=Math.ceil(w.length/2);return[[w[0][1],w[h][1],w.slice(0,h).map(a=>a[0]).join(' ')],[w[h][1],c.end,w.slice(h).map(a=>a[0]).join(' ')]]});
const OBJ={
 banana(c){const p=[];for(let i=0;i<=16;i++){const a=.02+i/16*3.1;p.push([Math.cos(a)*118,Math.sin(a)*112-42])}for(let i=16;i>=0;i--){const a=.02+i/16*3.1;p.push([Math.cos(a)*96,Math.sin(a)*34-42])}const q=SH.turn(p,0,0,-.35);uni([[q,c],[SH.turn(SH.rect(-122,-74,30,40),0,0,-.35),DK]]);g.strokeStyle=DK;g.lineWidth=9;g.beginPath();SH.turn([...Array(9)].map((_,i)=>{const a=.5+i/8*2.1;return[Math.cos(a)*104,Math.sin(a)*74-42]}),0,0,-.35).forEach((z,i)=>i?g.lineTo(...z):g.moveTo(...z));g.stroke()},
 apple(c){uni([[ell(-34,14,66,78),c],[ell(34,14,66,78),c],[SH.rect(-8,-104,16,48),DK],[SH.turn(ell(40,-84,34,16),40,-84,-.5),TEAL]]);box(-66,-24,24,36,'#ffffff')},
 duck(c){uni([[ell(14,42,104,60),c],[[[70,10],[126,-28],[116,50]],c],[ell(-36,-42,56,54),c],[[[-84,-50],[-138,-30],[-132,-14],[-82,-16]],c==RED?TEAL:RED]]);box(-60,-66,24,30,DK);box(-60,-66,12,12,'#ffffff');g.strokeStyle=DK;g.lineWidth=10;g.beginPath();g.moveTo(-4,30);g.quadraticCurveTo(30,84,78,34);g.stroke()},
 star(c){uni([[SH.star(0,6,124,5,.52),c]]);box(-36,-18,18,30,DK);box(18,-18,18,30,DK);box(-18,24,36,12,DK)},
 grapes(c){const P=[];for(const[x,y]of[[-62,-30],[0,-30],[62,-30],[-32,24],[32,24],[0,78]])P.push([ell(x,y,40,40),c]);uni([...P,[SH.rect(-8,-106,16,44),TEAL],[ell(34,-84,34,16),TEAL]]);g.strokeStyle=DK;g.lineWidth=8;for(const[p]of P){path(p);g.stroke()}for(const[x,y]of[[-76,-48],[-14,-48],[48,-48]])box(x,y,12,12,'#ffffff')},
 fish(c){uni([[ell(-16,0,96,64),c],[[[62,0],[126,-62],[126,62]],c],[[[-20,-56],[20,-104],[44,-46]],c]]);box(-78,-24,24,24,DK);g.strokeStyle=DK;g.lineWidth=10;g.beginPath();g.arc(-50,4,52,-.9,.9);g.stroke()},
 lemon(c){uni([[ell(0,6,92,70),c],[[[70,-26],[124,0],[124,14],[70,38]],c],[[[-70,-26],[-116,4],[-70,38]],c],[SH.turn(ell(44,-78,42,18),44,-78,-.4),TEAL]]);box(-54,-30,36,18,'#ffffff')},
 cheese(c){uni([[[[-120,20],[60,-88],[118,-20],[118,76],[-120,76]],c]]);g.fillStyle=DK;g.fillRect(-120,16,238,8);for(const[x,y,r]of[[-56,50,16],[20,46,20],[84,56,12],[44,-32,16]]){path(ell(x,y,r,r));g.fill()}}};
const crate=(x,y)=>at(x,y,()=>{uni([[SH.rect(-212,-96,424,192),RED]],CRM,26);box(-212,-96,424,18,DK);box(-212,78,424,18,DK);for(const a of[-206,188])for(const b of[-66,48])box(a,b,18,18,CRM);px('YELLOW',0,0,12,DK,0)});
// hand on the table, coming from the right: h = height (0 on the table), c = glove colour
function hand(x,y,h,c,sh=0){const s=1+h*.16;box(x-120+h*36,y-88+h*64,420,200,DK);at(x+sh,y-h*54,()=>{const F=[[-64,-150],[-22,-176],[20,-170],[62,-136]].map(([b,a])=>[SH.rect(a,b-4,-a,36,16),c]);uni([[SH.rect(96,-58,400,124),PUR],[SH.rect(66,-74,62,156,10),TEAL],...F,[SH.rect(-66,-74,142,154,30),c],[SH.turn(SH.rect(-70,62,120,42,18),0,80,.5),c]],DK,24);g.fillStyle=DK;for(const b of[-30,12,54])g.fillRect(-120,b,84,8);box(78,-50,12,108,CRM);for(const q of[170,250])box(q,-46,24,100,DK)},s)}
const BGI=(()=>{D.bg(0);box(0,0,W,1170,PAP);for(let y=0;y<1170;y+=90)for(let x=(y/90%2)*60;x<W;x+=120)box(x,y+40,12,12,LO);
 // night window and moon, cabinets
 box(660,440,360,12,DK);for(const[x,c]of[[-96,TEAL],[684,RED]]){box(x-12,770,x<0?190:390,400,DK);box(x,782,x<0?166:366,388,c);box(x+24,806,x<0?118:318,170,DK);box(x,1000,x<0?166:366,48,CRM);for(let i=0;i<4;i++)box(x+40+i*70,1010,30,24,i%2?DK:PUR)}
 // table
 box(0,1170,W,750,PUR);box(0,1170,W,24,CRM);for(let y=1290;y<1920;y+=126){box(0,y,W,12,PAP);}const r=RNG(3);for(let i=0;i<34;i++)box(r()*W,1210+r()*690,60+r()*110,6,HI);for(const[x,y]of[[330,1194],[800,1302],[200,1428],[620,1554],[900,1680],[380,1806]])box(x,y,12,114,PAP);
 // cup and tokens
 uni([[[[60,1620],[230,1620],[206,1860],[84,1860]],RED],[SH.rect(44,1590,202,40),CRM],[SH.turn(SH.rect(150,1490,20,110),160,1590,.25),TEAL]],DK,24);box(84,1700,126,48,CRM);
 for(const[x,y,c]of[[420,1640,TEAL],[520,1720,RED],[640,1630,TEAL]]){uni([[ell(x,y,44,44),c]],DK,24);box(x-6,y-20,12,40,CRM)}
 // belt frame
 box(96,430,540,800,DK);box(114,430,504,780,LO);return layer(W,H,x=>x.drawImage(cv,0,0))})();
function draw(t){const u=D.time(t),b=beat(t),trap=t>=TR;g.drawImage(BGI,0,0);
 for(let i=0;i<9;i++){const x=30+i*128,on=(Math.floor(u*4)+i)%3==0;box(x,i%2?126:138,24,30,on?CRM:HI)}
 // blinking screens behind
 {const k=Math.floor(u*6);for(let i=0;i<5;i++)box(726+((i*97+k*18)%270),830+(i*53%120),24,18,[TEAL,CRM,PUR][i%3]);for(let i=0;i<3;i++)box(0,826+((i*47+k*12)%130),40+i*12,12,[RED,CRM,PUR][i])}
 // belt, pad, objects
 g.save();g.beginPath();g.rect(114,430,504,780);g.clip();const off=((b*GAP)%(GAP/2)+GAP)%(GAP/2);for(let y=430-GAP/2+off;y<1240;y+=GAP/2){box(114,y,504,12,PAP);box(150,y+60,36,12,PAP);box(546,y+60,36,12,PAP)}
 const li=L.findLastIndex(x=>t>=x),lq=li>=0?t-L[li]:9,hit=li>=0&&SEQ[li][1]=='Y'&&lq<.2&&!trap;
 const pc=trap&&t<CARD?RED:hit?YEL:CRM;{const k=hit?12:0;g.strokeStyle=pc;g.lineWidth=18;g.strokeRect(sn(PX-180-k),sn(PY-160-k),360+2*k,320+2*k);}
 for(let i=0;i<M;i++){const y=PY+(b-i)*GAP,[n,c]=SEQ[i];if(y<270||y>1400)continue;const q=t-L[i];if(c=='Y'&&q>=0){if(q<.09)at(PX,PY,()=>OBJ[n](COL[c]),1.25,.72);continue}const near=Math.max(0,1-Math.abs(b-i)*3);at(PX,y,()=>OBJ[n](COL[c]),1+near*.08,1+near*.08,c=='Y'?Math.sin(u*9+i)*.1:0)}
 g.restore();
 for(let i=Math.max(0,li-1);i<=li;i++){const q=t-L[i];if(SEQ[i][1]=='Y'&&q<.45){const r=RNG(i+5);for(let k=0;k<12;k++){const a=k/12*TAU+r(),v=380+r()*420,s=sn(36*(1-q/.45))+6;box(PX+Math.cos(a)*v*q*(1-q*.5)*1.3,PY+Math.sin(a)*v*q*1.2+q*q*600,s,s,k%3?YEL:'#ffffff')}}}
 // the trap
 if(t>TR-1.05){const e=TR-t,y=e>.22?lerp(330,660,eo((1.05-e)/.3))+(e<.75?Math.sin(u*40)*6:0):PY-lerp(0,390,cl(e/.22)**.7);
  if(t>POPD-.02){const k=back((t-POPD)/.35),yy=PY-110-k*215;for(let i=0;i<5;i++)box(PX-54+(i%2)*24,PY-120-i*k*30,84,12,CRM);at(PX+Math.sin(u*9)*12,yy,()=>OBJ.duck(TEAL),1.05,1.05,Math.sin(u*14)*.1)}
  g.save();if(!trap){g.beginPath();g.rect(0,440,W,H);g.clip()}crate(PX,trap&&t-TR<.1?PY+12:y);g.restore()}
 // hopper on top of the belt
 box(84,418,564,60,DK);box(96,424,540,42,TEAL);for(let i=0;i<9;i++)box(108+i*60,436,30,18,DK);
 // score sign
 box(672,466,300,276,DK);box(684,478,276,252,trap?RED:CRM);box(702,496,240,216,DK);const left=M-1-li;
 if(!trap){px('TRAP IN',822,536,6,CRM,0);px(li<M-1?left:1,822,640,18,left<6?RED:TEAL,0)}else{px('GOT',822,558,12,CRM,0);px('YOU!',822,658,12,RED,0)}
 // hand: lifts before every yellow, slaps on it
 {let h=.35+.1*Math.sin(u*6);for(let i=0;i<M;i++)if(SEQ[i][1]=='Y'){const q=t-L[i],d=i?L[i]-L[i-1]:.5;if(q<0&&q>-d*.75)h=q<-.07?Math.max(h,lerp(1,.35,cl((-q-.07)/(d*.5)))):cl(-q/.07);if(q>=0&&q<.15)h=0;else if(q>=.15&&q<.3)h=Math.min(h,(q-.15)/.15*.4)}
  if(t>TR-.5)h=t<TR-.07?1:t<TR?(TR-t)/.07:0;const red=trap&&t>TR+.12,hx=812,hy=1236;if(red&&t>TR+.9)h=.35;
  const sl=[...L.filter((_,i)=>SEQ[i][1]=='Y'),TR].map(a=>t-a).filter(a=>a>=0&&a<.2)[0];
  hand(hx,hy,h,red?RED:'#ffffff',red&&t<TR+.9?Math.sin(t*70)*9:0);
  if(sl!=null)for(let k=0;k<7;k++){const a=Math.PI*(.62+k*.13),r=200+sl*500;if(k!=3)box(hx-40+Math.cos(a)*r*1.05,hy+Math.sin(a)*r*.72,sl<.1?36:18,sl<.1?36:18,CRM)}}
 // title
 if(t<CARD){px('Tap the table',525,232);px('only on yellow',525,350,12,YEL)}
 else{px('14 taps',525,232,t<CARD+.1?18:12,YEL);px('= perfect',525,350)}
 if(t>CARD+.95)px('And you?',525,1410,Math.floor(u*3)%2?18:12);else{const c=CAP.find(c=>t>=c[0]-.04&&t<c[1]-.04);if(c)px(c[2],525,1410,12,c[2]=='YELLOW'?YEL:CRM)}
 D.post(t)}
