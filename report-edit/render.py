import sys,subprocess,glob,os,json,time,pathlib
from playwright.sync_api import sync_playwright
from PIL import Image; import io
here=pathlib.Path(__file__).parent.resolve()
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge',args=['--allow-file-access-from-files','--force-color-profile=srgb'])
    pg=b.new_page(viewport={'width':1920,'height':1080}); pg.on('pageerror',lambda e:print('ERR',e)); pg.on('console',lambda m:print('LOG',m.text))
    pg.goto((here/'index.html').as_uri()); D=pg.evaluate('ready')
    if sys.argv[1]=='meta':
        json.dump(pg.evaluate('({dur:DUR,map:SEGMAP,sfx:SFX})'),open('meta.json','w')); print(D)
    elif sys.argv[1]=='sheet': # sheet name t0 t1 n cols w
        n,t0,t1,k,c,w=sys.argv[2],float(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]),int(sys.argv[6]),int(sys.argv[7]);h=w*9//16
        S=Image.new('RGB',(c*w,-(-k//c)*h)); t1=min(t1,D-.02)
        for i in range(k):
            t=t0+(t1-t0)*i/max(1,k-1); pg.evaluate('t=>seek(t)',t)
            im=Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=92))).resize((w,h),Image.LANCZOS); S.paste(im,((i%c)*w,i//c*h))
        S.save(n)
    else: # frames a b out fps
        a,e,o,f=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],int(sys.argv[5]); ff=glob.glob(os.environ.get('LOCALAPPDATA',r'C:\Users\ayaan\AppData\Local')+r'\Microsoft\WinGet\Packages\Gyan.FFmpeg*\ffmpeg-*\bin\ffmpeg.exe')[0]
        P=subprocess.Popen([ff,'-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',str(f),'-i','-','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','15','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',o],stdin=subprocess.PIPE)
        c=pg.context.new_cdp_session(pg); import base64; t0=time.time()
        for i in range(a,e):
            pg.evaluate('t=>seek(t)',i/f); P.stdin.write(base64.b64decode(c.send('Page.captureScreenshot',{'format':'jpeg','quality':96,'optimizeForSpeed':True})['data']))
        P.stdin.close();P.wait();print(o,e-a,'frames',round(time.time()-t0),'s',P.returncode)
    b.close()
