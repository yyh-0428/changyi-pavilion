"""Actual V39/V41 full landscape meshes and GLSL shader hooks in Mesa EGL/GLES.
The sky is the original clear-sky function, lake is a diagnostic planar mirror
with approximate Fresnel tint. No building, boat, fish, UI or volumetric cloud.
Usage: python scripts/render-v41-mist.py OUTPUT [DATA_DIRECTORY]
"""
import ctypes as c, json, math, re, runpy, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image,ImageDraw,ImageFont
root=Path(__file__).resolve().parents[1];out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
data=Path(sys.argv[2]) if len(sys.argv)>2 else out/'data'
if not (data/'metrics-v41.json').exists():subprocess.run(['node',str(root/'scripts/prepare-v41-landscape.mjs'),str(data)],check=True)
h=runpy.run_path(str(root/'scripts/check-v24-water-fog.py'));g=h['g'];gl=h['gl'];link=h['link'];I=h['I'];U=h['U'];F=h['F'];P=h['P'];W,H=1100,720
pre='#version 300 es\nprecision highp float;\n'
# Same linear ACES fit and exposure convention as Three r180.
tone='''vec3 display(vec3 color,float exposure){const mat3 inputMat=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777);const mat3 outputMat=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);color=inputMat*(color*exposure/.6);vec3 a=color*(color+.0245786)-.000090537;vec3 b=color*(.983729*color+.4329510)+.238081;vec3 v=clamp(outputMat*(a/b),0.,1.);return mix(v*12.92,1.055*pow(v,vec3(1./2.4))-.055,step(vec3(.0031308),v));}'''
getattr=gl('glGetAttribLocation',I,U,c.c_char_p);drawElements=gl('glDrawElements',None,U,I,U,P);disableattr=gl('glDisableVertexAttribArray',None,U)
getstring=gl('glGetString',c.c_char_p,U)
programs={}
for name in ['v39','v41','v41clear','sprig41']:
 base='v41' if name=='v41clear' else name
 v=(data/(base+'.vert')).read_text();f=(data/(base+'.frag')).read_text()
 if name=='v41clear':f=f.replace('outgoingLight=valleyMist(outgoingLight,cameraPosition,mistRay/mistDistance,mistDistance,uLandscapeNight);','outgoingLight=outgoingLight;')
 v=v.replace('attribute ','in ').replace('varying ','out ').replace('#include <begin_vertex>','').replace('#include <project_vertex>','gl_Position=vp*vec4(transformed,1.);')
 f=f.replace('texture2D(', 'texture(').replace('varying ','in ').replace('#include <color_fragment>','diffuseColor.rgb*=vColor;').replace('#include <opaque_fragment>','fragColor=vec4(outgoingLight,1.);')
 if name!='sprig41':
  f='uniform int reflectionPass;\n'+f.replace('void main(){','void main(){if(reflectionPass==1&&vMountainPoint.y<-.15)discard;')
 programs[name]=link(pre+'#define USE_COLOR\n'+('#define USE_INSTANCING\n#define USE_INSTANCING_COLOR\n' if name=='sprig41' else '')+v,pre+f)
# Compile the exact day/night sky shaders as well, replacing only Three's
# declarations/chunks with the corresponding independent GLSL declarations.
skyv=(data/'sky.vert').read_text().replace('varying ','out ')
skyv=pre+'in vec3 position;uniform mat4 projectionMatrix,viewMatrix;'+skyv
for key in ['day','night']:
 fs=(data/('sky-'+key+'.frag')).read_text().replace('varying ','in ').replace('gl_FragColor','fragColor').replace('textureCube','texture')
 fs=re.sub(r'#include <[^>]+>','',fs).replace('texture2D(', 'texture(')
 link(skyv,pre+'uniform vec3 cameraPosition;out vec4 fragColor;'+fs)
print('Actual solid/atlas and instanced-sprig hooks and day/night sky shaders compiled and linked',flush=True)
fullv=pre+'layout(location=0) in vec2 xy;out vec2 screenPoint;void main(){screenPoint=xy;gl_Position=vec4(xy,1.,1.);}'
cloud=(root/'src/cloud-volume.js').read_text();clear=cloud[cloud.index('  vec3 clearSky('):cloud.index('  void main(){',cloud.index('  vec3 clearSky('))]
mist=(data/'mist.glsl').read_text().replace('texture2D(', 'texture(')
sky=link(fullv,pre+'in vec2 screenPoint;uniform mat4 inverseVP;uniform vec3 cameraPosition,lightDir;uniform float night,showMist;out vec4 fragColor;'+clear+mist+'''void main(){vec4 w=inverseVP*vec4(screenPoint,1.,1.);vec3 d=normalize(w.xyz/w.w-cameraPosition);vec3 c=clearSky(d);if(showMist>.5)c=valleyMist(c,cameraPosition,d,1200.,night);fragColor=vec4(c,1.);}''')
water=link(pre+'layout(location=0) in vec3 position;uniform mat4 vp;out vec3 world;void main(){world=position;gl_Position=vp*vec4(position,1.);}',pre+'''in vec3 world;uniform sampler2D mirrorImage;uniform vec3 cameraPosition;uniform float night;uniform vec2 size;out vec4 fragColor;void main(){vec3 v=normalize(cameraPosition-world);float F=.0204+.9796*pow(1.-max(0.,v.y),5.);vec3 reflected=texture(mirrorImage,gl_FragCoord.xy/size).rgb;vec3 body=mix(vec3(.045,.105,.092),vec3(.007,.016,.022),night);fragColor=vec4(mix(body,reflected,F),1.);}''')
finish=link(fullv,pre+'in vec2 screenPoint;uniform sampler2D hdrImage;uniform float exposure;out vec4 fragColor;'+tone+'void main(){fragColor=vec4(display(texture(hdrImage,screenPoint*.5+.5).rgb,exposure),1.);}')
def arr(name,dtype='f4'):return np.fromfile(data/(name+'.bin'),dtype=dtype)
def loc(p,n):return g.GetUniformLocation(p,n.encode())
def mat(p,n,m):a=np.ascontiguousarray(m.T,dtype='f4');g.UniformMatrix4fv(loc(p,n),1,0,a.ctypes.data_as(P))
def vec(p,n,v):a=np.ascontiguousarray(v,dtype='f4');g.Uniform3fv(loc(p,n),1,a.ctypes.data_as(P))
def uni(p,n,v):g.Uniform1f(loc(p,n),v)
def unit(x):return x/np.linalg.norm(x)
def matrices(eye,target,fov=39,offset=.2):
 eye=np.array(eye,float);forward=unit(np.array(target)-eye);right=unit(np.cross(forward,[0,1,0]));up=np.cross(right,forward);view=np.eye(4);view[:3,:3]=[right,up,-forward];view[:3,3]=-view[:3,:3]@eye;t=math.tan(math.radians(fov/2));n=.1;f=800.;proj=np.array([[1/(t*W/H),0,-offset,0],[0,1/t,0,0],[0,0,(f+n)/(n-f),2*f*n/(n-f)],[0,0,-1,0]]);return proj@view

def buffer(a,target=0x8892):
 a=np.ascontiguousarray(a);b=U();g.GenBuffers(1,c.byref(b));g.BindBuffer(target,b);g.BufferData(target,a.nbytes,a.ctypes.data_as(P),0x88E4);return b

def attributes(program,b,fields):
 for i in range(12):disableattr(i)
 g.BindBuffer(0x8892,b);off=0;stride=4*sum(n for _,n in fields)
 for key,n in fields:
  a=getattr(program,key.encode());
  if a>=0:g.EnableVertexAttribArray(a);g.VertexAttribPointer(a,n,0x1406,0,stride,c.c_void_p(off))
  off+=4*n

def fbo(hdr):
 t=U();g.GenTextures(1,c.byref(t));g.BindTexture(0x0DE1,t);g.TexImage2D(0x0DE1,0,0x881A if hdr else 0x8058,W,H,0,0x1908,0x140B if hdr else 0x1401,None);g.TexParameteri(0x0DE1,0x2801,0x2601);g.TexParameteri(0x0DE1,0x2800,0x2601);g.TexParameteri(0x0DE1,0x2802,0x812F);g.TexParameteri(0x0DE1,0x2803,0x812F)
 fb=U();g.GenFramebuffers(1,c.byref(fb));g.BindFramebuffer(0x8D40,fb);g.FramebufferTexture2D(0x8D40,0x8CE0,0x0DE1,t,0);d=U();g.GenRenderbuffers(1,c.byref(d));g.BindRenderbuffer(0x8D41,d);g.RenderbufferStorage(0x8D41,0x81A6,W,H);g.FramebufferRenderbuffer(0x8D40,0x8D00,0x8D41,d);assert g.CheckFramebufferStatus(0x8D40)==0x8CD5;return fb,t,d
mirror=fbo(True);main=fbo(True);final=fbo(False)
quad=buffer(np.array([[-1,-1],[3,-1],[-1,3]],dtype='f4'))
plane=buffer(np.array([[-600,-.15,-600],[600,-.15,-600],[600,-.15,600],[-600,-.15,-600],[600,-.15,600],[-600,-.15,600]],dtype='f4'))
terrain=arr('terrain');ground=arr('ground-cover');indexBuffers={};counts={}
meshBuffers={};
positions=arr('position').reshape(-1,3);indices=arr('index','u4');index=buffer(indices,0x8893);n=len(positions);forest=arr('forest')
for name in ['v39','v41']:
 indexBuffers[name]=index;counts[name]=len(indices)
 for theme in ['sunset','moonlight']:
  a=np.column_stack([positions,arr(name+'-'+theme).reshape(-1,3),terrain[:n],forest,ground[:n]]).astype('f4');meshBuffers[name,theme]=buffer(a)
indexBuffers['v41clear']=index;counts['v41clear']=len(indices)
for theme in ['sunset','moonlight']:meshBuffers['v41clear',theme]=meshBuffers['v41',theme]
atlases=[];mip=gl('glGenerateMipmap',None,U)
for i,name in enumerate(['broad','pine','ground-atlas']):
 t=U();g.GenTextures(1,c.byref(t));g.ActiveTexture(0x84C0+i);g.BindTexture(0x0DE1,t);a=arr(name,'u1');g.TexImage2D(0x0DE1,0,0x8058,512 if i==2 else 256,512 if i==2 else 256,0,0x1908,0x1401,a.ctypes.data_as(P));g.TexParameteri(0x0DE1,0x2801,0x2703);g.TexParameteri(0x0DE1,0x2800,0x2601);g.TexParameteri(0x0DE1,0x2802,0x2901);g.TexParameteri(0x0DE1,0x2803,0x2901);mip(0x0DE1);atlases.append(t)

weather=U();g.GenTextures(1,c.byref(weather));g.ActiveTexture(0x84C3);g.BindTexture(0x0DE1,weather);g.TexParameteri(0x0DE1,0x2801,0x2601);g.TexParameteri(0x0DE1,0x2800,0x2601);g.TexParameteri(0x0DE1,0x2802,0x812F);g.TexParameteri(0x0DE1,0x2803,0x812F)
def weather_time(t):
 g.ActiveTexture(0x84C3);g.BindTexture(0x0DE1,weather);a=arr('flow-'+str(t),'u1');g.TexImage2D(0x0DE1,0,0x8058,160,160,0,0x1908,0x1401,a.ctypes.data_as(P))
weather_time(0)
def bindweather(pr):
 g.ActiveTexture(0x84C3);g.BindTexture(0x0DE1,weather);g.Uniform1i(loc(pr,'uValleyField'),3);uni(pr,'uValleyBlend',0)
def begin(f):g.BindFramebuffer(0x8D40,f[0]);g.Viewport(0,0,W,H);g.DepthMask(1);g.ClearColor(0,0,0,1);g.Clear(0x4100|0x0100);g.Disable(0x0BE2);g.Disable(0x0B44);g.Enable(0x0B71);g.DepthFunc(0x0203)
def drawsky(vp,eye,night,mist):
 g.UseProgram(sky);bindweather(sky);mat(sky,'inverseVP',np.linalg.inv(vp));vec(sky,'cameraPosition',eye);vec(sky,'lightDir',unit(np.array([-.445,.199,-.873] if night else [-47,23,21],float)));uni(sky,'night',night);uni(sky,'showMist',float(mist));attributes(sky,quad,[('xy',2)]);g.DepthMask(0);g.DrawArrays(4,0,3);g.DepthMask(1)
def drawmesh(name,theme,vp,eye,reflection):
 pr=programs[name];g.UseProgram(pr);bindweather(pr);mat(pr,'vp',vp);mat(pr,'modelMatrix',np.eye(4));vec(pr,'cameraPosition',eye);uni(pr,'uLandscapeNight',float(theme=='moonlight'));uni(pr,'groundNight',float(theme=='moonlight'));g.Uniform1i(loc(pr,'reflectionPass'),reflection)
 for i,t in enumerate(atlases):g.ActiveTexture(0x84C0+i);g.BindTexture(0x0DE1,t);g.Uniform1i(loc(pr,['forestBroadAtlas','forestPineAtlas','groundCanopyAtlas'][i]),i)
 attributes(pr,meshBuffers[name,theme],[('position',3),('color',3),('terrainDetail',1),('forestDetail',1),('groundCover',1)]);g.BindBuffer(0x8893,indexBuffers[name]);drawElements(4,counts[name],0x1405,None)
def render(name,theme,eye,target):
 eye=np.array(eye,float);vp=matrices(eye,target);R=np.diag([1,-1,1,1.]);R[1,3]=-.30;mirrorEye=(R@np.r_[eye,1])[:3];night=float(theme=='moonlight');
 begin(mirror);drawsky(vp@R,mirrorEye,night,name=='v41');drawmesh(name,theme,vp@R,mirrorEye,1)
 begin(main);drawsky(vp,eye,night,name=='v41');g.UseProgram(water);mat(water,'vp',vp);vec(water,'cameraPosition',eye);uni(water,'night',night);g.Uniform2f(loc(water,'size'),W,H);g.ActiveTexture(0x84C2);g.BindTexture(0x0DE1,mirror[1]);g.Uniform1i(loc(water,'mirrorImage'),2);attributes(water,plane,[('position',3)]);g.DrawArrays(4,0,6);drawmesh(name,theme,vp,eye,0)
 begin(final);g.UseProgram(finish);g.ActiveTexture(0x84C2);g.BindTexture(0x0DE1,main[1]);g.Uniform1i(loc(finish,'hdrImage'),2);uni(finish,'exposure',1.15 if night else 1.02);attributes(finish,quad,[('xy',2)]);g.DrawArrays(4,0,3)
 a=np.empty((H,W,4),dtype='u1');g.ReadPixels(0,0,W,H,0x1908,0x1401,a.ctypes.data_as(P));assert g.GetError()==0;return Image.fromarray(a[::-1,:,:3].copy())
results=[]
for theme in ['sunset','moonlight']:
 target=np.array([.2,6.0 if theme=='moonlight' else 4.1,5.4]);eye=np.array([19,8.2 if theme=='moonlight' else 10.5,34]);wide=target+unit(eye-target)*70
 for mode,clock in [('v41clear',0),('v41',0),('v41',24)]:
  weather_time(clock);name=f'{mode}-{theme}-{clock}';start=__import__('time').perf_counter();render(mode,theme,wide,target).save(out/(name+'.jpg'),quality=94,subsampling=0);print(name,round(__import__('time').perf_counter()-start,3),flush=True)
from PIL import ImageFont
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',24)
small=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16)
w,h=660,432;im=Image.new('RGB',(3*(w+16)+16,2*(h+44)+65),(27,36,36));d=ImageDraw.Draw(im)
for j,theme in enumerate(['sunset','moonlight']):
 for i,(mode,clock,label) in enumerate([('v41clear',0,'no valley mist'),('v41',0,'flow / 0 s'),('v41',24,'flow / 24 s')]):
  x=16+i*(w+16);y=10+j*(h+44);d.text((x,y),theme+' / '+label,font=font,fill='#e8ebdf');im.paste(Image.open(out/f'{mode}-{theme}-{clock}.jpg').resize((w,h),Image.Resampling.LANCZOS),(x,y+29))
d.text((16,im.height-33),'V41 actual mesh and shader / simplified sky and planar mirror diagnostic',font=small,fill='#b5c6bd');im.save(out/'valley-flow-comparison.jpg',quality=93,subsampling=0)
print('Renderer:',getstring(0x1F01),flush=True)
