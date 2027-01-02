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
nb=round(T/.5);beat=T/nb
STOP2=B[3]['v']+3.52;DAN2=B[4]['v']+1.92;THEY2=B[5]['v']+1.0;EV2=B[8]['v']+3.92
END=A[8]['me']+.68
def on(t): return A[3]['so']-.1<=t<A[3]['stop']-.1 or B[4]['s']-.05<=t<B[5]['s']-.05 or THEY2-.1<=t<B[6]['s']-.1 or A[8]['everybody']-.3<=t<END-.05
def soft(t): return .05<=t<A[2]['nobody']-.1 or B[7]['s']<=t<A[8]['the']-.1
R1=[48,55,53,55];SC1=[72,76,79,84,81,79,76,74]
mar=lambda f,d=.35:(np.sin(2*np.pi*f*tt(d))+.35*np.sin(2*np.pi*f*3.93*tt(d))*np.exp(-tt(d)*30))*ad(d,.002,.1)
for i in range(nb):
    t=i*beat;r=R1[(i//4)%4]
    if on(t):
        add(mus,kick,t,.5) if i%2==0 else add(mus,clap,t,.24)
        add(mus,hat,t+beat*.5,.15,.3)
        add(mus,bass(mid(r-12+(7 if i%2 else 0)),beat*.5),t,.4)
        for x in (0,4,7): add(mus,pl(mid(r+12+x),.16),t+beat*.5,.12,(x-4)/8)
        for k in range(2):
            if (i*2+k)%8 not in(3,6): add(mus,mar(mid(SC1[(i*3+k*2)%8])),t+k*beat/2,.28,(-.4,.4)[k])
    elif soft(t):
        add(mus,bass(mid(r-12),beat*.4),t,.26);add(mus,kick,t,.16)
        add(mus,mar(mid(SC1[(i*3)%8]-12)),t+beat*.5,.26,.3)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(1.2+j*.4)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d

drone(A[2]['nobody']-.1,B[3]['s'],[45,46,52],.07);drone(A[3]['stop'],STOP2,[57,64],.05);drone(B[5]['s'],THEY2-.1,[45,52,57],.07)
drone(B[6]['s'],A[6]['never']-.1,[48,55,60],.07);drone(A[6]['never']-.1,B[7]['s'],[45,52,57,60],.08);drone(B[7]['s'],A[7]['even']-.1,[48,55,64,67],.06);drone(B[8]['s'],A[8]['the'],[53,60,65,69],.05)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(1.72,A[0]['except']-.12,A[1]['even']-.1,A[2]['nobody']-.1,A[2]['they']-.06,A[3]['they']-.1,STOP2-.62,A[4]['and'],DAN2-.42,THEY2,A[6]['suitcase']-.1,A[6]['they']-.1,A[7]['even']-.1,A[8]['the']-.1,A[8]['everybody']-.1,A[8]['me']-.28,END): add(fx,wh,x-.2,.2)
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
def snore(t0,g):   # one breath in, one little whistle out
    x=growl(.85,70,88)*(.6+.4*np.sin(2*np.pi*19*tt(.85)));add(fx,x,t0,g);add(fx,fade(sweep(900,520,.7),.15,.4)+.3*fade(flt(noise(.7),[700,2500],'band'),.2,.4),t0+1.0,g*.3)
def shh(t0,g,d=.4): add(fx,fade(flt(noise(d),[2500,8000],'band'),.06,.2),t0,g)
def crickets(t0,t1,g):
    k=0
    while t0+k*.37<t1: add(fx,fade(sweep(4300,4200,.05),.01,.02)*(.6+.4*np.sin(2*np.pi*60*tt(.05))),t0+k*.37,g,(-.5,.5)[k%2]);k+=1
def cheer(t0,t1,g):
    d=t1-t0
    for q in range(26):
        dd=.35+rng.random()*.4;ah(t0+rng.random()*max(.05,d-dd),dd,230+rng.random()*260,300+rng.random()*330,g*(.5+rng.random()*.5))
def shutter(t0,g): # two clacks and a flash whine
    add(fx,flt(noise(.05),[1200,7000],'band')*ad(.05,.001,.012),t0,g);add(fx,thud,t0,g*.5);add(fx,flt(noise(.07),[900,6000],'band')*ad(.07,.001,.018),t0+.09,g*.9)
squeak=lambda t0,g,f=1500:add(fx,fade(sweep(f,f*1.35,.09),.02,.04),t0,g)
def many(t0,t1,w,g):   # many feet
    t=t0
    while t<t1:
        for z in range(5): add(fx,stp,t+rng.random()*.11,g*(.5+rng.random()*.6),rng.random()-.5)
        t+=np.pi/w
# 1 the march
add(fx,boom,.03,.7);many(.02,B[1]['s']-.1,11,.13);ding(.1,76)
for z in range(6): add(fx,thud,1.75+z*.19,.22,(-.2,.2)[z%2])
pop(A[0]['except'],300,.25);add(fx,boom,A[0]['except']-.1,.5)
# 2 baker and dog
many(B[1]['s'],A[1]['suitcase']-.1,11,.08);add(fx,thud,A[1]['suitcase']+.1,.6);bell([72,79],A[1]['suitcase']+.05,.15,.06)
for z in range(9): add(fx,clk(),A[1]['even']+z*.13,.12)
boing(A[1]['bone']-.15,240,.25,.3);[add(fx,pl(mid(x),.3),A[1]['bone']+.05+z*.08,.16) for z,x in enumerate((76,79,84))]
# 3 nobody answers
steps(A[2]['nobody']-.1,A[2]['they'],13,.14);crickets(A[2]['nobody']+.3,B[3]['s']-.1,.07);sting(A[2]['smile'],.03)
# 4 walk and stop
steps(B[3]['s'],A[3]['stop'],11,.16);many(A[3]['they']-.1,A[3]['stop']+.02,11,.14)
add(fx,thud,A[3]['stop'],.5);many(A[3]['stop']+.35,STOP2-.02,11,.12)
for z in range(16): add(fx,thud if z%3==0 else clk(),STOP2+z*.035,.3*(1-z/20),rng.random()-.5)
squeak(STOP2-.02,.1,900)
# 5 the dance: claps of a hundred people
t=np.ceil(DAN2*0+B[4]['s']/beat)*beat
while t<B[5]['s']-.05:
    for z in range(3 if t<A[4]['and'] else 14): add(fx,stp,t+rng.random()*.05,.2,rng.random()-.5);
    if t>A[4]['and']: add(fx,thud,t,.3)
    t+=beat
bell([72,76,79,84,88],A[4]['and']-.02,.2,.05)
# 6 they follow
pop(A[5]['not'],420,.2);pop(A[5]['leaving'],300,.25);beatH(A[5]['not'],THEY2-.2,.4)
many(THEY2-.05,B[6]['s']-.05,16,.2);add(fx,boom,THEY2,.7);add(fx,fade(sweep(700,1500,1.1),.1,.3),THEY2,.05)
# 7 the suitcase
pop(A[6]['points'],360,.28);add(fx,thud,A[6]['suitcase'],.45);add(fx,boom,A[6]['suitcase'],.35)
[add(fx,pl(mid(x),.5),A[6]['they']+z*.17,.13) for z,x in enumerate((72,69,64))];pop(A[6]['they'],520,.15)
# 8 all the suitcases go up, then the turtle
for z in range(22): x=A[7]['they']+rng.random()*.55;add(fx,thud,x,.12,rng.random()-.5);boing(x,200+rng.random()*260,.05,.2)
cheer(A[7]['come']-.1,A[7]['even']+.1,.045)
add(fx,crash,A[7]['even']-.05,.28);add(fx,boom,A[7]['even']-.05,1.0);add(fx,rum*fade(np.ones(len(rum)),.05,.5),A[7]['even']-.05,.4);bubbles(A[7]['even'],B[8]['s'],14,.1);bell([60,67,72,76,84],A[7]['turtle']-.05,.24,.05)
# 9 unpack, bell, jump, hiccup
add(fx,clk(),B[8]['s']+.12,.35);[pop(B[8]['s']+.24+z*.12,380+z*70,.2) for z in range(6)];[add(fx,pl(mid(x),.35),B[8]['s']+.7+z*.1,.14) for z,x in enumerate((72,76,79,84))]
for z in range(5): bell_(A[8]['bell']-.02+z*.5,.42*(1 if z<2 else .45),392 if z%2==0 else 330)
J1,J2,J3=A[8]['jumps']-.12,EV2-.02,A[8]['me']-.1
crowdboing(J1,.24);land(J1+.58,.7);crowdboing(J2,.26);land(J2+.74,.8);crowdboing(J3,.28);boing(J3,160,.3,.5)
cheer(J3,END+.05,.06);bell([72,76,79,84,88,91],J3+.05,.24,.05);add(fx,boom,J3+.05,.7)
add(fx,fade(sweep(170,520,.16),.01,.03),END+.1,.55);add(fx,boom,END+.14,.9);bubbles(END+.15,T,8,.12);bell([67,72],END+.4,.2,.1)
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
sf.write('mix.wav',flt(out.T,16000,'low').T*g[:,None]*1.15,SR)
