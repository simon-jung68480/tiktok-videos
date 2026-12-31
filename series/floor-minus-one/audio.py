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
def on(t): return B[4]['s']-.05<=t<A[5]['the']-.1 or A[5]['monster']-.35<=t<B[6]['s'] or t<A[0]['in']
def soft(t): return (B[1]['s']<=t<B[2]['s']) or (A[6]['light']<=t<A[8]['so']-.05)
R1=[53,60,58,60];SC1=[77,81,84,86,89,86,84,81]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if on(t):
        chase=t>17
        if chase and i%2: add(mus,kick,t,.5)
        add(mus,kick,t,.55) if i%2==0 else add(mus,clap,t,.2)
        add(mus,hat,t+beat*.5,.15,.3)
        add(mus,bass(mid(r-12+(7 if i%4==3 else 0)),beat*.6),t,.4)
        for k in range(2): add(mus,mar(mid(SC1[(i*3+k*2)%8])),t+k*beat/2,.26,(-.4,.4)[k])
        add(mus,mar(mid(r+12)),t,.16)
    elif soft(t):
        add(mus,bass(mid(r-12),beat*.5),t,.25)
        add(mus,mar(mid(SC1[(i*3)%8]-12)),t+beat*.5,.24,.3);add(mus,mar(mid(SC1[(i*3+4)%8])),t,.16,-.3);add(mus,hat,t+beat*.5,.07,.2)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(1.2+j*.4)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
drone(B[2]['s'],B[3]['s'],[31,43,49],.12);drone(A[3]['a'],B[4]['s'],[29,41,47],.17);drone(A[5]['the'],A[5]['monster'],[33,45,51],.1);drone(A[8]['so']-.05,T,[31,43,50],.13);drone(A[8]['five']-.1,T,[55,62,67],.045)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(.1,A[0]['in'],.5);beatH(A[3]['a'],B[4]['s']-.1,.45);beatH(A[8]['so'],T-.5,.5)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(A[0]['in'],A[1]['and'],A[2]['there'],A[3]['a'],A[3]['long'],A[4]['the'],A[5]['the'],A[5]['monster']-.3,A[6]['in'],A[6]['just'],A[7]['then'],A[8]['so'],A[8]['pressing'],A[8]['five']): add(fx,wh,x-.2,.2)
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
rus=lambda t0,g=.2,d=.35:add(fx,fade(flt(noise(d),[400,3200],'band'),.08,.15),t0,g)
# 1
add(fx,boom,0,.8);sting(.02,.05)
for q in(.25,.6,.95): rus(q,.12)
for q in range(5): pop(A[0]['in']+q*.35,700+90*(q%2),.13)
rus(A[0]['old'],.2)
# 2
steps(B[1]['s'],A[1]['and'],8,.35)
for q in range(4): rus(A[1]['and']+.1+q*.35,.14+.03*q)
add(fx,fade(sweep(160,420,1.1),.2,.2),A[1]['blanket'],.09)
# 3 scream: a funny one
g0=A[2]['screams']-.08;t_=tt(.75);f_=np.interp(t_,[0,.15,.75],[420,980,700])*(1+.05*np.sin(2*np.pi*13*t_));p_=np.cumsum(f_)/SR
add(fx,fade(flt(2*(p_%1)-1,[500,3000],'band'),.03,.2),g0,.2);add(fx,boom,g0,.8);add(fx,crash,g0,.2)
rus(A[2]['there'],.2);pop(A[2]['monster'],300,.3);add(fx,boom,A[2]['monster'],.4)
# 4
add(fx,wh,A[3]['turns'],.3);g0=A[3]['a'];add(fx,boom,g0,1);add(fx,fade(rum,.05,.4),g0,.6);sting(g0,.07)
g0=A[3]['long'];add(fx,growl(1.0,70,48),g0,.3)
sn=flt(noise(.12),[2500,9000],'band')*ad(.12,.002,.03)
for q in range(3): add(fx,sn,A[3]['claws']+q*.13,.22,(-.3,0,.3)[q])
# 5
add(fx,fade(sweep(260,620,.45),.04,.12),A[4]['one']-.12,.16);pop(A[4]['hand'],600,.3)
g0=A[4]['shadow']+.5;add(fx,fade(sweep(80,170,.65),.05,.15),g0,.5);add(fx,boom,g0+.6,.7)
# 6
pop(B[5]['s']+.05,300,.3);g0=A[5]['the']-.06
for q in range(3): add(fx,clk(),A[5]['crayons']+q*.1,.4)
bell([72,76,79],A[5]['crayons'],.26);bell([77,81,84,89],A[5]['ben']-.05,.28);add(fx,kick,A[5]['ben'],.7)
# 7 light
g0=A[6]['light']-.02;add(fx,clk(),g0-.12,.9);add(fx,clk(),g0,1.1);bell([65,72,77,81,84],g0,.24,.04)
rus(A[6]['bed']-.1,.35,.5);pop(A[6]['bed']+.3,380,.35);bell([84,88,91],A[6]['ben'],.2);pop(A[6]['five'],520,.22);bell([77,81,84,89],A[6]['old']-.2,.2)
# 8
pa=flt(noise(.35),[2000,8000],'band')*ad(.35,.03,.1);add(fx,pa,B[7]['s']+.05,.22);bell([81,84],A[7]['lift'],.18)
scrib(A[7]['got']-.1,A[7]['door']+.2-A[7]['got'],.42);add(fx,boom,A[7]['door']+.08,.6)
# 9
add(fx,pa,B[8]['s']+.05,.2)
for q,x in enumerate((A[8]['only'],A[8]['three'],A[8]['floors'])): scrib(x-.08,.16,.4);pop(x-.04,420+110*q,.3)
add(fx,boom,A[8]['so']-.05,.5);g0=A[8]['pressing']-.12+.22;add(fx,clk(),g0,1.2);add(fx,thud,g0,.8);ding(g0+.12,67)
g0=A[8]['five']-.05;door_(g0);door_(g0+.4);add(fx,boom,g0+.35,1);add(fx,fade(rum,.2,.4),g0,.5);sting(g0+.4,.06)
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
