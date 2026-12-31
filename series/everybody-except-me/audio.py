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
nb=round(T/.4839);beat=T/nb   # about 124 bpm, bouncy
J1=A[1]['they']-.05;J3=A[3]['everybody']+.25;KICK=A[4]['kicks']-.02;HIC=A[7]['hiccups']-.02;J8=A[8]['jump']-.12;BUT=A[8]['but']-.06
def on(t): return (t<A[1]['bell']-.4) or (J1<=t<B[2]['s']) or (A[8]['next']-.1<=t<BUT-.1)
def soft(t): return B[2]['s']<=t<A[2]['he']-.1 or A[6]['my']-.1<=t<HIC-.3
def fly(t): return A[4]['into']-.1<=t<A[5]['and']
R1=[48,55,53,55];SC1=[72,76,79,84,81,79,76,74]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if on(t):
        add(mus,kick,t,.5) if i%2==0 else add(mus,clap,t,.24)
        add(mus,hat,t+beat*.5,.15,.3)
        add(mus,bass(mid(r-12+(7 if i%2 else 0)),beat*.5),t,.4)
        for x in (0,4,7): add(mus,pl(mid(r+12+x),.16),t+beat*.5,.12,(x-4)/8)
        for k in range(2):
            if (i*2+k)%8 not in(3,6): add(mus,mar(mid(SC1[(i*3+k*2)%8])),t+k*beat/2,.28,(-.4,.4)[k])
    elif soft(t):
        add(mus,bass(mid(r-12),beat*.4),t,.26)
        add(mus,mar(mid(SC1[(i*3)%8]-12)),t+beat*.5,.26,.3)
    elif fly(t):
        for k in range(4): add(mus,mar(mid(SC1[(i*4+k*3)%8]+(i%2)*12)),t+k*beat/4,.17,(-.5,.5)[k%2])
        add(mus,bass(mid(r-12),beat*.9),t,.22)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(1.2+j*.4)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d

drone(A[2]['he']-.1,B[3]['s'],[43,49,50],.12);drone(B[3]['s'],KICK,[36,43,48],.12);drone(A[5]['and'],A[6]['eyes']-.1,[41,47,53],.11);drone(A[6]['eyes'],HIC-.1,[48,55,60,64],.07);drone(BUT,T,[36,43,49],.13)
beatH(A[3]['jumps'],KICK-.1,.4);beatH(A[8]['except']+1.1,T-.3,.55)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(A[0]['except'],A[1]['bell']-.35,A[1]['they'],A[1]['baker']-.25,A[1]['dog']-.3,A[2]['looks'],A[2]['he'],J3-.5,A[3]['and'],A[4]['into'],A[5]['clouds']-.6,A[5]['and'],A[6]['my'],A[8]['next'],A[8]['but'],A[8]['except']): add(fx,wh,x-.2,.2)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
bell=lambda ns,t0,g,st=.07:[add(fx,pl(mid(n),.6),t0+k*st,g) for k,n in enumerate(ns)]
blp=lambda f:sweep(f,f*2.1,.09)*ad(.09,.008,.05)
def bubbles(t0,t1,n,g):
    for q in range(n): add(fx,blp(280+rng.random()*620),t0+(t1-t0)*rng.random(),g*(.5+rng.random()*.6),rng.random()-.5)
ding=lambda t,n=81:[add(fx,np.sin(2*np.pi*mid(m)*tt(1.1))*ad(1.1,.003,.4),t+k*.17,.24) for k,m in enumerate((n,n-4))]
rum=flt(noise(1.3),130,'low');rum/=abs(rum).max()
thud=sweep(95,34,.4,.5)*ad(.4,.002,.12)+.25*flt(noise(.4),300,'low')*ad(.4,.002,.06)
def stomps(t0,t1,w,g):   # one per half cycle of the bear's run
    k=int(np.ceil(t0*w/np.pi))
    while k*np.pi/w<t1: add(fx,thud,k*np.pi/w,g,(-.25,.25)[k%2]);k+=1
stp=flt(noise(.07),[700,3500],'band')*ad(.07,.001,.018)
def steps(t0,t1,w,g):
    k=int(np.ceil(t0*w/np.pi))
    while k*np.pi/w<t1: add(fx,stp,k*np.pi/w,g);k+=1
def growl(d,f0,f1):
    t=tt(d);p=np.cumsum(f0*(f1/f0)**(t/d))/SR;x=(2*(p%1)-1)*(1+.6*np.sin(2*np.pi*27*t));return flt(x,[90,900],'band')*np.sin(np.pi*t/d)**.6
clk=lambda:np.sin(2*np.pi*900*tt(.05))*ad(.05,.001,.01)+.5*flt(noise(.05),[1500,6000],'band')*ad(.05,.001,.008)
def door_(t0): add(fx,fade(flt(noise(.55),[300,2200],'band'),.1,.2),t0,.09)
def scrib(t0,d,g):   # crayon on paper
    t=tt(d);add(fx,flt(noise(d),[1800,6500],'band')*np.abs(np.sin(2*np.pi*5.5*t))**1.5*fade(np.ones(len(t)),.02,.05),t0,g)

def rub(t0,t1,g):   # rubber on paper, in time with the picture (26 rad/s)
    d=t1-t0;t=tt(d);q=np.abs(np.sin(13*(t0+t)))**1.2
    add(fx,flt(noise(d),[350,2600],'band')*q*fade(np.ones(len(t)),.03,.06),t0,g)
    k=int(np.ceil(t0*13/np.pi))
    while k*np.pi/13<t1: add(fx,sweep(420,560,.09)*ad(.09,.02,.04),k*np.pi/13,g*.35,(-.3,.3)[k%2]);k+=1
pop=lambda t0,f=500,g=.3:add(fx,sweep(f,f*2.2,.1)*ad(.1,.004,.04),t0,g)
crash=flt(noise(1),[300,6000],'band')*ad(1,.002,.2)
def bell_(t0,g,f=392):
    t=tt(1.8);x=sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t/d) for m,a,d in((.5,.5,1.2),(1,1,.8),(1.19,.55,.6),(1.5,.35,.5),(2,.5,.4),(2.74,.3,.25),(4.1,.2,.12)));add(fx,fade(x,.002,.2),t0,g)
boing=lambda t0,f=180,g=.3,d=.35:add(fx,sweep(f,f*2.6,d,.6)*ad(d,.01,.16),t0,g)
def crowdboing(t0,g):
    for q in range(9): boing(t0+rng.random()*.09,150+rng.random()*220,g*(.4+rng.random()*.4))
def land(t0,g):
    add(fx,thud,t0,g);
    for q in range(10): add(fx,stp,t0+rng.random()*.09,g*.45,rng.random()-.5)
def wind(t0,t1,g):
    d=t1-t0;t=tt(d);add(fx,fade(flt(noise(d),[250,1500],'band')*(.7+.3*np.sin(2*np.pi*1.7*t)),.15,.25),t0,g)
# 1
crowdboing(.02,.16);land(1.02,.9);pop(1.1,300,.25);pop(A[0]['me']-.05,240,.22)
# 2
steps(B[1]['s'],A[1]['bell']-.4,8,.16)
for q in range(3): bell_(A[1]['bell']-.15+q*.29,.2)
crowdboing(J1-.1,.2);land(J1+.8,.8);boing(A[1]['baker']-.4,140,.4,.45);boing(A[1]['dog']-.48,260,.4,.4)
def bark(t0): x=sweep(620,330,.11)*ad(.11,.006,.06)+.5*flt(noise(.11),[500,2500],'band')*ad(.11,.004,.04);add(fx,x,t0,.34)
bark(A[1]['dog']+.3);bark(A[1]['dog']+.47) if A[1]['dog']+.6<B[2]['s'] else None
# 3
for q in range(3): add(fx,clk(),B[2]['s']+.2+q*.33,.35)
pop(A[2]['feet'],260,.2);add(fx,boom,A[2]['big'],.6);sting(A[2]['big'],.045)
# 4
for q in range(5): bell_(B[3]['s']+.02+q*.2,.25,330)
crowdboing(J3,.34);pop(A[3]['i'],220,.2);pop(A[3]['not'],180,.24)
# 5
add(fx,fade(rum[:int(1.1*SR)],.5,.1),KICK-1.1,.9);add(fx,boom,KICK,1.1);add(fx,crash,KICK,.35);add(fx,fade(sweep(180,1500,1.1),.02,.4),KICK,.16);wind(KICK+.1,B[5]['s'],.2)
# 6
wind(B[5]['s'],A[5]['and'],.2);add(fx,fade(flt(noise(.7),[300,3000],'band'),.2,.4),A[5]['clouds']-.6,.25);add(fx,fade(sweep(900,260,1.0),.05,.3),A[5]['and'],.1)
# 7
add(fx,boom,A[6]['eyes']-.05,.8);pop(A[6]['eyes']-.05,220,.4);pop(A[6]['eyes']+.05,260,.4);bell([60,64,67,72,76,79,84],A[6]['my']-.05,.24,.07);add(fx,fade(flt(noise(2.2),[200,900],'band')*(.5+.5*np.sin(2*np.pi*.6*tt(2.2))),.3,.5),A[6]['my'],.18)
# 8 gulp then hic
add(fx,sweep(260,110,.22)*ad(.22,.03,.1),A[7]['turtle'],.4)
hic=np.concatenate([sweep(190,620,.12,.7),sweep(620,240,.1)]);hic=(hic+.4*np.sign(hic))*np.minimum(1,np.arange(len(hic))/300)*np.minimum(1,np.arange(len(hic))[::-1]/1500);add(fx,hic,HIC,.6);add(fx,boom,HIC+.05,.9);add(fx,crash,HIC+.08,.14)
# 9
g0=A[8]['catch'];add(fx,fade(sweep(1100,300,.4),.02,.1),g0-.38,.14);add(fx,thud,g0+.05,.7);boing(g0+.13,160,.3);bell([72,76,79],g0+.15,.22)
crowdboing(J8,.26);boing(J8,240,.35,.4);bell([72,76,79,84,88],J8+.1,.24,.06);land(J8+1.1,.6) if J8+1.1<BUT else None
for q in range(12): add(fx,fade(flt(noise(.12),[600,5000],'band'),.01,.06)*ad(.12,.004,.04),BUT+q*.05+rng.random()*.03,.3,rng.random()-.5)
pop(A[8]['except'],240,.25);pop(A[8]['except']+.55,200,.25)
g0=A[8]['except']+1.05;add(fx,boom,g0,.85);sting(g0,.05);add(fx,fade(rum,.2,.5),g0-.1,.8)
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
sf.write('mix.wav',flt(out.T,16000,'low').T*g[:,None]*1.02,SR)
