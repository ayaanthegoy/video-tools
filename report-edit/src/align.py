import numpy as np,soundfile as sf,json
from faster_whisper import WhisperModel
W=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=3);R=48000
S=[(2.15,5.75),(6.95,13.72),(14.05,19.86),(20.36,27.44),(28.9,33.92),(34.55,40.9),(42.38,45.5),(60,62.845),(48.52,53.55)];out=[]
for i,(a,b) in enumerate(S):
    x,r=sf.read(f'w/r{i}.wav');x=np.interp(np.arange(0,len(x),r/R),np.arange(len(x)),x);e=np.where(np.abs(x)>.01)[0];x=x[max(0,e[0]-int(.05*R)):e[-1]+int(.1*R)];sf.write(f'w/s{i}.wav',x,R)
    w=[(round(q.start,2),round(q.end,2),q.word.strip()) for s in W.transcribe(x[::3].astype('float32'),word_timestamps=True)[0] for q in s.words]
    print(i,round(b-a,2),'->',round(len(x)/R,2),' '.join(f'{q[2]}@{q[0]}' for q in w));out.append(dict(a=a,b=b,dur=len(x)/R,words=w))
json.dump(out,open('w/align.json','w'))
