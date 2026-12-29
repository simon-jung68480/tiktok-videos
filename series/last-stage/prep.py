import json,re
n=json.load(open('n.json')); gaps=json.load(open('script.json'))['gaps']
t=0.05;B=[];W=[]
for o,g in zip(n,gaps):
    ws=o['text'].split(); assert len(ws)==len(o['asr']),(ws,o['asr'])
    s=t; L=[[w,s+a[1]] for w,a in zip(ws,o['asr'])]
    out=[];i=0
    for q in range(len(L)-3):
        if L[q+3][0] in('one.','one,') and [x[0] for x in L[q:q+3]]==['one','hundred','and']: L[q:q+4]=[['101'+L[q+3][0][-1],L[q][1]]]; break
    m={'three':{'hundred':'300'}}
    while i<len(L):
        w,a=L[i]
        if w=='ninety' and i+1<len(L) and re.sub('[.,]','',L[i+1][0]) in('nine','eight'):
            x=L[i+1][0]; out.append(['9'+('9' if x.startswith('nine') else '8')+('.' if x[-1]=='.' else ''),a]); i+=2
        elif w in m and i+1<len(L) and L[i+1][0] in m[w]: out.append([m[w][L[i+1][0]],a]); i+=2
        else: out.append([w,a]); i+=1
    e=s+o['dur']
    ch=[];c=[]
    for w in out:
        if c and (len(c)==3 or sum(len(x[0])+1 for x in c)+len(w[0])>15): ch.append(c);c=[]
        c.append(w)
        if w[0][-1] in '.,?': ch.append(c);c=[]
    if c: ch.append(c)
    W+= [dict(w=[[re.sub('[.,]','',w).upper(),round(a,3)] for w,a in c]) for c in ch]
    W[-1]['end']=round(e+.12,3)
    B.append(dict(s=0 if not B else round(s-.08,3),v=round(s,3),a={re.sub('[^a-z0-9]','',w.lower())+('' if k==0 else ''):round(a,3) for k,(w,a) in enumerate(reversed(out))}))
    t=e+g
T=round(t*30)/30
for i,c in enumerate(W):
    if 'end' not in c: c['end']=W[i+1]['w'][0][1]
json.dump(dict(B=B,W=W,T=T),open('tl.json','w')); print(T,[b['s'] for b in B])
