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
    return (B[1]['s']-.05<=t<A[2]['crackled']-.1) or (A[6]['very']-.1<=t<A[7]['rule']-.1)
def soft(t):  # tiptoe plucks only
    return (A[2]['one']<=t<A[3]['no']) or (B[5]['s']<=t<A[5]['tonight']-.1)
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
drone(0,B[1]['s'],[33,45,51],.12);drone(A[2]['crackled'],B[4]['s'],[33,45,46],.06);drone(B[4]['s'],B[5]['s'],[31,43,49,50],.11)
drone(A[5]['tonight'],A[6]['very'],[29,41,47,48],.12);drone(A[7]['rule'],T,[31,43,49,55],.11)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(.15,A[0]['that'],.75);beatH(B[4]['s'],A[4]['look'],.65);beatH(A[5]['tonight']+.3,B[6]['s'],.6)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.35)
for x in(A[0]['that'],A[1]['it'],A[2]['one'],A[2]['and'],A[4]['i'],A[5]['statue'],A[6]['hungry'],A[7]['he'],A[7]['good'],A[8]['never'],A[8]['so']): add(fx,wh,x-.2,.22)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)
add(fx,boom,.02,.8);add(fx,boom,A[0]['midnight'],.8);sting(A[0]['midnight'],.05)
for k in range(2): add(fx,pl(mid(60),.9),A[0]['midnight']+k*.35,.3)          # clock bell
for k in range(4): add(fx,pl(mid(76+k*3),.15),A[1]['laughed']+k*.08,.12)     # laugh
crk=lambda t0,d,g:[add(fx,flt(noise(.03),[1500,6000],'band')*ad(.03,.001,.01),t0+rng.uniform(0,d),g*rng.uniform(.4,1)) for _ in range(int(d*45))]
crk(A[2]['crackled']-.1,.65,.5);crk(A[2]['one'],1.9,.12)
bp=lambda f,d=.09:np.sin(2*np.pi*f*tt(d))*ad(d,.003,.06)
for f in(880,1175): add(fx,bp(f,.2),A[2]['crackled']-.35+(f>900)*.12,.3)      # ding
for x in(A[3]['camera'],A[3]['no'],A[3]['nobody']): add(fx,bp(1500),x-.06,.25)
h=np.sin(2*np.pi*60*tt(B[4]['s']-A[3]['no']))+.4*flt(noise(B[4]['s']-A[3]['no']),3000,'high');h=h[:int((B[4]['s']-A[3]['no'])*SR)-1];add(fx,fade(h,.02,.05),A[3]['no'],.05)
crk(A[4]['i'],1.2,.12)
add(fx,sweep(180,700,.8)*fade(np.ones(int(.8*SR)),.1,.3),A[4]['look'],.12)
add(fx,boom,A[5]['tonight'],.95);sting(A[5]['tonight'],.06);add(fx,boom,A[5]['is'],.5)
rm=flt(noise(.6),140,'low');rm/=abs(rm).max()
sting(B[6]['s']+.2,.06);add(fx,boom,A[6]['outside'],.8)
for x in(A[6]['huge'],A[6]['huge']+.22): add(fx,boom,x,.95);add(fx,fade(rm,.01,.3),x,.5)
add(fx,sweep(90,55,.5)*(1+.6*np.sin(2*np.pi*23*tt(.5)))*fade(np.ones(int(.5*SR)),.05,.2),A[6]['hungry'],.45)  # tummy
for k,n in enumerate([72,76,79]): add(fx,pl(mid(n),.6),A[6]['very']+k*.07,.3)
add(fx,sweep(300,700,.18)*ad(.18,.005,.09),A[7]['gave'],.22);add(fx,sweep(420,180,.1)*ad(.1,.002,.04),A[7]['him']+.05,.5)
for k,n in enumerate([76,79,84,88]): add(fx,pl(mid(n),.6),A[7]['smiled']+k*.06,.26)
add(fx,boom,A[7]['rule'],.8);sting(A[7]['rule'],.05)
air=flt(noise(T-A[8]['never']),[300,1800],'band');add(fx,fade(air/abs(air).max(),.4,.3),A[8]['never'],.12)
kn=lambda:(sweep(210,75,.3,.4)*ad(.3,.001,.05)+.5*flt(noise(.3),[250,1600],'band')*ad(.3,.001,.025)+.25*np.sin(2*np.pi*430*tt(.3))*ad(.3,.001,.07))
K=A[8]['knocking']
for d,g in((A[8]['freezer']+.12,.45),(A[8]['so']-.02,.5),(A[8]['why']+.12,.45),(A[8]['is']+.32,.45),(K,.6),(K+.22,.6),(K+.62,1),(K+.84,1),(K+1.25,1.5),(K+1.42,1.5)): add(fx,kn(),d,g)
add(fx,np.sin(2*np.pi*310*tt(.4)*(1+.15*tt(.4)))*fade(np.ones(int(.4*SR)),.1,.15)*(np.sign(np.sin(2*np.pi*38*tt(.4)))*.5+.5),K+.72,.08) # handle
def radio(i,x,b):
    seg={2:('one',None),4:('i',None)}.get(i)
    if not seg: return x
    k=int((A[i][seg[0]]-b['v']-.03)*SR);y=x.copy();z=flt(np.concatenate([np.zeros(2000),x[k:]])[2000:],[450,3000],'band');z=np.tanh(z/abs(z).max()*3)*abs(x).max()*.75
    y[k:]=z;return y
for i,b in enumerate(B):
    x,sr=sf.read(f'n{i}.wav');x=resample_poly(x,2,1);j=int(b['v']*SR);x=radio(i,x,b);x=x[:N-j];vo[j:j+len(x)]+=x
vo=flt(vo,80,'high');vo/=abs(vo).max();vo=np.tanh(vo*1.7)*.8
env=np.convolve(abs(vo),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env/.12,0,1)
m=vo[:,None]+(mus*.62+fx*.62)*duck[:,None]
sf.write('mix.wav',np.tanh(m*.9)*.95,SR)
