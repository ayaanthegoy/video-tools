import json
A=json.load(open('w/align.json'));O=[l.rstrip('\n').split('\t') for l in open('words.txt',encoding='utf8')]
O=[(float(a),float(b),c) for a,b,c in O]+[(60+a,60+b,c) for a,b,c in((0,.18,'the'),(.18,.62,'software'),(.62,.94,'also'),(.94,1.38,'sends'),(1.38,1.6,'your'),(1.6,1.94,'report'),(1.94,2.3,'to'),(2.3,2.42,'your'),(2.42,2.7,'doctor'))]
fix={16.58:17.28,38.26:38.58,28.5:28.96,32.0:32.1};out=[]
for s in A:
    o=[w for w in O if s['a']-.45<=w[0]<s['b'] and not(s['a']==42.38 and w[0]>=45.44)];n=s['words'];assert len(o)==len(n),(s['a'],len(o),len(n))
    P=[[s['a'],0]]
    for i,((a,b,c),(x,y,d)) in enumerate(zip(o,n)):
        a=fix.get(a,a);P.append([a,max(x,.04)])
        nx=o[i+1][0] if i+1<len(o) else s['b'];nx=fix.get(nx,nx);ny=n[i+1][0] if i+1<len(n) else s['dur']
        if ny-y>.25 or nx-b>.25: P.append([min(b,nx-.06),min(y,ny-.06)])
    P.append([s['b'],s['dur']]);Q=[P[0]]
    for p in P[1:]:
        if p[0]>Q[-1][0]+.015 and p[1]>Q[-1][1]+.01: Q.append(p)
        elif p is P[-1]: Q[-1]=p
    out.append([[round(a,3),round(b,3)] for a,b in Q])
j=open('src/scenes_base.js',encoding='utf8').read()
def r(a,b):
    global j
    assert j.count(a)==1,a; j=j.replace(a,b)
r("let acc=LEAD;","const AN="+json.dumps(out)+";const VD=AN.map(a=>a[a.length-1][1]);let acc=LEAD;")
r("SEG.map(([a,b])=>{","SEG.map(([a,b],i)=>{"); r("acc+=b-a+(","acc+=VD[i]+(")
r("return m[2]+o-m[0]};","const P=AN[MAP.indexOf(m)];if(o<=m[0])return m[2]+o-m[0];for(let k=1;k<P.length;k++)if(o<=P[k][0]){const[a,b]=P[k-1],[c,d]=P[k];return m[2]+b+(o-a)/(c-a)*(d-b)}const e=P[P.length-1];return m[2]+e[1]+o-e[0]};")
r("['link',37.7,","['link',37.98,")
open('scenes.js','w',encoding='utf8').write(j)
m=open('src/mix_amber.py').read()
a=m.index("for x,y,o in M['map']:");b=m.index("\n",m.index("    c=",a))
m=m[:a]+"""for q,(x,y,o) in enumerate(M['map']):
    c,_=sf.read(f'w/s{q}.wav');c=c*10**(-20.5/20)/np.sqrt((c[np.abs(c)>.005]**2).mean())*.93;c=np.repeat(c[:,None],2,1);f=t(.02);c[:f]*=np.linspace(0,1,f)[:,None];c[-f*2:]*=np.linspace(1,0,f*2)[:,None];i=t(o);V[i:i+len(c)]+=c"""+m[b:]
open('mix.py','w').write(m)
