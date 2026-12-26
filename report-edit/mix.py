import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,sosfiltfilt
M=json.load(open('meta.json'));R=48000;N=int(round(M['dur']*R));t=lambda s:int(s*R)
a,_=sf.read('a48.wav');V=np.zeros((N,2));dd,_=sf.read('doc.wav')
for q,(x,y,o) in enumerate(M['map']):
    c,_=sf.read(f'w/s{q}.wav');c=c*10**(-20.5/20)/np.sqrt((c[np.abs(c)>.005]**2).mean())*.93;c=np.repeat(c[:,None],2,1);f=t(.02);c[:f]*=np.linspace(0,1,f)[:,None];c[-f*2:]*=np.linspace(1,0,f*2)[:,None];i=t(o);V[i:i+len(c)]+=c
m,_=sf.read('music/explainer_v1.wav');m=m[:N].copy()
env=np.abs(V).max(1);env=sosfiltfilt(butter(2,2.2,fs=R,output='sos'),(env>.02).astype(float));env=np.clip(env*1.3,0,1)
m*=(10**((-9-7.5*env)/20))[:,None];f=t(.6);m[:f]*=np.linspace(0,1,f)[:,None];f=t(2.0);m[-f:]*=(np.linspace(1,0,f)**1.5)[:,None]
S=np.zeros((N+R,2));rng=np.random.default_rng(3)
P=[sf.read(f'music/{n}.wav') for n in('Pop1','Pop3','Pop6','Pop7')];C=[sf.read(f'music/{n}.wav') for n in('Click1','Click3')]
def norm(x,r):
    x=x.mean(1) if x.ndim>1 else x
    if r!=R: x=np.interp(np.arange(0,len(x),r/R),np.arange(len(x)),x)
    return x/np.abs(x).max()
P=[norm(*p) for p in P];C=[norm(*c) for c in C]
def whoosh():
    n=t(.5);x=rng.standard_normal(n);k=np.linspace(0,1,n);o=np.zeros(n)
    for lo,hi,c in((250,700,.25),(600,1600,.5),(1400,3500,.72)): o+=sosfilt(butter(2,[lo,hi],'band',fs=R,output='sos'),x)*np.exp(-((k-c)/.17)**2)
    o*=np.sin(np.pi*k)**1.5;return o/np.abs(o).max()
def ding():
    k=np.arange(t(.9))/R;return sum(g*np.sin(2*np.pi*f*np.maximum(k-d,0))*np.exp(-np.maximum(k-d,0)*7)*(k>d) for f,g,d in((1046.5,.5,0),(1568,.5,.09),(2093,.18,.09)))
last=-1;j=0
for n,s,g in sorted(M['sfx'],key=lambda q:q[1]):
    if n=='pop':
        if s-last<.07: continue
        last=s;x=P[j%4]*.13;j+=1
    elif n in('click','tap'): x=C[j%2]*(.13 if n=='click' else .22);j+=1
    elif n=='whoosh': x=whoosh()*.085
    else: x=ding()*.09
    i=t(s-(.22 if n=='whoosh' else 0));i=max(i,0);p=rng.uniform(-.25,.25);e=min(i+len(x),len(S));x=x[:e-i]*g;S[i:e,0]+=x*(1-p);S[i:e,1]+=x*(1+p)
O=V*1.0+m+S[:N];r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
print('voice',r(V[env>.5]),'music under',r(m[env>.8]),'music gaps',r(m[env<.3]),'sfx',r(S),'peak',np.abs(O).max())
sf.write('mix.wav',O*.8,R,subtype='PCM_24')
