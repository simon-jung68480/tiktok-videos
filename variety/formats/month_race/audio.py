from audio_lib import *
I=json.load(open('info.json'));A=Mix(I['dur']);ev=I['ev'];T=lambda k:[e[0] for e in ev if e[1]==k][0]
go,slow,win,card=T('go'),T('slow'),T('win'),T('card');sc=[60,62,64,67,69,72,74,76,79,81,84,86]
A.beat(go,slow-.05,148,((60,64,67),(57,60,64),(53,57,60),(55,59,62)),.6)
for i in range(6):A.add('fx',tick,.02+i*go/6,.5);A.add('mus',bass(33,go/6*.8),i*go/6,.25)
A.add('fx',whoosh,go-.1,.8);A.add('fx',crack,go,.5);A.add('fx',boom,go,.35)
last={}
for e in ev:
    t,k=e[0],e[1]
    if k not in('hit','peg','ball','spin','bump') or t-last.get(k,-1)<.06:continue
    last[k]=t;v=min(1,e[3]/900);p=(e[2]-5.5)/16
    if k=='bump':A.add('fx',pluck(sc[e[2]]+12,.4),t,.5,p);A.add('fx',pop,t,.4)
    elif k=='spin':A.add('fx',pluck(sc[e[2]]-12,.3),t,.2+.3*v,p)
    else:A.add('fx',pop,t,.15+.4*v,p);A.add('fx',tick,t,.3*v,p)
A.add('fx',sweep(220,520,win-slow)*ad(win-slow,.6,9),slow,.12);n=int((win-slow)/.3)
for i in range(n):A.add('fx',kick,slow+i*.3,.7)
A.add('fx',crack,win,.5);A.add('fx',boom,win,.5)
for j,m in enumerate((67,72,76,79,84)):A.add('fx',bell(m),win+.05+j*.07,.4)
for j in range(12):A.add('fx',pluck(sc[j],.3),card+.45+j*.05,.3)
for j in range(4):A.add('fx',crack,card+.3+j*.75,.16,(-.4,.4)[j%2]);A.add('fx',boom,card+.3+j*.75,.12)
A.add('mus',pad((48,60,64,67),I['dur']-card),card,.12)
A.voice();A.save()
