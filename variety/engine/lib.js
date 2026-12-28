// Shared 2D toolkit. Joined before video.js. Everything must depend only on t (seconds): no Date, no Math.random.
import TL from './tl.json';
const W=1080,H=1920,B=TL.B||[],TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},eo=x=>1-Math.pow(1-cl(x),3);
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const RNG=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cv=document.getElementById('c');cv.width=W;cv.height=H;const g=cv.getContext('2d');
const hsl=(h,s=90,l=60,a=1)=>`hsla(${h},${s}%,${l}%,${a})`;
const layer=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const vgrad=(a,b)=>layer(W,H,x=>{const q=x.createLinearGradient(0,0,0,H);q.addColorStop(0,a);q.addColorStop(1,b);x.fillStyle=q;x.fillRect(0,0,W,H)});
const glowDot=(c)=>layer(256,256,x=>{const r=x.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,c);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,256,256)});
const glow=(img,x,y,r,a=1)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.drawImage(img,x-r,y-r,2*r,2*r);g.restore()};
const circ=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fill()};
const rr=(x,y,w,h,r,c,st,lw=6)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}};
// text shrinks to fit maxw; outline keeps it readable on any background
const text=(s,x,y,fs,c='#fff',o={})=>{g.save();g.textAlign=o.align||'center';g.textBaseline='middle';g.lineJoin='round';g.font=`900 ${fs}px Mont`;const mw=o.maxw||940,w=g.measureText(s).width;if(w>mw){fs*=mw/w;g.font=`900 ${fs}px Mont`}g.translate(x,y);if(o.scale)g.scale(o.scale,o.scale);if(o.rot)g.rotate(o.rot);g.globalAlpha=o.a??1;if(o.out!==0){g.lineWidth=o.out||fs*.22;g.strokeStyle=o.oc||'#0d0a1c';g.strokeText(s,0,0)}g.fillStyle=c;g.fillText(s,0,0);g.restore()};
const pill=(s,x,y,fs,c,o={})=>{g.save();g.font=`900 ${fs}px Mont`;const w=g.measureText(s).width+fs*1.5;g.translate(x,y);g.scale(o.scale||1,o.scale||1);rr(-w/2,-fs*.85,w,fs*1.7,fs*.45,o.bg||'rgba(13,10,28,.88)',c,5);g.restore();text(s,x,y+fs*.05,fs,c,{out:0,scale:o.scale})};
const confetti=(t,t0,x,y,n=90,sd=7)=>{const q=t-t0;if(q<0||q>3)return;const r=RNG(sd);for(let i=0;i<n;i++){const a=r()*TAU,v=300+r()*1100,d=(1-Math.exp(-q*2.4))/2.4,h=r()*360,sp=r()*9,s=12+r()*16;g.save();g.translate(x+Math.cos(a)*v*d,y+Math.sin(a)*v*d+q*q*420);g.rotate(sp*q+a);g.scale(1,Math.cos(q*sp*2));g.globalAlpha=cl(3-q);g.fillStyle=hsl(h);g.fillRect(-s/2,-s/3,s,s*.66);g.restore()}};
// spoken captions, word by word, from tl.json. Safe zone: y 180 to 1450, x 60 to 960
function caps(t,Y=1400,hi='#ffe03a'){const c=(TL.W||[]).find(c=>t>=c.w[0][1]-.04&&t<c.end);if(!c)return;g.save();g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';const fs=100;g.font=`900 ${fs}px Mont`;const sp=fs*.3,ws=c.w.map(w=>g.measureText(w[0]).width),sum=a=>a.reduce((x,i)=>x+ws[i],0)+sp*(a.length-1);let L=[c.w.map((_,i)=>i)];if(sum(L[0])>860&&ws.length>1){let b=1,bv=1e9;for(let k=1;k<ws.length;k++){const v=Math.max(sum(L[0].slice(0,k)),sum(L[0].slice(k)));if(v<bv){bv=v;b=k}}L=[L[0].slice(0,b),L[0].slice(b)]}const mx=Math.max(...L.map(sum)),fit=Math.min(1,900/mx),p=(.86+.14*eo((t-c.w[0][1]+.04)/.12))*fit;g.translate(W/2-15,Y);g.scale(p,p);let act=0;c.w.forEach((w,i)=>{if(t>=w[1]-.03)act=i});L.forEach((l,k)=>{let x=-sum(l)/2;const y=(k-(L.length-1)/2)*fs*1.12;l.forEach(i=>{g.lineWidth=24;g.strokeStyle='#0d0a1c';g.strokeText(c.w[i][0],x,y);g.fillStyle=i==act?hi:'#fff';g.fillText(c.w[i][0],x,y);x+=ws[i]+sp})});g.restore()}
