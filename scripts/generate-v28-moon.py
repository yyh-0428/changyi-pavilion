"""Deterministic offline moon atlas. Default is an artistic lunar analog, not measured terrain.
Optional --nasa-map /path/lroc_color_2k.jpg projects NASA SVS CGI Moon Kit's
0-degree-centered equirectangular sRGB albedo map onto the visible hemisphere.
Dependencies for this authoring tool only: numpy, scipy, Pillow. Runtime is offline.
"""
import argparse, base64, textwrap
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt
from PIL import Image

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--nasa-map',type=Path)
parser.add_argument('--preview',type=Path)
a=parser.parse_args()
N=256
rng=np.random.default_rng(280427)
x,y=np.meshgrid((np.arange(N)+.5)*2/N-1,(np.arange(N)+.5)*2/N-1)
r2=x*x+y*y; disk=r2<=1; z=np.sqrt(np.maximum(0,1-r2))

def smooth(a,b,v):
    t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)

def field(s):
    f=gaussian_filter(rng.standard_normal((N,N)),s,mode='reflect');return f/max(f.std(),1e-9)

if a.nasa_map:
    img=np.asarray(Image.open(a.nasa_map).convert('RGB'),dtype=np.float64)/255
    img=np.where(img<=.04045,img/12.92,((img+.055)/1.055)**2.4)
    grey=img@np.array([.2126,.7152,.0722]);h,w=grey.shape
    longitude=np.arctan2(x,z);latitude=np.arcsin(np.clip(y,-1,1))
    sampled=map_coordinates(grey,[(.5-latitude/np.pi)*h-.5,(.5+longitude/(2*np.pi))*w-.5],order=1,mode='nearest')
    # Preserve relative reflectance; artistically calibrate mean radiance to the existing night exposure.
    albedo=np.clip(sampled*(.78/np.mean(sampled[disk])),.30,1.08)
    albedo*=.86+.14*z**.55
    source='NASA SVS CGI Moon Kit / LRO albedo, orthographic artistic exposure'
else:
    broad=field(10);mid=field(3.2);fine=field(1.0);grain=field(.4)
    # Broad irregular basalt plains; layout inspired by the lunar near side,
    # not claimed to reproduce named basins or their coordinates.
    mare=np.zeros_like(x)
    for cx,cy,rx,ry,ang,strength in [(-.39,.17,.36,.38,-.25,.91),(-.20,.42,.28,.23,.3,.88),(-.45,-.08,.23,.32,.36,.7),(.19,.43,.23,.20,-.15,.85),(.39,.17,.23,.28,.4,.90),(.52,-.11,.18,.22,-.25,.72),(.15,-.23,.24,.18,-.4,.80),(.00,.07,.14,.12,0,.65)]:
        u=(x-cx)*np.cos(ang)+(y-cy)*np.sin(ang);v=-(x-cx)*np.sin(ang)+(y-cy)*np.cos(ang)
        d=np.hypot(u/rx,v/ry)+.105*broad+.04*mid
        mare=np.maximum(mare,strength*(1-smooth(.67,1.08,d)))
    elevation=.0018*broad+.0009*mid+.00035*fine-.006*mare
    albedo=.90-.34*mare+.035*broad+.020*mid+.012*fine+.006*grain
    # Craters are spherical caps, so the near-limb ones naturally foreshorten.
    # Wide size distribution; old worn craters and younger sharp ejecta rims.
    for k in range(425):
        cx,cy=rng.uniform(-.98,.98,2)
        if cx*cx+cy*cy>.965:continue
        cz=np.sqrt(1-cx*cx-cy*cy)
        rad=float(np.clip(.010*(1-rng.random())**-1.05,.010,.14))
        age=rng.uniform(.35,1); depth=rad*rng.uniform(.055,.11)*age
        d=np.sqrt(np.maximum(0,2*(1-(x*cx+y*cy+z*cz))))/rad
        d+=.035*mid+.015*fine
        rim=np.exp(-((d-1)/(.12+.07*(1-age)))**2)
        bowl=1-smooth(.26,.96,d)
        blanket=np.exp(-((d-1.18)/.52)**2)
        elevation+=depth*(.32*rim-bowl)
        albedo+=age*(.040*rim+.014*blanket-.022*bowl)
    # A handful of large complex craters and their bright, irregular ray systems.
    for cx,cy,rad,ray_length in [(-.13,-.64,.064,.49),(-.33,.12,.047,.22),(.37,-.36,.070,.24),(.20,.24,.042,.16),(.60,.30,.048,.14),(-.55,-.29,.073,.18)]:
        cz=np.sqrt(1-cx*cx-cy*cy);d=np.sqrt(np.maximum(0,2*(1-(x*cx+y*cy+z*cz))))/rad
        d+=.027*mid
        rim=np.exp(-((d-1)/.14)**2);bowl=1-smooth(.32,.96,d);peak=np.exp(-(d/.22)**2)
        elevation+=rad*.105*(.5*rim-bowl+.22*peak)
        albedo+=.105*rim-.035*bowl+.045*peak+.026*np.exp(-((d-1.25)/.50)**2)
        ang=np.arctan2(y-cy,x-cx);dist=np.hypot(x-cx,y-cy)
        rays=np.zeros_like(x)
        for i in range(13):
            phi=rng.uniform(-np.pi,np.pi);length=ray_length*rng.uniform(.32,1.0)
            da=np.arctan2(np.sin(ang-phi),np.cos(ang-phi))
            rays+=rng.uniform(.025,.105)*np.exp(-(da/rng.uniform(.022,.085))**2)*np.exp(-dist/length)*(1-smooth(length*.72,length,dist))
        albedo+=rays*(.65+.25*np.clip(mid,-1,1))*smooth(rad*.6,rad*1.4,dist)
    # Full-moon relief should be subtle; only the oblique component makes relief visible.
    gy,gx=np.gradient(elevation,2/N,2/N)
    gx=np.clip(gx,-.22,.22);gy=np.clip(gy,-.22,.22)
    relief=np.clip(1+.42*(.52*gx-.36*gy),.90,1.10)
    albedo*=relief*(.85+.15*z**.55)
    albedo*=.78/np.mean(albedo[disk]);albedo=np.clip(albedo,.31,1.08)
    source='procedural lunar analog (fictional terrain, no NASA data included)'
# RedFormat is linear. Extend edge values beyond the disk for clean mip filtering.
nearest=distance_transform_edt(~disk,return_distances=False,return_indices=True)
albedo=np.where(disk,albedo,albedo[tuple(nearest)])
# Atlas encodes reflectance / 1.10, reconstructed by the shader. Rows run south to north.
data=np.rint(np.clip(albedo/1.10,0,1)*255).astype(np.uint8)
b64=base64.b64encode(data.tobytes()).decode()
root=Path(__file__).resolve().parents[1]
(root/'src/moon-atlas-v28.js').write_text('// Generated by scripts/generate-v28-moon.py. '+source+'\nexport const MOON_ATLAS_SIZE=256;\nexport const MOON_ATLAS_SOURCE='+repr(source)+';\nexport const MOON_ATLAS_BASE64=[\n'+',\n'.join(repr(t) for t in textwrap.wrap(b64,120))+'\n].join(\'\');\n')
if a.preview:
    v=np.clip(albedo,0,1);v=np.where(v<=.0031308,12.92*v,1.055*v**(1/2.4)-.055)
    Image.fromarray(np.flipud(np.where(disk,v*255,13).astype(np.uint8))).save(a.preview)
print(source,'mean linear albedo',float(albedo[disk].mean()),'range',float(albedo[disk].min()),float(albedo[disk].max()))
