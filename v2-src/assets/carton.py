# Texturas de cartón kraft, hechas con ruido (sin fotos de stock). Uso: python3 carton.py <salida>
import numpy as np, sys
from PIL import Image
out=sys.argv[1]; N=1024; rng=np.random.default_rng(7)
def blur(a,sx,sy):
    fy=np.fft.fftfreq(N)[:,None]; fx=np.fft.fftfreq(N)[None,:]
    r=np.real(np.fft.ifft2(np.fft.fft2(a)*np.exp(-2*np.pi**2*((fx*sx)**2+(fy*sy)**2))))
    return (r-r.mean())/r.std()
n=lambda sx,sy: blur(rng.standard_normal((N,N)),sx,sy)
fib=n(7,.7)*.5+n(1,5)*.28+n(14,1.1)*.35; grain=n(.8,.8); cloud=n(70,50); mid=n(16,12)
specks=np.clip(n(1.6,.8)-2.6,0,1); light=np.clip(n(3,.7)-2.5,0,1)
x=np.arange(N)/N; flute=np.sin(x*2*np.pi*64)[None,:]          # canales del corrugado
L=1+.028*fib+.022*grain+.014*cloud+.011*mid+.014*flute-.30*specks+.16*light
base=np.array([186,140,92.])
tint=np.stack([1+.004*cloud,1+.0*cloud,1-.012*cloud],-1)
Image.fromarray(np.clip(base*L[...,None]*tint,0,255).astype('uint8')).save(out+'/carton.webp',quality=82)
h=.55*fib+.35*grain+.9*flute+.5*mid
dx=(np.roll(h,-1,1)-np.roll(h,1,1))*.10; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*.10
nz=np.ones_like(h); l=np.sqrt(dx*dx+dy*dy+1)
Image.fromarray(((np.stack([-dx/l,dy/l,nz/l],-1)*.5+.5)*255).astype('uint8')).save(out+'/carton-n.webp',quality=86)
# canto: dos caras lisas y la onda en medio
W,H=512,32; yy,xx=np.mgrid[0:H,0:W]; wave=H/2+np.sin(xx/W*2*np.pi*16)*(H/2-6)
m=np.clip(2.6-np.abs(yy-wave),0,1); m=np.maximum(m,((yy<4)|(yy>H-5)).astype(float))
c=np.array([70,46,27.])*(1-m[...,None])+np.array([196,150,102.])*m[...,None]
Image.fromarray(c.astype('uint8')).save(out+'/canto.webp',quality=88)
