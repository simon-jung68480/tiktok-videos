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
nb=round(T/.461);beat=T/nb
A=[b['a'] for b in B]
soft0,joy=B[3]['s'],A[7]['tower']-.05
gone=A[8]['but']-.05
ch=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
for i in range(nb):
    t=i*beat;c=ch[(i//4)%4]
    on=t<A[2]['land'] or A[4]['thousands']-.1<=t<A[4]['nobody'] or joy<=t<gone
    drop=True
    if t>=joy: c=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]][(i//4)%4]
    if on and drop:
        add(mus,kick,t,.75); add(mus,hat,t+beat/2,.16,.3)
        if i%2: add(mus,clap,t,.28)
        add(mus,bass(mid(c[0]-24),beat*.46),t,.34); add(mus,bass(mid(c[0]-24),beat*.4),t+beat/2,.28)
        for k in range(4): add(mus,pl(mid([c[0],c[1],c[2],c[1]+12][k]+12)),t+k*beat/4,.12,(-.4,.4)[k%2])
for i in range(nb*2):
    t=i*beat/1
    if soft0<=t<A[7]['leap']-.3 and not(A[4]['thousands']-.1<=t<A[4]['nobody']):
        c=[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]][(i//4)%4]
        d=1.4;x=tt(d);f=mid(c[(0,2,1,3)[i%4]]+12);add(mus,(np.sin(2*np.pi*f*x)+.3*np.sin(4*np.pi*f*x))*ad(d,.004,.35),t,.2,(-.3,.3)[i%2])
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(4+j*.7)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.4,.3),t0,g)
drone(0,B[1]['s'],[33,45,51],.09);drone(A[1]['and'],B[2]['s'],[31,43,49],.08);drone(B[3]['s'],A[4]['thousands'],[45,52,57,60],.07);drone(A[4]['nobody'],B[5]['s'],[41,53,56],.08);drone(B[5]['s'],A[7]['leap']-.2,[48,55,60],.07);drone(gone,T,[29,41,47,48],.13)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d
beatH(A[6]['jump']-.1,A[6]['we'],.42);beatH(B[7]['s'],A[7]['leap'],.42);beatH(gone,T-.3,.7)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.4)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45); jump=sweep(260,720,.16)*ad(.16,.005,.09)
pop=sweep(500,180,.09)*ad(.09,.002,.04)
add(fx,boom,.02,.9)
air=lambda t0,t1,g:add(fx,fade((lambda x:x/abs(x).max())(flt(noise(t1-t0),[250,2200],'band')),.12,.12),t0,g)
air(0,A[0]['in'],.3);air(A[1]['and']-.05,B[2]['s'],.3)
for x in(A[0]['in'],A[2]['one']-.1,A[2]['right'],A[3]['a'],A[3]['too'],A[5]['instead'],A[6]['we'],A[8]['it']): add(fx,wh,x-.2,.25)
def sting(t0,g):
    for f in(622,659,932,988):x=np.sin(2*np.pi*f*tt(.9)*(1+.004*np.sin(2*np.pi*7*tt(.9))));add(fx,fade(x,.01,.6),t0,g)

for k in range(12): add(fx,pop,A[0]['game']+k*.055,.35,rng.uniform(-.6,.6))            # tiles drop
add(fx,boom,A[0]['game'],.6);add(fx,sweep(900,160,.7)*fade(np.ones(int(.7*SR)),.02,.3),A[0]['floor']+.05,.18)
for k,n in enumerate([67,72,76,79]): add(fx,pl(mid(n),.6),A[1]['open']+k*.07,.3)
add(fx,boom,A[1]['open'],.6);add(fx,sweep(1100,130,.9)*fade(np.ones(int(.9*SR)),.02,.4),A[1]['and']-.05,.2)
for x in(A[1]['ninety'],A[1]['fifty']): add(fx,wh,x-.05,.7);add(fx,pl(mid(84),.4),x+.05,.25)
for k in range(3): add(fx,boom,A[2]['land']+.08+k*.09,.8,(-.5,0,.5)[k])
for k,n in enumerate([72,67]): add(fx,pl(mid(n),.6),A[2]['one']+k*.14,.3)
for k in range(7): add(fx,flt(noise(.05),[2000,6000],'band')*ad(.05,.002,.015),A[3]['a']+k*.13,.12)   # shiver
for k,n in enumerate([76,72,69]): add(fx,pl(mid(n),.7),A[3]['scared']+k*.16,.2)
for k in range(6): add(fx,pl(mid(88),.15),B[4]['s']+.1+k*.25,.25,(-.3,.3)[k%2])         # clock ticks
for k in range(11): add(fx,flt(noise(.07),[300,2500],'band')*ad(.07,.002,.02),A[4]['thousands']+k*.13,.4,rng.uniform(-.6,.6))
for k in range(3): add(fx,jump,A[4]['thousands']+.2+k*.45,.2)
for k,n in enumerate([72,76,79]): add(fx,pl(mid(n),.6),A[5]['around']+k*.07,.28)
add(fx,sweep(300,500,.3)*ad(.3,.05,.12),A[6]['arms'],.15)
add(fx,sweep(260,760,.5)*ad(.5,.01,.25),A[7]['leap']-.1,.35);add(fx,wh,A[7]['leap'],.5)
add(fx,pop,A[7]['and']+.5,.6)
add(fx,boom,joy,.9)
sp=lambda t0,g:[add(fx,pl(rng.uniform(1400,3400),.12),t0+rng.uniform(0,.9),g,rng.uniform(-.8,.8)) for _ in range(28)]
sp(joy,.06);sp(A[7]['up'],.05);sp(B[8]['s'],.04)
for k,n in enumerate([60,64,67,72,76,79,84,88]): add(fx,pl(mid(n),.6),joy+k*.11,.36)
for k,n in enumerate([76,79,84]): add(fx,pl(mid(n),.6),A[8]['someone']+k*.07,.25)
sting(gone,.05);add(fx,boom,gone,.6)
r=flt(noise(T-A[8]['now']),140,'low');add(fx,fade(r/abs(r).max(),.4,.6),A[8]['now'],.7)
add(fx,boom,A[8]['now']+.18,.9);sting(A[8]['gone'],.06);add(fx,boom,A[8]['gone'],1.0)
for i,b in enumerate(B):
    x,sr=sf.read(f'n{i}.wav');x=resample_poly(x,2,1);j=int(b['v']*SR);x=x[:N-j];vo[j:j+len(x)]+=x
vo=flt(vo,80,'high');vo/=abs(vo).max();vo=np.tanh(vo*1.7)*.8
env=np.convolve(abs(vo),np.ones(4800)/4800,'same');duck=1-.55*np.clip(env/.12,0,1)
m=vo[:,None]+(mus*.62+fx*.62)*duck[:,None]
sf.write('mix.wav',np.tanh(m*1.02)*.89,SR)
