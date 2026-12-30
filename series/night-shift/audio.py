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
nb=round(T/.5);beat=T/nb   # sneaky swing, 120 bpm
def on(t):
    return (A[1]['it']-.1<=t<B[2]['s']) or (A[5]['just']-.1<=t<B[6]['s']-.1)
def soft(t):
    return (B[1]['s']<=t<A[1]['it']-.1) or (B[3]['s']<=t<A[4]['i']-.1) or (B[6]['s']<=t<A[6]['ran']-.1) or (B[7]['s']<=t<B[8]['s']-.1)
R1=[45,45,41,40];SC1=[69,72,75,76,75,72,69,68]
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if on(t):
        add(mus,kick,t,.6) if i%2==0 else add(mus,clap,t,.24)
        add(mus,hat,t+beat*.66,.16,.3)
        add(mus,bass(mid(r-12+(7 if i%2 else 0)),beat*.4),t,.4)
        for k,o in((0,0),(.66,1)): add(mus,pl(mid(SC1[(i*2+o)%8]),.3),t+k*beat,.16,(-.4,.4)[o])
    elif soft(t):
        add(mus,bass(mid(r-12+(6 if i%2 else 0)),beat*.3),t,.3)
        add(mus,pl(mid(SC1[(i*2)%8]+12),.25),t+beat*.66,.1,.3)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(4+j*.7)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
drone(0,B[1]['s'],[33,45,51],.13);drone(B[2]['s'],B[3]['s'],[31,43,50],.12);drone(A[4]['i']-.1,A[5]['light'],[29,41,47,48],.12);drone(A[6]['ran'],B[7]['s'],[29,41,46],.12);drone(B[8]['s'],T,[31,43,49,55],.12)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(.45,B[1]['s']-.2,.6);beatH(B[2]['s']+.1,B[3]['s']-.1,.55);beatH(A[4]['wrote'],A[5]['light']-.2,.55);beatH(A[8]['somebody'],T-.3,.6)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.35)
for x in(A[0]['but'],A[1]['it'],A[1]['trying'],A[1]['very'],A[2]['and'],A[3]['backwards']+.2,A[3]['person'],A[4]['reads'],A[4]['i'],A[5]['just'],A[5]['first'],A[6]['ran'],A[6]['and'],A[6]['pulled']+.2,A[7]['keep'],A[8]['sunrise'],A[8]['somebody'],A[8]['mirror']): add(fx,wh,x-.2,.22)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
bell=lambda ns,t0,g,st=.07:[add(fx,pl(mid(n),.6),t0+k*st,g) for k,n in enumerate(ns)]
bp=lambda f,d=.09:np.sin(2*np.pi*f*tt(d))*ad(d,.003,.06)
gk=lambda:(np.sin(2*np.pi*620*tt(.15))*ad(.15,.001,.03)+.5*flt(noise(.15),[900,3500],'band')*ad(.15,.001,.012))
slam=lambda:sweep(210,70,.3,.4)*ad(.3,.001,.06)+.6*np.pad(gk(),(0,int(.3*SR)-int(.15*SR)))
# hook: both pairs of palms hit the glass
add(fx,slam(),0,1.3,-.3);add(fx,slam(),.02,1.1,.3);add(fx,boom,0,.8);sting(.03,.05)
add(fx,boom,A[0]['but']-.1,.6);sting(A[0]['not'],.04)
pass
bell([76,79],A[1]['waves'],.3)
for q in range(6): add(fx,bp(260+(q%2)*140,.12),A[1]['it']+q*.14,.22,(-.4,.4)[q%2])
for q in range(5): add(fx,pl(mid([72,71,75,70,66][q]),.3),A[1]['trying']+q*.2,.26)
add(fx,sweep(900,180,.3)*ad(.3,.005,.14),A[1]['very']+.05,.3);add(fx,gk(),A[1]['very']+.28,.4)
# breath on the glass, then a squeaky finger
br=flt(noise(.9),[300,1800],'band')*np.sin(np.pi*tt(.9)/.9)**1.5;add(fx,br,A[2]['breathes'],.6)
sq0=A[2]['and'];k_=9
for q in range(k_):
    z=sq0+q*(B[3]['s']-.1-sq0)/k_;add(fx,sweep(1100+rng.random()*500,1500+rng.random()*600,.1)*ad(.1,.01,.05),z,.13,(-.4+.8*q/k_))
for q in range(3): add(fx,bp(500-q*70,.12),A[3]['letters']+.1+q*.25,.18)
sting(A[3]['backwards'],.03);bell([79,84],A[3]['one'],.28)
for q in range(4): add(fx,flt(noise(.07),[700,3000],'band')*ad(.07,.002,.02),A[3]['person']+.05+q*.28,.5)
bell([72,76,79],A[4]['reflection'],.22);add(fx,boom,A[4]['i']-.08,.9);sting(A[4]['i']-.05,.05)
# light switch, reveal
add(fx,gk(),A[5]['light']-.1,1.1);add(fx,sweep(120,2400,.4)*ad(.4,.2,.2),A[5]['light']-.1,.08);bell([72,76,79,84,88],A[5]['light']+.02,.26,.06)
bell([79,83,86],A[5]['gus'],.26);bell([84,88,91],A[5]['worker'],.2)
# long ago : music box, running feet, the pull
for q in range(4): add(fx,pl(mid([81,79,76,72][q]),.6),B[6]['s']+.1+q*.3,.28)
for q in range(6): add(fx,kick,A[6]['ran']+q*.1,.3,min(.8,q*.15))
n_=1.0;add(fx,fade(flt(noise(n_),[200,2600],'band')*(tt(n_)/n_)**2,.05,.08),A[6]['pulled']-.88,.8)
add(fx,sweep(200,1500,.7)*fade(np.ones(int(.7*SR)),.3,.05),A[6]['pulled']-.58,.12)
add(fx,boom,A[6]['pulled']+.12,1.0);add(fx,sweep(1500,220,.7)*ad(.7,.01,.35),A[6]['pulled']+.15,.16)
for q in range(4): add(fx,flt(noise(.12),[1500,7000],'band')*ad(.12,.01,.04),B[7]['s']+q*.14+.05,.4,(-.4,.4)[q%2])
bell([76,79,84,88],A[7]['keep'],.26,.1);bell([84,91],A[7]['safe'],.2)
add(fx,boom,B[8]['s'],.8);sting(A[8]['five'],.04)
for q in range(3): add(fx,pl(mid([64,68,71][q]),.8),A[8]['sunrise']+q*.12,.24)
add(fx,boom,A[8]['somebody']-.1,.6)
add(fx,boom,A[8]['mirror']-.1,1.0);sting(A[8]['mirror']-.05,.06);add(fx,wh,A[8]['mirror']+.4,.3);sting(A[8]['mirror']+.55,.05)
z=A[8]['mirror']+.3
while z<T-.1: add(fx,gk(),z,.25);z+=.3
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
