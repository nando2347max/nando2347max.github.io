# yellow title card for oepie.mp3: words on the trumpet fanfare, then the HIGHWAY SKATERS logo
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, os
exec(open('card.py').read().split("S0=9.0")[0])   # W,H,FPS,font()
exec("def _x():pass")
src=open('card.py').read()
for fnname in ['def bg(t):','def pop(dt):','def word_img(','def shadowed(','def place(']:
    i=src.find(fnname);j=src.find('\ndef ',i+5);j2=src.find('\nA=[',i+5)
    j=min([x for x in (j,j2) if x>0]);exec(src[i:j])
BG=bg(0);S0=9.0
W1={'YELLOW':11.44,'BALLOON':11.71,'STUDIOS':11.88,'PRESENTS':12.62}
T_HW,T_SK,T_LOGO,END=14.06,14.33,14.59,16.25
PULSE=[13.27,13.69,14.78,15.30,15.75]
def logo_panel(w=940,h=400):
    im=Image.new('RGBA',(w+60,h+60),(0,0,0,0));d=ImageDraw.Draw(im)
    sh=Image.new('RGBA',im.size,(0,0,0,0));ImageDraw.Draw(sh).rounded_rectangle([34,42,w+34,h+42],40,fill=(120,70,0,150));sh=sh.filter(ImageFilter.GaussianBlur(10));im.alpha_composite(sh)
    d.rounded_rectangle([30,30,w+30,h+30],40,fill=(16,16,18,255))
    g=Image.new('RGBA',(w-16,h-16));gd=ImageDraw.Draw(g)
    for y in range(h-16):
        k=y/(h-16);gd.line([(0,y),(w-16,y)],fill=(int(18+10*(1-k)),int(128-34*k),int(66-18*k),255))
    m=Image.new('L',(w-16,h-16),0);ImageDraw.Draw(m).rounded_rectangle([0,0,w-17,h-17],34,fill=255)
    im.paste(g,(38,38),m);d.rounded_rectangle([52,52,w+8,h+8],26,outline=(255,255,255,255),width=9)
    return im
def skateboard(w=520):
    im=Image.new('RGBA',(w+40,120),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rounded_rectangle([20,26,w+20,66],20,fill=(24,24,28,255),outline=(255,255,255,255),width=5);d.rounded_rectangle([40,34,w,46],6,fill=(255,212,0,255))
    for x in (95,w-55):
        d.rectangle([x-24,64,x+24,72],fill=(60,60,64,255));d.ellipse([x-30,66,x-6,92],fill=(245,245,245,255),outline=(20,20,20,255),width=5);d.ellipse([x+6,66,x+30,92],fill=(245,245,245,255),outline=(20,20,20,255),width=5)
    return im
def sign_panel(w=1000):
    src=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sign_src.png')).convert('RGBA')
    sg=src.resize((w,round(src.size[1]*w/src.size[0])),Image.LANCZOS)
    im=Image.new('RGBA',(w+60,sg.size[1]+60),(0,0,0,0));sh=Image.new('RGBA',im.size,(0,0,0,0));sh.paste(Image.new('RGBA',sg.size,(90,50,0,170)),(34,42),sg.split()[3]);sh=sh.filter(ImageFilter.GaussianBlur(10));im.alpha_composite(sh);im.alpha_composite(sg,(30,30))
    return im
PANEL=sign_panel();BOARD=Image.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'board3d_logo.png')).convert('RGBA')  # the game's 3D skateboard
HW=word_img('HIGHWAY',128,4);SK=word_img('SKATERS',100,14)
HWs=shadowed(HW,(0,8));SKs=shadowed(SK,(0,7))
WI={'YELLOW':shadowed(word_img('YELLOW',150)),'BALLOON':shadowed(word_img('BALLOON',150)),'STUDIOS':shadowed(word_img('STUDIOS',150)),'PRESENTS':shadowed(word_img('PRESENTS',54,22))}
YS={'YELLOW':H/2-205,'BALLOON':H/2-60,'STUDIOS':H/2+85,'PRESENTS':H/2+200}
def logo_frame(fr,song,base=1.0,cx=W/2,cy=H/2-10):
    """the logo at time song (needs song>=T_HW)"""
    tilt=-4
    layer=Image.new('RGBA',(W,H),(0,0,0,0))
    if song>=T_LOGO:
        s=pop(song-T_LOGO) or 1;sk=10*math.sin((song-T_LOGO)*80)*max(0,1-(song-T_LOGO)/.25)
        place(layer,PANEL,cx,cy,s*base,sk)
        bx=cx+40-max(0,1-(song-T_LOGO)/.3)**2*900
        place(layer,BOARD,bx,cy+238*base,base)
    if song<T_LOGO:  # the words pop in on the trumpets; from the slam on, the sign artwork carries the text
        s1=pop(song-T_HW) or 1;place(layer,HWs,cx,cy-62*base,s1*base)
        if song>=T_SK:s2=pop(song-T_SK) or 1;place(layer,SKs,cx,cy+78*base,s2*base)
    layer=layer.rotate(tilt*(1 if song>=T_LOGO else .4),resample=Image.BICUBIC,center=(cx,cy))
    fr.alpha_composite(layer)
if __name__=='__main__':
    os.makedirs('card2',exist_ok=True)
    for f in os.listdir('card2'):os.remove('card2/'+f)
    n0=round((11.44-S0)*FPS);n1=round((END-S0)*FPS)
    for n in range(n0,n1):
        song=n/FPS+S0;fr=BG.convert('RGBA')
        base=1.0
        for p in PULSE:
            if 0<=song-p<.22: base*=1+.05*(1-(song-p)/.22)
        if song<T_HW:
            push=1+.025*max(0,song-W1['PRESENTS'])
            for w,t in W1.items():
                s=pop(song-t)
                if s is None: continue
                sk=6*math.sin((song-t)*90)*max(0,1-(song-t)/.2)
                place(fr,WI[w],W/2,H/2+(YS[w]-H/2)*push*base,s*push*base,sk)
        else:
            base*=1+.02*(song-T_HW)
            if song>15.85: base*=1+((song-15.85)/.4)**2*2.2
            logo_frame(fr,song,base)
        for t in list(W1.values())+[T_HW,T_SK,T_LOGO]:
            if 0<=song-t<.1: fr.alpha_composite(Image.new('RGBA',(W,H),(255,255,255,int((150 if t==T_LOGO else 100)*(1-(song-t)/.1)))))
        fr.convert('RGB').save('card2/%04d.jpg'%n,quality=93)
    print(n0,n1)
