// One cove on the island's south-east arc. Plant coordinates and the
// swimmer exclusion are independent of Three.js and shared by the worker.
const polar=(t,r)=>({x:r*Math.cos(t),z:r*.89*Math.sin(t)});
export const lotuses=[
 // bearing, elliptical radius, height above water, span, openness, tilt
 [.476,7.68,.53,.259,.94,.31],
 [.550,7.26,.73,.291,.59,.11],
 [.601,7.82,.32,.265,1,.27],
 [.685,7.44,.69,.234,.13,.18],
 [.748,7.85,.47,.317,1,.21],
 [.79,7.25,.86,.279,.87,.29],
 [.88,7.66,.49,.275,.71,.045],
 [.924,7.28,.64,.289,1,.31],
 [.982,7.88,.39,.247,.84,.08],
 [1.085,7.46,.62,.199,.28,.12],
].map(([t,r,rise,span,open,tilt],i)=>({...polar(t,r),rise,span,open,tilt,i}));
// Alternating aerial, unfurling, and low leaves. The lowest margin clears
// the wave envelope, so the refraction never cuts a leaf in half.
export const lotusLeaves=[
 // bearing, radius, petiole emergence, leaf radius, roll
 [.427,7.20,.22,.218,-.14],[.495,8.06,.064,.269,.13],
 [.600,7.19,.27,.252,.38],[.680,7.99,.096,.315,-.11],
 [.714,7.10,.19,.222,.24],[.796,8.18,.067,.229,.14],
 [.852,7.31,.33,.263,.32],[.901,8.04,.139,.314,-.22],
 [.981,7.105,.208,.188,.45],[1.025,7.51,.105,.243,.25],
 [1.081,7.99,.085,.259,-.18],[1.153,7.36,.22,.209,.33],
].map(([t,r,rise,radius,tilt],i)=>({...polar(t,r),rise,radius,tilt,i}));

// Capsule spanning the two outermost rhizomes. The radius includes the
// curve of each stalk, its cross section and an extra swimming margin.
export const pocket={x:6.81,z:3.13,dx:-3.16,dz:2.75,radius:1.13};
export function avoidLotus(x,z,out){
  if(x<.5||x>10||z<.35||z>9)return;
  const {dx,dz}=pocket,s=x-pocket.x,t=z-pocket.z;
  const q=Math.min(1,Math.max(0,(s*dx+t*dz)/(dx*dx+dz*dz)));
  const u=s-dx*q,v=t-dz*q,length=Math.sqrt(u*u+v*v),d=length-pocket.radius;
  if(d<out[0]){
    out[0]=d;out[1]=length>1e-7?u/length:.6565;out[2]=length>1e-7?v/length:.7543;
  }
}
