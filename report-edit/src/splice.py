import soundfile as sf,numpy as np
from faster_whisper import WhisperModel
a,R=sf.read('a48.wav');m=a.mean(1)
def edge(t,w=.05):
    c=np.arange(int((t-w)*R),int((t+w)*R),48);e=[np.abs(m[i-240:i+240]).mean() for i in c];return c[int(np.argmin(e))]
def f0(x):
    v=[]
    for i in range(0,len(x)-2048,960):
        y=x[i:i+2048];y=y-y.mean()
        if np.sqrt((y**2).mean())<.02: continue
        c=np.correlate(y,y,'full')[2047:];l=np.arange(len(c));k=(l>R/400)&(l<R/120);p=l[k][c[k].argmax()]
        if c[p]>.45*c[0]: v.append(R/p)
    return round(float(np.median(v))) if v else None
P={'the software':(22.45,23.02),'also':(14.56,14.90),'sends':(23.70,24.16),'your report to':(43.84,44.78),'your doctor':(46.64,47.2)}
out=np.zeros((int(.05*R),2));f=int(.012*R)
for n,(s,e) in P.items():
    i,j=edge(s),edge(e);c=a[i:j].copy();x=m[i:j];print(n,round(i/R,3),round(j/R,3),'f0',f0(x),'db',round(20*np.log10(np.sqrt((x**2).mean())),1))
    c*=10**(((-22.5 if n=='your doctor' else -21 if n=='also' else -20)-20*np.log10(np.sqrt((x**2).mean())))/20)
    c[:f]*=np.linspace(0,1,f)[:,None];c[-f:]*=np.linspace(1,0,f)[:,None];k=len(out)-f;o=np.zeros((k+len(c),2));o[:len(out)]=out;o[k:]+=c;out=o
sf.write('doc.wav',out,R);x=np.interp(np.arange(0,len(out),3),np.arange(len(out)),out.mean(1)).astype('float32')
for s in WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=2).transcribe(x,word_timestamps=True)[0]: print([(round(w.start,2),round(w.end,2),w.word,round(w.probability,2)) for w in s.words])
print(len(out)/R)
