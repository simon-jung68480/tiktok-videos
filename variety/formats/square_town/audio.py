from audio_lib import *
I=json.load(open('info.json'));T=I['dur'];A=Mix(T);S=[b['s'] for b in json.load(open('tl.json'))['B']];ev=I['ev']
f=lambda k,n=0:[e[0] for e in ev if e[1]==k][n]
pp,land,b2=f('pop'),f('land'),f('box',1);C=((60,64,67),(57,60,64),(53,57,60),(55,59,62))
A.beat(0,S[3]-.02,120,C,.5);A.beat(land,b2-.05,136,C,.62);A.beat(b2+.45,T,120,C,.4)
clunk=sweep(190,90,.12,.5)*ad(.12,.001,.035)
for t in np.arange(S[3]+.1,pp,.268):A.add('fx',clunk,t,1);A.add('fx',tick,t,.5)
for t in np.arange(land+.35,S[5],.2):A.add('fx',clunk,t,.35)
eng=flt(2*((62*tt(pp-S[3]+.4))%1)-1,300,'low');A.add('fx',fade(eng,.2,.35),S[3],.28)
eng=flt(2*((88*tt(S[5]-land))%1)-1,350,'low');A.add('fx',fade(eng,.3,.2),land,.2)
n=0
for t,k,v in ev:
    if k=='step':A.add('fx',clunk,t,.55);A.add('fx',tick,t,.35)
    if k=='opt':A.add('fx',pop,t,.8);A.add('fx',bell([72,76,79][v],.6),t,.3)
    if k=='box':A.add('fx',whoosh,max(0,t-.3),.6);A.add('fx',boom,t,.6);A.add('fx',crack,t,.35)
    if k=='cut':A.add('fx',whoosh,max(0,t-.05),.6)
    if k=='pop':A.add('fx',sweep(300,1100,.25)*ad(.25,.002,.12),t,.5);A.add('fx',crack,t,.5)
    if k=='clang':A.add('fx',bell(50,.8),t,.6);A.add('fx',boom,t,.7)
    if k=='jump':A.add('fx',sweep(260,880,.5)*fade(np.ones(int(.5*SR)),.03,.2),t,.3)
    if k=='land':A.add('fx',boom,t,.4);[A.add('fx',bell(m),t+j*.06,.4) for j,m in enumerate((72,76,79,84))]
    if k=='round':A.add('fx',pop,t,.9);A.add('fx',bell([72,74,76,79][n],.7),t,.35);n+=1
for t in(.55,1.05):A.add('fx',clunk,pp+t,.6)
A.voice();A.save()
