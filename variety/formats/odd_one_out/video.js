// QUIZ: three grids, one odd shape each, a timer, then the answer. Level 1 is playable from the first frame, no intro.
// Change the shapes, the odd places and the colours every time.
const CX=510,DUR=TL.T,L=[0,1,2].map(i=>({s:B[i].s,e:B[i+1].s}));
const SET=[{c:4,r:4,odd:[2,2],bg:['#ff8a2b','#b8340f']},{c:6,r:6,odd:[4,1],bg:['#8a35e8','#3f1282']},{c:8,r:8,odd:[2,5],bg:['#0f9d7a','#07463a']}].map(o=>({...o,b:vgrad(o.bg[0],o.bg[1])}));
const REV=1.3,EV=[];L.forEach((l,i)=>{EV.push([l.s,'start',i],[l.e-REV,'reveal',i]);for(let k=1;k<=3;k++)if(l.e-REV-k>l.s+.5)EV.push([l.e-REV-k,'tick',k])});
const item=[(x,y,s,o)=>{circ(x,y,s*.42,'#ffd23c');for(const d of[-1,1])circ(x+d*s*.14,y-s*.09,s*.055,'#2a1a08');g.strokeStyle='#2a1a08';g.lineWidth=s*.055;g.lineCap='round';g.beginPath();o?g.arc(x,y+s*.3,s*.19,Math.PI+.45,TAU-.45):g.arc(x,y+s*.02,s*.21,.45,Math.PI-.45);g.stroke()},
(x,y,s,o)=>{g.save();g.translate(x,y);g.scale(o?-1:1,1);rr(-s*.4,-s*.4,s*.8,s*.8,s*.2,'#ff7ad1');g.fillStyle='#fff';g.beginPath();g.moveTo(s*.27,0);g.lineTo(-s*.02,-s*.26);g.lineTo(-s*.02,-s*.1);g.lineTo(-s*.27,-s*.1);g.lineTo(-s*.27,s*.1);g.lineTo(-s*.02,s*.1);g.lineTo(-s*.02,s*.26);g.fill();g.restore()},
(x,y,s,o)=>{circ(x,y,s*.42,'#fff');circ(x+s*(o?.045:.13),y,s*.21,'#17335c');circ(x+s*(o?.045:.13)+s*.07,y-s*.07,s*.06,'#fff')}];
function grid(i,t,l){const o=SET[i],s=Math.min(880/o.c,900/o.r),x0=CX-(o.c-1)*s/2,y0=870-(o.r-1)*s/2,rv=t-(l.e-REV);
 for(let y=0;y<o.r;y++)for(let x=0;x<o.c;x++){const odd=x==o.odd[0]&&y==o.odd[1],k=i?back((t-l.s-(x+y)*.018)/.25):1;if(k<=0||(odd&&rv>0))continue;g.globalAlpha=rv>0?lerp(1,.22,cl(rv*6)):1;item[i](x0+x*s,y0+y*s+s*.045*Math.sin(t*7-(x+y)*.8),s*k*(1+(i?0:.05*Math.sin(t*7-(x+y)*.8))),odd)}
 g.globalAlpha=1;if(rv>0){const x=x0+o.odd[0]*s,y=y0+o.odd[1]*s,q=back(rv/.3);item[i](x,y,s*(1+(i?.7:.35)*q),true);g.strokeStyle='#ffe03a';g.lineWidth=14;g.beginPath();g.arc(x,y,s*(i?.86:.7)*q,0,TAU);g.stroke();confetti(t,l.e-REV,x,y,50,i+3)}}
function draw(t){const i=t>=B[3].s?3:t>=B[2].s?2:t>=B[1].s?1:0;
 if(i>2){g.drawImage(SET[2].b,0,0);[0,1,2].forEach(k=>{const q=back((t-B[3].s-k*.1)/.3);if(q>0){item[k](CX-180,430+k*240,215*q,true);text('LEVEL '+(k+1),CX+130,430+k*240,84,'#fff',{scale:q})}});text('HOW MANY',CX,1190,120,'#fff',{maxw:820});text('DID YOU FIND?',CX,1320,110,'#ffe03a',{maxw:820,scale:1+.03*Math.sin(t*9)});return}
 const l=L[i],o=SET[i];g.drawImage(o.b,0,0);
 if(!i){text('ONLY ONE',CX,235,125,'#fff',{maxw:820});text('IS DIFFERENT',CX,355,105,'#ffe03a',{maxw:820})}else{pill('LEVEL '+(i+1),CX,235,64,'#fff');text(i==1?'LOOK CLOSER':'GOOD LUCK',CX,355,70,'#ffe03a')}
 grid(i,t,l);const f=cl((l.e-REV-t)/(l.e-REV-l.s));rr(80,1390,860,36,18,'rgba(0,0,0,.45)');if(f>0)rr(80,1390,Math.max(36,860*f),36,18,f<.35?'#ff3355':'#ffe03a')}
