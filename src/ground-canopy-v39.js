// A periodic height/occlusion field for unresolved shrubs and forest canopy.
// This is a relief proxy on the real slope, not a photograph or extra trees.
// RG: signed micro-slope; B: soft crevice occlusion; A: pigment variation.
// Generate once. Mipmaps average the fields before distant pixels can alias.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const TAU=2*Math.PI;
export const GROUND_ATLAS_SIZE=512,GROUND_ATLAS_METRES=22;
export function makeGroundCanopy(size=GROUND_ATLAS_SIZE){
  const h=new Float32Array(size*size),pigment=new Float32Array(h.length).fill(.5);
  let seed=561771;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const wrap=x=>(x%size+size)%size,scale=size/GROUND_ATLAS_METRES;
  // Crowns comprise overlapping irregular elliptical lobes. Low bushes fill
  // gaps, taller masses form a nonuniform field of shading and dark interstices.
  function lobe(cx,cz,rx,rz,phase,height,tint){
    const bound=Math.ceil(Math.max(rx,rz)*1.37),ca=Math.cos(phase),sa=Math.sin(phase);
    for(let z=Math.floor(cz)-bound;z<=Math.floor(cz)+bound;z++)for(let x=Math.floor(cx)-bound;x<=Math.floor(cx)+bound;x++){
      const dx=x+.5-cx,dz=z+.5-cz,u=(dx*ca+dz*sa)/rx,v=(-dx*sa+dz*ca)/rz,r=Math.hypot(u,v);
      if(r>=1.35)continue;const a=Math.atan2(v,u),outline=1+.13*Math.cos(a*3+phase)+.08*Math.sin(a*5-phase*2),d=r/outline;if(d>=1)continue;
      const y=height*Math.pow(1-d*d,.63),at=wrap(z)*size+wrap(x);
      if(y>h[at]){h[at]=y;pigment[at]=tint;}
    }
  }
  for(let i=0;i<430;i++){
    const x=rnd()*size,z=rnd()*size,r=(.23+.48*rnd())*scale,a=rnd()*TAU,tint=.19+.62*rnd();
    lobe(x,z,r,r*(.68+.55*rnd()),a,.17+.32*rnd(),tint);
  }
  for(let i=0;i<150;i++){
    const x=rnd()*size,z=rnd()*size,r=(.55+.85*rnd())*scale,a=rnd()*TAU,tint=.18+.66*rnd(),height=.55+.65*rnd();
    lobe(x,z,r*.75,r*.60,a,height,tint);
    for(let j=0;j<4;j++){const b=a+j*TAU/4+(rnd()-.5)*.5,o=r*(.33+.21*rnd()),w=r*(.42+.25*rnd());lobe(x+o*Math.cos(b),z+o*Math.sin(b),w,w*(.67+.38*rnd()),b,height*(.65+.25*rnd()),clamp(tint+(rnd()-.5)*.15));}
  }
  // A short periodic low-pass keeps slopes finite and prevents sharp pixel
  // discontinuities from becoming unnaturally glossy highlights.
  const smoothed=new Float32Array(h.length);const get=(a,x,z)=>a[wrap(z)*size+wrap(x)];
  for(let z=0;z<size;z++)for(let x=0;x<size;x++){let sum=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)sum+=get(h,x+i,z+j)*(i===0?2:1)*(j===0?2:1);smoothed[z*size+x]=sum/16;}
  const bytes=new Uint8Array(size*size*4);
  for(let z=0;z<size;z++)for(let x=0;x<size;x++){
    const i=z*size+x,y=smoothed[i],gx=(get(smoothed,x+1,z)-get(smoothed,x-1,z))*scale*.5,gz=(get(smoothed,x,z+1)-get(smoothed,x,z-1))*scale*.5;
    const local=(get(smoothed,x+5,z)+get(smoothed,x-5,z)+get(smoothed,x,z+5)+get(smoothed,x,z-5))*.25;
    const ao=clamp(.80+.26*y-.58*Math.max(0,local-y),.32,1);
    bytes.set([Math.round(255*(.5+.5*clamp(gx*.42,-1,1))),Math.round(255*(.5+.5*clamp(gz*.42,-1,1))),Math.round(ao*255),Math.round(pigment[i]*255)],i*4);
  }
  return {size,bytes};
}
