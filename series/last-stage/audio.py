import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
SR=48000;tl=json.load(open('tl.json'));B=tl['B'];T=tl['T'];N=int(T*SR);rng=np.random.default_rng(4)
mus=np.zeros((N,2));fx=np.zeros((N,2));vo=np.zeros(N)
def add(b,x,t,g=1,pan=0):
    i=int(t*SR)
    if i>=N or i<0:return
    x=x[:N-i]*g;b[i:i+len(x),0]+=x*(1-max(0,pan));b[i:i+len(x),1]+=x*(1+min(0,pan))
tt=lambda d:np.arange(int(d*SR))/SR
flt=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def ad(n,a,d):t=tt(n);return np.minimum(1,t/a)*np.exp(-t/d)
def sweep(f0,f1,d,p=1):t=tt(d);f=f0*(f1/f0)**((t/d)**p);return np.sin(2*np.pi*np.cumsum(f)/SR)
noise=lambda d:rng.standard_normal(int(d*SR))
fade=lambda x,a=.01,b=.05:x*np.minimum(1,np.arange(len(x))/(a*SR))*np.minimum(1,np.arange(len(x))[::-1]/(b*SR))
kick=sweep(150,45,.28,.4)*ad(.28,.002,.1); hat=flt(noise(.06),8000,'high')*ad(.06,.001,.015); clap=flt(noise(.18),[900,5000],'band')*ad(.18,.002,.05)
def pl(f,d=.3):t=tt(d);return (np.sign(np.sin(2*np.pi*f*t))*.35+np.sin(2*np.pi*f*t)*.6)*ad(d,.004,.09)
def bass(f,d):t=tt(d);return flt(2*((f*t)%1)-1,380,'low')*fade(np.ones(len(t)),.01,.04)
mid=lambda n:440*2**((n-69)/12)
nb=round(T/.461);beat=T/nb
A=[b['a'] for b in B]
soft0,joy=B[3]['s'],B[5]['s']
calm0,calm1=B[7]['s'],A[7]['never']-.1
ch=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
for i in range(nb):
    t=i*beat;c=ch[(i//4)%4]
    on=t<A[1]['but']-.1 or A[2]['landing']-.1<=t<B[3]['s'] or A[4]['every']-.15<=t<calm0 or A[7]['alone']-.05<=t<T-1.0
    if t>=A[3]['the']: c=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]][(i//4)%4]
    if on:
        add(mus,kick,t,.75); add(mus,hat,t+beat/2,.16,.3)
        if i%2: add(mus,clap,t,.28)
        add(mus,bass(mid(c[0]-24),beat*.46),t,.34); add(mus,bass(mid(c[0]-24),beat*.4),t+beat/2,.28)
        for k in range(4): add(mus,pl(mid([c[0],c[1],c[2],c[1]+12][k]+12)),t+k*beat/4,.12,(-.4,.4)[k%2])
    elif t>=B[3]['s'] and t<T-1.0:
        c=[[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]][(i//4)%4]
        d=1.4;x=tt(d);f=mid(c[(0,2,1,3)[i%4]]+12);add(mus,(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*ad(d,.004,.35),t,.22,(-.3,.3)[i%2])
for n in(48,60,64,67,72): x=tt(1.2);add(mus,fade(np.sin(2*np.pi*mid(n)*x)*np.exp(-x/.7),.01,.4),T-1.2,.13)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(4+j*.7)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.4,.3),t0,g)
drone(0,A[1]['but'],[33,45,51],.09);drone(A[1]['but'],A[2]['landing'],[31,43,49],.1);drone(B[3]['s'],A[4]['every'],[48,55,60],.07);drone(calm0,A[7]['alone'],[48,55,64],.07)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(A[1]['but'],A[2]['landing']-.2,.5)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.4)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45); jump=sweep(260,720,.16)*ad(.16,.005,.09)
pop=sweep(500,180,.09)*ad(.09,.002,.04)
add(fx,boom,.02,.9)
air=lambda t0,t1,g:add(fx,fade((lambda x:x/abs(x).max())(flt(noise(t1-t0),[250,2200],'band')),.12,.12),t0,g)
air(0,B[1]['s'],.35);air(B[2]['s'],A[2]['landing'],.35)
for x in(A[0]['block'],A[1]['but'],A[2]['landing']-.05,A[3]['the'],A[3]['changing'],A[4]['then'],A[5]['now'],A[5]['wide'],A[6]['they'],A[6]['around']+.65,A[7]['and'],A[8]['so']): add(fx,wh,x-.2,.28)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)

thud=sweep(130,42,.35,.5)*ad(.35,.002,.12)
steps=flt(noise(.07),[300,2500],'band')*ad(.07,.002,.02)
chime=lambda t0,ns,g=.3,d=.07:[add(fx,pl(mid(n),.6),t0+k*d,g) for k,n in enumerate(ns)]
for k in range(16): add(fx,pop,.1+k*.16,.35,rng.uniform(-.7,.7))
r=flt(noise(B[1]['s']),140,'low');add(fx,fade(r/abs(r).max(),.05,.4),0,.6);add(fx,boom,A[0]['block']-.06,.7)
for k in range(11): add(fx,steps,B[1]['s']+k*.16,.4,(-.4,.4)[k%2])
sting(A[1]['but'],.04)
for k,n in enumerate([64,60]): add(fx,pl(mid(n),.5),A[1]['no']+k*.2,.25)
for k in range(12): add(fx,pop,B[2]['s']+k*.15,.35,rng.uniform(-.7,.7))
L=A[2]['landing']+.02
for k in range(13):
    if L+k*.125<B[3]['s']: add(fx,thud,L+k*.125,.7);add(fx,pl(mid([60,62,64,67,69,72,74,76,79,81,84,86,88][k]),.4),L+k*.125,.22)
chime(A[3]['stealing'],[72,76,79],.25);add(fx,boom,A[3]['the'],.6)
for k in range(14): add(fx,pop,A[3]['the']+.1+k*.16,.28,rng.uniform(-.7,.7))
add(fx,sweep(500,180,.5)*fade(np.ones(int(.5*SR)),.02,.1),A[4]['folds']+.1,.15)
S1,S2=A[4]['down']+.1,A[4]['98']+.5
for x in(S1,S2): add(fx,boom,x,1);add(fx,thud,x,.9)
chime(S2+.03,[72,76,79],.28)
for k in range(32): add(fx,thud if k%2==0 else pop,A[4]['every']+.04+k*.042,.4,rng.uniform(-.5,.5));add(fx,pl(mid(60+[0,2,4,7,9][k%5]+12*(k//5%3)),.2),A[4]['every']+.04+k*.042,.1)
add(fx,wh,B[5]['s'],.4)
sp=lambda t0,g:[add(fx,pl(rng.uniform(1400,3400),.12),t0+rng.uniform(0,.9),g,rng.uniform(-.8,.8)) for _ in range(28)]
add(fx,boom,A[5]['now'],.9);chime(A[5]['now'],[60,64,67,72,76,79,84],.32,.09);sp(A[5]['now'],.05)
for k in range(13): add(fx,steps,B[6]['s']+k*.13,.4,rng.uniform(-.6,.6))
chime(A[6]['turn'],[72,76,79],.28,.12)
t0=A[6]['around']+.6;add(fx,boom,t0,.6)
for k in range(24): add(fx,steps,t0+k*.045,.35,rng.uniform(-.8,.8))
for k in range(5): add(fx,wh,A[7]['and']+k*.16,.22)
add(fx,thud,A[7]['and']+.9,.9)
for w,n in(('never',67),('climb',72),('alone',76)): add(fx,thud,A[7][w]-.03,.8);add(fx,pl(mid(n),.6),A[7][w]-.03,.38)
chime(A[7]['alone']+.12,[79,84],.25)
add(fx,sweep(90,240,.8)*fade(np.ones(int(.8*SR)),.1,.3),A[8]['is']-.35,.2);add(fx,boom,A[8]['open'],.8);chime(A[8]['open'],[72,76,79,84,88],.32);sp(A[8]['open'],.06);sp(A[8]['so'],.05)
chime(A[8]['with']+.5,[72,79,84,88],.3,.1)
for i,b in enumerate(B):
    x,sr=sf.read(f'n{i}.wav');x=resample_poly(x,2,1);j=int(b['v']*SR);x=x[:N-j];vo[j:j+len(x)]+=x
vo=flt(vo,80,'high');vo/=abs(vo).max();vo=np.tanh(vo*1.7)*.8
env=np.convolve(abs(vo),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env/.12,0,1)
m=vo[:,None]+(mus*.62+fx*.62)*duck[:,None]
sf.write('mix.wav',np.tanh(m*1.02)*.89,SR)
