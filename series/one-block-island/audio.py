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

nb=round(T/.5);beat=T/nb   # about 120 bpm, tropical
G=A[4]['garden'];C=A[4]['chair'];TR=A[4]['tree'];TWO=A[2]['block']-.52;T3=[A[3][w]-.1 for w in('three','four','five')]
ONE=A[0]['one']-.08;SHK=A[0]['that']-.06;NEV=A[1]['never']-.05;CR=B[4]['s'];BK=A[4]['back']-.1;HK=A[5]['hook'];POP=A[5]['pops']-.12;SEA=A[6]['whole']-.08;DN=A[6]['down']-.12;RV=A[7]['it']-.05;CAS=A[7]['castle']-.05;ZO=A[8]['look']-.1;RE=A[8]['the']-.05;WHO=A[8]['so']-.06;OP=A[8]['lives'];SG=A[8]['under']-.05
R1=[48,53,55,48];SC1=[72,76,79,84,81,79,76,74]
def mar(f,d=.45):   # steel drum
    t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t+.5*np.sin(2*np.pi*6*t))*np.exp(-t*9)+.25*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*16))*ad(d,.003,.16)
shk=flt(noise(.07),[5000,12000],'band')*ad(.07,.012,.02)
def full(t): return B[2]['s']<=t<CR-.05 or CAS<=t<RE-.05
def soft(t): return .05<=t<SHK or B[1]['s']<=t<B[2]['s'] or BK<=t<A[5]['pull']-.5 or RE<=t<WHO
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if full(t) or soft(t):
        L=1 if full(t) else .6
        if full(t):
            add(mus,kick,t,.45)
            if i%2: add(mus,clap,t,.18)
        for q,gq in((0,.1),(.5,.2),(.75,.1)): add(mus,shk,t+beat*q,gq*L,.3)
        add(mus,bass(mid(r-12),beat*.4),t,.34*L);add(mus,bass(mid(r-5),beat*.25),t+beat*.75,.26*L)
        for x in(0,4,7): add(mus,pl(mid(r+12+x),.12),t+beat*.5,.1*L,(x-4)/8)
        for k,q in enumerate((0,.5) if i%2 else (.25,.75)): add(mus,mar(mid(SC1[(i*3+k*2)%8]+(5 if r==53 else 0))),t+beat*q,.24*L,(-.35,.35)[k])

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

for b in B[1:]: add(fx,wh,b['s']-.17,.26)
for x in(ONE,SHK,A[2]['now']-.05,A[3]['garden']-.1,A[3]['chair']-.1,RE,WHO): add(fx,wh,x-.2,.18)
# sea bed: waves, quieter when the sea is gone
t=tt(RV);add(fx,fade(flt(noise(RV),[250,1400],'band')[:len(t)]*(.55+.45*np.sin(2*np.pi*.35*t)**2),.05,.5),0,.07)
def splash(t0,g,d=.55): add(fx,flt(noise(d),[500,7000],'band')*ad(d,.01,.16),t0,g,.2);add(fx,flt(noise(d),[120,500],'band')*ad(d,.008,.12),t0,g*.9)
def gull(t0,g=.1):
    for k in range(3): add(fx,fade(flt(sweep(1500,950,.16)+.5*sweep(3000,1900,.16),900,'high'),.02,.05),t0+k*.19,g,.3)
def chompS(t0,g=1): add(fx,thud,t0,g);add(fx,clk(),t0,g);add(fx,crash,t0,.16*g);[add(fx,clk(),t0+.04+rng.random()*.15,.5*g,rng.random()-.5) for q in range(8)]
def two(t0,g=.2):   # the two notes of danger, faster and faster
    add(fx,bass(mid(33),.2),t0,g*2);add(fx,bass(mid(34),.22),t0+.24,g*2)
# 1
add(fx,boom,.02,.7);bell([72,79],.04,.16);wind(ONE,SHK,.16);two(ONE+.1);splash(SHK,.4);add(fx,boom,SHK,.9);ah(SHK+.1,.8,120,80,.25);sting(SHK,.03)
# 2
pop(A[1]['rod']-.05,500,.2);gull(A[1]['bird']-.05,.09);pop(NEV,620,.3);cloth=None;[add(fx,wh,NEV+.05+k*.13,.3) for k in range(4)]
# 3
splash(B[2]['s']+.3,.15,.3);boing(A[2]['catch']-.05,240,.25,.3);add(fx,sweep(300,900,.34)*ad(.34,.05,.3),TWO,.13);add(fx,thud,TWO+.34,.6);splash(TWO+.34,.16);bell([76,81,88],TWO+.9,.13,.08);[boing(TWO+.36+k*.449,200,.13,.25) for k in range(2)]
# 4
for k,x in enumerate(T3): add(fx,thud,x+.18,.9);splash(x+.18,.25,.35);bell([72+4*k,79+4*k],x+.1,.17)
for k,w in enumerate(('garden','chair','palm')): pop(A[3][w]-.05,420+k*120,.3);bell([84+k*3],A[3][w]+.05,.12)
# 5
add(fx,boom,CR,.9);chompS(A[4]['crunch'],.9);splash(CR,.35);sting(CR+.05,.03)
for k in range(2): two(A[4]['eats']-.05+k*.0,.16)
for x in(G,C,TR): splash(x-.2,.18,.3);chompS(x-.03,.6);add(fx,sweep(700,180,.35)*ad(.35,.01,.2),x+.1,.12)
ah(A[4]['to'],.38,95,70,.55);pop(A[4]['to']+.1,300,.25)
# 6
splash(HK,.25,.3);d_=POP-HK
add(fx,fade(growl(d_-.05,60,190),.1,.03),HK+.05,.14);add(fx,rum,A[5]['harder']-.3,.5)
for k in range(9): add(fx,clk(),HK+.3+k*(d_-.4)/9,.25);add(fx,sweep(300+k*40,380+k*50,.1)*ad(.1,.02,.05),HK+.32+k*(d_-.4)/9,.08)
add(fx,sweep(180,1500,.13,.6)*ad(.13,.003,.07),POP-.03,.7);add(fx,boom,POP-.05,.35);splash(POP-.03,.13,.5);gull(POP+.3,.08);add(fx,sweep(400,1100,.5)*ad(.5,.05,.3),POP+.05,.1)
# 7
ding(A[6]['plug'],79)
t=tt(RV-SEA+.3);w=flt(noise(RV-SEA+.3),[200,1800],'band')[:len(t)]*(.6+.4*np.sin(2*np.pi*(3*t+1.5*t*t)));add(fx,fade(w,.25,.3),SEA,.24);add(fx,rum,SEA,.7);add(fx,rum,SEA+1,.3)
for k in range(14): add(fx,blp(190+rng.random()*230),DN+k*.09+rng.random()*.04,.3,rng.random()-.5)
# 8 the reveal
L_=CAS-RV;add(fx,fade(flt(noise(L_),[180,2600],'band')*np.linspace(.3,1,int(L_*SR))**1.5,.1,.06),RV,.3);add(fx,fade(sweep(80,320,L_),.2,.05),RV,.16)
for k in range(12): tk=RV+L_*(k/12)**.8;add(fx,pl(mid(60+[0,4,7,12,16,19,24,28,31,36,40,43][k]),.3),tk,.1,(k%2)-.5)
add(fx,boom,CAS,1.1);add(fx,crash,CAS,.2)
for n in(48,60,64,67,72,76,84): x=pl(mid(n),1.1);tq=tt(1.1);add(fx,fade(flt(sum(2*((mid(n)*h*tq)%1)-1 for h in(1,1.004)),2400,'low')*ad(1.1,.02,.6),.01,.1),CAS,.05)
# 9
add(fx,boom,ZO,.5);[add(fx,np.sin(2*np.pi*mid(n)*tt(1))*ad(1,.01,.4),ZO+.3+k*.1,.1) for k,n in enumerate((88,92,95))]
add(fx,fade(sweep(900,300,.3),.02,.05),RE,.14);add(fx,clk(),RE,.6);scrib(A[8]['light']-.05,.35,.25);ding(A[8]['light']+.3,88)
add(fx,fade(sweep(520,640,.28)*(.6+.4*np.sin(2*np.pi*31*tt(.28))),.03,.05),OP,.16);add(fx,thud,OP+.2,.5)
pop(SG,480,.35);boing(SG+.05,210,.3,.35);add(fx,boom,SG,.6);gull(SG+.5,.08)
X=A[8]['feet']+.45;[add(fx,thud,X+k*.17,.7) for k in range(3)];bell([60,66],X+.55,.22,.1)

drone(A[5]['pull']-.5,POP,[36,42],.1);drone(WHO,T-.05,[45,52,57],.1)
def radio(i,x,b):
    seg={}.get(i)
    if not seg: return x
    k=int((A[i][seg[0]]-b['v']-.03)*SR);y=x.copy();z=flt(np.concatenate([np.zeros(2000),x[k:]])[2000:],[450,3000],'band');z=np.tanh(z/abs(z).max()*3)*abs(x).max()*.75
    y[k:]=z;return y
for i,b in enumerate(B):
    x,sr=sf.read(f'n{i}.wav');x=resample_poly(x,2,1);j=int(b['v']*SR);x=radio(i,x,b);x=x[:N-j];vo[j:j+len(x)]+=x
vo=flt(vo,80,'high');vo/=abs(vo).max();vo=np.tanh(vo*1.7)*.8
env=np.convolve(abs(vo),np.ones(4800)/4800,'same');duck=1-.72*np.clip(env/.09,0,1)
for w0,w1 in((A[2]['block']-.04,A[2]['now']-.05),(A[2]['two']-.03,B[3]['s']-.05)):   # keep these two words clear
    tq=np.arange(N)/SR;duck*=1-.75*np.clip(np.minimum(tq-w0,w1-tq)/.04,0,1)
m=vo[:,None]+(mus*.62+fx*.62)*duck[:,None]
out=np.tanh(m*.9)*.95
up=resample_poly(out,4,1,axis=0);pk=np.abs(up).max(1).reshape(-1,4).max(1)
from scipy.ndimage import maximum_filter1d,uniform_filter1d
g=np.minimum(1,.5/np.maximum(maximum_filter1d(pk,481),1e-6));g=uniform_filter1d(g,241)
sf.write('mix.wav',flt(out.T,16000,'low').T*g[:,None]*1.18,SR)
