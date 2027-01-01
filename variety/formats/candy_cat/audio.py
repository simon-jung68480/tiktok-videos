from audio_lib import *
I=json.load(open('info.json'));A=Mix(I['dur']);ev=I['ev'];T=lambda k:[e[0] for e in ev if e[1]==k][0]
slow,win,eat,turn=T('slow'),T('win'),T('eat'),T('blue');D=I['dur']
wood=lambda n,d=.35:(lambda t,f:(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*4*t)*np.exp(-t*40))*ad(d,.002,.09))(tt(d),mid(n))
def meow(d=.42,f=620):
    t=tt(d);k=t/d;p=2*np.pi*np.cumsum(f*(1+.45*np.sin(np.pi*k**.7)-.25*k))/SR
    return fade((np.sin(p)+.55*np.sin(2*p)*np.sin(np.pi*k)+.3*np.sin(3*p)*np.sin(np.pi*k)**2)*np.sin(np.pi*k)**.6,.02,.08)*.5
def tune(t0,t1,bpm,g,up=0):   # marimba, pizzicato bass and shaker: no club beat
    q=60/bpm;ch=((60,64,67,72),(57,60,64,69),(65,69,72,77),(67,71,74,79));pat=(0,2,1,3,2,1,3,2)
    for i in range(int((t1-t0)/(q/2))):
        t=t0+i*q/2;c=ch[(i//8)%4];A.add('mus',wood(c[pat[i%8]]+12+up),t,.24*g,(-.3,.3)[i%2])
        if i%2==0:A.add('mus',pluck(c[0]-24+(7 if i%4==2 else 0),.4),t,.42*g)
        else:A.add('mus',hat,t,.13*g,.4)
        if i%4==2:A.add('mus',tick,t,.5*g,-.3)
tune(0,8.1,118,.8);tune(8.1,slow-.05,134,.9,2);tune(win+.35,D-.25,118,.85)
last={};sc=[60,62,64,67,69,72,74,76,79,81,84,86,88,91,96]
for e in ev:
    t,k=e[0],e[1]
    if k=='in':A.add('fx',bell(sc[e[3]-1],.7) if e[2] else wood(sc[e[3]-1]+7,.4),t,.26 if e[2] else .5,.4 if e[2] else -.4);A.add('fx',pop,t,.35)
    elif k=='swipe':A.add('fx',whoosh,t,.55);A.add('fx',meow(),t+.03,.34,.3)
    elif k in('pin','ball','floor','rim','paw') and t-last.get(k,-1)>.07:
        last[k]=t;v=min(1,e[3]/800);A.add('fx',pop,t,.1+.25*v,(-.25,.25)[e[2]]);A.add('fx',tick,t,.14*v)
for i in range(4):A.add('fx',kick,slow+.05+i*.31,.55+.1*i)
A.add('fx',sweep(200,560,win-slow)*ad(win-slow,.7,9),slow,.1)
A.add('fx',crack,win+.05,.4);A.add('fx',boom,win+.05,.35)
for j,m in enumerate((67,72,76,79,84)):A.add('fx',bell(m),win+.08+j*.07,.34)
A.add('fx',sweep(420,110,.16)*ad(.16,.004,.07),eat+.02,.8);A.add('fx',sweep(160,330,.12)*ad(.12,.004,.06),eat+.2,.6)
A.add('fx',sweep(300,1300,.6)*ad(.6,.2,.4),turn,.13);A.add('fx',meow(.5,760),turn+.95,.4,.3)
A.voice();A.save()
