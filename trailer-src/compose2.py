import os, shutil, json, importlib.util, sys
from PIL import Image, ImageDraw, ImageEnhance
spec=importlib.util.spec_from_file_location('c2','card2.py');c2=importlib.util.module_from_spec(spec);spec.loader.exec_module(c2)
S0=9.0;FPS=30;W,H=1280,720
J=json.load(open('cut2.json'));C=J['C'];IDS=J['IDS']
FLASH={16.25:.9,30.44:.7,31.14:.7,31.90:.9}
NAMES={'B01':('NANDO','l'),'B02':('BENTE','r')}
RANGE={'A06':(0,31),'A09':(0,27)}        # usable frames (camera clipped at the very end)
OFFS={}
fn=lambda s:round((s-S0)*FPS)
os.makedirs('out2',exist_ok=True)
for f in os.listdir('out2'):os.remove('out2/'+f)
def put(n,img):img.save('out2/%05d.jpg'%n,quality=93)
def cp(n,src):shutil.copy(src,'out2/%05d.jpg'%n)
for i in range(73):cp(i,'logo/%04d.jpg'%i)
for n in range(73,218):cp(n,'card2/%04d.jpg'%n)
NW={k:c2.shadowed(c2.word_img(v[0],210,6),(0,10)) for k,v in NAMES.items()}
TAGS={'A08':'LOUIE','C07':'BONES','C08':'FRANKENSTEIN','C09':'ROTTERDAM SPIDERMAN','C10':'JESTER GIRL'}
TW={k:c2.shadowed(c2.word_img(v,96,4),(0,6)) for k,v in TAGS.items()}
for k,sid in enumerate(IDS):
    a,b=fn(C[k]),fn(C[k+1]);N=b-a;src='h/frames/'+sid;fs=sorted(os.listdir(src))
    lo,hi=RANGE.get(sid,(OFFS.get(sid,0),len(fs)))
    use=fs[lo:hi]
    for j,n in enumerate(range(a,b)):
        if sid in NAMES: f=fs[0]
        elif len(use)>=N: f=use[j]
        else: f=use[min(len(use)-1,int(j*len(use)/N))]
        im=Image.open(src+'/'+f).convert('RGB')
        if sid in NAMES:
            u=j/max(1,N-1);z=1+.07*u;cw,ch=W/z,H/z;im=im.crop(((W-cw)/2,(H-ch)/2,(W+cw)/2,(H+ch)/2)).resize((W,H),Image.LANCZOS)
            im=ImageEnhance.Color(im).enhance(.55);im=ImageEnhance.Contrast(im).enhance(1.15)
            fr=im.convert('RGBA');d=ImageDraw.Draw(fr);side=NAMES[sid][1]
            x0=60 if side=='l' else W-60-560;d.polygon([(x0+30,H-210),(x0+590,H-210),(x0+560,H-70),(x0,H-70)],fill=(255,212,0,235))
            s=c2.pop(j/FPS) or 1;c2.place(fr,NW[sid],x0+290,H-145,s*.62);im=fr.convert('RGB')
        if sid in TAGS:
            fr=im.convert('RGBA');d=ImageDraw.Draw(fr);tw=TW[sid];bw=tw.size[0]*.62+70
            sl=min(1,j/5);x0=-bw+(60+bw)*(1-(1-sl)**3)
            d.polygon([(x0+22,H-150),(x0+bw+22,H-150),(x0+bw,H-62),(x0,H-62)],fill=(255,212,0,235))
            c2.place(fr,tw,x0+bw/2+11,H-106,.62);im=fr.convert('RGB')
        t=n/FPS+S0
        for ft,amp in FLASH.items():
            if 0<=t-ft<.12:im=Image.blend(im,Image.new('RGB',(W,H),(255,255,255)),amp*(1-(t-ft)/.12))
        put(n,im)
END=C[-1]+5.68
for n in range(fn(C[-1]),fn(END)):cp(n,'end2/%04d.jpg'%n)
print('frames',len(os.listdir('out2')),'expected',fn(END))
