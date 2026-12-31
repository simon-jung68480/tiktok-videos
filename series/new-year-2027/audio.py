from audio_lib import *
J=json.load(open('tl.json'));B=J['B'];T=J['T'];a=[b['a'] for b in B];Z=a[3]['one']+.62;A=Mix(T)
crk=lambda t,g=.3:[A.add('fx',crack[:int(.05*SR)],t+rng.uniform(.1,.9),g*rng.uniform(.2,.6),rng.uniform(-.8,.8)) for _ in range(14)]
A.beat(0,B[3]['s'],124,g=.7);A.add('fx',boom,.02,.5)
for i in range(1,10):A.add('fx',tick,Z-i,.9);A.add('fx',tick,Z-i+.03,.4)
A.add('fx',sweep(160,110,.3)*ad(.3,.01,.1),a[0]['six'],.5)
for x in(a[1]['pushes'],a[1]['leo']+.35):A.add('fx',flt(noise(.5),[80,500],'band')*np.sin(np.pi*tt(.5)/.5),x,.5)
A.add('fx',sweep(400,120,.5)*ad(.5,.01,.25),a[1]['nothing'],.4)
for b in B[1:]:A.add('fx',whoosh,b['s']-.16,.4)
for k,x in enumerate(('three','two','one')):A.add('fx',boom,a[3][x],.7);A.add('fx',bell(72+k*2),a[3][x],.4)
r=noise(1.9);A.add('fx',flt(r,[400,5000],'band')*(tt(1.9)/1.9)**2,Z-1.9,.22);A.add('fx',sweep(260,900,.4)*ad(.4,.02,.2),a[3]['one']-.1,.3)
A.add('fx',boom,Z,1.2);A.add('fx',crack,Z,.9)
for j,m in enumerate((72,76,79,84,88,91)):A.add('fx',bell(m),Z+.05+j*.06,.4)
A.beat(Z+.1,T-.5,128,((60,64,67),(55,59,62),(57,60,64),(53,57,60)),.9)
t=Z+.05
while t<T-1:A.add('fx',boom,t,.28,rng.uniform(-.6,.6));crk(t);t+=.42
A.voice();A.save()
