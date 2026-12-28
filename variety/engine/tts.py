import os, sherpa_onnx as s, numpy as np, soundfile as sf, json, glob, re
from scipy.signal import resample_poly
V=os.path.expanduser('~/obby-voice/'); K=V+'kokoro-en-v0_19/'
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=K+'model.onnx',voices=K+'voices.bin',tokens=K+'tokens.txt',data_dir=K+'espeak-ng-data'),num_threads=2)))
L=json.load(open('script.json'))['lines']
Z=glob.glob(V+'sherpa-onnx-zip*')[0]+'/'
g=lambda p:[f for f in glob.glob(Z+p) if 'int8' not in f][0]
a=s.OfflineRecognizer.from_transducer(encoder=g('encoder*'),decoder=g('decoder*'),joiner=g('joiner*'),tokens=Z+'tokens.txt',num_threads=2)
out=[]
for i,l in enumerate(L):
    r=t.generate(l,sid=json.load(open('script.json')).get('voice',6),speed=1.12); x=np.array(r.samples,np.float32); sr=r.sample_rate
    nz=np.where(abs(x)>.01)[0]; x=x[max(0,nz[0]-400):nz[-1]+1200]
    sf.write(f'n{i}.wav',x,sr)
    st=a.create_stream(); st.accept_waveform(16000,np.concatenate([resample_poly(x,2,3),np.zeros(8000)]).astype(np.float32)); a.decode_stream(st)
    ws=[]
    for tk,ts in zip(st.result.tokens,st.result.timestamps):
        if tk[0] in ' ▁' or not ws: ws.append([tk.strip(' ▁'),round(ts,2)])
        else: ws[-1][0]+=tk
    out.append(dict(text=l,dur=len(x)/sr,asr=ws)); print(i,round(len(x)/sr,2),ws)
json.dump(out,open('n.json','w'))
print(sum(o['dur'] for o in out))
