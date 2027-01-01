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
nb=round(T/.4839);beat=T/nb   # about 124 bpm, bouncy
SNZ=A[6]['sneeze'];CH=SNZ+.45;OH=A[7]['oh']-.08;FZ=A[8]['but']-.06;JMP=B[8]['s']+.2;MOON=A[4]['find']-.12
def on(t): return JMP<=t<FZ-.1
def soft(t): return t<A[3]['something']-.3 or A[5]['he']-.1<=t<A[5]['ends']
def fly(t): return MOON<=t<B[5]['s']-.1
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
        add(mus,bass(mid(r-12),beat*.4),t,.26)
        add(mus,mar(mid(SC1[(i*3)%8]-12)),t+beat*.5,.26,.3)
    elif fly(t):
        for k in range(4): add(mus,mar(mid(SC1[(i*4+k*3)%8]+(i%2)*12)),t+k*beat/4,.17,(-.5,.5)[k%2])
        add(mus,bass(mid(r-12),beat*.9),t,.22)
def drone(t0,t1,notes,g):
    t=tt(t1-t0);x=sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*(1.2+j*.4)*t))for j,n in enumerate(notes))+flt(rng.standard_normal(len(t)),200,'low')*2;add(mus,fade(x,.3,.3),t0,g)
hb=sweep(70,42,.16)*ad(.16,.004,.06)
def beatH(t,e,d):
    while t<e: add(fx,hb,t,.8);add(fx,hb,t+.19,.55);t+=d

drone(.02,A[1]['the'],[36,43,48],.06);drone(A[3]['something']-.3,MOON,[36,42,48],.12);drone(MOON,B[5]['s'],[48,55,60,64],.08);drone(A[5]['so'],CH-.3,[41,48,54],.09);drone(CH+.5,OH,[40,46,52],.11);drone(OH,JMP,[43,49,55],.1);drone(FZ,T,[57,64,69,76],.06)
beatH(A[3]['something'],MOON-.2,.5);beatH(B[6]['s'],CH-.2,.34);beatH(FZ+.3,T-.3,.55)
wh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
for b in B[1:]: add(fx,wh,b['s']-.17,.32)
for x in(A[0]['and'],A[1]['even'],A[2]['they'],A[3]['something']-.2,MOON,A[5]['twenty'],A[5]['nobody'],A[5]['so'],OH,A[7]['i'],A[8]['and'],FZ,A[8]['even']): add(fx,wh,x-.2,.2)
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
crickets(.1,CH-.1,.04)
# snoring until the moon wakes
for q in(.35,2.3,4.3,6.9,8.9,11.2): snore(q,.16 if q<11 else .3)
snore(MOON+.15,.34);snore(A[5]['short']+.1,.3);snore(A[5]['nobody'],.32)
# 1
add(fx,boom,.03,.4);shh(.05,.16);pop(.3,300,.14);ah(A[0]['and'],.35,250,310,.13);ah(A[0]['sneeze'],.42,280,420,.18)
# 2
sq=lambda t0,g:add(fx,(sweep(700,1250,.12)+.4*np.sign(sweep(700,1250,.12)))*ad(.12,.01,.07),t0,g)
sq(A[1]['holds']-.08,.24);pop(A[1]['holds'],240,.2)
for k in range(6): add(fx,pl(mid((72,79)[k%2]),.14),A[1]['even']+.05+k*.21,.2,(-.3,.3)[k%2])
steps(A[1]['even'],B[2]['s'],7.5,.1)
# 3
shh(A[2]['whisper'],.1,.3);[pop(A[2]['all']-.05+k*.035,300+k*40,.09) for k in range(9)];add(fx,boom,A[2]['point'],.5)
# 4
wave=lambda t0,g:add(fx,fade(flt(noise(2),[200,900],'band')*(.5+.5*np.sin(2*np.pi*.7*tt(2))),.3,.6),t0,g)
wave(B[3]['s'],.13);[add(fx,pl(mid(n),.2),A[3]['not']+k*.16,.2) for k,n in enumerate((60,57))];add(fx,boom,A[3]['something']-.25,.7);steps(A[3]['something'],B[4]['s'],5,.12)
# 5 cloth, then the moon
def cloth(t0,d,g): add(fx,fade(flt(noise(d),[400,3800],'band'),.06,d*.5),t0,g)
cloth(A[4]['one']-.05,.45,.22);bell([72,76,79,84,88],A[4]['corner'],.1,.06);cloth(MOON-.05,.5,.24);bell([60,64,67,72,76,79,84],MOON+.03,.24,.06);add(fx,boom,MOON,.7)
# 6
add(fx,fade(sweep(900,170,A[5]['short']-A[5]['he']+.05),.1,.05),A[5]['he']-.05,.13);land(A[5]['short'],.6);boing(A[5]['short']+.02,110,.3,.45)
for k in range(8): add(fx,clk(),A[5]['twenty']+k*.13,.28,(-.3,.3)[k%2])
ding(A[5]['ago']-.1,76);steps(A[5]['nobody'],A[5]['so'],6,.1);pop(A[5]['so']+.06,330,.22);pop(A[5]['so']+.22,440,.2)
# 7 the sneeze
ah(B[6]['s']+.08,.3,250,310,.16);ah(A[6]['i'],.34,290,390,.2);ah(SNZ+.02,.4,330,560,.3)
add(fx,fade(flt(noise(.16),[2200,9000],'band'),.01,.05),CH-.04,.5);add(fx,crash,CH+.06,.6);add(fx,boom,CH+.06,1.1)
d=.34;t=tt(d);p=np.cumsum(520*(210/520)**(t/d))/SR;x=2*(p%1)-1;add(fx,fade(flt(x,[350,1400],'band')+.4*flt(x,[1400,3200],'band'),.01,.15),CH+.06,.42)
wind(CH+.1,CH+.95,.35);crowdboing(CH+.4,.14);add(fx,fade(sweep(300,1100,.6),.05,.2),CH+.4,.1)
# 8
pop(A[7]['opens'],200,.34);boing(A[7]['opens']+.02,160,.2,.3);sting(OH,.07);add(fx,boom,OH,.8);[pop(OH+.02+k*.1,500+k*60,.18) for k in(0,1)]
for k in range(6): add(fx,thud,A[7]['i']+k*.17,.3,(-.3,.3)[k%2])
ding(A[7]['am'],84)
# 9 the leap, morning, silence
boing(JMP-.02,90,.5,.55);add(fx,boom,JMP,.9);add(fx,fade(sweep(180,1300,1.0),.05,.4),JMP,.12);wind(JMP,JMP+1.1,.2);bell([60,64,67,72,76,79,84,88],A[8]['and'],.24,.06)
def cheer(t0,t1,g):
    d=t1-t0
    for q in range(26):
        dd=.35+rng.random()*.4;ah(t0+rng.random()*max(.05,d-dd),dd,230+rng.random()*260,300+rng.random()*330,g*(.5+rng.random()*.5))
cheer(A[8]['and']-.05,FZ,.05);[add(fx,clap,A[8]['and']+rng.random()*(FZ-A[8]['and']-.1),.07,rng.random()-.5) for q in range(40)]
for k in range(5): add(fx,fade(sweep(2600,3400,.07),.01,.03),A[8]['morning']+k*.15,.06,(-.4,.4)[k%2])
# freeze: a tape stop, then icy ticks
add(fx,fade(sweep(700,40,.45,.7),.01,.05),FZ-.1,.3);add(fx,boom,FZ+.05,.8)
for k,n in enumerate((96,91,88)): add(fx,pl(mid(n),.5),FZ+.35+k*.09,.14)
for k in range(7): add(fx,clk(),FZ+.9+k*.5,.1)
pop(A[8]['dog']+.1,260,.2);pop(A[8]['midair']-.1,260,.16);bell([81,80,76],T-1.0,.16,.14)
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
