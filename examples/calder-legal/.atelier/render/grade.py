import sys,os,numpy as np
from PIL import Image
S=os.environ.get('S','.'); O='img/'
def grade(p,ys,vs,x=None):
    a=np.asarray(Image.open(p).convert('RGB')).astype(float); H=a.shape[0]; g=np.interp(np.linspace(0,1,H),ys,vs)[:,None,None]/255
    return Image.fromarray((a*g).clip(0,255).astype('uint8'))
for i in range(7):
    p=f'{S}/out/s{i}.png'
    if os.path.exists(p):
        im=grade(p,[0,.2,.5,.72,.9,1],[226,230,234,246,268,275]); im.save(O+f'layer-{i+1}.webp',quality=82); im.resize((1080,675),Image.LANCZOS).save(O+f'layer-{i+1}-1x.webp',quality=80)
im=grade(S+'/out/card.png',[0,.25,.4,.7,1],[214,226,232,226,206]); im.save(O+'aos.webp',quality=84); im.resize((405,504),Image.LANCZOS).save(O+'aos-1x.webp',quality=82)
if os.path.exists(S+'/out/hero-final.png'):
    im=Image.open(S+'/out/hero-final.png'); im.save(O+'hero.webp',quality=82); im.resize((1200,713),Image.LANCZOS).save(O+'hero-1x.webp',quality=80)
