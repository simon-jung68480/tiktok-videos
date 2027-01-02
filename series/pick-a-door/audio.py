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
WQ=A[0]['whose']-.08;RN=B[1]['s'];HD=A[1]['three']-.35;DV=A[1]['hides']-.08;HI=A[2]['his']-.08;F1=A[3]['moves'];F2=A[3]['the']-.08;SEE=A[4]['inside']+.25;EY=A[5]['there']-.08
ZM=B[6]['s'];LAST=B[7]['s'];SO=A[7]['so']-.1;PICK=A[7]['picks']-.08;CH=A[7]['up']+.12;OUT=B[8]['s'];TY=A[8]['but']-.08;SH=A[8]['and']-.1;WH=A[8]['whose']-.08
R1=[45,45,41,43];SC1=[69,72,76,81,79,76,72,74]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
def full(t): return RN<=t<B[2]['s']-.05 or F2<=t<B[4]['s']-.05 or PICK<=t<TY-.05
def soft(t): return .5<=t<RN or B[2]['s']<=t<F2 or LAST<=t<PICK-.1 or TY+.3<=t<SH or WH<=t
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
for x in(WQ,HD,HI,F2,SEE,EY,SO,PICK,CH,TY,SH): add(fx,wh,x-.2,.2)
drone(B[4]['s'],EY,[45,52,57],.08);drone(EY,ZM,[38,44,50],.13);drone(ZM,LAST,[45,52,59,64],.1);drone(SH,WH+.3,[38,44],.12)
def tick(t0,g,hi): add(fx,pl(mid(96 if hi else 91),.07),t0,g)
# one tick for each second of the clock, double near the end
ZERO=PICK
for k in range(10):
    t0=k*ZERO/10;tick(t0,.24,1);tick(t0+.16,.13,0)
for k in range(4): tick(WH+k/.9,.24,1);tick(WH+k/.9+.16,.13,0)
steps=None
def steps(t0,t1,w,g):
    k=int(np.ceil(t0*w/np.pi))
    while k*np.pi/w<t1: add(fx,stp,k*np.pi/w,g);k+=1
def sizz(t0,d,g): add(fx,fade(flt(noise(d),[3000,9000],'band')*(.6+.4*np.sin(2*np.pi*13*tt(d)))+flt(noise(d),180,'low')*2,.1,.2),t0,g)
def la(t0,n,d,g):   # a door that sings
    t=tt(d);p=np.cumsum(mid(n)*(1+.012*np.sin(2*np.pi*5.5*t)))/SR;x=2*(p%1)-1;x=flt(x,[500,1100],'band')+.5*flt(x,[1800,2800],'band');add(fx,fade(x,.03,.08),t0,g)
def lever(t0,g=.9): add(fx,sweep(260,120,.2)*ad(.2,.02,.1),t0,.25*g);add(fx,clk(),t0+.03,g);add(fx,thud,t0+.17,.8*g);add(fx,clk(),t0+.19,g)
def cricket(t0):
    for k in range(3): add(fx,np.sin(2*np.pi*4300*tt(.035))*np.sin(np.pi*tt(.035)/.035),t0+k*.06,.1,.4)
def popc(t0,t1,n,g):
    for q in range(n): add(fx,sweep(500+rng.random()*500,1500,.035)*ad(.035,.002,.012)+.5*flt(noise(.035),[1200,6000],'band')*ad(.035,.001,.008),t0+(t1-t0)*rng.random(),g*(.4+rng.random()*.6),rng.random()-.5)
def jingle(t0,t1,g):
    t=t0
    while t<t1: add(fx,np.sin(2*np.pi*mid([88,91,95,100,103][rng.integers(5)])*tt(.5))*ad(.5,.004,.14),t,g,rng.random()-.5);t+=.11+.1*rng.random()
# 1
add(fx,boom,.02,1);add(fx,crash,.02,.12);add(fx,rum,.1,.5);sting(.1,.035);[bell([72+i*4],A[0][w]-.05,.2) for i,w in enumerate(('one','two','three'))]
# 2
steps(RN,HD,18,.24);ah(RN+.08,.7,620,780,.12);add(fx,boom,RN+.1,.5);boing(HD,170,.28,.4);popc(DV,DV+.5,45,.4);add(fx,thud,DV,.6);[pop(DV+.45+k*.1,520+k*120,.16) for k in range(2)]
# 3
cricket(B[2]['s']+.45);cricket(B[2]['s']+.75);pop(HI,420,.25);door_(HI+.1);bell([69,76],A[2]['inside'],.13,.12)
# 4 the finger: a squeak on each bend of the picture (13 rad/s)
def bend(t0,t1,g,f=420):
    k=int(np.ceil(t0*13/np.pi))
    while k*np.pi/13<t1: add(fx,sweep(f,f*(1.5 if k%2 else .7),.12)*ad(.12,.01,.05),k*np.pi/13,g,(-.2,.2)[k%2]);k+=1
bend(F1,F2,.14);add(fx,boom,F2,.8);bend(F2,B[4]['s']-.05,.2,210)
# 5
cloth=lambda t0,d,g:add(fx,fade(flt(noise(d),[400,3800],'band'),.06,d*.5),t0,g)
cloth(B[4]['s'],.5,.2);bell([76,83,88],SEE,.15,.09);[bell([88+k*3],A[4]['looking']+k*.14,.1) for k in range(4)]
# 6
add(fx,boom,EY,1);add(fx,rum,EY,.7);sting(EY+.05,.045);ah(EY+.15,.8,560,720,.1)
# 7 endless zoom: three layers that keep falling
d_=LAST-ZM
for k in range(3): add(fx,fade(sweep(900/2**k,90/2**k,d_),.4,.3),ZM,.07)
wind(ZM,LAST,.22)
for k in range(3): add(fx,wh,ZM+d_*(.3+.27*k),.5);bell([88-5*k,81-5*k],ZM+d_*(.3+.27*k)+.1,.12)
# 8
pop(A[7]['only'],520,.3);ding(A[7]['only'],84);ding(A[7]['leave'],88);wind(SO,PICK,.25);add(fx,thud,PICK,.9);boing(PICK+.03,190,.3,.3);add(fx,fade(sweep(180,620,CH-PICK),.03,.08),PICK,.14)
[pop(CH+.12+k*.2,420*1.5**k,.24) for k in range(3)];[bell([72+k*7],CH+.14+k*.2,.16) for k in range(3)]
# 9
add(fx,fade(sweep(200,1100,TY-OUT),.05,.08),OUT,.16);wind(OUT,TY,.35);add(fx,stp,TY+.27,.8);pop(TY+.28,900,.25);bell([93,88],A[8]['tiny'],.14,.1)
add(fx,fade(sweep(70,34,WH-SH+.2),.4,.2),SH,.5);add(fx,rum,SH+.2,.6);ah(SH+.3,.9,900,1100,.06);add(fx,boom,WH,.8);beatH(WH+.3,T-.3,.62)
[bell([76+i*4],A[8][w]-.05,.2) for i,w in enumerate(('one','two','three'))]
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
