// Orthographic footprint along the refracted key light. Store height per texel:
// only receivers deeper than the fish can be darkened. The same texture applies
// to the lake bed and submerged stones, with no per-fish fragment loop.
import * as T from 'three';
import {WAKE_STRIDE} from './fish-wake.js';
import {WATER_LEVEL} from './water-optics.js';
export function koiShade(size=512){
 const data=new Uint8Array(size*size*2),tex=new T.DataTexture(data,size,size,T.RGFormat);
 tex.minFilter=tex.magFilter=T.LinearFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
 const px=size/36;
 function update(poses,sun){
  data.fill(0);
  const factor=1/Math.sqrt(1.333**2-1+sun.y**2);
  for(let id=0;id<poses.length;id+=WAKE_STRIDE){
   const depth=WATER_LEVEL-poses[id+1],a=poses[id+3],s=poses[id+5];
   if(!(depth>0&&s>0))continue;
   const x=(18+poses[id]+sun.x*depth*factor)*px-.5;
   const y=(18+poses[id+2]+sun.z*depth*factor)*px-.5;
   const dx=Math.cos(a),dz=Math.sin(a),length=px*s*.63,width=px*(s*.18+.043);
   const enc=Math.min(255,Math.round(depth*60));
   for(let j=Math.max(0,Math.floor(y-length));j<=Math.min(size-1,y+length);j++)
    for(let i=Math.max(0,Math.floor(x-length));i<=Math.min(size-1,x+length);i++){
     const u=((i-x)*dx+(j-y)*dz)/length,v=((j-y)*dx-(i-x)*dz)/width;
     const w=Math.max(0,1-u*u-v*v);
     const off=2*(i+j*size);
     if(255*w>data[off]){data[off]=Math.round(255*w);data[off+1]=enc;}
    }
  }
  tex.needsUpdate=true;
 }
 return {tex,update};
}
