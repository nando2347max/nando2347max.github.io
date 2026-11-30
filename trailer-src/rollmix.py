import json,os,numpy as np,soundfile as sf,subprocess,sys
S0=9.0;FPS=30
J=json.load(open('cut2.json'));C=J['C'];IDS=J['IDS']
RANGE={'A06':(0,31),'A09':(0,27)};OFFS={};SILENT={'B01','B02','C01','C17'}
fn=lambda s:round((s-S0)*FPS)
NF=fn(C[-1]+5.68);on=np.zeros(NF)
for k,sid in enumerate(IDS):
    a,b=fn(C[k]),fn(C[k+1]);N=b-a
    if sid in SILENT:continue
    air=json.load(open('h/frames/%s.air.json'%sid));lo,hi=RANGE.get(sid,(OFFS.get(sid,0),len(air)));use=air[lo:hi]
    for j in range(N):
        v=use[j] if len(use)>=N else use[min(len(use)-1,int(j*len(use)/N))]
        on[a+j]=0 if v else 1
r,sr=sf.read(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','apps','assets','skate-roll.wav'),always_2d=True);r=r[:,0]
D=NF/FPS;n=int(D*sr);roll=np.tile(r,int(np.ceil(n/len(r)))+1)[:n]
t=np.arange(n)/sr;env=np.interp(t,np.arange(NF)/FPS+.5/FPS,on)
# smooth: 60 ms in, 40 ms out
k=int(.05*sr);env=np.convolve(env,np.ones(k)/k,mode='same')
sf.write('/tmp/roll_trk.wav',roll*env,sr)
print('rolling frames',int(on.sum()),'of',NF)
