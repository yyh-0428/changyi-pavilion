// Granite peaks on the far side of the valley. Each ridge is a folded
// radial height field. The same relief occludes the sky in the lake mirror.
import * as T from 'three';
import {SUN_DIRECTION,MOON_DIRECTION} from './scenic-composition.js';
import {RENDER_LAYERS} from './render-pipeline.js';
const tau=2*Math.PI;
const smooth=x=>x*x*(3-2*x);
function hash(i,j){
 let n=Math.imul(i,374761393)+Math.imul(j,668265263);
 n=Math.imul(n^(n>>>13),1274126177);
 return ((n^(n>>>16))>>>0)/4294967296;
}
function noise(x,z){
 const a=Math.floor(x),b=Math.floor(z),u=smooth(x-a),v=smooth(z-b);
 return (1-v)*((1-u)*hash(a,b)+u*hash(a+1,b))+v*((1-u)*hash(a,b+1)+u*hash(a+1,b+1));
}
// Degrees west of north, elevation in slope units and angular half-width.
// The two passes reveal the low sun and moon from the island.
const peaks=[
 [3,.31,6],[7,.24,4],[12,.40,6],[16,.30,3.7],[19,.297,4.2],[21.4,.26,2.8],[24,.21,2.2],
 [30.8,.20,2.6],[33,.237,4.6],[36.6,.228,3.8],[40,.19,4.6],[46,.16,4],
 [50,.19,2.4],[52,.16,1.8],[61,.155,2.8],[66,.193,4.8],[73,.25,6],[82,.36,8],
 [91,.23,6],[96,.265,6],[110,.33,9],[122,.245,8],[131,.18,7],[149,.33,12],[160,.27,8],
 [184,.24,10],[201,.34,7],[211,.26,7],[221,.32,11],[242,.24,9],[260,.31,9],[269,.26,9],[280,.34,9],
 [302,.21,12],[321,.35,10],[328,.32,8],[349,.22,13]
];
function profile(deg,k){
 let h=.094;
 for(const [a,y,w] of peaks){
  const delta=Math.abs(((deg-a+540)%360)-180);
  if(delta>w*2)continue;
  const value=.079+(y-.079)*Math.exp(-.84*(delta/w)**1.73);
  h=Math.max(h,value);
 }
 return h*(k===0?.78:1);
}
function field(level,start){
 const n=192,m=19,p=[],id=[],tone=[];
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const deg=(start+i/n*15)%360,a=deg*tau/360,s=Math.sin(a),c=Math.cos(a),t=j/m;
  const x=112*s+27*level,z=112*c-26*level;
  const rise=Math.sin(Math.PI*t)**.92;
  const warp=1.52*(noise(x*.23+3*t,z*.23)-.5)+.25*(noise(x,z+2*t)-.5);
  const breadth=level===0?514:625, radius=breadth+74*(t-.5)+51*(noise(x*.088,z*.088)-.5)
    +13*(noise(x*.51,z*.51)-.5)+6*(noise(x*1.9+2*t,z*1.9)-.5);
  const peak=profile((deg+360+warp*.75+(level?0:3.2))%360,level);
  const path=1-.47*Math.exp(-(((deg-27)/3.3)**2))-.28*Math.exp(-(((deg-56.5)/3.)**2));
  const crest=peak*path;
  const ledge=noise(x*.52+t*.6,z*.52+t),rib=noise(x*1.5+t*2,z*1.5),chips=noise(x*3.8,z*3.8+t*3);
  const fracture=(ledge-.5)*.021+(rib-.5)*.011+(chips-.5)*.004;
  const gap=level?1.:.79+.25*noise(x*.11,z*.11);
  const y=(crest*gap+fracture)*breadth*rise-5;
  p.push(-radius*s,y,-radius*c);
  const g=(.45+.34*ledge+.15*rib)*(.61+.39*t);
  tone.push(.095*g,.155*g,.18*g);
  if(i&&j){const b=j*(n+1)+i;id.push(b-n-2,b-n-1,b,b-n-2,b,b-1)}
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('color',new T.Float32BufferAttribute(tone,3));
 g.setIndex(id);g.computeVertexNormals();g.computeBoundingSphere();
 return g;
}
export function addGraniteRanges(group,night){
 const mat=new T.MeshBasicMaterial({name:'岚峰·层岩',vertexColors:true,side:T.DoubleSide,fog:false});
 mat.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{phaseNight:night,sunDir:{value:new T.Vector3(...SUN_DIRECTION)},moonDir:{value:new T.Vector3(...MOON_DIRECTION)}});
  s.vertexShader='varying vec3 rockP,rockN;\n'+s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nrockP=position;rockN=normal;');
  s.fragmentShader=`varying vec3 rockP,rockN;
   uniform vec3 sunDir,moonDir; uniform float phaseNight;
   float mineralHash(vec2 p){vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
   float mineral(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
    return mix(mix(mineralHash(i),mineralHash(i+vec2(1.,0)),f.x),mix(mineralHash(i+vec2(0,1)),mineralHash(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   float dusk=phaseNight;
   vec3 beam=mix(sunDir,moonDir,dusk),d=normalize(rockP-cameraPosition);
   vec3 n=normalize(rockN);if(dot(n,d)>0.)n=-n;
   vec2 u=vec2(rockP.x-rockP.z*.66+rockP.y*.14,rockP.y*.29+rockP.z*.15);
   float seam=mineral(u*.41+mineral(u*.16)*2.);
   float cuts=.4*seam+.35*mineral(u*1.25)+.25*mineral(rockP.xy*2.+rockP.z);
   float haze=pow(max(0.,dot(beam,d)),11.);
   float altitude=rockP.y+24.*mineral(rockP.xz*.032)+6.*cuts;
   float sunlit=smoothstep(.04,.71,dot(n,beam)+.52*(cuts-.49));
   float wisps=mineral(vec2(u.x*.026,rockP.y*.11)+cuts*.13);
   float mist=1.-smoothstep(47.,188.,altitude+14.*wisps);
   mist+=.19*exp(-pow(abs(altitude-104.+15.*wisps)/17.,2.));
   float farBand=smoothstep(566.,594.,length(rockP.xz));
   vec3 stone=mix(vec3(.046,.089,.116),vec3(.004,.012,.027),dusk)*(.31+1.32*cuts);
   stone+=sunlit*(.32+.63*cuts)*mix(vec3(.236,.14,.082),vec3(.032,.046,.071),dusk);
   vec3 air=mix(vec3(.38,.36,.346)+vec3(.62,.218,.048)*haze,vec3(.044,.092,.152),dusk);
   outgoingLight=mix(stone,air,clamp(.041+.136*farBand+.39*mist+.145*haze,0.,.94));
   #include <opaque_fragment>`);
 };
 for(let layer=0;layer<2;layer++)for(let start=0;start<360;start+=15){
  const mesh=new T.Mesh(field(layer,start),mat);mesh.name='岚峰·'+layer+'·'+start;mesh.layers.set(RENDER_LAYERS.aboveWater);group.add(mesh);
 }
 return ()=>mat.dispose();
}
