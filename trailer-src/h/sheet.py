import sys,os
from PIL import Image
ids=sys.argv[1].split(',');per=int(sys.argv[2]) if len(sys.argv)>2 else 4
rows=[]
for i in ids:
    fs=sorted(os.listdir('frames/'+i));pick=[fs[int(k*(len(fs)-1)/(per-1))] for k in range(per)] if len(fs)>1 else fs*per
    rows.append([Image.open('frames/%s/%s'%(i,f)).resize((320,180)) for f in pick])
o=Image.new('RGB',(320*per,180*len(rows)))
for r,row in enumerate(rows):
    for c,im in enumerate(row):o.paste(im,(c*320,r*180))
o.save('sheet.jpg',quality=85)
