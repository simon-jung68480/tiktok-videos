from audio_lib import *
I=json.load(open('info.json'));A=Mix(I['dur']);ev=I['ev'];H=[e[0] for e in ev if e[1]=='double'];card=[e[0] for e in ev if e[1]=='card'][0];end=H[-1]
sc=[57,60,64,67,69,72,76,79,81]
for i,t in enumerate(H):
    A.add('fx',kick,t,.9);A.add('fx',bell(sc[i]+12,1.2),t,.55);A.add('fx',pluck(sc[i],.5),t,.6)
    # a run of pops, more of them at each doubling
    n=min(26,2**min(i+1,5))
    for j in range(n):A.add('fx',pop,t+.02+j*.28/n,.28,float(rng.uniform(-.5,.5)))
    if i>5:A.add('fx',boom,t,.3+.1*(i-5))
for t,k,v in ev:
    if k=='tap':A.add('fx',tick,t,.35*min(1,v/600),float(rng.uniform(-.4,.4)));A.add('fx',pluck(81+int(rng.integers(0,3))*3,.12),t,.1*min(1,v/600))
# low pulse that gets faster, then a rise before the last hit
t=0
while t<end-.1:
    A.add('mus',bass(33,.16),t,.4);A.add('mus',hat,t+.1,.12);t+=.5-.28*t/end
A.add('mus',pad((45,52,57),end),0,.08)
d=end-H[-2];A.add('fx',sweep(200,900,d)*np.linspace(0,1,int(d*SR)),H[-2],.16)
A.add('fx',crack,end,.6);A.add('fx',boom,end,.8)
for j,m in enumerate((69,73,76,81,85,88)):A.add('fx',bell(m),card+j*.06,.4)
A.add('fx',whoosh,card-.1,.5);A.add('fx',pluck(88,.4),card+.65,.4);A.add('mus',pad((45,57,61,64),I['dur']-card),card,.12)
A.save()
