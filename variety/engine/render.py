import sys,os,base64,json,subprocess
from playwright.sync_api import sync_playwright
D=os.getcwd()+'/'
def page(p):
    b=p.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page()
    g.on('pageerror',lambda e:print('ERR',str(e)[:600],flush=True))
    g.goto('file://'+D+'index.html');g.wait_for_function('window.ready',timeout=60000);return g
jp=lambda g,t:base64.b64decode(g.evaluate('t=>jpg(t)',t).split(',')[1])
with sync_playwright() as p:
    g=page(p);inf=g.evaluate('info');n=round(inf['dur']*30)
    if sys.argv[1]=='check':
        json.dump(inf,open('info.json','w'));print('duration',inf['dur'],'events',len(inf['ev']))
        subprocess.run('rm -rf s;mkdir s',shell=True)
        for i,t in enumerate(sys.argv[2:]): open(f's/{i:02d}.jpg','wb').write(jp(g,float(t)))
    else:
        k=int(sys.argv[2]);a,b=[(0,n//2),(n//2,n)][k]
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','20','-preset','veryfast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-video_track_timescale','15360',f'tmp{k}.mp4'],stdin=subprocess.PIPE)
        for f in range(a,b): ff.stdin.write(jp(g,f/30+.0005))
        ff.stdin.close();assert ff.wait()==0;os.rename(f'tmp{k}.mp4',f'h{k}.mp4')
