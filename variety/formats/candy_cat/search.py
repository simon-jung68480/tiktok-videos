# python3 search.py FROM TO : runs sim() inside Chromium (its Math.sin is not the same as Node's), lists close finishes won from behind
import sys,re
from playwright.sync_api import sync_playwright
a,b=map(int,sys.argv[1:3]);G=int(re.search(r'GOAL=(\d+)',open('video.js').read())[1])
src=re.search(r'const RNG=.*',open('lib.js').read())[0]+'\nconst TAU=Math.PI*2,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));\n'+open('video.js').read().split('const SEED=')[0]
with sync_playwright() as p:
    g=p.chromium.launch().new_page();g.evaluate('s=>{window.sim=new Function(s+";return sim")()}',src)
    for s in range(a,b+1):
        r=g.evaluate('''([s,G])=>{const r=sim(s);if(!r.end)return null;const w=r.sc[0]==G?0:1,tie=r.tl.find(x=>x[2]==G-1&&x[3]==G-1);if(!tie)return null;return{s,w,end:r.end,wait:r.end-tie[0],beh:Math.max(...r.tl.map(x=>x[3-w]-x[2+w])),top:Math.min(...r.b.filter(m=>m.in).map(m=>m.y)),sw:r.sw.map(x=>x.toFixed(2)).join(' '),tl:r.tl.map(x=>x[0].toFixed(2)+' '+x[2]+'-'+x[3]).join(' | ')}}''',[s,G])
        if r and 8.6<r['end']<11.5 and r['wait']>.45 and r['beh']>=4: print(r,flush=True)
