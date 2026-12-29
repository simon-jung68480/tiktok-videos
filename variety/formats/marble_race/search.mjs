import fs from 'fs';
const src=fs.readFileSync('lib.js','utf8').match(/const RNG=.*/)[0]+'\nconst TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));\n'+fs.readFileSync('video.js','utf8').split('const SEED=')[0]+'\nreturn sim';
const sim=new Function(src)();const out=[],st=[];
for(let s=1;s<=+process.argv[2];s++){const r=sim(s);if(!r.fin.every(f=>f)){st.push(99);continue}const f=[...r.fin].sort((a,b)=>a-b),w=r.fin.indexOf(f[0]);st.push(f[0]);
 const L=r.lead.filter(l=>l[0]>3.2);let ch=0;for(let i=1;i<L.length;i++)if(L[i][1][0]!=L[i-1][1][0])ch++;const mid=L.filter(l=>l[0]>f[0]*.45&&l[0]<f[0]*.75).map(l=>l[1].indexOf(w)),back=mid.filter(x=>x>=3).length/mid.length;
 if(f[1]-f[0]<.25&&f[1]-f[0]>.03&&f[4]-f[0]<5&&f[0]>10&&f[0]<14)out.push({s,win:w,f:f.map(x=>+x.toFixed(2)),ch,back:+back.toFixed(2),L:L.filter((_,i)=>i%5==0).map(l=>l[1]).join(' ')})}
st.sort((a,b)=>a-b);console.log('finish quantiles',[.02,.1,.5,.9,.98].map(q=>st[Math.floor(q*st.length)]),'stuck',st.filter(x=>x==99).length);
out.sort((a,b)=>b.back*4+b.ch*.5-a.back*4-a.ch*.5);out.slice(0,14).forEach(o=>console.log(JSON.stringify(o)));
