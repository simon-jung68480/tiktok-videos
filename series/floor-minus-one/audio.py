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
nb=round(T/.5357);beat=T/nb   # adventure, 112 bpm, 6/8 feel in the deep, marimba on land
def on(t): return (A[4]['now']-.1<=t<A[5]['hits']) or (A[6]['it']-.05<=t<A[7]['and']-.1) or (B[8]['s']<=t<A[8]['the']-.1)
def soft(t): return (B[1]['s']<=t<A[1]['should']-.1) or (B[2]['s']<=t<A[2]['touches']) or (A[7]['and']-.1<=t<B[8]['s'])
R1=[50,57,55,57];SC1=[74,78,81,83,86,83,81,78]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if on(t):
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
drone(0,B[1]['s'],[31,43,50],.13);drone(A[1]['should']-.1,B[2]['s'],[33,45,51],.13);drone(A[2]['touches'],A[4]['now'],[31,43,49],.12);drone(A[5]['hits'],A[6]['it'],[38,50,57],.1);drone(A[8]['the'],A[8]['minus'],[33,45,51],.13);drone(A[8]['minus'],T,[38,50,57,61],.11)
# water rumble under every under water moment
def under(t0,t1,g):
    n=flt(rng.standard_normal(int((t1-t0)*SR)),320,'low');add(fx,fade(n/abs(n).max(),.15,.2),t0,g)
under(0,B[1]['s'],.22);under(B[2]['s'],B[3]['s'],.12);under(B[3]['s'],A[6]['it'],.24)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(A[0]['behind'],B[1]['s']-.2,.6);beatH(A[3]['and'],A[3]['opens']-.2,.55);beatH(A[8]['sign'],A[8]['back']-.2,.6)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(A[0]['behind']+.1,A[1]['should'],A[2]['in']-.3,A[2]['touches'],A[3]['and'],A[3]['opens'],A[4]['now'],A[5]['wall']+.12,A[7]['and'],A[8]['sign']): add(fx,wh,x-.2,.2)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
bell=lambda ns,t0,g,st=.07:[add(fx,pl(mid(n),.6),t0+k*st,g) for k,n in enumerate(ns)]
blp=lambda f:sweep(f,f*2.1,.09)*ad(.09,.008,.05)
def bubbles(t0,t1,n,g):
    for q in range(n): add(fx,blp(280+rng.random()*620),t0+(t1-t0)*rng.random(),g*(.5+rng.random()*.6),rng.random()-.5)
ding=lambda t,n=81:[add(fx,np.sin(2*np.pi*mid(m)*tt(1.1))*ad(1.1,.003,.4),t+k*.17,.24) for k,m in enumerate((n,n-4))]
rum=flt(noise(1.3),130,'low');rum/=abs(rum).max()
# 1
add(fx,boom,0,.9);sting(.03,.05);bubbles(0,B[1]['s'],14,.2)
wl=lambda d,f0,f1:(sweep(f0,f1,d,.7)+.4*np.sin(2*np.pi*np.cumsum(f0*2*(f1/f0)**(tt(d)/d))/SR))*np.sin(np.pi*tt(d)/d)**1.2
add(fx,wl(1.0,150,95),.15,.3)
# 2
clk=lambda:np.sin(2*np.pi*900*tt(.05))*ad(.05,.001,.01)+.5*flt(noise(.05),[1500,6000],'band')*ad(.05,.001,.008)
pr=A[1]['pressed']+.1;add(fx,clk(),pr,.7);add(fx,boom,pr+.02,.6);add(fx,np.sin(2*np.pi*180*tt(.5))*np.sign(np.sin(2*np.pi*9*tt(.5)))*fade(np.ones(int(.5*SR)),.01,.1),pr+.15,.1)
z=A[1]['should']-.08;add(fx,fade(rum[:int((B[2]['s']-z)*SR)],.05,.2),z,.7);add(fx,fade(sweep(420,110,1.0),.05,.3),z,.09);ding(A[1]['exist']+.1)
# 3
add(fx,fade(flt(noise(.55),[300,2200],'band'),.1,.2),B[2]['s'],.09);bubbles(B[2]['s'],A[2]['touches'],10,.17)
for q in range(3): add(fx,sweep(500+q*160,1100+q*200,.16)*ad(.16,.006,.07),A[2]['touches']+q*.16,.26,(-.3,.3)[q%2])
# 4
sp=flt(noise(.8),[250,3000],'band')*ad(.8,.01,.22);add(fx,sp,B[3]['s'],.45);add(fx,boom,B[3]['s'],.6);bubbles(B[3]['s'],B[3]['s']+.9,16,.25)
add(fx,boom,A[3]['and'],.7);add(fx,wl(1.3,70,130),A[3]['opens']-.15,.55);sting(A[3]['mouth']-.2,.05)
# 5
b0=A[4]['blows']-.1;b1=A[4]['bubble'];add(fx,sweep(160,620,b1-b0)*np.sin(np.pi*tt(b1-b0)/(b1-b0))*(1+.4*np.sin(2*np.pi*13*tt(b1-b0))),b0,.24)
add(fx,sweep(500,1500,.1)*ad(.1,.002,.04),b1,.5);bell([74,78,81,86],A[4]['now'],.24);bubbles(A[4]['now'],B[5]['s'],8,.18)
# 6
bubbles(B[5]['s'],A[5]['hits'],8,.18);h=A[5]['hits']+.06
gl=sum(np.sin(2*np.pi*f*tt(1.2))*ad(1.2,.002,d) for f,d in((1180,.3),(2710,.18),(4350,.09)));add(fx,gl,h,.28);add(fx,sweep(210,70,.3,.4)*ad(.3,.001,.06),h,1.1)
for q in range(3): add(fx,gl[:int(.4*SR)]*ad(.4,.001,.05)[:int(.4*SR)],A[5]['wall']+.3+q*.35,.16)
# 7 : zoom out, then the lobby opens up
a0=A[6]['it']-.05;a1=A[6]['bowl']+.2;n=tt(a1-a0);add(fx,fade(flt(noise(a1-a0),[300,3500],'band')[:len(n)]*(n/n[-1])**1.5,.02,.05),a0,.16);add(fx,sweep(200,900,a1-a0)*(n/n[-1]),a0,.1)
add(fx,boom,a1,.7);bell([74,78,81,86,90],a1,.28);add(fx,np.sin(2*np.pi*2100*tt(1.2))*ad(1.2,.001,.4)+.5*np.sin(2*np.pi*3300*tt(1.2))*ad(1.2,.001,.25),A[6]['lobby'],.12,.4)
# 8
bell([81,86],A[7]['goldfish'],.26,.1);bubbles(B[7]['s'],A[7]['and'],6,.18);add(fx,sweep(700,220,.35)*ad(.35,.01,.18),A[7]['smaller'],.22);add(fx,gl[:int(.8*SR)],A[7]['key']-.05,.12);add(fx,boom,A[7]['key'],.4)
# 9
u0=A[8]['up'];add(fx,clk(),u0,.7);bell([78,83],u0+.02,.2);g0=A[8]['the']-.08
add(fx,sweep(700,120,.35)*ad(.35,.004,.18),g0,.3);add(fx,fade(rum,.05,.2),g0,.75);add(fx,fade(sweep(420,80,1.3),.05,.3),g0,.1);add(fx,boom,g0,.7)
m0=A[8]['minus']-.1;add(fx,boom,m0,.6);ding(m0+.02,78);add(fx,fade(flt(noise(.55),[300,2200],'band'),.1,.2),m0+.1,.07)
for q,nn in enumerate((86,83,79,83,86,90)): add(fx,pl(mid(nn),.7),A[8]['sign']+q*.21,.16,.3)   # music box
bk=A[8]['back'];add(fx,sweep(120,480,.3)*ad(.3,.02,.16),bk,.3);add(fx,boom,bk+.1,.9);sting(bk+.12,.06)
for q in range(2): add(fx,blp(500),A[8]['ben']+.47+q*.1,.2)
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
