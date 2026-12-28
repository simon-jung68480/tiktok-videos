from audio_lib import *
I=json.load(open('info.json'));A=Mix(I['dur']);B=json.load(open('tl.json'))['B']
A.beat(0,I['dur']-1,124,g=.55)
for t,k,v in I['ev']:
    if k=='start': A.add('fx',whoosh,t-.15,.5);[A.add('fx',pop,t+j*.03,.25) for j in range(6)]
    if k=='tick': A.add('fx',sweep(1000,1000,.09)*ad(.09,.002,.03),t,.5)
    if k=='reveal': [A.add('fx',bell(m),t+j*.06,.4) for j,m in enumerate((76,79,84))]
A.voice();A.save()
