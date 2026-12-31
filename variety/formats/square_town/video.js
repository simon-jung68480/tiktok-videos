// SQUARE TOWN: a tiny story with shapes, told by the circle. The opening line comes back turned round at the end, so it loops.
// Change the two shapes, the three answers and the machine. Square wheels are real geometry: axle height = side/√2·sin(45°+angle).
const S=B.map(b=>b.s),DUR=TL.T+.1,GY=1190,CX=525,INK='#1d1245',R=88,BOX=212,EV=[];
const w=(i,k,d=.5)=>B[i].a[k]??S[i]+d;
const ST=.5,BD=w(2,'box')-.02,POP=w(3,'lost'),LAND=w(4,'in')+.12,JMP=LAND-.55,BD2=w(6,'except')+.02;
const HID=w(1,'hide'),LEA=w(1,'leave'),ROL=w(1,'roll');
for(let t=ST;t<S[3];t+=ST)EV.push([t,'step',0]);
EV.push([HID,'opt',0],[LEA,'opt',1],[ROL,'opt',2],[BD,'box',0],[S[3],'cut',0],[POP,'pop',0],[POP+.17,'clang',0],[JMP,'jump',0],[LAND,'land',0],[S[5],'cut',0],[BD2,'box',1]);
const MOR=[0,1,3,4].map((k,j)=>[k,S[5]+.45+j*.3]);for(const[k,t]of MOR)EV.push([t,'round',k]);
EV.sort((a,b)=>a[0]-b[0]);
const COL=['#2f7bff','#00a6a0','#7a4dff','#1fa85a','#d8408f'],HERO='#ff8a1f';
const sky=vgrad('#ffe27a','#ffb3c7');
function face(x,y,s,m='flat',lx=0,ly=0,bl=0){for(const k of[-1,1]){const ex=x+k*s*.3,ey=y-s*.12;if(bl){g.strokeStyle=INK;g.lineWidth=s*.08;g.beginPath();g.moveTo(ex-s*.16,ey);g.lineTo(ex+s*.16,ey);g.stroke();continue}circ(ex,ey,s*.21,'#fff');circ(ex+lx*s*.09,ey+ly*s*.09,s*.115,INK)}
 g.strokeStyle=INK;g.lineWidth=s*.085;g.lineCap='round';g.beginPath();const my=y+s*.36;
 if(m=='smile')g.arc(x,my-s*.1,s*.24,.2,Math.PI-.2);else if(m=='sad')g.arc(x,my+s*.2,s*.2,Math.PI+.3,-.3);else if(m=='o'){g.fillStyle=INK;g.ellipse(x,my+s*.05,s*.11,s*.15,0,0,TAU);g.fill();return}else{g.moveTo(x-s*.16,my);g.lineTo(x+s*.16,my)}g.stroke()}
// rounded body: q 0 square, 1 circle; side d
function body(x,y,d,c,q=0,rot=0,sx=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(sx,2-sx);rr(-d/2,-d/2,d,d,lerp(d*.07,d/2,q),c,INK,d*.055);g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.ellipse(-d*.24,-d*.27,d*.1,d*.055,-.7,0,TAU);g.fill();g.restore()}
// n = quarter turns done; returns centre and angle of a square tumbling to the right on the ground
const tum=(n,d)=>{const k=Math.floor(n),f=n-k,a=f*Math.PI/2,h=d/Math.SQRT2;return[k*d+d/2-Math.cos(a+Math.PI/4)*h,-Math.sin(a+Math.PI/4)*h,a]};
const stp=t=>{const k=Math.floor(t/ST),f=cl((t/ST-k-.35)/.65);return k+f*f};
function town(off,t){g.drawImage(sky,0,0);circ(850-off*.02,620,72,'#fff6c9');
 for(let i=-1;i<9;i++){const p=((i*210-off*.35)%1890+1890)%1890-300,q=RNG(((i+9)%9)+3),h=210+q()*170;rr(p,985-h,185,h+10,6,['#c98bff','#ff8fb0','#8fa6ff'][((i+9)%3)],INK,6);for(let a=0;a<2;a++)for(let b=0;b<Math.floor(h/95);b++)rr(p+28+a*78,985-h+26+b*90,50,50,4,'#fff1b8',INK,5)}
 g.fillStyle='#f3e3ff';g.fillRect(0,980,W,90);g.fillStyle=INK;g.fillRect(0,977,W,6);g.fillStyle='#5b4b8a';g.fillRect(0,1070,W,H);g.fillStyle=INK;g.fillRect(0,1067,W,7);
 g.fillStyle='#fff';for(let i=-1;i<8;i++){const p=((i*200-off)%1600+1600)%1600-250;g.fillRect(p,1262,110,16)}}
function lane(t,q=0,off=0){const d=104;for(let i=0;i<8;i++){const n=stp(t),L=d*16,a=tum(n,d),x=(((a[0]+i*d*2-off)%L)+L)%L-d*2;const y=1048+(q?-d/2:a[1]);if(x>-120&&x<W+120){body(x,y,d,COL[(i*2+1)%5],q,a[2]+(q?0:0));face(x,y,d*.5,q?'smile':'flat',cl((CX-x)/200,-1,1),.8)}}}
function box(x,y,rot=0,sq=1,eyes='flat',lx=0,bl=0){g.save();g.translate(x,y+BOX/2);g.rotate(rot);g.scale(2-sq,sq);g.translate(0,-BOX/2);const b=BOX/2;rr(-b,-b,BOX,BOX,8,'#d9a05b',INK,9);g.fillStyle='#f1cf8e';g.fillRect(-22,-b+5,44,52);rr(-76,-38,152,66,10,'#3a2210',INK,6);for(const k of[-1,1]){if(bl&&k==bl){g.strokeStyle='#fff';g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(k*36-18,-5);g.lineTo(k*36+18,-5);g.stroke()}else{circ(k*36,-5,23,'#fff');circ(k*36+lx*9,-3,12,INK)}}g.restore()}
const drop=(t,t0,yf)=>{const q=(t-t0+.28)/.28;return q<1?lerp(640,yf,q*q):yf},sqz=(t,t0)=>{const q=t-t0;return q<0?1:1-.28*Math.exp(-q*9)*Math.cos(q*30)};
function shotA(t){town(0,t);lane(t);const n=stp(t),boxd=t>=BD,look=t<BD+.5;
 [[150,0],[905,4]].forEach(([x,c],k)=>{const hop=Math.abs(Math.sin(t*6+k))*10*(boxd&&!look?1:0);body(x,GY-80-hop,160,COL[c]);face(x,GY-80-hop,80,look?'flat':'smile',look?(k?-1:1):(k?.6:-.6),look?0:-.4,(t%2.1)>1.95)});
 const mv=boxd?0:1,q=t*2.3,hx=CX+Math.sin(q)*95*mv*(t>BD-.35?cl((BD-.05-t)/.3):1),in2=t>BD-.3;
 if(!boxd){g.save();g.translate(hx,GY-R);g.rotate((hx-CX)/R);g.translate(-hx,-GY+R);body(hx,GY-R,R*2,HERO,1);g.restore();face(hx,GY-R+4,R*1.02,t<w(0,'except',1.5)?'flat':in2?'o':'sad',Math.sin(q),in2?-1:.2)}
 if(in2){const jig=t>BD+.45?Math.sin((t-BD)*17)*.05:0;g.save();g.globalAlpha=cl((t-BD+.28)/.08);box(boxd?CX+jig*200:CX,drop(t,BD,GY-BOX/2),jig,sqz(t,BD),'',boxd?Math.sin((t-BD)*7):0);g.restore()}}
const WS=150,AX=205,axh=a=>{a=((a%(Math.PI/2))+Math.PI/2)%(Math.PI/2);return WS/Math.SQRT2*Math.sin(a+Math.PI/4)};
const BV=560,BXE=335,STOP=.45,BX0=BXE-BV*STOP/2; // the bus is at BX0 when the wheel goes
const busx=t=>{const u=t-POP;return u<0?BX0+BV*u:BX0+BV*(Math.min(u,STOP)-Math.min(u,STOP)**2/(2*STOP))};
const scr=t=>{const u=Math.max(0,t-LAND-.12);return u<.6?620*u*u/1.2:620*(u-.3)};
function shotB(t){const off=scr(t),bx=busx(t)+165*ss(LAND+.1,LAND+1,t),trav=busx(t)+off,a=trav/WS*Math.PI/2;town(off,t);
 const back=[60,300,540,780,1020,1330,1660,1990,2320,2650];back.forEach((p,i)=>{const x=p-off*.8;if(x<-100||x>1200)return;const hp=t>LAND?Math.abs(Math.sin(t*9+i))*26:0;body(x,1048-52-hp,104,COL[i%5]);face(x,996-hp,52,t>LAND?'smile':t>POP?'o':'flat',cl((bx-x)/200,-1,1),.6)});
 const hr=axh(a),hf=t<POP?axh(a+.5):t<LAND?(()=>{const u=cl((t-POP)/.17);return lerp(axh(BX0/WS*Math.PI/2+.5),26,u*u)+(t>POP+.17?22*Math.abs(Math.sin((t-POP-.17)*14))*Math.exp(-(t-POP-.17)*7):0)})():lerp(26,R,back2((t-LAND)/.25));
 const ry=GY-hr,fy=GY-hf,tl=Math.atan2(fy-ry,2*AX),mx=bx,my=(ry+fy)/2;
 // hero before the jump
 const x0=850,fx=bx+AX;
 g.save();g.translate(mx,my);g.rotate(tl);rr(-335,-330,670,345,26,'#ffd21f',INK,10);g.fillStyle='#ff5d73';g.fillRect(-330,-88,660,46);
 for(let i=0;i<4;i++){const wx=-292+i*150;rr(wx,-285,132,132,8,'#bff0ff',INK,7);const front=i>=2,sh=t>LAND+.3?(front?0:Math.abs(Math.sin(a*2+i))*16):Math.sin(t*22+i)*5*(t<POP+.4?1:0);g.save();g.beginPath();g.rect(wx+4,-281,124,124);g.clip();body(wx+66,-205-sh,88,COL[(i+1)%5]);face(wx+66,-205-sh,44,t<POP?'flat':t<LAND?'o':front?'smile':'o',t<LAND&&t>POP?.8:.3,t<LAND&&t>POP?.9:0);g.restore()}
 rr(312,-70,38,34,8,'#fff6c9',INK,6);g.restore();
 // rear square wheel, front wheel, hero
 const wheel=(x,y,r)=>{g.save();g.translate(x,y);g.rotate(r);rr(-WS/2,-WS/2,WS,WS,12,'#3b3357',INK,9);rr(-28,-28,56,56,6,'#d9d3f0',INK,6);g.restore()};
 wheel(bx-AX*Math.cos(tl),ry,a);
 if(t<POP)wheel(fx,fy,a+.5);else{if(t<LAND)circ(fx,fy,20,'#d9d3f0');const u=t-POP,gx=BX0+AX+u*900,bn=u<.55?Math.sin(u/.55*Math.PI)*330:Math.abs(Math.sin((u-.55)*7))*130;if(gx<1300)wheel(gx,GY-WS*.6-bn,a+u*11);for(let i=0;i<12;i++){const q=RNG(i+4),v=200+q()*500,an=-q()*Math.PI;if(u<.5){g.globalAlpha=1-u*2;circ(BX0+AX+Math.cos(an)*v*u,GY-40+Math.sin(an)*v*u+u*u*900,9,i%2?'#fff':'#ffd21f');g.globalAlpha=1}}}
 if(t<JMP){const n=t>POP?Math.sin((t-POP)*30)*.03*Math.exp(-(t-POP)*2):0;box(x0,GY-BOX/2,n,1,'',-1)}
 else if(t<LAND){const k=(t-JMP)/(LAND-JMP),x=lerp(x0,fx,k),y=GY-R-Math.sin(k*Math.PI)*330;body(x,y,R*2,HERO,1,-k*TAU);face(x,y,R,'smile',-.8,.5)}
 else{const u=t-LAND;g.save();g.translate(fx,fy);g.rotate(off/R);body(0,0,R*2,HERO,1);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=9;for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,R*.8,i*TAU/4,i*TAU/4+.5);g.stroke()}g.restore();face(fx,fy+4,R*.95,'smile',.7,0);
  if(off>30){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=8;for(let i=0;i<6;i++){const q=RNG(i+8),y=760+q()*330,x=W-((t*1500+q()*1400)%1500);g.beginPath();g.moveTo(x,y);g.lineTo(x+90,y);g.stroke()}}
  if(u<.4){g.globalAlpha=1-u/.4;g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();g.arc(fx,fy,R+u*400,0,TAU);g.stroke();g.globalAlpha=1}}
 if(t>=JMP){const u=t-JMP,x=x0+u*420,y=GY-BOX/2-u*1150+u*u*700;if(y>-200&&u<1.5)box(x,y,u*5,1,'',0)}}
const back2=x=>back(cl(x));
function shotC(t){town(0,t);const all=t>MOR[3][1];lane(t,ss(MOR[1][1],MOR[3][1],t));const xs=[125,322,CX,728,925];
 xs.forEach((x,k)=>{if(k==2)return;const m=MOR.find(e=>e[0]==k)[1],q=eo((t-m)/.22),u=t-m,d=158,pu=u>0?1+.22*Math.exp(-u*8)*Math.sin(u*26):1,hop=u>0?Math.abs(Math.sin(u*7))*46*Math.exp(-u*1.1):0,after=t>BD2+.1;
  body(x,GY-d/2-hop,d,COL[k],q,0,pu);face(x,GY-d/2-hop,d/2,after?'o':u>0?'smile':'flat',(k<2?1:-1)*(u>0&&!after?.2:.9),u>0?0:.1);
  if(u>0&&u<.4)for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){g.save();g.globalAlpha=1-u/.4;g.translate(x+a*(75+u*260),GY-79+b*(75+u*200));g.rotate(u*12);g.fillStyle=COL[k];g.fillRect(-13,-13,26,26);g.restore()}});
 const on=t>=BD2;if(!on){const hp=Math.abs(Math.sin((t-S[5])*6))*22;body(CX,GY-R-hp,R*2,HERO,1);face(CX,GY-R-hp+4,R,'smile',Math.sin(t*4),t>BD2-.25?-1:0)}
 if(t>BD2-.28){g.globalAlpha=cl((t-BD2+.28)/.08);box(CX,drop(t,BD2,GY-BOX/2),0,sqz(t,BD2),'',on?Math.sin((t-BD2)*5)*.8:0,t>BD2+.75&&t<BD2+1.1?1:0);g.globalAlpha=1}}
const LAB=['HIDE','LEAVE','ROLL'],BC=['#7a4dff','#e0357a','#0a9a8f'];
function hud(t){const end=t>=S[6];text(end?'WHAT WOULD YOU DO?':t<S[2]?'WHAT SHOULD I DO?':t<S[5]?'WHAT SHOULD I DO?':'WHAT SHOULD I DO?',CX,300,86,'#fff',{maxw:840,oc:INK});
 const at=[HID,LEA,ROL],done=[t>=BD,false,t>=LAND];LAB.forEach((s,j)=>{const x=CX+(j-1)*285,u=t-at[j],p=1+(u>0?.2*Math.exp(-u*5):0)+(j==0&&t>=BD?.2*Math.exp(-(t-BD)*5):0)+(j==2&&t>=LAND?.25*Math.exp(-(t-LAND)*5):0)+(end?.05*Math.sin(t*8-j):.025*Math.sin(t*5+j)),lit=end||t<S[2]||done[j];
  g.save();g.translate(x,440);g.scale(p,p);g.globalAlpha=lit?1:.55;rr(-130,-60,260,120,34,BC[j],done[j]&&!end?'#ffe03a':INK,done[j]&&!end?14:9);g.globalAlpha=1;text(s,0,4,62,'#fff',{out:0,maxw:220});if(done[j]&&!end){circ(112,-56,32,'#ffe03a');g.strokeStyle=INK;g.lineWidth=10;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(97,-56);g.lineTo(109,-43);g.lineTo(128,-70);g.stroke()}g.restore()})}
function draw(t){const sh=t<S[3]?0:t<S[5]?1:2,F=[shotA,shotB,shotC],t0=[0,S[3],S[5]][sh],u=t-t0;
 let q=0;for(const[e,v]of[[BD,14],[POP,20],[LAND,16],[BD2,14]])if(t>e)q+=v*Math.exp(-(t-e)*12)*Math.sin((t-e)*70);
 g.save();g.translate(0,q);if(sh&&u<.2){F[sh-1](t0-.001);g.beginPath();const e=ss(0,.2,u)*W;g.rect(0,-50,e,H+100);g.clip();F[sh](t);g.restore();g.fillStyle='#fff';g.fillRect(e-9,0,18,H)}else{F[sh](t);g.restore()}
 hud(t);caps(t,1385)}
