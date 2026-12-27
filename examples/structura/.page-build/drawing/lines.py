import numpy as np
from PIL import Image,ImageFilter
FW,FH=8640,3984
A=np.zeros((FH,FW,3),np.uint8)
for i in range(4):
  for j in range(2): A[j*FH//2:(j+1)*FH//2,i*FW//4:(i+1)*FW//4]=np.array(Image.open(f't{i}{j}.png').convert('RGB'))
I=A[...,1].astype(np.int32)+A[...,2].astype(np.int32)*256
# CSG T-junction pinholes: a 1-2px speck between equal neighbours takes their id
for k in (1,2,1):
  for ax in (0,1):
    a,b=np.roll(I,k,ax),np.roll(I,-k,ax); I=np.where(a==b,a,I)
def edges(m):
  e=np.zeros(m.shape,bool); e[:,1:]|=m[:,1:]!=m[:,:-1]; e[1:]|=m[1:]!=m[:-1]; return e
building=np.where(I<=1,0,I); dark=edges(building)
light=edges(I==0)&~dark
def draw(e,w):
  im=Image.fromarray((e*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(w)); a=np.array(im).astype(float)
  return a
def stroke(e,r):
  p=np.pad(e,r); o=np.zeros_like(e)
  for y in range(-r,r+1):
    for x in range(-r,r+1):
      if x*x+y*y<=r*r+1: o|=p[r+y:r+y+e.shape[0],r+x:r+x+e.shape[1]]
  return Image.fromarray((o*255).astype(np.uint8)).resize((2880,1328),Image.BOX)
import sys
d=np.array(stroke(dark,4)).astype(float)/255; l=np.array(stroke(light,4)).astype(float)/255
v=255*(1-np.maximum(d*(1-0x80/255),l*(1-0xd2/255)))
im=Image.fromarray(v.round().astype(np.uint8)); im.save('out.png')
r=Image.open('cta.png').convert('L').resize((2880,1328))
Image.merge('RGB',(r,im,im)).resize((2000,922)).save('ov.png')
