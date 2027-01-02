# chiptune: square and triangle waves on the beat of the landings; yellow = clap + melody note, others = soft low tick
from audio_lib import *
I=json.load(open('info.json'));A=Mix(I['dur']);ev=I['ev'];D=I['dur'];T=lambda k:[e[0] for e in ev if e[1]==k][0]
def sq(n,d=.14,du=.25):t=tt(d);f=mid(n);return flt(np.where((f*t)%1<du,1.,-1.),5200,'low')*ad(d,.002,d*.45)*.5
def tri(n,d=.2):t=tt(d);f=mid(n);return(2*abs(2*((f*t)%1)-1)-1)*fade(np.ones(len(t)),.004,.03)
Ls=[e for e in ev if e[1] in('yes','no')];tr=T('trap');root=[45,45,41,41,48,48,43,43]
mel=[69,72,76,74,72,76,79,76,81,79,76,81,84,88];m=0
Ts=[.35]+[e[0] for e in Ls]
for i,t in enumerate(Ts):
    d=(Ts[i+1] if i+1<len(Ts) else t+.36)-t;r=root[i//2%8]
    A.add('mus',tri(r-0,d*.45),t,.5);A.add('mus',tri(r+12,d*.3),t+d/2,.34);A.add('mus',hat,t+d/2,.22,.3);A.add('mus',kick,t,.75)
    for k in range(4):A.add('mus',sq([r+12,r+19,r+24,r+19][k]+12,.09,.125),t+k*d/4,.085,(-.5,.5)[k%2])
    if i>14:A.add('mus',hat,t+d/4,.12,-.3);A.add('mus',hat,t+d*.75,.12,-.3)
for e in Ls:
    t=e[0]
    if e[1]=='yes':
        A.add('fx',clap,t,.95);A.add('fx',kick,t,.5);n=mel[m];m+=1
        A.add('fx',sq(n,.22,.5),t,.5);A.add('fx',sq(n+12,.16,.25),t+.05,.28)
    else:A.add('fx',tick,t,.35);A.add('fx',sq(40,.05),t,.16)
t0=T('enter');n=0;t=t0
while t<tr-.1:                      # drum roll before the trap
    A.add('fx',clap,t,.18+.35*(t-t0)/(tr-t0));t+=.075
A.add('fx',sweep(200,900,tr-t0)*fade(np.ones(int((tr-t0)*SR)),.1,.02),t0,.12)
A.add('fx',clap,tr,1);A.add('fx',boom,tr,.6)
buz=lambda d,f:np.sign(np.sin(2*np.pi*f*tt(d)))*fade(np.ones(int(d*SR)),.005,.05)
A.add('fx',flt(buz(.14,120),2500,'low'),tr+.05,.4);A.add('fx',flt(buz(.22,95),2500,'low'),tr+.21,.4)
s=T('spring');q=tt(.5);A.add('fx',np.sin(2*np.pi*np.cumsum(330+160*np.sin(2*np.pi*9*q)*np.exp(-q*5)+300*q)/SR)*ad(.5,.004,.2),s,.45)
for j in(0,.17):                    # two quacks
    q=tt(.13);A.add('fx',flt(2*((np.cumsum(430-900*q)/SR)%1)-1,[500,2600],'band')*ad(.13,.01,.06),s+.28+j,.8)
c=T('card')
for j,n in enumerate((72,76,79,84,79,84,88)):A.add('fx',sq(n,.2,.5),c+j*.08,.33)
t=c+.65;i=0
while t<D-.25:
    r=(45,41,48,43)[i//2%4];A.add('mus',tri(r,.2),t,.45);A.add('mus',kick,t,.55);A.add('mus',hat,t+.22,.2,.3)
    for k in range(4):A.add('mus',sq(r+24+[0,7,12,7][k],.09,.125),t+k*.11,.08,(-.5,.5)[k%2])
    t+=.44;i+=1
A.add('fx',sq(84,.3,.5),T('q'),.4)
A.voice();A.save()
