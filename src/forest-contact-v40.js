import {SUN_DIRECTION} from './scenic-composition.js';
// Static shading of the understory which V39 added without contact shadows.
// The crown footprints come from the actual generated geometry. Bake a smooth
// bounded occlusion proxy at terrain vertices; no new lights, draw calls or
// camera-dependent shadow. Coarse terrain samples use a widened soft kernel.
import {MOON_DIRECTION} from './scenic-composition.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const cell=8;
const lights={sunset:SUN_DIRECTION,moonlight:MOON_DIRECTION};
export function bakeUnderstoryContact(combined,terrain,understory){
 const bins=new Map();
 for(const s of understory.sites){
  const ix=Math.floor(s.x/cell),iz=Math.floor(s.z/cell),key=`${ix},${iz}`;
  if(!bins.has(key))bins.set(key,[]);bins.get(key).push(s);
 }
 let touched=0,maxContact=0,maxShadow=0;
 const p=terrain.position;
 for(let i=0;i<p.length;i+=3){
  const x=p[i],y=p[i+1],z=p[i+2],r=Math.hypot(x,z);
  if(y<=.15||r<64)continue;
  const ix=Math.floor(x/cell),iz=Math.floor(z/cell);
  // Increase the footprint by the local terrain vertex spacing, not screen size.
  const width=.65+Math.min(2.1,r*.0045);
  let contact=0;const shadow={sunset:0,moonlight:0};
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(const s of bins.get(`${ix+a},${iz+b}`)||[]){
   if(Math.abs(s.y-y)>s.height+width+3)continue;
   const dx=x-s.x,dz=z-s.z;
   const dist=Math.hypot(dx/(s.rx+width),dz/(s.rz+width));
   const strength=smooth((s.height+.55)/2.4);
   contact=Math.max(contact,.29*strength*(1-smooth(dist)));
   for(const [theme,light] of Object.entries(lights)){
    const above=s.y+s.height*.67-y;if(above<=0)continue;
    const proj=above/Math.max(.16,light[1]);
    const q=Math.hypot((dx+proj*light[0])/(s.rx+width*.8),(dz+proj*light[2])/(s.rz+width*.8));
    shadow[theme]=Math.max(shadow[theme],.25*strength*(1-smooth(q)));
   }
  }
  if(contact<1e-6&&shadow.sunset<1e-6&&shadow.moonlight<1e-6)continue;
  // Don't apply both full contact and full directional shade at their overlap.
  // Preserve diffuse skylight and the wet shore transition; this is a proxy,
  // not an exact canopy transmittance solution.
  const fade=smooth((y-.15)/1.5);
  for(const theme of Object.keys(lights)){
   const shade=1-fade*(contact+(1-contact)*shadow[theme]*(theme==='sunset'?.73:.48));
   for(let c=0;c<3;c++)combined.colors[theme][i+c]*=shade;
  }
  touched++;maxContact=Math.max(maxContact,contact);maxShadow=Math.max(maxShadow,shadow.sunset,shadow.moonlight);
 }
 return {touched,maxContact,maxShadow};
}
