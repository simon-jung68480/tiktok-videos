// node search.mjs 1500 : lists close races won from behind, with all marbles home soon after
import fs from 'fs';
const v=fs.readFileSync('video.js','utf8');const src=fs.readFileSync('lib.js','utf8').match(/const RNG=.*/)[0]+'\nconst TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));\n'+v.split('const SEED=')[0]+'\nreturn [sim,M]';
const [sim,M]=new Function(src)();const out=[],st=[],wins=Array(12).fill(0);
for(let s=1;s<=+process.argv[2];s++){const r=sim(s);if(!r.fin.every(f=>f)){st.push(99);continue}const f=[...r.fin].sort((a,b)=>a-b),w=r.fin.indexOf(f[0]);st.push(f[0]);wins[w]++;
 const L=r.lead.filter(l=>l[0]>3);let ch=0;for(let i=1;i<L.length;i++)if(L[i][1][0]!=L[i-1][1][0])ch++;const mid=L.filter(l=>l[0]>f[0]*.4&&l[0]<f[0]*.7).map(l=>l[1].indexOf(w)+1),avg=mid.reduce((a,b)=>a+b,0)/mid.length;
 let mg=9;for(let i=1;i<12;i++)mg=Math.min(mg,f[i]-f[i-1]);
 if(f[1]-f[0]<.16&&f[1]-f[0]>.03&&f[2]-f[0]<.5&&f[0]>8.6&&f[0]<11.5&&mg>.004)out.push({s,win:M[w][0],f:f.map(x=>+x.toFixed(2)).join(' '),ch,avg:+avg.toFixed(1)})}
st.sort((a,b)=>a-b);console.log('finish',[.02,.1,.5,.9,.98].map(q=>st[Math.floor(q*st.length)]?.toFixed(1)),'stuck',st.filter(x=>x==99).length,'wins',wins.join(' '));
out.sort((a,b)=>b.avg+b.ch*.4-a.avg-a.ch*.4);out.slice(0,14).forEach(o=>console.log(JSON.stringify(o)));
