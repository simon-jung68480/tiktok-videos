# from audio_lib import *  ->  A=Mix(duration); A.add('fx',sound,time,gain,pan); A.voice(); A.save()
import numpy as np,json,os,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
SR=48000;rng=np.random.default_rng(4)
tt=lambda d:np.arange(int(d*SR))/SR
flt=lambda x,f,k:sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def ad(n,a,d):t=tt(n);return np.minimum(1,t/a)*np.exp(-t/d)
def sweep(f0,f1,d,p=1):t=tt(d);f=f0*(f1/f0)**((t/d)**p);return np.sin(2*np.pi*np.cumsum(f)/SR)
noise=lambda d:rng.standard_normal(int(d*SR))
fade=lambda x,a=.01,b=.05:x*np.minimum(1,np.arange(len(x))/(a*SR))*np.minimum(1,np.arange(len(x))[::-1]/(b*SR))
mid=lambda n:440*2**((n-69)/12)
def pluck(n,d=.6):t=tt(d);f=mid(n);return(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)+.12*np.sin(6*np.pi*f*t))*ad(d,.003,.16)
def bell(n,d=1.6):t=tt(d);f=mid(n);return(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6))*ad(d,.002,.45)
kick=sweep(150,45,.28,.4)*ad(.28,.002,.1);hat=flt(noise(.06),8000,'high')*ad(.06,.001,.015);clap=flt(noise(.18),[900,5000],'band')*ad(.18,.002,.05)
boom=sweep(110,28,1.3,.5)*ad(1.3,.003,.45);whoosh=flt(noise(.32),[500,4000],'band')*np.sin(np.pi*tt(.32)/.32)**2
pop=sweep(500,180,.09)*ad(.09,.002,.04);tick=flt(noise(.03),3000,'high')*ad(.03,.001,.006);crack=flt(noise(.35),[400,5000],'band')*ad(.35,.001,.06)
def bass(n,d):t=tt(d);return flt(2*((mid(n)*t)%1)-1,380,'low')*fade(np.ones(len(t)),.01,.04)
def pad(notes,d):t=tt(d);return fade(sum(np.sin(2*np.pi*mid(n)*t+.5*np.sin(2*np.pi*(3+j*.6)*t))for j,n in enumerate(notes)),min(.5,d/4),min(.6,d/4))
class Mix:
    def __init__(s,T):s.T=T;s.N=int(T*SR);s.b={k:np.zeros((s.N,2))for k in('mus','fx')};s.vo=np.zeros(s.N)
    def add(s,bus,x,t,g=1,pan=0):
        i=int(t*SR)
        if i<0 or i>=s.N:return
        x=x[:s.N-i]*g;b=s.b[bus];b[i:i+len(x),0]+=x*(1-max(0,pan));b[i:i+len(x),1]+=x*(1+min(0,pan))
    def beat(s,t0,t1,bpm=120,chords=((57,60,64),(53,57,60),(48,55,64),(55,59,62)),g=1):
        q=60/bpm
        for i in range(int((t1-t0)/q+.01)):
            t=t0+i*q;c=chords[(i//4)%len(chords)];s.add('mus',kick,t,.7*g);s.add('mus',hat,t+q/2,.15*g,.3)
            if i%2:s.add('mus',clap,t,.24*g)
            s.add('mus',bass(c[0]-24,q*.46),t,.3*g);s.add('mus',bass(c[0]-24,q*.4),t+q/2,.25*g)
            for k in range(4):s.add('mus',pluck([c[0],c[1],c[2],c[1]+12][k]+12,.3),t+k*q/4,.1*g,(-.4,.4)[k%2])
    def voice(s):
        for i,b in enumerate(json.load(open('tl.json'))['B']):
            x,sr=sf.read(f'n{i}.wav');x=resample_poly(x,2,1);j=int(b['v']*SR);x=x[:s.N-j];s.vo[j:j+len(x)]+=x
        v=flt(s.vo,80,'high');v/=abs(v).max();s.vo=np.tanh(v*1.7)*.8
    def save(s,target=.16):
        env=np.convolve(abs(s.vo),np.ones(4800)/4800,'same');d=1-.55*np.clip(env/.12,0,1)
        m=s.vo[:,None]+(s.b['mus']*.62+s.b['fx']*.62)*d[:,None]
        if not s.vo.any(): m=m*(target/max(1e-6,np.sqrt((m**2).mean())))
        sf.write('mix.wav',np.tanh(m*.9)*.92,SR)
