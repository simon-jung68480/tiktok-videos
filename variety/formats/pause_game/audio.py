from audio_lib import *
I=json.load(open('info.json'));T=I['dur'];A=Mix(T);END=8.4
A.beat(0,END-.4,128,g=.55)
for t,k,v in I['ev']:
    if k=='tick':A.add('fx',pluck((72,76,79,84)[int(v)]+(t>END-2)*5,.12),t,.2)
    if k=='fw':A.add('fx',boom,t,.2,float(v)*1.2-.6);[A.add('fx',crack[:int(.05*SR)],t+rng.uniform(.1,.9),rng.uniform(.05,.16),rng.uniform(-.8,.8)) for _ in range(9)]
r=noise(2.2);A.add('fx',flt(r,[400,6000],'band')*(tt(2.2)/2.2)**2,END-2.2,.25)
A.add('fx',boom,END,1.2);A.add('fx',crack,END,.8)
for j,m in enumerate((67,72,76,79,84,88)):A.add('fx',bell(m),END+.75+j*.06,.45)
A.beat(END+.75,T-.3,128,((60,64,67),(55,59,62),(57,60,64),(53,57,60)),.8)
A.save()
