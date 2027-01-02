import json,re,os,glob,soundfile as sf,numpy as np,sherpa_onnx as s
from scipy.signal import resample_poly
Z=glob.glob(os.path.expanduser('~/obby-voice/')+'sherpa-onnx-zip*')[0]+'/'
g=lambda p:[f for f in glob.glob(Z+p) if 'int8' not in f][0]
a=s.OfflineRecognizer.from_transducer(encoder=g('encoder*'),decoder=g('decoder*'),joiner=g('joiner*'),tokens=Z+'tokens.txt',num_threads=2)
x,sr=sf.read('mix.wav');x=resample_poly(x.mean(1),1,3).astype(np.float32);tl=json.load(open('tl.json'));B=[b['s'] for b in tl['B']]+[tl['T']]
for i in range(9):
    st=a.create_stream();st.accept_waveform(16000,np.r_[np.zeros(3000,np.float32),x[int(B[i]*16000):int(B[i+1]*16000)],np.zeros(6000,np.float32)]);a.decode_stream(st);print(i,st.result.text)
