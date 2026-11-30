from PIL import Image, ImageDraw
import math, os
import importlib.util,sys
spec=importlib.util.spec_from_file_location('c2','card2.py');c2=importlib.util.module_from_spec(spec);sys.argv=['x'];spec.loader.exec_module(c2)
W,H,FPS,S0=c2.W,c2.H,c2.FPS,9.0
import json;START=json.load(open('cut2.json'))['C'][-1];END=float(os.environ.get('END',str(START+5.43)));HITS=[float(x) for x in os.environ.get('HITS','').split(',') if x]
P1=c2.shadowed(c2.word_img('PLAY NOW',44,14),(0,5));P2=c2.shadowed(c2.word_img('NANDODEGROOT.COM',32,8),(0,4))
os.makedirs('end2',exist_ok=True)
for f in os.listdir('end2'):os.remove('end2/'+f)
n0=round((START-S0)*FPS);n1=round((END-S0)*FPS)
for n in range(n0,n1):
    song=n/FPS+S0;dt=song-START;fr=c2.BG.convert('RGBA');base=.74
    for p in HITS:
        if 0<=song-p<.22: base*=1+.05*(1-(song-p)/.22)
    # replay the logo build quickly: HIGHWAY, SKATERS, sign
    fake=c2.T_HW+dt*2.2 if dt<.26 else c2.T_LOGO+(dt-.26)
    c2.logo_frame(fr,fake,base,W/2,H/2-95)
    if dt>.6:
        a=min(1,(dt-.6)/.3)
        for im,yy in ((P1,H/2+215),(P2,H/2+266)):
            t=im.copy();t.putalpha(t.split()[3].point(lambda v:int(v*a)));c2.place(fr,t,W/2,yy,1)
    if dt<.1: fr.alpha_composite(Image.new('RGBA',(W,H),(255,255,255,int(160*(1-dt/.1)))))
    out=fr.convert('RGB')
    if song>END-.6: out=Image.blend(out,Image.new('RGB',(W,H),(0,0,0)),min(1,(song-(END-.6))/.6))
    out.save('end2/%04d.jpg'%n,quality=93)
print(n0,n1)
