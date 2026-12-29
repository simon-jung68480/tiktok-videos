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
    return (A[1]['silly']-.1<=t<A[2]['stops']) or (A[6]['and']-.1<=t<B[7]['s']-.1)
def soft(t):
    return (B[1]['s']<=t<A[1]['silly']-.1) or (B[3]['s']<=t<A[6]['and']-.1) or (B[7]['s']<=t<A[7]['and']-.1)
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
drone(0,B[1]['s'],[33,45,51],.13);drone(A[2]['stops'],B[3]['s'],[31,43,50],.12);drone(A[7]['and']-.1,B[8]['s'],[29,41,47,48],.12);drone(B[8]['s'],T,[31,43,49,55],.12)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(A[0]['inside'],B[1]['s']-.2,.6);beatH(A[2]['stops']+.1,B[3]['s']-.1,.55);beatH(A[7]['and'],B[8]['s']-.1,.5);beatH(A[8]['leave'],A[8]['something']-.2,.6);beatH(A[8]['in']+.5,T-.3,.6)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.35)
for x in(A[0]['also']-.1,A[1]['left'],A[1]['right'],A[1]['silly'],A[2]['but'],A[2]['keeps'],A[3]['tag'],A[3]['backwards'],A[4]['reflection']-.35,A[4]['and'],A[5]['only']-.28,A[6]['and'],A[6]['twice'],A[7]['and'],A[7]['back']-.22,A[8]['leave'],A[8]['something'],A[8]['move']): add(fx,wh,x-.2,.22)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
bell=lambda ns,t0,g,st=.07:[add(fx,pl(mid(n),.6),t0+k*st,g) for k,n in enumerate(ns)]
bp=lambda f,d=.09:np.sin(2*np.pi*f*tt(d))*ad(d,.003,.06)
gk=lambda:(np.sin(2*np.pi*620*tt(.15))*ad(.15,.001,.03)+.5*flt(noise(.15),[900,3500],'band')*ad(.15,.001,.012))
slam=lambda:sweep(210,70,.3,.4)*ad(.3,.001,.06)+.6*np.pad(gk(),(0,int(.3*SR)-int(.15*SR)))
# hook: both pairs of palms hit the glass
add(fx,slam(),0,1.3,-.3);add(fx,slam(),.02,1.1,.3);add(fx,boom,0,.8);sting(.03,.05)
add(fx,boom,A[0]['also']-.1,.6);sting(A[0]['also']+.05,.04)
# copies: every note is echoed on the other side
for w_,n in(('left',76),('right',79)):
    add(fx,pl(mid(n),.4),A[1][w_],.4,-.6);add(fx,pl(mid(n),.4),A[1][w_]+.09,.35,.6)
for q in range(3):
    add(fx,bp(500+q*120),B[1]['s']+.25+q*.42,.2,-.6);add(fx,bp(500+q*120),B[1]['s']+.33+q*.42,.18,.6)
bell([72,76,79,84],A[1]['dance'],.24)
# stop: record scratch, then a slow music box
add(fx,sweep(1400,120,.22)*ad(.22,.003,.1)+.4*flt(noise(.22),[600,4000],'band')*ad(.22,.003,.08),A[2]['stops'],.35);add(fx,boom,A[2]['stops']+.05,.7)
for q in range(5): add(fx,pl(mid([84,83,79,78,75][q]),.5),A[2]['keeps']+q*.23,.2,.4)
sting(A[2]['dancing'],.05)
add(fx,sweep(300,900,.16)*ad(.16,.005,.09),A[3]['tag'],.18);bell([88,84,81],A[3]['letters'],.22,.09);bell([72,79,84],A[3]['backwards'],.28)
add(fx,sweep(420,250,.3)*ad(.3,.01,.15),A[4]['monster']+.1,.2);bell([84,88,91],A[4]['reflection'],.22)
for q in range(2): add(fx,sweep(1500,700,.09)*ad(.09,.002,.04),A[4]['tired']+.05+q*.4,.22)
bell([69,65,60],A[4]['tired'],.2,.16)
c0=A[5]['only']-.28
for q in range(3):
    z=B[5]['s']+q*(c0-B[5]['s'])/3;add(fx,gk(),z,.35);add(fx,pl(mid([72,71,69][q]),.5),z+.05,.28)
add(fx,sweep(260,700,.22)*ad(.22,.01,.12),c0,.25);bell([76,81],A[5]['night'],.26,.1)
# door
cr=sweep(260,520,.5)*(np.sign(np.sin(2*np.pi*(18+30*tt(.5))*tt(.5)))*.5+.5)*fade(np.ones(int(.5*SR)),.05,.15);add(fx,cr,B[6]['s']+.15,.1)
for q,n in enumerate((76,72)): add(fx,np.sin(2*np.pi*mid(n)*tt(.9))*ad(.9,.004,.35),A[6]['door']+q*.2,.24)
a0=A[6]['and']-.08
for q in range(12):   # burgers land
    z=a0+(q-4)/7.5
    if z>=a0: add(fx,sweep(320+q*30,150+q*15,.1)*ad(.1,.002,.04),z,.45,(-.3,.3)[q%2])
bell([84,88,91,96],A[6]['fast'],.24)
# empty mirror
for q in range(4): add(fx,kick,B[7]['s']+q*.2,.22)
add(fx,boom,A[7]['and']-.08,.9);sting(A[7]['and']-.05,.05)
for q in range(3): add(fx,bp(700,.12),A[7]['nobody']+.1+q*.25,.14)
add(fx,sweep(700,200,.3)*ad(.3,.005,.15),A[7]['back']-.2,.28)
add(fx,boom,B[8]['s'],.8);sting(A[8]['four'],.04)
z0=A[8]['empty']-.1;n_=len(tt(A[8]['move']-z0));bz=np.sin(2*np.pi*120*tt(A[8]['move']-z0))*(rng.random(n_//2400+1).repeat(2400)[:n_]>.6);add(fx,fade(flt(bz,2500,'low'),.05,.2),z0,.07)
rm=flt(noise(.9),140,'low');rm/=abs(rm).max();add(fx,fade(rm,.1,.3),A[8]['something']-.1,.55);sting(A[8]['something'],.05)
add(fx,slam(),A[8]['move'],1.4,-.3);add(fx,slam(),A[8]['move']+.03,1.2,.3);add(fx,boom,A[8]['move'],1.0);sting(A[8]['move']+.02,.07)
for q in range(3): add(fx,gk(),A[8]['move']+.95+q*.22,.5,.4)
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
