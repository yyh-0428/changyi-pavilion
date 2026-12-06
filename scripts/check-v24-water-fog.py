import re,json,math
from pathlib import Path
import ctypes as c, os
os.environ['EGL_PLATFORM']='surfaceless';os.environ['LIBGL_ALWAYS_SOFTWARE']='1'
E=c.CDLL('libEGL.so.1'); P=c.c_void_p; I=c.c_int; U=c.c_uint
for name,ret,args in [('eglGetDisplay',P,[P]),('eglInitialize',U,[P,c.POINTER(I),c.POINTER(I)]),('eglBindAPI',U,[U]),('eglChooseConfig',U,[P,c.POINTER(I),c.POINTER(P),I,c.POINTER(I)]),('eglCreatePbufferSurface',P,[P,P,c.POINTER(I)]),('eglCreateContext',P,[P,P,P,c.POINTER(I)]),('eglMakeCurrent',U,[P,P,P,P]),('eglGetProcAddress',P,[c.c_char_p]),('eglGetError',U,[])]:
 f=getattr(E,name);f.restype=ret;f.argtypes=args
D=E.eglGetDisplay(None);ma=I();mi=I();print('egl',E.eglInitialize(D,c.byref(ma),c.byref(mi)),hex(E.eglGetError()),ma.value,mi.value);print('bind',E.eglBindAPI(0x30A0));A=lambda *x:(I*len(x))(*x);conf=P();n=I();print('choose',E.eglChooseConfig(D,A(0x3033,1,0x3040,0x40,0x3024,8,0x3023,8,0x3022,8,0x3025,24,0x3038),c.byref(conf),1,c.byref(n)),n.value);S=E.eglCreatePbufferSurface(D,conf,A(0x3057,900,0x3056,560,0x3038));C=E.eglCreateContext(D,conf,None,A(0x3098,3,0x3038));print('context',S,C,E.eglMakeCurrent(D,S,S,C),hex(E.eglGetError()))
def gl(name,ret,*args):
 ptr=E.eglGetProcAddress(name.encode());return c.CFUNCTYPE(ret,*args)(ptr)
print(gl('glGetString',c.c_char_p,U)(0x1F02));print(gl('glGetString',c.c_char_p,U)(0x1F01))
import numpy as np,json
from PIL import Image
from pathlib import Path
F=c.c_float;B=c.c_ubyte; SIZ=c.c_ssize_t
funcs={}
def fn(name,restype,*argtypes):
 f=gl('gl'+name,restype,*argtypes);funcs[name]=f;return f
for item in [('CreateShader',U,U),('ShaderSource',None,U,I,c.POINTER(c.c_char_p),c.POINTER(I)),('CompileShader',None,U),('GetShaderiv',None,U,U,c.POINTER(I)),('GetShaderInfoLog',None,U,I,c.POINTER(I),P),('CreateProgram',U),('AttachShader',None,U,U),('LinkProgram',None,U),('GetProgramiv',None,U,U,c.POINTER(I)),('GetProgramInfoLog',None,U,I,c.POINTER(I),P),('UseProgram',None,U),('GetUniformLocation',I,U,c.c_char_p),('UniformMatrix4fv',None,I,I,B,P),('Uniform3fv',None,I,I,P),('Uniform2f',None,I,F,F),('Uniform1f',None,I,F),('Uniform1i',None,I,I),('GenBuffers',None,I,c.POINTER(U)),('BindBuffer',None,U,U),('BufferData',None,U,SIZ,P,U),('EnableVertexAttribArray',None,U),('VertexAttribPointer',None,U,I,U,B,I,P),('DrawArrays',None,U,I,I),('GenTextures',None,I,c.POINTER(U)),('BindTexture',None,U,U),('TexImage2D',None,U,I,I,I,I,I,U,U,P),('TexParameteri',None,U,U,I),('GenFramebuffers',None,I,c.POINTER(U)),('BindFramebuffer',None,U,U),('FramebufferTexture2D',None,U,U,U,U,I),('DrawBuffers',None,I,c.POINTER(U)),('ReadBuffer',None,U),('CheckFramebufferStatus',U,U),('Viewport',None,I,I,I,I),('Clear',None,U),('ClearColor',None,F,F,F,F),('Enable',None,U),('Disable',None,U),('DepthFunc',None,U),('DepthMask',None,B),('PolygonOffset',None,F,F),('ReadPixels',None,I,I,I,I,U,U,P),('GetError',U),('ActiveTexture',None,U),('GenRenderbuffers',None,I,c.POINTER(U)),('BindRenderbuffer',None,U,U),('RenderbufferStorage',None,U,U,I,I),('FramebufferRenderbuffer',None,U,U,U,U)]:fn(*item)
g=type('GL',(),funcs) # use instance? function ctypes no descriptor, safe


pack='float unpackRGBAToDepth(vec4 v){return dot(v,vec4(255.0/256.0,255.0/65536.0,255.0/16777216.0,1.0/16777216.0));}'
def compile_(src,kind):
 sh=g.CreateShader(kind);ss=c.c_char_p(src.encode());g.ShaderSource(sh,1,c.byref(ss),None);g.CompileShader(sh);ok=I();g.GetShaderiv(sh,0x8B81,c.byref(ok));log=c.create_string_buffer(8192);g.GetShaderInfoLog(sh,8192,None,log);assert ok.value,log.value.decode();return sh
def link(vs,fs):
 p=g.CreateProgram();g.AttachShader(p,compile_(vs,0x8B31));g.AttachShader(p,compile_(fs,0x8B30));g.LinkProgram(p);ok=I();g.GetProgramiv(p,0x8B82,c.byref(ok));log=c.create_string_buffer(8192);g.GetProgramInfoLog(p,8192,None,log);assert ok.value,log.value.decode();return p
# V24 core shader compile with representative Three.js fog declarations.
# Tone/color-space chunks are omitted; this is not a full Three.js compile.
root=Path(__file__).resolve().parents[1]
pattern=r'(?:vertexShader|fragmentShader) = /\* glsl \*/`(.*?)`'
source=re.findall(pattern,(root/'src/lake.js').read_text(),re.S)
for fog in [False,True]:
 def convert(src,vertex):
  if fog:
   src=src.replace('#include <fog_pars_vertex>','varying float vFogDepth;').replace('#include <fog_vertex>','vFogDepth=-mvPosition.z;').replace('#include <fog_pars_fragment>','varying float vFogDepth; uniform vec3 fogColor; uniform float fogNear,fogFar;')
  src=src.replace('#include <packing>',pack);src=re.sub(r'#include\s*<[^>]+>','',src).replace('varying','out' if vertex else 'in').replace('texture2D','texture').replace('gl_FragColor','fragColor')
  return '#version 300 es\nprecision highp float;\n#define PI 3.141592653589793\n'+('#define USE_FOG\n' if fog else '')+'uniform mat4 modelMatrix,modelViewMatrix,projectionMatrix,viewMatrix;\nuniform vec3 cameraPosition;\n'+('layout(location=0) in vec3 position;\n' if vertex else 'out vec4 fragColor;\n')+src
 link(*[convert(s,i==0) for i,s in enumerate(source)]);print('V24 water core compile + link, fog',fog,'OK')
