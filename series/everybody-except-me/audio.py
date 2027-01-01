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
nb=round(T/.5);beat=T/nb
CLK=A[7]['jump']+.42;MOON=A[5]['it']-.1;SHD=A[4]['something']-.1;OUT=A[8]['they']-.06
def on(t): return B[8]['s']+.02<=t<OUT-.1
def soft(t): return .1<=t<SHD
def fly(t): return A[6]['he']-.1<=t<A[6]['but'] or A[7]['so']-.1<=t<CLK-.3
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

drone(SHD,MOON,[36,42,48],.12);drone(MOON,A[6]['he'],[48,55,60,64],.09);drone(A[6]['but'],B[7]['s'],[45,52,57],.08);drone(OUT,T,[57,64,69,72],.055)
beatH(A[4]['something'],MOON-.2,.5);beatH(A[6]['but'],A[6]['me']-.1,.45);beatH(A[8]['everybody'],T-.3,.55)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(A[0]['froze'],1.95,A[1]['so'],A[2]['still'],A[3]['and'],A[4]['us']+.3,A[5]['and'],A[6]['but'],A[6]['me'],A[7]['and'],A[8]['but'],OUT,A[8]['everybody']): add(fx,wh,x-.2,.2)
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
def ah(t0,d,f0,f1,g):
    t=tt(d);p=np.cumsum(f0*(f1/f0)**(t/d)*(1+.02*np.sin(2*np.pi*9*t)))/SR;x=2*(p%1)-1;x=flt(x,[600,1300],'band')+.5*flt(x,[200,600],'band')+.35*flt(noise(d),[1500,5000],'band');add(fx,fade(x[:len(t)],.06,.06),t0,g)
def snore(t0,g):   # one breath in, one little whistle out
    x=growl(.85,70,88)*(.6+.4*np.sin(2*np.pi*19*tt(.85)));add(fx,x,t0,g);add(fx,fade(sweep(900,520,.7),.15,.4)+.3*fade(flt(noise(.7),[700,2500],'band'),.2,.4),t0+1.0,g*.3)
def shh(t0,g,d=.4): add(fx,fade(flt(noise(d),[2500,8000],'band'),.06,.2),t0,g)
def crickets(t0,t1,g):
    k=0
    while t0+k*.37<t1: add(fx,fade(sweep(4300,4200,.05),.01,.02)*(.6+.4*np.sin(2*np.pi*60*tt(.05))),t0+k*.37,g,(-.5,.5)[k%2]);k+=1
def cheer(t0,t1,g):
    d=t1-t0
    for q in range(26):
        dd=.35+rng.random()*.4;ah(t0+rng.random()*max(.05,d-dd),dd,230+rng.random()*260,300+rng.random()*330,g*(.5+rng.random()*.5))
def shutter(t0,g): # two clacks and a flash whine
    add(fx,flt(noise(.05),[1200,7000],'band')*ad(.05,.001,.012),t0,g);add(fx,thud,t0,g*.5);add(fx,flt(noise(.07),[900,6000],'band')*ad(.07,.001,.018),t0+.09,g*.9)
squeak=lambda t0,g,f=1500:add(fx,fade(sweep(f,f*1.35,.09),.02,.04),t0,g)
# 1 the tape stop, then only her steps
add(fx,fade(sweep(900,40,.4,.7),.01,.05),.02,.3);add(fx,boom,.05,.7)
for k,n in enumerate((96,91,88)): add(fx,pl(mid(n),.5),.2+k*.09,.12)
steps(.05,A[0]['froze']-.1,12,.14);[add(fx,clk(),1.95+k*.35,.1) for k in range(4)];[pop(A[0]['froze']+k*.12,520+k*40,.1) for k in range(3)]
# 2 poke, marker
for k in range(3): t0=A[1]['poke']+.1+(.25+k)*6.283/13;pop(t0,300+60*k,.3);boing(t0+.03,210,.09,.2)
MS,ME=A[1]['draw']-.05,A[1]['moustache']+.25;n_=int((ME-MS)/.11)
for k in range(n_): squeak(MS+k*.11,.1,1300+250*(k%3))
bell([76,79,84],ME,.16,.07)
# 3 tickle, a slow spin in midair
for k in range(14): add(fx,pl(mid((84,86,88)[k%3]),.07),A[2]['tickle']+k*.11,.09,(-.3,.3)[k%2])
add(fx,fade(sweep(500,240,.9),.05,.3),A[2]['still']-.05,.1);[add(fx,pl(mid(n),.25),A[2]['nothing']+.1+k*.17,.18) for k,n in enumerate((64,60))]
# 4 the empty spot and the hat
steps(B[3]['s'],A[3]['spot'],11,.13);ding(A[3]['spot'],79);bell([72,76,79,84],A[3]['hat']-.05,.16,.06);add(fx,boom,A[3]['name'],.45)
# 5 shadow
add(fx,rum*fade(np.ones(len(rum)),.3,.5),SHD,.5);wind(SHD,A[4]['us']+.2,.28);add(fx,boom,A[4]['moves'],.6);pop(A[4]['up'],240,.2)
# 6 the moon and his camera
add(fx,fade(sweep(1300,260,.7),.05,.3),MOON,.12);bell([60,64,67,72,76,79,84],MOON+.05,.22,.06);add(fx,boom,MOON,.8)
add(fx,fade(sweep(200,600,.3),.02,.1),A[5]['holding']-.1,.14);add(fx,clk(),A[5]['holding']+.2,.3);shutter(A[5]['camera'],.35);ding(A[5]['camera']+.05,88)
# 7 viewfinder beeps, then an alarm on the empty place
for k in range(8): add(fx,np.sin(2*np.pi*1760*tt(.05))*fade(np.ones(len(tt(.05))),.005,.02),B[6]['s']+.05+k*.16,.1)
q=A[6]['one']
while q<A[6]['me']-.2: add(fx,np.sin(2*np.pi*880*tt(.09))*fade(np.ones(len(tt(.09))),.005,.03),q,.13);q+=.4
pop(A[6]['me']-.02,330,.3);add(fx,boom,A[6]['me'],.6)
# 8 hat on, jump, click
pop(A[7]['grab'],420,.22);pop(A[7]['hat']+.12,260,.3);boing(A[7]['jump']-.1,140,.35,.45)
shutter(CLK,.9);add(fx,boom,CLK,1.0);add(fx,fade(sweep(2200,5200,.5),.01,.4),CLK+.03,.05);bell([72,76,79,84,88,91],CLK+.05,.2,.04)
# 9 everybody moves again, then the suitcases
cheer(CLK+.25,A[8]['but'],.05);land(B[8]['s'],.5);[add(fx,clap,B[8]['s']+rng.random()*1.0,.06,rng.random()-.5) for q in range(36)]
add(fx,thud,B[8]['s']+.33,.6);scrib(A[8]['behind']-.1,.75,.16);sting(A[8]['behind'],.04)
for q in range(14): add(fx,thud,OUT+rng.random()*.5,.16,rng.random()-.5);add(fx,clk(),OUT+.15+rng.random()*.5,.12,rng.random()-.5)
add(fx,boom,A[8]['everybody'],.55);bell([81,80,76],T-.95,.16,.14)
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
sf.write('mix.wav',flt(out.T,16000,'low').T*g[:,None]*1.15,SR)
