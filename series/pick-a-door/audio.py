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
nb=round(T/.4762);beat=T/nb   # about 126 bpm, quiz show
TEN=A[0]['ten'];W3=A[2]['what'];EYE=A[3]['but']+.05;LEG=A[3]['has']-.05;RUN=A[3]['legs'];J0=A[4]['jumps']-.15;J1=A[4]['they']-.06
C1=A[5]['there']-.1;C2=A[5]['three']-.72;VOTE=A[7]['picking']-.1;PL=A[7]['player'];OPEN=A[8]['door'];FLY=A[8]['takes']-.1;INS=A[8]['inside']-.05;LV=A[8]['levers']-.3;TN=A[8]['ten']
R1=[45,45,41,43];SC1=[69,72,76,81,79,76,72,74]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
def full(t): return t<B[1]['s']-.1 or B[2]['s']<=t<W3-.1 or RUN<=t<J1 or VOTE<=t<FLY+.3
def soft(t): return B[1]['s']-.1<=t<B[2]['s'] or W3-.1<=t<EYE or C1<=t<VOTE or TN<=t
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if full(t):
        add(mus,kick,t,.5)
        if i%2: add(mus,clap,t,.24)
        add(mus,hat,t+beat*.5,.16,.3)
        for k in range(2): add(mus,bass(mid(r-12+(12 if k else 0)),beat*.42),t+k*beat/2,.36)
        for x in (0,3 if r==45 else 4,7): add(mus,pl(mid(r+12+x),.14),t+beat*.5,.12,(x-4)/8)
        for k in range(2):
            if (i*2+k)%8 not in(3,6): add(mus,mar(mid(SC1[(i*3+k*2)%8])),t+k*beat/2,.24,(-.4,.4)[k])
    elif soft(t):
        add(mus,bass(mid(r-12),beat*.4),t,.28)
        add(mus,mar(mid(SC1[(i*3)%8]-12)),t+beat*.5,.22,.3);add(mus,hat,t+beat*.5,.07)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(1.2+j*.4)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d

wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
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
for b in B[1:]: add(fx,wh,b['s']-.17,.3)
for x in(TEN,A[0]['pick'],A[1]['two']-.3,A[1]['three']-.3,W3,EYE,LEG,J1,A[4]['back']-.3,C1,C2,PL,A[8]['jack'],INS,LV,A[8]['seconds']+.35): add(fx,wh,x-.2,.2)
drone(J1,C1,[38,44,50],.11);drone(INS,TN,[36,43,48],.1);drone(EYE,LEG,[43,49,55],.1)
def tick(t0,g,hi): add(fx,pl(mid(96 if hi else 91),.07),t0,g)
# one tick for each second of the clock, double near the end
ZERO=INS
for k in range(10):
    t0=k*ZERO/10;tick(t0,.24,1);tick(t0+.16,.13,0)
for k in range(4): tick(TN+k/.9,.24,1);tick(TN+k/.9+.16,.13,0)
steps=None
def steps(t0,t1,w,g):
    k=int(np.ceil(t0*w/np.pi))
    while k*np.pi/w<t1: add(fx,stp,k*np.pi/w,g);k+=1
def sizz(t0,d,g): add(fx,fade(flt(noise(d),[3000,9000],'band')*(.6+.4*np.sin(2*np.pi*13*tt(d)))+flt(noise(d),180,'low')*2,.1,.2),t0,g)
def la(t0,n,d,g):   # a door that sings
    t=tt(d);p=np.cumsum(mid(n)*(1+.012*np.sin(2*np.pi*5.5*t)))/SR;x=2*(p%1)-1;x=flt(x,[500,1100],'band')+.5*flt(x,[1800,2800],'band');add(fx,fade(x,.03,.08),t0,g)
# 1
add(fx,boom,.02,.7);steps(.02,TEN*.8,15,.2);pop(TEN,420,.16);[(boing(A[0]['pick']+i*.17,150+i*50,.24,.25),land(A[0]['pick']+.4+i*.17,.3)) for i in range(3)]
# 2
sizz(B[1]['s'],A[1]['two']-.3-B[1]['s'],.2);[la(A[1]['two']-.25+k*.2,n,.19,.2) for k,n in enumerate((64,67,71,67,72,71))]
[pop(A[1]['says']+i*.16,300,.2) for i in range(3)]
# 3 the floor
steps(B[2]['s'],W3-.05,19,.2);add(fx,fade(rum,.1,.4),B[2]['s'],.5)
for q in range(9): add(fx,thud,B[2]['s']+.05+q*.13,.34,rng.random()-.5)
bell([76,79,84],W3,.14,.1)
# 4 legs
steps(B[3]['s'],EYE-.05,17,.22);[pop(EYE+.1+k*.05,420+k*160,.3) for k in(0,1)];sting(EYE+.1,.05)
boing(LEG,110,.5,.3);add(fx,fade(growl(.25,120,190),.02,.05),LEG,.2)
for k in range(8): add(fx,thud,RUN+.07+k*.13,.45,min(.8,k*.12))
# 5 the jump
for k in range(3): add(fx,thud,B[4]['s']+k*.14,.5,-.6)
boing(J0,90,.55,.6);wind(J0,J1,.28);land(J1-.03,.8);add(fx,boom,J1,.6)
[land(J1+.03+k*.06,.3) for k in range(3)];[pop(A[4]['back']-.26+k*.06,300,.14) for k in(0,1)]
# 6
pop(A[5]['number'],300,.16);ding(A[5]['two']-.05,81)
def cloth(t0,d,g): add(fx,fade(flt(noise(d),[400,3800],'band'),.06,d*.5),t0,g)
for c,n in((C1,76),(C2,79)): cloth(c+.08,.45,.3);land(c+.5,.45);ding(c+.55,n)
# 7 and 8
add(fx,boom,B[6]['s'],.6);sting(A[6]['picking'],.04)
[(pop(VOTE+i*.13,380+i*90,.34),add(fx,clk(),VOTE+i*.13+.05,.4)) for i in range(3)];bell([69,73,76,81,85],PL-.05,.24,.07);add(fx,boom,PL-.05,.8)
# 9
add(fx,fade(growl(.4,90,150),.05,.1),OPEN,.24);boing(FLY,200,.4,.5);wind(FLY,INS,.3);steps(OPEN,INS,16,.12);ah(FLY+.1,.45,420,640,.14)
land(INS,.9);add(fx,boom,INS,1)
for i in range(3): add(fx,clk(),LV+i*.16,.9);bell([72+i*4],LV+i*.16,.26)
bell([81,84,88],A[8]['your'],.16,.08);[add(fx,hb,A[8]['turn']+.3+k*.45,.6) for k in range(4)]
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
