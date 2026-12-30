from audio_lib import *
I=json.load(open('info.json'));T=I['dur'];A=Mix(T);S=[b['s'] for b in json.load(open('tl.json'))['B']];ev=I['ev']
win=[e[0] for e in ev if e[1]=='win'][0]
A.beat(0,S[5]-.05,100,((60,64,67),(57,60,64),(53,57,60),(55,59,62)),.55)
q=.6;ch=((53,57,60,64),(55,59,62,67))
for i in range(int((T-S[5])/2.4)+1):
    A.add('mus',pad(ch[i%2],2.8),S[5]+i*2.4,.12)
    for j in range(8):A.add('mus',pluck(ch[i%2][(j*2)%4]+24),S[5]+i*2.4+j*.3,.15,(-.4,.4)[j%2])
lub=sweep(95,42,.2,.5)*ad(.2,.003,.07)
for t,k,v in ev:
    if k=='beat':A.add('fx',lub,t,.95*v);A.add('fx',lub,t+.18,.6*v)
    if k=='cut':A.add('fx',whoosh,max(0,t-.12),.6);A.add('fx',pop,t+.05,.5)
    if k=='ding':[A.add('fx',bell(m),t+j*.05,.45) for j,m in enumerate((72,76,79,84))]
    if k=='blink':A.add('fx',pop,t+.02,.7);A.add('fx',tick,t+.07,.6)
    if k in('in','out'):
        n=int(.85*SR);x=flt(rng.standard_normal(n),[500,2600] if k=='in' else [300,1500],'band')*np.sin(np.pi*np.arange(n)/n)**2;A.add('fx',x,t,.35)
    if k=='win':A.add('fx',boom,t,.7);[A.add('fx',bell(m),t+j*.06,.4) for j,m in enumerate((72,77,81,84,89))]
w=S[3]-S[2]-.3;n=int(w*SR);A.add('fx',flt(rng.standard_normal(n),[300,1200],'band')*fade(np.ones(n),.2,.3),S[2]+.15,.12)
i=0;t=S[5]
while t<win:A.add('fx',tick,t,.35);t+=.15
A.voice();A.save()
