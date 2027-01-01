from audio_lib import *
A=Mix(14.4);A.beat(0,14.2,125,g=.7)
for i in range(12):A.add('fx',whoosh,max(0,i*1.2-.15),.35);A.add('fx',bell(72+(i%4)*3),i*1.2,.3)
A.save()
