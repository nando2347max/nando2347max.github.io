# yellow title card: words punch in on the trumpet hits
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, os
W,H,FPS=1280,720,30
import os as _os
FONT=_os.path.join(_os.path.dirname(_os.path.abspath(__file__)) if '__file__' in globals() else '.','Montserrat.ttf')
def font(sz):
    f=ImageFont.truetype(FONT,sz)
    try: f.set_variation_by_name('Black')
    except Exception: f.set_variation_by_axes([900])
    return f
S0=9.0
v=lambda song: song-S0
# hits (song time)
HITS={'YELLOW':11.64,'BALLOON':12.61,'STUDIOS':13.57,'PRESENTS':14.54,'HIGHWAY':15.49,'SKATERS':16.51}
PULSE=[17.48,18.04,18.67]
START,END=11.64,19.46
def bg(t):
    im=Image.new('RGB',(W,H),(255,212,0))
    # soft radial light
    g=Image.new('L',(W,H),0);d=ImageDraw.Draw(g)
    for r in range(10,0,-1):
        a=int(255*(1-r/10)**1.5*.5);d.ellipse([W/2-r*90,H/2-r*60,W/2+r*90,H/2+r*60],fill=a)
    g=g.filter(ImageFilter.GaussianBlur(60))
    light=Image.new('RGB',(W,H),(255,232,90));im=Image.composite(light,im,g)
    dark=Image.new('RGB',(W,H),(242,170,0));vg=Image.new('L',(W,H),0);dv=ImageDraw.Draw(vg)
    dv.rectangle([0,0,W,H],fill=255);dv.ellipse([-W*.1,-H*.25,W*1.1,H*1.25],fill=0);vg=vg.filter(ImageFilter.GaussianBlur(120))
    return Image.composite(dark,im,vg)
BG=bg(0)
def pop(dt):  # scale curve after a hit: 1.45 -> 1 with a small overshoot
    if dt<0: return None
    if dt>.35: return 1.0
    u=dt/.35; return 1+.45*math.exp(-6*u)*math.cos(u*7)
def word_img(txt,sz,track=0):
    f=font(sz);bb=f.getbbox(txt);w=bb[2]-bb[0]+track*len(txt)+40;h=bb[3]-bb[1]+40
    im=Image.new('RGBA',(int(w),int(h)),(0,0,0,0));d=ImageDraw.Draw(im)
    x=20-bb[0]
    for ch in txt:
        d.text((x,20-bb[1]),ch,font=f,fill=(255,255,255,255));x+=f.getlength(ch)+track
    return im
def shadowed(im,off=(0,7)):
    a=im.split()[3];sh=Image.new('RGBA',im.size,(214,128,0,0));sh.putalpha(a.point(lambda p:int(p*.85)))
    sh=sh.filter(ImageFilter.GaussianBlur(2))
    out=Image.new('RGBA',(im.size[0]+abs(off[0])+10,im.size[1]+abs(off[1])+10),(0,0,0,0))
    out.alpha_composite(sh,(5+off[0],5+off[1]));out.alpha_composite(im,(5,5));return out
def place(frame,img,cx,cy,s,shake=0):
    if s!=1: img=img.resize((max(1,int(img.size[0]*s)),max(1,int(img.size[1]*s))),Image.LANCZOS)
    frame.alpha_composite(img,(int(cx-img.size[0]/2+shake),int(cy-img.size[1]/2)))
A=[('YELLOW',150,0,H/2-205),('BALLOON',150,0,H/2-60),('STUDIOS',150,0,H/2+85),('PRESENTS',54,22,H/2+200)]
WI={w:shadowed(word_img(w,sz,tr)) for w,sz,tr,_ in A}
B=[('HIGHWAY',190,H/2-95),('SKATERS',190,H/2+95)]
for w,sz,_ in B: WI[w]=shadowed(word_img(w,sz,4),(0,9))
n0=round(v(START)*FPS);n1=round(v(END)*FPS)
os.makedirs('card',exist_ok=True)
for n in range(n0,n1):
    song=n/FPS+S0;fr=BG.convert('RGBA')
    zoom=1.0
    if song<HITS['HIGHWAY']:
        for w,sz,tr,cy in A:
            s=pop(song-HITS[w])
            if s is None: continue
            sk=6*math.sin((song-HITS[w])*90)*max(0,1-(song-HITS[w])/.2)
            place(fr,WI[w],W/2,cy,s,sk)
    else:
        # slow push-in, pulses on the next hits, rush in at the end
        base=1+.03*(song-HITS['HIGHWAY'])
        for p in PULSE:
            if 0<=song-p<.25: base*=1+.06*(1-(song-p)/.25)
        if song>19.0: base*=1+((song-19.0)/.46)**2*1.8
        for w,sz,cy in B:
            s=pop(song-HITS[w])
            if s is None: continue
            sk=8*math.sin((song-HITS[w])*90)*max(0,1-(song-HITS[w])/.2)
            place(fr,WI[w],W/2+(cy-H/2)*0,H/2+(cy-H/2)*base,s*base,sk)
    # flash on each hit
    for t in list(HITS.values()):
        if 0<=song-t<.1:
            a=int(110*(1-(song-t)/.1));fr.alpha_composite(Image.new('RGBA',(W,H),(255,255,255,a)))
    fr.convert('RGB').save('card/%04d.jpg'%n,quality=93)
print(n0,n1)
