import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
fg=Image.open(sys.argv[1]).convert('RGBA'); W,H=fg.size
# background tones sampled from the reference frame (no text over them)
ys=[0,.1,.25,.45,.6,.72,.82,.9,1]
L=[(166,172,176),(188,193,197),(190,197,203),(171,181,189),(140,152,161),(113,125,135),(88,99,110),(68,78,90),(48,55,66)]
R=[(205,206,208),(214,215,217),(213,214,217),(205,207,211),(190,194,199),(158,163,170),(118,124,134),(80,86,97),(47,52,62)]
y=np.linspace(0,1,H); x=np.linspace(0,1,W)[None,:]
g=np.stack([np.interp(y,ys,[c[k] for c in L])[:,None]*(1-x**.8)+np.interp(y,ys,[c[k] for c in R])[:,None]*x**.8 for k in range(3)],-1)
g+=np.random.default_rng(1).normal(0,1.1,(H,W,1)); bg=Image.fromarray(g.clip(0,255).astype('uint8'))
S=W/1200; ln=Image.new('L',(W,H),0); d=ImageDraw.Draw(ln)
def l(a,b,o,w): d.line([a[0]*S,a[1]*S,b[0]*S,b[1]*S],fill=o,width=max(1,round(w*S)))
l((-10,462),(820,770),95,1.4); l((-10,690),(560,470),52,1.2); l((345,250),(205,760),62,1.2); l((-10,398),(420,330),24,2); l((130,360),(55,760),30,2); l((-10,590),(600,800),34,1.6); l((560,770),(900,640),30,2); l((240,380),(140,760),22,3)
ln=ln.filter(ImageFilter.GaussianBlur(.7*S)); m=np.asarray(ln)/255; yy=np.interp(np.arange(H)/H,[.35,.6,1],[0.2,1,.8])[:,None]; m=m*yy
b=np.asarray(bg).astype(float); b=b+(255-b)*m[...,None]; bg=Image.fromarray(b.astype('uint8')).convert('RGBA'); bg.alpha_composite(fg)
bg.convert('RGB').save(sys.argv[2])
