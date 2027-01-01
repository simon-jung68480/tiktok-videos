# sets the gaps of script.json from its wanted start times (run between tts.py and prep.py)
import json
n=json.load(open('n.json'));s=json.load(open('script.json'));st=s['starts']
s['gaps']=[round(st[i+1]-st[i]-n[i]['dur'],3) for i in range(len(st)-1)]+[.4];assert min(s['gaps'])>.05,s['gaps']
json.dump(s,open('script.json','w'));print(s['gaps'])
