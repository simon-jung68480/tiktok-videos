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
    return (A[6]['he']-.05<=t<B[8]['s']-.1)
def soft(t):  # tiptoe plucks only
    return (B[1]['s']<=t<A[2]['ice']-.1) or (B[3]['s']<=t<A[5]['out']-.1)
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
drone(0,B[1]['s'],[33,45,51],.12);drone(A[2]['ice'],B[3]['s'],[31,43,50],.09);drone(A[5]['out'],A[6]['he'],[29,41,47,48],.12);drone(B[8]['s'],T,[31,43,49,55],.11)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(A[2]['ice'],A[2]['eyes'],.65);beatH(A[5]['a'],A[6]['he']-.1,.6);beatH(B[8]['s']+.2,T-.3,.7)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.35)
for x in(A[0]['and'],A[1]['but'],A[2]['ice'],A[2]['two'],A[3]['very'],A[3]['cold']-.4,A[4]['or'],A[5]['a'],A[6]['not'],A[6]['he'],A[6]['they'],A[7]['always'],A[7]['with'],A[8]['at'],A[8]['do'],A[8]['let']): add(fx,wh,x-.2,.22)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
bell=lambda ns,t0,g,st=.07:[add(fx,pl(mid(n),.6),t0+k*st,g) for k,n in enumerate(ns)]
# freezer knocks (same times as the picture)
kn=lambda:(sweep(210,75,.3,.4)*ad(.3,.001,.05)+.5*flt(noise(.3),[250,1600],'band')*ad(.3,.001,.025)+.25*np.sin(2*np.pi*430*tt(.3))*ad(.3,.001,.07))
for t0,g in((0,1.3),(.25,1.3),(.95,.7),(1.17,.7),(1.8,.9),(2.0,.9),(2.3,.9),(2.62,1.2)): add(fx,kn(),t0,g)
add(fx,boom,0,.8)
rat=lambda:np.sin(2*np.pi*310*tt(.4)*(1+.15*tt(.4)))*fade(np.ones(int(.4*SR)),.1,.15)*(np.sign(np.sin(2*np.pi*38*tt(.4)))*.5+.5)
add(fx,rat(),A[0]['and'],.07);add(fx,rat(),A[0]['get'],.07)
bell([69,65],A[1]['sorry'],.22,.18)
# door creak + cold air
cr=sweep(260,520,.6)*(np.sign(np.sin(2*np.pi*(18+30*tt(.6))*tt(.6)))*.5+.5)*fade(np.ones(int(.6*SR)),.05,.15);add(fx,cr,A[2]['pulls']+.1,.12)
air=flt(noise(B[5]['s']-A[2]['door']),[300,1800],'band');add(fx,fade(air/abs(air).max(),.3,.4),A[2]['door'],.16)
add(fx,boom,A[2]['ice'],.6)
bp=lambda f,d=.09:np.sin(2*np.pi*f*tt(d))*ad(d,.003,.06)
for x in(A[2]['two']+.12,A[2]['eyes']+.08): add(fx,bp(900,.12),x,.3);add(fx,bp(1300,.12),x+.07,.3)
bell([72,76,79,84],B[3]['s']+.04,.28)
for k in range(9): add(fx,hat,A[3]['cold']-.35+k*.09,.35);add(fx,bp(2100,.03),A[3]['cold']-.35+k*.09,.12)   # teeth
add(fx,sweep(300,900,.16)*ad(.16,.005,.09),A[4]['close'],.12)
add(fx,sweep(700,200,.3)*ad(.3,.005,.15),A[4]['eat'],.28);add(fx,sweep(420,180,.1)*ad(.1,.002,.04),A[4]['eat']+.3,.4)
# lights out, hand
add(fx,sweep(420,40,.6)*fade(np.ones(int(.6*SR)),.005,.3),A[5]['out']-.05,.3);add(fx,kick,A[5]['out']-.05,.9)
add(fx,boom,A[5]['a'],.95);sting(A[5]['a'],.06)
rm=flt(noise(.8),140,'low');rm/=abs(rm).max();add(fx,fade(rm,.1,.3),A[5]['hand'],.5)
add(fx,sweep(300,900,.25)*ad(.25,.01,.15),A[5]['through']+.05,.25)
add(fx,boom,B[6]['s'],.7);sting(B[6]['s']+.05,.045)
bell([72,76,79,84,88],A[6]['he']-.03,.32);add(fx,sweep(260,520,.2)*ad(.2,.01,.1),A[6]['hugs'],.22)
bell([76,79,84,88,91],A[6]['they'],.26,.06)
bell([79,84],A[7]['why'],.3);add(fx,bp(1500),A[7]['always'],.25);bell([84,88,91],A[7]['pickles'],.24)
# rule three, front door
add(fx,boom,B[8]['s'],.8);sting(A[8]['three'],.05)
for k,n in enumerate((76,72)): add(fx,np.sin(2*np.pi*mid(n)*tt(.9))*ad(.9,.004,.35),A[8]['yourself']+.05+k*.3,.3)  # door bell
add(fx,boom,A[8]['door'],.9);sting(A[8]['door'],.06)
gk=lambda:(np.sin(2*np.pi*620*tt(.15))*ad(.15,.001,.03)+.5*flt(noise(.15),[900,3500],'band')*ad(.15,.001,.012))
for d in(.42,.64,.86): add(fx,gk(),A[8]['in']+d,.6)      # knock on glass
sting(A[8]['in']+.95,.04)
bz=np.sin(2*np.pi*120*tt(T-A[8]['at']-.02))*(rng.random(len(tt(T-A[8]['at']-.02))//2400+1).repeat(2400)[:len(tt(T-A[8]['at']-.02))]>.6);add(fx,fade(flt(bz,2500,'low'),.05,.2),A[8]['at'],.05)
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
sf.write('mix.wav',np.tanh(m*.9)*.95,SR)
