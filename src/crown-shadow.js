import * as THREE from 'three';
import {SUN_DIRECTION,MOON_DIRECTION} from './scenic-composition.js';
import {surfaceAt} from './distant-landscape.js';

// A two-channel, world-locked approximation of tree shade on the near hills.
// Trace just the crown centres once against the actual triangle height field.
// Separate channels allow instant relighting. No extra geometry or shadow map.
export function crownShade(data,sites,size=512){
  const extent=160,scale=size/(2*extent),bytes=new Uint8Array(size*size*2);
  const lights=[SUN_DIRECTION,MOON_DIRECTION];
  for(const s of sites){
    if(Math.hypot(s.x,s.z)>148)continue;
    for(let channel=0;channel<2;channel++){
      const [lx,ly,lz]=lights[channel],tx=-lx/Math.hypot(lx,lz),tz=-lz/Math.hypot(lx,lz);
      let d=0;
      for(;d<=s.h*5;d+=.65){
        const g=surfaceAt(data,s.x+d*tx,s.z+d*tz);
        if(g && g.y>=s.y+s.h*.62-d*ly/Math.hypot(lx,lz))break;
      }
      if(d>s.h*5)continue;
      const cx=(s.x+d*tx+extent)*scale-.5,cz=(s.z+d*tz+extent)*scale-.5;
      const a=(.51*s.h+.21*d+.75)*scale,b=(s.h*(s.pine?.33:.47)+.48)*scale;
      for(let z=Math.max(0,Math.floor(cz-a));z<=Math.min(size-1,cz+a);z++)
      for(let x=Math.max(0,Math.floor(cx-a));x<=Math.min(size-1,cx+a);x++){
        const u=x-cx,v=z-cz;
        const w=1-((u*tx+v*tz)/a)**2-((u*tz-v*tx)/b)**2;
        if(w<=0)continue;
        const k=(z*size+x)*2+channel;
        bytes[k]=Math.max(bytes[k],Math.round(255*w*w*(3-2*w)));
      }
    }
  }
  const tex=new THREE.DataTexture(bytes,size,size,THREE.RGFormat);
  tex.name='林冠·日月斜影';tex.magFilter=THREE.LinearFilter;tex.minFilter=THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}
