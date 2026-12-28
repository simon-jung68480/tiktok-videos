from audio_lib import *
I=json.load(open('info.json'));A=Mix(I['dur']);sc=[57,60,62,64,67,69,72,74,76,79,81,84];n=0
for t,k,v in I['ev']:
    if k=='hit': A.add('fx',bell(sc[min(int(v)+n%4,11)]+12*(v>4),.9),t,.5,(-.3,.3)[n%2]);n+=1
    else:
        A.add('fx',crack,t,.8);A.add('fx',boom,t,.5)
        for j,m in enumerate((72,76,79,84)):A.add('fx',pluck(m+int(v)),t+j*.045,.45)
end=[e[0] for e in I['ev'] if e[1]=='break'][-1]
A.add('mus',pad((33,45,52),end),0,.12)
for i in range(10,15): A.add('fx',sweep(900,900,.08)*ad(.08,.002,.03),i,.5)
for j,m in enumerate((72,76,79,84,88,91)):A.add('fx',bell(m),end+j*.06,.5)
A.save()
