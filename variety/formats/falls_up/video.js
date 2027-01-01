// FALLS UP: tiny story in cut paper. A triangle falls up in a world where everything falls down; three answers, then a long climb to an upside-down town.
// Times come from words in the voice. Static scenery is drawn once (shot), characters move on top. World y grows down; ground at GY, ceiling at CEIL.
const D=STYLE('paper',0),S=B.map(b=>b.s),w=(i,k)=>B[i].a[k],GY=1060,CEIL=-2400,DUR=17.6;
const RED=D.c[0],TEAL=D.c[1],YEL=D.c[2],CRM=D.c[3],PUR=D.c[4],INK=D.ink,GRN='#8a9f57',GRN2='#6f8745',BRN='#8a5a3b';
const SLIP=w(0,'me'),TAUT=w(2,'took')-.12,SNAP=w(2,'house')+.62,THUD=SNAP+.3,CUTC=S[3]-.12,HATL=CUTC+.24,TIP=w(3,'fell'),HATS=w(3,'off')+.28,CUTD=S[4]-.05,F1=w(4,'let'),GO=w(4,'go')+.06,ARR=S[5]+.02,UPF=w(5,'falls'),EXC=w(5,'except')+.05,HER=w(5,'her'),CATCH=HER+.36,CUTF=S[6]-.05,ENDQ=w(6,'float')+.5;
const EV=[[.1,'bonk'],[w(0,'down')+.02,'crash'],[SLIP,'slip'],[w(1,'rope'),'opt',0],[w(1,'hat'),'opt',1],[w(1,'let'),'opt',2],[S[2]-.05,'cut'],[TAUT,'creak'],[SNAP,'snap'],[THUD,'thud'],[THUD+.02,'no',0],[CUTC,'cut'],[HATL,'thud'],[TIP,'creak2'],[HATS,'clang'],[HATS+.03,'no',1],[CUTD,'cut'],[F1,'slip'],[GO,'go'],[ARR,'bonk2'],[UPF+.45,'bonk'],[HER,'slip'],[CATCH,'catch'],[CUTF,'cut'],[CUTF+.1,'float'],[ENDQ,'q']];
const shot=f=>{g.clearRect(0,0,W,H);f();return layer(W,H,x=>x.drawImage(cv,0,0))};
const at=(x,y,r,s,f,sy=s)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,sy);f();g.restore()};
const ell=(x,y,a,b,n=36)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*TAU)*a,y+Math.sin(i/n*TAU)*b]);
const limb=(a,b,wd,c,sd=1)=>{const k=Math.atan2(b[1]-a[1],b[0]-a[0]),X=Math.sin(k)*wd/2,Y=-Math.cos(k)*wd/2,P=[];for(let i=0;i<=4;i++)P.push([lerp(a[0],b[0],i/4)+X,lerp(a[1],b[1],i/4)+Y]);for(let i=4;i>=0;i--)P.push([lerp(a[0],b[0],i/4)-X,lerp(a[1],b[1],i/4)-Y]);D.fill(P,c,{seed:sd})};
const band=(y,c,sd,amp=40,h=2200)=>{const P=[];for(let x=-40;x<=W+40;x+=26)P.push([x,y+Math.sin(x*.006+sd*2.1)*amp+Math.sin(x*.017+sd)*amp*.3]);P.push([W+40,y+h],[-40,y+h]);D.fill(P,c,{seed:sd})};
const house=(x,y,wd,h,c,rf,sd,lit=0,who=0)=>{D.fill(SH.rect(x+wd*.2,y-h-wd*.42,wd*.14,wd*.3),BRN,{seed:sd+5});D.fill(SH.rect(x-wd/2,y-h,wd,h),c,{seed:sd});D.fill([[x-wd*.64,y-h+8],[x-wd*.3,y-h-wd*.24],[x,y-h-wd*.5],[x+wd*.3,y-h-wd*.24],[x+wd*.64,y-h+8]],rf,{seed:sd+1});
 const q=wd*.22;D.fill(SH.rect(x-wd*.34,y-h*.76,q,q),lit?YEL:'#cfe3df',{seed:sd+2});D.fill(SH.rect(x+wd*.12,y-h*.76,q,q),lit?YEL:'#cfe3df',{seed:sd+3});D.fill(SH.rect(x-wd*.11,y-h*.42,wd*.22,h*.42),INK,{seed:sd+4});circ(x+wd*.06,y-h*.2,wd*.016,YEL)};
const tree=(x,y,h,c,sd,ap=1)=>{D.fill([[x-h*.05,y-h*.55],[x+h*.05,y-h*.55],[x+h*.075,y+6],[x-h*.075,y+6]],BRN,{seed:sd});for(const[a,b,r]of[[-.2,-.55,.19],[.2,-.56,.18],[0,-.76,.24]])D.fill(SH.circle(x+a*h,y+b*h,r*h),c,{seed:sd+r*50|0});if(ap)for(const[a,b]of[[-.16,-.5],[.1,-.66],[.24,-.5],[-.06,-.84]])apple(x+a*h,y+b*h,h*.045)};
const apple=(x,y,r)=>{D.fill(SH.circle(x,y,r,18),RED,{seed:3});D.stroke([[x,y-r*.8],[x+r*.3,y-r*1.6]],Math.max(4,r*.25),INK)};
const fence=(x,y,n,sd=1)=>{D.fill(SH.rect(x-30,y-88,n*62+20,20),'#fff6e0',{seed:sd});for(let i=0;i<n;i++)D.fill([[x+i*62-17,y+4],[x+i*62-17,y-112],[x+i*62,y-136],[x+i*62+17,y-112],[x+i*62+17,y+4]],'#fff6e0',{seed:sd+i+1})};
const hat=(x,y,s,r=0)=>at(x,y,r,s,()=>{D.fill(SH.rect(-78,-170,156,160),INK,{seed:4});D.fill(SH.rect(-78,-62,156,36),YEL,{seed:5});D.fill(SH.rect(-128,-24,256,30),INK,{seed:6});g.fillStyle=CRM;g.font='38px Fpaper';g.textAlign='center';g.textBaseline='middle';g.fillText('1 TON',0,-112)});
const pot=(x,y,r)=>at(x,y,r,1,()=>{D.fill(SH.circle(0,-46,26),YEL,{seed:7});D.fill(SH.circle(0,-46,9,12),RED,{flat:true});D.stroke([[0,-24],[0,0]],8,GRN2);D.fill([[-32,-6],[32,-6],[22,42],[-22,42]],'#c96f3e',{seed:8})});
const sheep=(x,y,s,u,o={})=>at(x,y,0,s,()=>{const b=Math.sin(u*4+x)*3;for(const k of[-42,-18,22,46])D.fill(SH.rect(k-7,-38,14,40),INK,{seed:k+60,flat:true});const P=[];for(let i=0;i<60;i++){const a=i/60*TAU,r=1+.09*Math.abs(Math.sin(a*4.5));P.push([Math.cos(a)*82*r,-78+b+Math.sin(a)*52*r])}D.fill(P,CRM,{seed:11});
 const hx=-74+(o.dx||0),hy=-112+b+(o.dy||0);D.fill(ell(hx,hy,36,42),INK,{seed:12});for(const k of[-1,1])D.fill(ell(hx+k*40,hy-14,18,9,14),INK,{seed:13+k,flat:true});if(!o.hat)D.fill(ell(hx,hy-38,30,18),CRM,{seed:15});
 for(const k of[-1,1]){circ(hx+k*14,hy-4,11,'#fff');circ(hx+k*14+(o.lx||0)*4,hy-4+(o.ly||0)*5,5.5,INK)}if(o.hat)hat(hx,hy-26,.62,-.08);if(o.o)D.fill(ell(hx,hy+20,7,9,12),'#fff',{flat:true})});
// the two triangles. o: up (1 hero, -1 friend), rot, hands [[x,y],[x,y]] in the same space as x,y, m mouth, lx ly look, bl blink, k leg swing, sq squash
function tri(x,y,s,c,u,o={}){const up=o.up||1,r=o.rot||0,R=(a,b)=>[x+(a*Math.cos(r)-b*Math.sin(r))*s,y+(a*Math.sin(r)+b*Math.cos(r))*s],sh=up>0?[.56,.2]:[.56,-.2];
 const lg=u*9*(o.k??1);for(const k of[-1,1]){const a=R(k*.34,up>0?.6:.62),f=R(k*.36+Math.sin(lg+k)*.16,up>0?1.12:1.16);if(!o.nolegs){limb(a,f,s*.13,INK,k+3);D.fill(ell(f[0]+k*s*.07,f[1],s*.16,s*.09,16),INK,{seed:k+8,flat:true})}}
 const hs=o.hands||[R(-1.15,-.1+Math.sin(u*11)*.25),R(1.15,-.1+Math.cos(u*11)*.25)];
 at(x,y,r,s,()=>{},s);at(x,y,r,1,()=>{const q=o.sq||1,P=[],C=up>0?[[0,-1.05],[1.02,.7],[-1.02,.7]]:[[0,1.05],[-1.02,-.7],[1.02,-.7]];for(let i=0;i<3;i++){const a=C[i],b=C[(i+1)%3],p=C[(i+2)%3],n=7;const A=(k,z)=>[lerp(a[0],z[0],k),lerp(a[1],z[1],k)];P.push(A(.1,p),A(.03,a[0]>9?p:[0,0]),A(.1,b));for(let j=1;j<n;j++)P.push(A(.1+.8*j/n,b))}D.fill(P.map(([a,b])=>[a*s*(2-q),b*s*q]),c,{seed:up>0?21:22});
  const ey=up>0?.12:-.2;for(const k of[-1,1]){const ex=k*.27*s,e=ey*s;if(o.bl){D.stroke([[ex-s*.13,e],[ex,e+s*.05],[ex+s*.13,e]],s*.07)}else{circ(ex,e,s*.2,'#fff');circ(ex+(o.lx||0)*s*.08,e+(o.ly||0)*s*.08,s*.1,INK)}}
  g.strokeStyle=g.fillStyle=INK;g.lineWidth=s*.075;g.lineCap='round';g.beginPath();const my=(up>0?.45:.12)*s;if(o.m=='o'){g.ellipse(0,my,s*.1,s*.13,0,0,TAU);g.fill()}else if(o.m=='sad'){g.arc(0,my+s*.14,s*.16,Math.PI+.4,-.4);g.stroke()}else{g.arc(0,my-s*.1,s*.19,.3,Math.PI-.3);g.stroke()}
  if(up<0){for(const k of[-1,1])D.fill([[0,-.72*s],[k*.3*s,-.95*s],[k*.3*s,-.55*s]],TEAL,{seed:24+k});circ(0,-.74*s,s*.07,INK)}});
 for(const k of[0,1]){const a=R((k?1:-1)*sh[0],sh[1]);limb(a,hs[k],s*.13,INK,k+30);D.fill(SH.circle(hs[k][0],hs[k][1],s*.13,16),CRM,{seed:k+33})}}
// ---- scenery
const SKY=[['#4b3670',-9999],['#3c4f80',-1550],['#2e7f86',-950],['#86bdb6',-380],['#f3cf93',240],['#f7e2b5',560]];
function sky(off,list,top=SKY[0][0]){D.bg(0);g.fillStyle=top;g.fillRect(0,0,W,H);list.forEach(([c,y],i)=>{if(y-off<H+80&&y-off>-2300)band(y-off,c,i+2,34)})}
const day=(y,v)=>{band(y-150,'#b9b56c',5+v,46);band(y-60,'#a3ab60',9+v,26);band(y,GRN,12+v,3);band(y+95,GRN2,14+v,16);band(y+250,'#5b7139',17+v,18);const r=RNG(v+4);for(let i=0;i<9;i++){const x=60+r()*960,q=y+34+r()*40;D.stroke([[x-9,q-14],[x,q],[x+9,q-18]],5,'#4f6431')}const CF=[CRM,YEL,RED];for(let i=0;i<11;i++){const x=50+i*98+r()*40,q=y+475+(i%3)*105+r()*40,c=CF[i%3];D.stroke([[x,q],[x+5,q+80]],7,'#4f6431');for(let k=0;k<5;k++)D.fill(SH.circle(x+Math.cos(k*TAU/5)*19,q+Math.sin(k*TAU/5)*19,14,12),c,{seed:k+i,flat:true});circ(x,q,10,c==YEL?RED:YEL)}};
const night=(y,v)=>{band(y-60,'#6f5aa0',9+v,26);band(y,'#8570b8',12+v,3);band(y+95,'#6a4c93',14+v,16);band(y+250,'#573c7d',17+v,18)};
const flip=(y,f)=>{g.save();g.translate(0,y);g.scale(1,-1);f();g.restore()};
const cloud=(x,y,s,c=CRM)=>{D.fill([...Array(50)].map((_,i)=>{const a=i/50*TAU,r=1+.16*Math.abs(Math.sin(a*3+.6));return[x+Math.cos(a)*120*s*r,y+Math.sin(a)*46*s*r*(Math.sin(a)>0?.7:1.3)]}),c,{seed:x|0})};
const ceilTown=()=>{night(0,2);tree(165,0,420,'#4f8f88',40);house(900,0,170,140,'#c98aa0',TEAL,44,1);fence(655,0,3,60)};
const worldTile=cam=>shot(()=>{sky(cam,SKY.slice(1));g.save();g.translate(0,-cam);
 if(cam>-900){D.fill(SH.star(860,470,150,12,.78),YEL,{seed:2});D.fill(SH.circle(860,470,88),'#f7c75a',{seed:3})}
 [[210,500,1],[900,90,1.1],[190,-180,1.25],[820,-620,1.2],[240,-1010,.9]].forEach(([x,y,s])=>cloud(x,y,s));
 const r=RNG(6);for(let i=0;i<34;i++){const y=-1180-r()*1050,x=50+r()*980;D.fill(SH.star(x,y,12+r()*16),i%4?'#ffe2a0':CRM,{seed:i+1,flat:i%2})}
 D.fill(SH.circle(850,-1480,105),'#ffe9b8',{seed:9});D.fill(SH.circle(820,-1510,18),'#eed08c',{flat:true});D.fill(SH.circle(880,-1450,26),'#eed08c',{flat:true});
 if(cam>-200){day(GY,1);tree(885,GY+10,560,GRN2,40);house(620,GY-40,120,110,'#e8b27c',PUR,70);fence(380,GY,3,60)}
 if(cam<-700)flip(CEIL,ceilTown);g.restore()});
const CAM1=CEIL-470,T0=worldTile(0),T1=worldTile(-1920),T2=worldTile(-3840+960);
const world=cam=>{g.drawImage(T2,0,-2880-cam);g.drawImage(T1,0,-1920-cam);g.drawImage(T0,0,-cam);if(cam<-2880+1)g.drawImage(T2,0,-2880-cam)};
const BGB=shot(()=>{sky(0,[['#f3cf93',140],['#f9dfa9',520]],'#86bdb6');cloud(880,470,1);cloud(150,640,.9);day(GY,3);tree(120,GY+10,440,GRN2,80);house(930,GY-50,150,130,'#8fb8b0',RED,84);for(const x of[400,540])D.fill(SH.rect(x-150,GY-4,80,12),BRN,{flat:true})});
const BGC=shot(()=>{sky(0,[['#f7e2b5',60]],'#f3cf93');D.fill(SH.star(190,520,190,12,.78),YEL,{seed:2});D.fill(SH.circle(190,520,112),'#f7c75a',{seed:3});cloud(830,480,1.3);band(GY-250,'#b9b56c',6,60);house(905,GY-130,230,190,'#e8b27c',PUR,90);band(GY-110,'#a3ab60',8,24);band(GY,GRN,13,4);band(GY+110,GRN2,15,18);band(GY+270,'#5b7139',18,18)});
const BGF=shot(()=>{D.bg(0);g.fillStyle='#3c4f80';g.fillRect(0,0,W,H);[['#2e7f86',500],['#86bdb6',690],['#f3cf93',880]].forEach(([c,y],i)=>band(y,c,i+3,34));const r=RNG(9);for(let i=0;i<14;i++)D.fill(SH.star(60+r()*960,420+r()*140,10+r()*12),'#ffe2a0',{seed:i+1,flat:i%2});cloud(180,800,.9);cloud(930,730,.8);
 g.save();g.translate(150,330);g.scale(.72,-.72);g.translate(0,0);g.restore();
 flip(330,()=>{night(0,2);tree(140,0,300,'#4f8f88',40);house(800,0,150,110,'#c98aa0',TEAL,44,1);house(960,0,130,170,'#b7a3d6',RED,50,1);fence(480,0,3,60)});
 day(GY+30,1);tree(930,GY+40,330,GRN2,40);house(170,GY+34,170,120,'#e9a58c',TEAL,70);fence(430,GY+34,3,60)});
// ---- shots
const fall=(t,t0,y0,y1,a=2600)=>{const q=t-t0;return q<0?y0:Math.min(y1,y0+a*q*q/2)},bnc=(t,t0,h,v=5)=>{const q=t-t0;return q<0?0:h*Math.abs(Math.sin(q*v*2))*Math.exp(-q*v)};
const HX=442,HS=118,rope=(a,b,sag)=>{const P=[...Array(9)].map((_,i)=>{const k=i/8;return[lerp(a[0],b[0],k)+Math.sin(k*9)*sag*.25,lerp(a[1],b[1],k)+Math.sin(k*3.14)*sag]});D.stroke(P,17,INK);D.stroke(P,10,'#e2b36a')};
const P1=[380,GY-132],P2=[504,GY-132];
const leaves=(t,u)=>{for(let i=0;i<5;i++){const q=((t*.32+i*.21)%1),x=700+i*62+Math.sin(q*9+i)*40,y=560+q*480;at(x,y,q*8+i,1,()=>D.fill(ell(0,0,17,8,12),i%2?GRN:YEL,{seed:i+1,flat:true}))}};
function home(x,r=0,y=GY+4,s=1,u=0,o=0){at(x,y,r,s,()=>{house(0,0,250,190,'#e9a58c',TEAL,20);if(o){for(const k of[-58,58])for(const e of[-9,9]){circ(k+e,-124,7,'#fff');circ(k+e,-122,3.5,INK)}}})}
function shotA(t,u,d){world(0);home(170,d?-.09:0);leaves(t,u);
 if(!d){const ya=fall(t,-.28,660,GY-150,3000),q=t-.1;if(t<.1)apple(748,ya,27);else if(q<.9)apple(748-q*330,GY-150-Math.sin(Math.min(1,q/.55)*3.14)*120*(q<.55?1:0)+(q>.55?0:0)+Math.max(0,q-.28)*170*(q<.9?1:0),27);
  const tb=w(0,'down')+.02,yp=fall(t,tb-.5,560,GY-40,3600);if(t<tb){if(t>tb-.62)pot(300,yp,(t-tb)*2)}else if(t<tb+.5){const k=t-tb,r=RNG(3);for(let i=0;i<9;i++)at(300+(r()-.5)*700*k,GY-30-r()*700*k+1500*k*k,k*9+i,1,()=>D.fill([[-16,-10],[18,-6],[2,16]],i%3?'#c96f3e':YEL,{seed:i+1}))}}
 sheep(800,GY+26,1,u,d?{hat:1,lx:-.8,ly:-.6}:{lx:t>.1?-.9:.2,ly:t>.1?-.4:-1,o:t>.1&&t<1,dy:t>.1?14*Math.exp(-(t-.1)*9):0});
 const re=d?t>GO:false;let sl=d?ss(F1,F1+.1,u):(u>SLIP&&u<S[1]+.3?1:0),y=GY-310+Math.sin(u*7)*12-sl*34+(t<.35&&!d?(1-eo(t/.35))*90:0);
 if(!re){const up=[HX-170,y-60+Math.sin(u*16)*24];tri(HX+sl*10+Math.sin(u*9)*5,y,HS,RED,u,{rot:Math.sin(u*5)*.06+sl*.14,hands:[sl>.5?up:P1,P2],m:d?(u>F1?'smile':'sad'):u>SLIP?'o':'sad',lx:d?0:Math.sin(u*2.2)*.9,ly:d?-1:.9,bl:d&&u>F1+.12&&u<GO})}}
function shotB(t,u){g.drawImage(BGB,0,0);const t0=S[2]-.05,X=470;let hy,r=0,ty;const LF=170,T1=600,lift=t<SNAP?LF*eo((t-TAUT)/.7):0;
 if(t<SNAP){ty=T1+50-50*ss(t0,TAUT,t)-lift;hy=GY+8-lift;r=Math.sin(u*8)*.06*(lift/LF)}else{hy=Math.min(GY+8,GY+8-LF+(t-SNAP)**2*LF/.09);r=-.09*cl((t-SNAP)/.3);ty=T1-LF-(t-SNAP)**2*2600}
 const sh=t>THUD?Math.sin((t-THUD)*80)*13*Math.exp(-(t-THUD)*9):0;g.save();g.translate(0,sh);
 sheep(810,GY+30,1,u,{lx:-.9,ly:lift>40?-1:0,o:lift>40});
 if(t<SNAP)rope([X,ty+62],[X+4,hy-268],30*(1-cl((t-TAUT)/.1)));else{rope([X,ty+62],[X+Math.sin(u*9)*40,ty+190],26);if(t<THUD+.3)rope([X,hy-262],[X+70,hy-340+(t-SNAP)*300],20)}
 at(X,hy,r,1,()=>{house(0,0,270,150,'#e9a58c',TEAL,20);for(const k of[-58,58])for(const e of[-10,10]){circ(k+e,-86,9,'#fff');circ(k+e+2,-86+(lift>40?4:0),4.5,INK)}});
 if(lift>20&&t<SNAP){const q=RNG(5);for(let i=0;i<10;i++){const z=(t*1.6+q())%1;D.fill(SH.circle(X-150+q()*300,hy+20+z*z*(GY-hy+20),8+q()*9,10),BRN,{seed:i+1,flat:true})}}
 if(t>THUD&&t<THUD+.35)for(const k of[-1,1])for(let i=0;i<3;i++){const z=(t-THUD)/.35;cloud(X+k*(190+z*130+i*26),GY-i*26*z,.34*(1-z*.6),'#efe0b8')}
 tri(X,ty,92,RED,u,{m:t<TAUT?'smile':t<SNAP?'o':'o',ly:t<TAUT?.2:1,lx:0,rot:Math.sin(u*6)*.05});D.stroke([[X-78,ty+52],[X,ty+60],[X+78,ty+52]],14,'#e2b36a');g.restore()}
function shotC(t,u){g.drawImage(BGC,0,0);const X=430,s=150,G0=GY+10-s*.72;let y=G0-170+Math.sin(u*9)*8,sq=1;
 if(t>HATL){sq=1-.3*Math.exp(-(t-HATL)*9)*Math.cos((t-HATL)*26);y=G0+(1-sq)*s*.7}else if(t>HATL-.06)y=G0-60;
 const UP=TIP+.25;if(t>UP){const q=t-UP;y=G0-q*q*560;}
 const top=y-s*1.05*sq,tipk=cl((t-TIP)/.32);let hx=X,hhy,hr=0;if(t<HATL){hhy=lerp(330,G0-s*.95,((t-CUTC)/(HATL-CUTC))**2)}else if(t<TIP+.32){hhy=top+28;hr=tipk*tipk*.55+Math.sin(u*14)*.05*(t>HATL+.1?1:0);hx=X+tipk*60}else{const k=cl((t-TIP-.32)/(HATS-TIP-.32));hx=lerp(X+60,760,k);hhy=lerp(top+28,GY-186,k*k)-Math.sin(k*3.14)*90;hr=.55+k*TAU-.55*k}
 const on=t>=HATS,sh=(t>HATL?Math.sin((t-HATL)*80)*14*Math.exp(-(t-HATL)*9):0)+(on?Math.sin((t-HATS)*80)*9*Math.exp(-(t-HATS)*9):0);g.save();g.translate(0,sh);
 at(0,0,0,1,()=>sheep(880,GY+44,1.5,u,{hat:on,lx:on?0:-.9,ly:on?-1:-.5,o:on,dy:on?18*Math.exp(-(t-HATS)*9):0}));
 const free=t>UP;tri(X,y,s,RED,u,{sq,m:free?'o':t>HATL?'smile':'sad',bl:t>HATL&&t<HATL+.3,ly:free?1:t<HATL?-1:.3,lx:free?.9:0,rot:free?Math.sin(u*8)*.07:0,nolegs:!free&&t>HATL,hands:!free&&t>HATL?[[X-150,y-10],[X+150,y-10]]:null});
 if(!on)hat(hx,hhy,1.12,hr);g.restore()}
const A0=GY-344,climb=t=>{const k=cl((t-GO)/(ARR-GO));return lerp(A0,CEIL+128,Math.pow(k,1.25))};
function shotE(t,u){const hy=climb(t),cam=Math.max(CAM1,Math.min(0,hy-700+ss(GO+1.2,ARR,t)*100));const sh=t>ARR?Math.sin((t-ARR)*80)*14*Math.exp(-(t-ARR)*9):0;g.save();g.translate(0,sh);world(cam);g.translate(0,-cam);
 const v=(y,f)=>{if(y-cam>-350&&y-cam<H+350)f()};
 v(GY,()=>{home(170,-.09);sheep(800,GY+26,1,u,{hat:1,lx:-.8,ly:-1,o:1})});
 v(-60,()=>{const fl=Math.sin(u*16)*50,x=830-(t-GO)*130,y=-60;D.fill(ell(x,y,66,34),PUR,{seed:2});D.fill(SH.circle(x-62,y-26,28),PUR,{seed:3});D.fill([[x-86,y-30],[x-126,y-18],[x-86,y-12]],YEL,{seed:4});D.fill([[x-20,y-6],[x+40,y-6],[x+40,y-fl-34]],'#8a6bb5',{seed:5});circ(x-66,y-32,10,'#fff');circ(x-66,y-28,5,INK)});
 v(-760,()=>{const x=185,y=-760+Math.sin(u*3)*10;D.stroke([[x,y+100],[x+30,y+170],[x-10,y+240],[x+24,y+310]],7,CRM);D.fill([[x,y-120],[x+84,y],[x,y+110],[x-84,y]],RED,{seed:5});D.fill([[x,y-120],[x+84,y],[x,y]],YEL,{seed:6});for(const k of[165,235])D.fill([[x-20,y+k-12],[x+30,y+k+12],[x+30,y+k-12],[x-20,y+k+12]],YEL,{seed:k})});
 v(-1250,()=>{const q=(t-GO),x=640+q*90;at(x,-1180-q*40,-.25,1,()=>{D.fill([[90,0],[-80,-50],[-40,0]],CRM,{seed:2});D.fill([[90,0],[-40,0],[-70,44]],'#d9cfb8',{seed:3})})});
 // upside-down town: what moves
 flip(CEIL,()=>{const tb=UPF+.45,q=t-tb;if(t>tb-.55&&t<tb)apple(262,fall(t,tb-.42,-195,-165,0)+((t-tb+.42)>0?((t-tb+.42)/.42)**2*65:0),25);sheep(292,26,.78,u,{lx:t>tb?-.9:.8,ly:t>tb?0:-.9,o:t>tb&&t<tb+.6,dy:q>0?14*Math.exp(-q*9):0});if(q>0&&q<.6)apple(262-q*260,-140-Math.sin(q/.6*3.14)*90,25)});
 {const tp=UPF+.1,y0=CEIL+690,k=(t-tp+.3)/.75;if(k>0&&k<1)at(890,lerp(y0,CEIL+30,k*k),0,1,()=>{g.scale(1,-1);pot(0,0,k*3)})}
 // friend, who falls down
 const FX=735,fy0=CEIL+235,c=t>=CATCH,fall2=t>HER?Math.min(1,((t-HER)/(CATCH-HER))**2)*190:0,slide=c?60*ss(CATCH,CUTF,t):0;
 const hx=t<HER?HX+48:HX+48+12*cl((t-HER)/.3),hhy=t<GO+.001?A0:hy+(t>ARR?bnc(t,ARR,70,4):0)+slide+(t>HER?cl((t-HER)/.3)*70:0),fx=FX+30,fy=fy0+fall2+slide;
 if(t>ARR-.4){const P=[[717,CEIL+134],[779,CEIL+134]],vis=t>EXC-.35,hold=!vis||t<HER;const meet=[(hx+fx)/2+6,(hhy+fy)/2+10];
  if(t>EXC-.2){const d0=CEIL+235;tri(fx,fy+(t<HER?Math.sin(u*9)*8:0),92,YEL,u,{up:-1,m:c?'smile':'o',lx:c?-1:-.6,ly:c?-.5:(t<HER?1:.8),hands:t<HER?[P[0],P[1]]:c?[meet,[fx+140,fy-60+Math.sin(u*12)*26]]:[[fx-120,fy-120],[fx+120,fy-120]],rot:Math.sin(u*6)*.07})}
  const look=t<EXC?[-.5,-.6]:[1,.3];tri(hx,hhy,HS*(t>ARR?.95:1),RED,u,{m:t<ARR+.5?'o':c?'smile':t>HER-.1?'o':'smile',bl:t>ARR&&t<ARR+.25,lx:look[0],ly:look[1],rot:t>ARR?Math.sin(u*4)*.04:Math.sin(u*8)*.07,hands:c?[[hx-140,hhy+30+Math.sin(u*12)*26],meet]:t>HER?[[hx-130,hhy-20],[hx+150,hhy+40]]:null})}
 else tri(HX+48*cl((t-GO)*2),hy,HS,RED,u,{m:t<GO+.5?'o':'smile',ly:-1,lx:Math.sin(u*3)*.5,rot:Math.sin(u*8)*.07,hands:[[HX-150,hy-50+Math.sin(u*14)*36],[HX+185,hy-50+Math.cos(u*14)*36]]});
 g.restore()}
function shotF(t,u){g.drawImage(BGF,0,0);const q=t-CUTF,cy=715+Math.sin(q*2.6)*20,cx=520,a=Math.sin(q*1.9)*.1;
 flip(330,()=>sheep(330,22,.72,u,{lx:.6,ly:-1}));sheep(770,GY+52,.78,u,{hat:1,lx:-.6,ly:-1});
 for(let i=0;i<3;i++){const k=(t*.55+i/3)%1;apple(880+Math.sin(i*7)*50,lerp(640,GY+10,k*k),18);at(150+Math.sin(i*5)*40,lerp(760,345,k*k),3.14,1,()=>apple(0,0,18))}
 at(cx,cy,a,1,()=>{tri(190,-10,128,YEL,u,{up:-1,m:'smile',lx:-.7,ly:0,hands:[[0,18],[350,-70+Math.sin(u*7)*22]],rot:.05,k:.5,bl:u%1.9>1.75});tri(-190,20,132,RED,u,{m:'smile',lx:.7,ly:0,hands:[[-350,-60+Math.cos(u*7)*22],[0,18]],rot:-.05,k:.5,bl:(u+.9)%2.1>1.95})})}
function hud(t){const o=Math.max(0,t-GO-.05),dy=o*o*3400;if(dy<1700){
  const q=t-GO-.05;D.text('How do I stay down?',525,262-(o?o*o*3000:0),82,'title',{maxw:800});
  const op=[w(1,'rope'),w(1,'hat'),w(1,'let')];g.save();g.translate(0,dy);const i=op.findIndex((x,k)=>t>=x&&t<(op[k+1]||S[2]-.3)&&t>x);
  if(o)g.rotate(o*.12);D.choices(['Rope','Hat','Let go'].map(s=>s.toUpperCase()),1385+(t<S[2]&&i>=0?-10:0),-1,62);
  const xs=[215,525,835];for(const[k,tt]of[[0,THUD],[1,HATS]])if(t>tt){const p=1+.6*Math.exp(-(t-tt)*12);at(xs[k],1385,0,p,()=>{for(const s of[-1,1])limb([-105,-48*s],[105,48*s],15,CRM,k+s+4)})}
  const a=t>=CUTD?2:i;if(a>=0)at(xs[a],1278,0,1,()=>D.fill([[-30,-34+Math.sin(t*14)*8],[30,-34+Math.sin(t*14)*8],[0,8+Math.sin(t*14)*8]],INK,{seed:3}));g.restore()}
 if(t>=ENDQ)D.text('Would you let go?',525,1215,92,'hi',{maxw:840,scale:.8+.2*back((t-ENDQ)/.25)})}
function draw(t){const u=D.time(t);D.bg(u);
 if(t<S[2]-.05)shotA(t,u,0);else if(t<CUTC)shotB(t,u);else if(t<CUTD)shotC(t,u);else if(t<GO)shotA(t,u,1);else if(t<CUTF)shotE(t,u);else shotF(t,u);
 hud(t);if(t<ENDQ)D.caps(t,1185,80);D.post(u)}
