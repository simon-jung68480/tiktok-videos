from audio_lib import *
I=json.load(open('info.json'));T=I['dur'];A=Mix(T);B=json.load(open('tl.json'))['B']
ch=((45,52,60,64),(41,53,57,60),(48,55,60,64),(43,50,59,62));q=2.2
for i in range(int(T/q)+1): A.add('mus',pad(ch[i%4],q+.6),i*q,.1);[A.add('mus',pluck(ch[i%4][(j*2)%4]+24),i*q+j*q/8,.13,(-.4,.4)[j%2]) for j in range(8)]
A.add('fx',boom,.02,.8)
for t,k,v in I['ev']:
    if k=='cut': A.add('fx',whoosh,t-.16,.5);A.add('fx',boom,t,.35)
    if k=='go': A.add('fx',sweep(300,1500,1.28)*np.linspace(.2,1,int(1.28*SR)),t,.16)
    if k=='land': [A.add('fx',bell(m),t+j*.05,.5) for j,m in enumerate((79,84,88))]
A.voice();A.save()
