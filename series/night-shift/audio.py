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

A=[b['a'] for b in B]
nb=round(T/.44);beat=T/nb
def tense(t): return (.0<=t<A[1]['he']-.1) or (B[2]['s']<=t<A[4]['gus']-.1) or (A[4]['but']<=t<A[4]['and']) or (B[7]['s']<=t<A[7]['in'])
def happy(t): return (A[4]['gus']<=t<A[4]['but']-.1) or (A[6]['only']-.1<=t<B[7]['s']-.1) or (A[7]['in']<=t<A[8]['so']-.1) or (A[8]['today']-.1<=t)
def sneak(t): return A[5]['day']-.1<=t<A[6]['ran']
R1=[45,45,41,43];SC1=[69,72,75,76,75,72,69,68]
R2=[48,43,45,41];SC2=[72,76,79,84,79,76,74,79]
for i in range(nb):
    t=i*beat
    if tense(t):
        r=R1[(i//4)%4];add(mus,kick,t,.6)
        if i%2: add(mus,clap,t,.22)
        for k in(0,.5): add(mus,hat,t+k*beat,.14,.3);add(mus,bass(mid(r-12),beat*.4),t+k*beat,.38)
        for k,o in((0,0),(.5,1)): add(mus,pl(mid(SC1[(i*2+o)%8]),.25),t+k*beat,.13,(-.4,.4)[o])
    elif happy(t):
        r=R2[(i//4)%4];add(mus,kick,t,.55) if i%2==0 else add(mus,clap,t,.26)
        add(mus,hat,t+beat*.5,.15,.3);add(mus,bass(mid(r-12+(7 if i%2 else 0)),beat*.6),t,.36)
        for k,o in((0,0),(.5,1)): add(mus,pl(mid(SC2[(i*2+o)%8]+(0,-5,-3,5)[(i//4)%4]*0),.35),t+k*beat,.17,(-.4,.4)[o])
        for n in(0,4,7): add(mus,pl(mid(r+12+n-(1 if n==4 and r==45 else 0)),.4),t,.07)
    elif sneak(t):
        r=R1[(i//4)%4];add(mus,bass(mid(r-12+(7 if i%2 else 0)),beat*.3),t,.34);add(mus,hat,t+beat*.5,.14,.3)
        if i%2: add(mus,clap,t,.14)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(4+j*.7)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
bell=lambda ns,t0,g,st=.07:[add(fx,pl(mid(n),.6),t0+k*st,g) for k,n in enumerate(ns)]
bp=lambda f,d=.09:np.sin(2*np.pi*f*tt(d))*ad(d,.003,.06)
gk=lambda:(np.sin(2*np.pi*620*tt(.15))*ad(.15,.001,.03)+.5*flt(noise(.15),[900,3500],'band')*ad(.15,.001,.012))
slam=lambda:sweep(210,70,.3,.4)*ad(.3,.001,.06)+.6*np.pad(gk(),(0,int(.3*SR)-int(.15*SR)))

drone(0,A[1]['he'],[33,45,51],.1);drone(A[1]['he'],B[2]['s'],[29,41,48],.1);drone(B[3]['s'],A[3]['so'],[31,43,50],.12);drone(A[4]['but'],A[4]['and']+.3,[31,43,49],.13);drone(A[4]['and'],A[5]['opens'],[41,48,53,57],.07)
beatH(A[1]['he'],B[2]['s']-.2,.5);beatH(A[4]['and'],A[5]['opens']-.1,.45)
for b in B[1:]: add(fx,wh,b['s']-.17,.35)
for x in(A[0]['will'],A[1]['he'],A[1]['i'],A[2]['grabs'],A[2]['and'],A[3]['so'],A[3]['then'],A[4]['gus'],A[4]['but'],A[4]['and'],A[5]['day'],A[5]['and'],A[5]['just'],A[6]['ran'],A[6]['only']-.2,A[6]['see'],A[7]['in'],A[7]['and'],A[7]['joins'],A[8]['gets'],A[8]['so'],A[8]['is']): add(fx,wh,x-.2,.22)
def wind(t0,t1,g):
    d=t1-t0;n=flt(noise(d),[250,1900],'band')*(.7+.3*np.sin(2*np.pi*2.3*tt(d)));add(fx,fade(n,.04,.12),t0,g)
wind(0,B[1]['s'],.5);wind(B[1]['s'],B[2]['s'],.18);wind(A[2]['grabs'],A[2]['and'],.3);wind(B[3]['s'],A[3]['so'],.5);wind(B[4]['s'],A[4]['gus'],.45);wind(A[4]['but'],A[4]['and'],.5);wind(B[7]['s'],A[7]['in'],.35)
add(fx,boom,0,1.0);sting(.02,.05);add(fx,sweep(300,900,.5)*fade(np.ones(int(.5*SR)),.05,.2),.05,.08)
add(fx,boom,A[0]['swallow']-.05,.8)
for q in range(4): add(fx,gk(),A[1]['is']+q*.2,.55)
add(fx,boom,A[1]['run']-.05,.8);bell([69,72,76],A[1]['stay'],.22,.1)
for q in range(4): add(fx,kick,B[2]['s']+q*.12,.4)
add(fx,slam(),A[2]['grabs'],.9);add(fx,sweep(180,420,.6)*ad(.6,.2,.3),A[2]['pulls'],.18)
add(fx,sweep(420,120,.7)*ad(.7,.05,.3),A[3]['pulls'],.25);add(fx,boom,A[3]['back'],.7)
for q in range(8): add(fx,bp(700+(q%2)*220,.06),A[3]['so']+q*.1,.16,-.3)
bell([79,84],A[3]['pickle'],.22)
for q in range(2): add(fx,boom,A[3]['giant']-.15+q*.3,1.1-.4*q)
add(fx,sweep(200,1800,.55)*fade(np.ones(int(.55*SR)),.3,.05),A[4]['gus']-.62,.12)
add(fx,slam(),A[4]['gus']-.08,1.1);bell([72,76,79,84,88],A[4]['gus'],.28,.06)
sting(A[4]['mirror'],.05);bell([60,67,72,76],A[4]['sun'],.2,.14)
bell([84,79],A[5]['opens']-.05,.4,.16);add(fx,gk(),A[5]['opens']-.12,.7)
for q in range(4): add(fx,kick,A[5]['opens']+.15+q*.17,.3)
add(fx,sweep(500,1500,.2)*ad(.2,.02,.08),A[5]['looks']-.05,.2);bell([72,75],A[5]['just'],.25,.1);sting(A[5]['gus'],.045);add(fx,boom,A[5]['gus'],.6)
for q in range(6): add(fx,kick,A[6]['ran']+q*.11,.3,min(.8,-.5+q*.2))
bell([76,79,84,88,91],A[6]['see'],.24,.09)
for q in range(5): add(fx,kick,B[7]['s']+q*.13,.3)
add(fx,sweep(300,1600,.35)*ad(.35,.1,.15),A[7]['in']-.35,.2);add(fx,boom,A[7]['in'],1.0);bell([72,76,79,84,88,91],A[7]['in']+.03,.28,.05)
bell([84,88,91],A[7]['joins'],.25)
add(fx,gk(),B[8]['s']+.05,.7);bell([79,84],A[8]['rule'],.22);bell([76,79,84],A[8]['gets'],.2)
add(fx,sweep(400,1300,.22)*ad(.22,.03,.1),A[8]['the']-.05,.3);bell([84,88,91,96],A[8]['today'],.26,.08)
for q in range(3): add(fx,pl(mid([79,83,84][q]),.7),T-1.2+q*.2,.3)
for n in(48,60,64,67,72): add(fx,pl(mid(n),.8),T-.78,.26)
def radio(i,x,b):
    seg={}.get(i)
    if not seg: return x
    k=int((A[i][seg[0]]-b['v']-.03)*SR);y=x.copy();z=flt(np.concatenate([np.zeros(2000),x[k:]])[2000:],[450,3000],'band');z=np.tanh(z/abs(z).max()*3)*abs(x).max()*.75
    y[k:]=z;return y
for i,b in enumerate(B):
    x,sr=sf.read(f'n{i}.wav');x=resample_poly(x,2,1);j=int(b['v']*SR);x=radio(i,x,b);x=x[:N-j];vo[j:j+len(x)]+=x
vo=flt(vo,80,'high');vo/=abs(vo).max();vo=np.tanh(vo*1.7)*.8
env=np.convolve(abs(vo),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env/.12,0,1)
m=vo[:,None]+(mus*.62+fx*.62)*duck[:,None]
out=np.tanh(m*.9)*.95
up=resample_poly(out,4,1,axis=0);pk=np.abs(up).max(1).reshape(-1,4).max(1)
from scipy.ndimage import maximum_filter1d,uniform_filter1d
g=np.minimum(1,.5/np.maximum(maximum_filter1d(pk,481),1e-6));g=uniform_filter1d(g,241)
sf.write('mix.wav',flt(out.T,16000,'low').T*g[:,None],SR)
