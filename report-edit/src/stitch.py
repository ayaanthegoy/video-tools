import cv2,numpy as np
from PIL import Image
c=cv2.VideoCapture('../../Downloads/Report Tutorial (1) (1) (1).mp4');c.set(cv2.CAP_PROP_POS_FRAMES,2310)
F=[]
for i in range(2310,3072):
    ok,f=c.read()
    if not ok:break
    if i%4==0:F.append(f[120:1020,1105:1545][50:815,31:409].astype(np.float32))
off=[0];g=lambda f:cv2.cvtColor(f.astype(np.uint8),cv2.COLOR_BGR2GRAY)[:, 30:300]
for a,b in zip(F,F[1:]):
    A,B=g(a),g(b);t=B[150:620] # patch of new frame found in old -> scroll
    r=cv2.matchTemplate(A,t,cv2.TM_CCOEFF_NORMED)[:,0] if A.shape[1]==t.shape[1] else None
    k=int(r.argmax());d=0
    if 0<k<len(r)-1:p,q,s=r[k-1:k+2];d=.5*(p-s)/(p-2*q+s+1e-9)
    off.append(off[-1]+(k+d-150 if r[k]>.6 else 0))
off=np.array(off);print(np.round(off[::8],1))
H=int(off.max()+766);acc=[[] for _ in range(H)]
# choose static-ish frames, median per row
v=np.abs(np.gradient(off));idx=[i for i in range(len(F)) if v[i]<14]
for i in idx:
    M=np.float32([[1,0,0],[0,1,off[i]-np.floor(off[i])]]);w=cv2.warpAffine(F[i],M,(378,765),borderMode=cv2.BORDER_REPLICATE);o=int(np.floor(off[i]))
    for y in range(3,762,1):
        if 0<=o+y<H: acc[o+y].append((v[i],w[y],int(off[i]//25)))
out=np.zeros((H,378,3),np.float32)
for y,l in enumerate(acc):
    if l:
        l=sorted(l,key=lambda q:q[0]); out[y]=np.median([q[1] for q in l[:25]],0); G={}
        for q in l: G.setdefault(q[2],q[1])
        if len(G)>1 and np.median(out[y,40:300])>90: out[y,318:]=np.percentile([q[318:] for q in G.values()],97,axis=0)
    elif y: out[y]=out[y-1]
out=out[108:] # below PROMOTE INDIA header line
u=cv2.resize(out,None,fx=2.5,fy=2.5,interpolation=cv2.INTER_LANCZOS4);u=u+.9*(u-cv2.GaussianBlur(u,(0,0),2.2));u=np.clip((u-14)*1.04+2,0,255).astype(np.uint8)
cv2.imwrite('report.png',u);print(u.shape);h=u.shape[0]//4
cv2.imwrite('w/rs.png',cv2.resize(np.hstack([u[i*h:(i+1)*h] for i in range(4)]),None,fx=.55,fy=.55,interpolation=cv2.INTER_AREA))
im=np.asarray(Image.open('src/heart_orig.png')).astype(float);l=im[...,:3].mean(2,keepdims=True);m=l[im[...,3]>200].mean();Image.fromarray(np.dstack([np.clip(np.array([226,58,94])*(l/m),0,255),im[...,3]]).astype('uint8')).save('heart.png')
