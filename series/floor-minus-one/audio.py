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
nb=round(T/.5357);beat=T/nb   # chase then warm, 112 bpm, 6/8 feel in the deep, marimba on land
def on(t): return t<A[1]['the'] or (A[1]['a']-.1<=t<B[3]['s']+.55) or (A[6]['their']-.1<=t<A[7]['drawing']-.1)
def soft(t): return (A[4]['tag']-.05<=t<A[6]['their']-.1) or (A[7]['drawing']-.1<=t<A[8]['he'])
R1=[50,57,55,57];SC1=[74,78,81,83,86,83,81,78]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if on(t):
        chase=t<B[3]['s']+1
        if chase and i%2: add(mus,kick,t,.5)
        add(mus,kick,t,.55) if i%2==0 else add(mus,clap,t,.2)
        add(mus,hat,t+beat*.5,.15,.3)
        add(mus,bass(mid(r-12+(7 if i%4==3 else 0)),beat*.6),t,.4)
        for k in range(2): add(mus,mar(mid(SC1[(i*3+k*2)%8])),t+k*beat/2,.26,(-.4,.4)[k])
        add(mus,mar(mid(r+12)),t,.16)
    elif soft(t):
        add(mus,bass(mid(r-12),beat*.5),t,.25)
        add(mus,mar(mid(SC1[(i*3)%8]-12)),t+beat*.5,.2,.3)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(1.2+j*.4)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
drone(A[1]['the'],A[1]['a']-.1,[38,50,57],.12);drone(A[3]['end'],A[4]['very'],[31,43,49],.14);drone(A[4]['very'],A[4]['tag'],[38,50,57],.1);drone(A[8]['he'],A[8]['minus'],[33,45,51],.13);drone(A[8]['minus'],T,[38,50,57,61],.12)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(A[3]['end']+.2,B[4]['s']+.1,.5);beatH(A[8]['and']-.5,A[8]['turns']-.1,.55)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(A[0]['chasing'],A[1]['him'],A[1]['a'],A[2]['climbs']-.2,A[2]['but'],A[3]['and'],A[3]['paw'],A[4]['and'],A[5]['on'],A[5]['ben'],A[6]['their'],A[7]['and'],A[7]['drawing'],A[8]['he'],A[8]['drawing']): add(fx,wh,x-.2,.2)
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
# 1
add(fx,boom,0,.8);add(fx,growl(.9,85,60),.02,.5);stomps(0,B[1]['s'],8.5,.75);steps(0,B[1]['s'],15,.16)
# 2
door_(B[1]['s']+.05);ding(B[1]['s']+.05,78);add(fx,boom,A[1]['him']+.05,.8);add(fx,growl(.8,60,95),A[1]['him']+.08,.55)
stomps(A[1]['a'],B[2]['s'],8.5,.5)
# 3
stomps(B[2]['s'],A[2]['climbs']-.25,8.5,.7);steps(B[2]['s'],A[2]['climbs']-.25,15,.2)
c0=A[2]['climbs']-.25;c1=A[2]['but']-.05
for q in range(1,5):
    tq=c0+(c1-c0)*(q-.4)/4.2
    if tq<c1: add(fx,sweep(300+q*60,620+q*110,.13)*ad(.13,.005,.05),tq-.12,.24);add(fx,sweep(190+q*25,120,.09)*ad(.09,.001,.03),tq+.03,.5)
stomps(A[2]['but'],B[3]['s'],10,.85);steps(A[2]['but'],B[3]['s'],15,.16);add(fx,growl(.9,65,105),A[2]['is'],.5)
# 4
e=A[3]['end']+.05;add(fx,boom,e,.8);sting(e,.06);add(fx,fade(sweep(500,120,.9),.05,.2),A[3]['paw'],.12)
add(fx,growl(.8,75,55),A[3]['and'],.45)
# 5
h=A[4]['touches']+.12;add(fx,sweep(160,80,.2)*ad(.2,.004,.06),h,.6)
for q in range(2): add(fx,sweep(240,300,.1)*ad(.1,.008,.04),A[4]['very']+.19+q*.785,.28)
g0=A[4]['tag']-.06;bell([74,78,81,86,90],g0,.28);add(fx,boom,g0,.35);add(fx,sweep(400,1300,.12)*ad(.12,.003,.05),g0,.3)
# 6
add(fx,thud,B[5]['s']+.02,.6);scrib(A[5]['on'],.5,.1);scrib(A[5]['crayon'],.45,.13);bell([81,86],A[5]['ben'],.28,.1)
# 7
bell([74,78,81,85],A[6]['lost'],.2,.12);t=A[6]['their']-.1;add(fx,sweep(1400,500,.4)*ad(.4,.02,.2),t,.14)
steps(t,B[7]['s'],13,.18)
for q,nn in enumerate((86,83,79,83,86,90)): add(fx,pl(mid(nn),.7),t+.1+q*.22,.13,.3)
# 8
h=A[7]['tags']+.18;add(fx,sweep(260,620,.25)*ad(.25,.01,.12),h-.4,.25);add(fx,sweep(700,1200,.07)*ad(.07,.002,.03),h,.5);add(fx,flt(noise(.3),[1200,7000],'band')*ad(.3,.001,.08),h,.3);bell([74,78,81,86,90,93],h,.27,.06);add(fx,thud,h+.42,.25)
pa=flt(noise(.35),[2000,8000],'band')*ad(.35,.03,.1);add(fx,pa,A[7]['gets'],.18);add(fx,pa,A[7]['drawing']-.08,.2)
# 9
scrib(B[8]['s']+.1,.7,.12);g0=A[8]['he']-.08;add(fx,sweep(700,120,.35)*ad(.35,.004,.18),g0,.3);add(fx,fade(rum[:int(1.1*SR)],.05,.2),g0,.7);add(fx,fade(sweep(420,80,1.0),.05,.3),g0,.1)
m0=A[8]['minus']-.1;add(fx,boom,m0,.55);ding(m0+.02,76);door_(m0+.05);scrib(m0+.5,1.6,.05)
s1=A[8]['turns']+.02;s2=A[8]['its']+.12
scrib(s1-.05,.25,.22);scrib(s2-.05,.3,.26);add(fx,boom,s2,.8);sting(s2+.02,.07)
for q,nn in enumerate((86,83,79,78)): add(fx,pl(mid(nn),.9),s2+.45+q*.26,.14,.3)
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
sf.write('mix.wav',flt(out.T,16000,'low').T*g[:,None]*.82,SR)
