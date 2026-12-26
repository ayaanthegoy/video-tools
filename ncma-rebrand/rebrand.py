import cv2,numpy as np,sys,subprocess,glob,os
from PIL import Image,ImageDraw,ImageFont
IN="../Video (1) (1).mp4"; OUT="../Video - NCMA.mp4"; AUD="../Video - contact scene removed.mp4"
FF=glob.glob(os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\ffmpeg-*\bin\ffmpeg.exe"))[0]
S=8; WHITE=(255,255,255)
def font(px,w):
    f=ImageFont.truetype("Montserrat.ttf",int(round(px))); f.set_variation_by_axes([w]); return f
def text_alpha(txt,cap,cx,base,w=600,shape=(360,640)):
    """float alpha of txt with cap height `cap`, centred on cx, baseline `base` (subpixel)"""
    f=font(cap/0.70*S,w); L=f.getlength(txt)
    im=Image.new("L",(shape[1]*S,int(cap*3)*S)); y0=int(np.floor(base-cap*2))
    ImageDraw.Draw(im).text((cx*S-L/2,(base-y0)*S),txt,fill=255,font=f,anchor="ls")
    a=cv2.resize(np.asarray(im),(shape[1],int(cap*3)),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    o=np.zeros(shape,np.float32); h=a.shape[0]; s=max(0,y0); e=min(shape[0],y0+h)
    if e>s: o[s:e]=a[s-y0:e-y0]
    return o,L/S
def vblur(a,n):
    n=int(round(n)); return cv2.blur(a,(1,n)) if n>1 else a
def comp(f,a,col): 
    f[:]=f*(1-a[...,None])+np.array(col,np.float32)*a[...,None]
def teal(f): return (f[...,1]-f[...,2]>35)&(f[...,1]>70)
def gauge(f,x0,x1,y0=0,y1=360):
    m=teal(f[y0:y1,x0:x1]).sum(1)>=2; y=np.where(m)[0]
    return (y.min()+y0,y.max()+y0) if len(y) else None
def vfill(f,x0,x1,y0,y1,hole=None):
    """replace a rectangle by blending the clean rows just above and below it"""
    y0=max(0,y0); y1=min(360,y1)
    if y1<=y0: return
    t=f[max(0,y0-3):y0,x0:x1].mean(0) if y0>0 else None; b=f[y1:y1+3,x0:x1].mean(0) if y1<357 else None
    if t is None: t=b
    if b is None: b=t
    if hole:
        h0,h1=hole[0]-x0,hole[1]-x0; u=np.linspace(0,1,h1-h0)[:,None]; t=t.copy(); t[h0:h1]=t[h0-6:h0-1].mean(0)*(1-u)+t[h1+1:h1+6].mean(0)*u
    t=cv2.blur(t[None],(9,1))[0]; b=cv2.blur(b[None],(9,1))[0]
    k=np.linspace(0,1,y1-y0)[:,None,None]; f[y0:y1,x0:x1]=t[None]*(1-k)+b[None]*k
# clean gauge symbol cut from the black end card
Z=np.load('F.npz'); g=Z['3085'][86:108,307:340].astype(np.float32); GA=g.max(2)/g.max(); GC=g/np.maximum(g.max(2,keepdims=True),1)*250
GA=np.where(GA<.06,0,np.minimum(GA*1.02,1)); GW,GH,GY=27.,18.,(88-86,105-86)
def draw_gauge(f,x,ybot,h,blur=0):
    s=h/GH; M=np.float32([[s,0,x-3*s],[0,s,ybot-(19.5)*s]])
    a=np.clip(cv2.warpAffine(GA.astype(np.float32),M,(640,360),flags=cv2.INTER_AREA if s<1 else cv2.INTER_CUBIC),0,1)
    c=cv2.warpAffine(GC,M,(640,360),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); a=vblur(a,blur)[...,None]
    f[:]=f*(1-a)+c*a
def card(fr,lo,hi,gx,xr,gbot,cap,base,sub):
    """intro + end card: symbol stays, text below it is replaced"""
    G={n:gauge(fr[n],*gx) for n in range(lo,hi)}; prev=None
    for n in range(lo,hi):
        q=G[n]
        if q is None or q[1]>=357: continue
        cy=(q[0]+q[1])/2; p=G.get(n-1); d=abs(cy-(p[0]+p[1])/2) if p and p[1]<357 else (12 if n>lo and n<lo+30 else 0)
        if d<1.01: d=0
        b=d*.5; rest=G[hi-1]; y=cy-(rest[0]+rest[1])/2+base
        vfill(fr[n],*xr,int(q[1]+3+b/2),int(y+3+b/2),(292,348))
        a,_=text_alpha("NCMA",cap,320,y-(4.5 if sub else 0)); comp(fr[n],vblur(a,b),WHITE)
        if sub:
            a,_=text_alpha("(Neuro Cardio Metabolic Assessment)",8.6,320,y+13.2,500); comp(fr[n],vblur(a,b)*.95,WHITE)
def header(fr):
    H={n:gauge(fr[n],258,284,0,28) for n in range(2579,2701)}
    for n in range(2580,2701):
        q=H[n]
        if q is None: continue
        p=H[n-1]; d=abs(q[1]-p[1]) if p else 4
        b=d*.5 if d>1 else 0; yb=20.6 if abs(q[1]-20)<=1 else q[1]+.6
        y1=min(int(yb+3+b/2),28); r=fr[n][0:y1,200:255].mean(1,keepdims=True); fr[n][0:y1,258:384]=r
        _lockup(fr[n],10.3,yb,16.,6.,10.8,b)
def _lockup(f,cap,base,gw,gap,gh,b=0,gb=None):
    _,L=text_alpha("NCMA",cap,320,100); x=320-(gw+gap+L)/2
    draw_gauge(f,x,base if gb is None else gb,gh,b)
    a,_=text_alpha("NCMA",cap,x+gw+gap+L/2,base); comp(f,vblur(a,b),WHITE)
def couple(fr):
    R=range(2720,2770); mn=np.min([fr[n].min(2) for n in R],0); tl=np.mean([teal(fr[n]) for n in R],0)>.9
    m=np.zeros((360,640),np.uint8); m[300:336,236:446]=mn[300:336,236:446]>95; t=np.zeros_like(m); t[304:332,190:232]=tl[304:332,190:232]
    M=cv2.dilate(m|t,np.ones((7,7),np.uint8)); M5=cv2.dilate(m|t,np.ones((5,5),np.uint8)); rest=gauge(fr[2760],192,230,295,360)[0]
    plate=np.clip(fr[2701],0,255).astype(np.uint8); pg=cv2.cvtColor(plate,cv2.COLOR_BGR2GRAY); dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); yy,xx=np.mgrid[0:360,0:640].astype(np.float32)
    Q={n:gauge(fr[n],192,230,270,360) for n in range(2700,2770)}
    for n in range(2700,2770):
        q=Q[n]
        if n<2702: continue
        P={2702:357,2703:345}                      # symbol still mostly below the frame edge
        top=P.get(n,q[0] if q else None)
        if n>=2716: top=rest
        pt=357 if n==2703 else (P.get(n-1) or Q[n-1][0] if n>2702 else 369)
        dy=top-rest; b=abs(top-pt)*.5 if n<2716 else 0
        k=cv2.warpAffine(M if n<2724 else M5,np.float32([[1,0,0],[0,1,dy]]),(640,360)); k=cv2.dilate(k,np.ones((2*int(b/2+(1 if b else 0))+1,1),np.uint8))
        fr[n][:]=cv2.inpaint(np.clip(fr[n],0,255).astype(np.uint8),k,4,cv2.INPAINT_TELEA).astype(np.float32)
        if n<2724:
            fl=dis.calc(cv2.cvtColor(fr[n].astype(np.uint8),cv2.COLOR_BGR2GRAY),pg,None); fl=cv2.GaussianBlur(cv2.medianBlur(fl,5),(0,0),6)
            pw=cv2.remap(plate,xx+fl[...,0],yy+fl[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
            kk=cv2.GaussianBlur((cv2.dilate(k,np.ones((3,3),np.uint8))>0).astype(np.float32),(3,3),0)*min(1,(2724-n)/9); fr[n][:]=fr[n]*(1-kk[...,None])+pw*kk[...,None]
        _lockup(fr[n],20,328.6+dy,34.,13.,20.,b,327.6+dy)
def laptop(fr):
    def box(f):
        m=((f[...,2]<95)&(f[...,1]<95)).astype(np.uint8); m[:150]=0;m[262:]=0;m[:,:235]=0;m[:,405:]=0
        c,l,s,_=cv2.connectedComponentsWithStats(m); i=1+np.argmax(s[1:,4]) if c>1 else 0
        return s[i] if i and s[i,4]>60 else None
    B=box(fr[1568])
    for n in range(1476,1570):
        q=box(fr[n]) if n<1515 else B
        if q is None: continue
        s=q[2]/B[2]; cx=q[0]+q[2]/2+(320-(B[0]+B[2]/2))*s; base=q[1]+(204.6-B[1])*s
        x0,x1=int(cx-25*s),int(cx+26*s)+1; y0,y1=int(np.floor(base-7*s)),int(np.ceil(base+1*s))
        r=fr[n][y1+1:y1+3,x0:x1].mean(0); xs=np.linspace(0,1,x1-x0)[:,None]   # smooth horizontal gradient of the screen
        r=r[:2].mean(0)*(1-xs)+r[-2:].mean(0)*xs; fr[n][y0:y1,x0:x1]=r[None]
        a,_=text_alpha("NCMA",max(5.8*s,1.2),cx,base); comp(fr[n],a,WHITE)
def tablet(fr):
    ref=1340; x0,y0,x1,y1=110,60,340,200
    G=lambda n:cv2.GaussianBlur(cv2.cvtColor(np.clip(fr[n],0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY),(3,3),0)
    gr={n:cv2.cvtColor(np.clip(fr[n],0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY) for n in range(1332,1402)}
    mk=np.zeros((360,640),np.uint8); mk[75:235,140:330]=255
    P=cv2.goodFeaturesToTrack(gr[ref],250,.01,4,mask=mk); W={ref:np.eye(2,3,dtype=np.float32)}; worst=999; err=0
    for rg in (range(ref+1,1402),range(ref-1,1331,-1)):
        pr=ref; pts=P.copy(); ok=np.ones(len(P),bool); w=W[ref]
        for n in rg:
            q,st,_=cv2.calcOpticalFlowPyrLK(gr[pr],gr[n],pts,None,winSize=(21,21),maxLevel=3)
            g=cv2.transform(P,w)+ (np.median((q-pts)[ok&(st.ravel()>0)],0))      # predicted position, then refine against reference
            q2,s2,_=cv2.calcOpticalFlowPyrLK(gr[ref],gr[n],P,g.astype(np.float32).copy(),winSize=(21,21),maxLevel=1,flags=cv2.OPTFLOW_USE_INITIAL_FLOW)
            v=s2.ravel()>0; m,inl=cv2.estimateAffinePartial2D(P[v],q2[v],ransacReprojThreshold=1.2)
            i=inl.ravel()>0; worst=min(worst,i.sum()); err=max(err,np.abs(cv2.transform(P[v][i],m)-q2[v][i]).mean())
            w=m.astype(np.float32); W[n]=w; pr=n; pts=cv2.transform(P,w).astype(np.float32)
    print('tablet: min inliers',worst,'max mean err px',round(float(err),2))
    a,L=text_alpha("NCMA",5.0,320,180,650); ang=10.2; ca,sa=np.cos(np.radians(ang)),np.sin(np.radians(ang))
    ex,ey=242.6,129.2; px,py=320+L/2,180         # right end of NCMA sits where the old name ended
    A=np.float32([[ca,sa,ex-ca*px-sa*py],[-sa,ca,ey+sa*px-ca*py]]); al=cv2.warpAffine(a,A,(640,360),flags=cv2.INTER_CUBIC)
    al=cv2.GaussianBlur(np.clip(al,0,1),(0,0),.4)*.95
    poly=np.array([[198,130.5],[242,122],[244.6,122.6],[244.6,130.6],[202,139],[199,138.5]],np.float32)
    k0=np.zeros((360,640),np.uint8); cv2.fillPoly(k0,[np.round(poly*16).astype(np.int32)],255,cv2.LINE_AA,4)
    for n in range(1332,1402):
        w=W[n].copy()
        kw=dict(dsize=(640,360),flags=cv2.INTER_LINEAR); k=cv2.warpAffine(k0,w,**kw); u=np.clip(fr[n],0,255).astype(np.uint8)
        inp=cv2.inpaint(u,(k>20).astype(np.uint8),3,cv2.INPAINT_TELEA).astype(np.float32); s=(k>20)[...,None]; fr[n][:]=np.where(s,inp,fr[n])
        comp(fr[n],cv2.warpAffine(al,w,**kw),(92,48,52))
SEG=[(0,89),(1330,1402),(1470,1570),(2576,2770),(2895,2995)]
JOBS={"i":((0,89),lambda k:card(k,5,89,(298,342),(205,435),95,20.5,139.3,True)),"t":((1330,1402),tablet),"l":((1470,1570),laptop),
"h":((2576,2701),header),"c":((2700,2770),couple),"e":((2895,2995),lambda k:card(k,2896,2995,(306,341),(236,409),105,16.2,138.4,False))}
SH={"i":([8,9,10,11,12,13,14,16,18,21,23,26,30,50,70,88],(170,60,300,180),1.5,4),"t":([1332,1340,1355,1370,1385,1401],(170,90,170,90),5,2),
"l":([1482,1486,1490,1498,1510,1568],(230,150,180,110),4,3),"h":([2582,2583,2584,2586,2590,2595,2650,2698,2700],(220,0,200,40),3,3),
"c":([2701,2702,2703,2704,2705,2706,2708,2710,2715,2730,2750,2769],(180,280,280,80),2.4,3),"e":([2900,2901,2902,2903,2904,2906,2909,2912,2918,2925,2960,2994],(170,60,300,180),1.5,4)}
def job(j):
    (a,b),fn=JOBS[j]; src=np.load(f"seg_{j}.npy"); k={a+i:src[i].astype(np.float32) for i in range(b-a)}; fn(k)
    out=np.stack([np.clip(k[n]+.5,0,255).astype(np.uint8) for n in range(a,b)]); np.save(f"out_{j}.npy",out)
    ns,(x,y,w,h),s,cols=SH[j]; t=[cv2.resize(out[i-a][y:y+h,x:x+w],None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC) for i in ns]
    for o,i in zip(t,ns): cv2.putText(o,str(i),(2,14),0,.5,(0,255,255),1)
    while len(t)%cols: t.append(t[0]*0)
    cv2.imwrite(f"o{j}.png",np.vstack([np.hstack(t[q:q+cols]) for q in range(0,len(t),cols)]))
def frames():
    c=cv2.VideoCapture(IN); n=0
    while True:
        ok,f=c.read()
        if not ok: return
        if not 2770<=n<=2860: yield n if n<2770 else n-91,f
        n+=1
m=sys.argv[1]
if m=="cache":
    B={j:[] for j in JOBS}
    for n,f in frames():
        for j,((a,b),_) in JOBS.items():
            if a<=n<b: B[j].append(f)
    for j in B: np.save(f"seg_{j}.npy",np.stack(B[j]))
elif m=="render":
    D={}
    for j,((a,b),_) in JOBS.items():
        o=np.load(f"out_{j}.npy")
        for i in range(a,b):
            if not(j=="h" and i>2700) and not(j=="c" and i==2700): D[i]=o[i-a]
    p=subprocess.Popen([FF,"-v","error","-y","-f","rawvideo","-pix_fmt","bgr24","-s","640x360","-r","25","-i","-","-i",AUD,"-map","0:v","-map","1:a",
      "-vf","scale=out_color_matrix=bt709:out_range=tv,format=yuv420p","-c:v","libx264","-crf","15","-preset","medium","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:a","copy","-movflags","+faststart",OUT],stdin=subprocess.PIPE)
    c=0
    for n,f in frames(): p.stdin.write(D.get(n,f).tobytes()); c+=1
    p.stdin.close(); print("frames",c,"enc",p.wait())
else: cv2.setNumThreads(1); job(m)
