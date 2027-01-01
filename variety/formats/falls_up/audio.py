# waltz on plucks (no drums), climbing arpeggio for the long rise, bells in the night town
from audio_lib import *
I=json.load(open('info.json'));T=I['dur'];A=Mix(T);ev=I['ev']
f=lambda k,n=0:[e[0] for e in ev if e[1]==k][n]
q=60/168;go,arr,cut=f('go'),f('bonk2'),f('cut',3)
def waltz(t0,t1,ch,g=1,oc=0):
    i=0
    while t0+i*q<t1-.05:
        t=t0+i*q;c=ch[(i//3)%len(ch)]
        if i%3==0:A.add('mus',pluck(c[0]-12+oc,.9),t,.42*g)
        else:[A.add('mus',pluck(n+oc,.35),t+j*.012,.17*g,.25) for j,n in enumerate(c[1:])]
        i+=1
C=((60,64,67),(57,60,64),(65,69,72),(55,59,65))
mel=[76,0,79,77,76,74,72,0,76,74,0,71]
waltz(0,f('cut',2),C);waltz(f('cut',2)+.1,go-.15,((57,60,64),(55,59,65)),.8)
for i,n in enumerate(mel*2):
    if n and i*q<f('cut',1):A.add('mus',pluck(n,.5),i*q,.2,-.3)
n=0;t=go+.1
while t<arr-.05:
    A.add('mus',pluck(60+[0,4,7,12,16,19][n%6]+2*(n//6),.5),t,.3,(-.4,.4)[n%2]);A.add('mus',bell(72+[0,4,7,12][n%4]+2*(n//6),.6),t,.05);n+=1;t+=.105
A.add('fx',fade(flt(noise(arr-go),[400,2500],'band')*np.linspace(.15,1,int((arr-go)*SR)),.2,.05),go,.32)
A.add('mus',pad((57,64,69),cut-arr),arr,.06)
for i in range(int((cut-arr)/q)):A.add('mus',bell([69,76,72,81,76,72][i%6],1),arr+.15+i*q,.09,(-.5,.5)[i%2])
waltz(cut+.05,T-.5,((60,64,67),(65,69,72)),1);A.add('mus',pad((60,64,67,72),T-cut),cut,.07)
for i in range(8):A.add('mus',bell([84,79,76,79,84,88,84,79][i],1),cut+.1+i*q/1,.1,(-.5,.5)[i%2])
clunk=sweep(190,90,.14,.5)*ad(.14,.001,.04)
def rip(d=.22):return flt(noise(d),[1500,7000],'band')*ad(d,.01,.09)*(1+.8*np.sign(np.sin(2*np.pi*70*tt(d))))
for e in ev:
    t,k=e[0],e[1];v=e[2] if len(e)>2 else 0
    if k in('bonk','bonk2'):A.add('fx',clunk,t,1.1 if k=='bonk2' else .8);A.add('fx',sweep(700,300,.14)*ad(.14,.002,.05),t,.5)
    if k=='bonk2':A.add('fx',boom,t,.5)
    if k=='crash':A.add('fx',crack,t,.8);A.add('fx',bell(88,.3),t,.15)
    if k=='slip':A.add('fx',sweep(420,1000,.2)*ad(.2,.01,.1),t,.35)
    if k=='opt':A.add('fx',pop,t,.8);A.add('fx',pluck([72,76,79][v],.5),t,.35)
    if k=='cut':A.add('fx',rip(),max(0,t-.06),.5)
    if k in('creak','creak2'):A.add('fx',fade(flt(2*((sweep(90,150,.35)*0+tt(.35)*110)%1)-1,[300,1400],'band'),.05,.1),t,.3);A.add('fx',whoosh,t,.5)
    if k=='snap':A.add('fx',crack,t,.9);A.add('fx',sweep(300,1500,.3)*ad(.3,.002,.12),t,.35)
    if k=='thud':A.add('fx',boom,t,.9);A.add('fx',clunk,t,.9);A.add('fx',crack,t,.3)
    if k=='no':A.add('fx',rip(.14),t+.05,.5);A.add('fx',pluck(51,.4),t+.08,.5)
    if k=='clang':A.add('fx',bell(55,.9),t,.6);A.add('fx',boom,t,.5)
    if k=='go':A.add('fx',sweep(260,1100,.55)*fade(np.ones(int(.55*SR)),.03,.25),t,.35)
    if k=='catch':[A.add('fx',bell(m),t+j*.06,.35) for j,m in enumerate((72,76,79,84))]
    if k=='q':A.add('fx',pop,t,.9);A.add('fx',bell(84,.9),t,.3)
A.voice();A.save()
