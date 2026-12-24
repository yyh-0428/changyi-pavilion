// Conservative feature envelopes rather than a single tall box over the entire
// garden. The bridge, moon gate, arrival peach, path end and low bank all fit.
export const SHADOW_REGIONS=Object.freeze([
  Object.freeze([-10.5,10.5,-5.3,9,-8,8]),
  Object.freeze([-10.5,10.5,-5.3,9,8,21]),
  Object.freeze([-12.5,16.5,-1.2,1.4,9,37]),
  Object.freeze([-29,-10,-.22,10.6,-14,18]),
  Object.freeze([-10,14,-.22,7.5,16,32]),
]);
export function shadowRegionCorners(regions=SHADOW_REGIONS){
  const points=[];
  for(const [x0,x1,y0,y1,z0,z1] of regions)for(const x of [x0,x1])for(const y of [y0,y1])for(const z of [z0,z1])points.push([x,y,z]);
  return points;
}
// Allocate the SAME (or fewer) texels as a square profile, but distribute them
// along the orthographic light-space rectangle. Bound each dimension by the
// device's reported limit. Multiples of 32 avoid tiny size changes.
export function shadowMapDimensions(side,width,height,maxSide=4096){
  const area=Math.max(1,side*side),aspect=Math.max(.01,Math.min(100,width/Math.max(.001,height)));
  const max=Math.max(1,Math.floor(maxSide));
  const quant=v=>{const n=Math.max(1,Math.min(max,Math.floor(v)));return n>=32?Math.floor(n/32)*32:n;};
  const w=quant(Math.sqrt(area*aspect)),h=quant(Math.sqrt(area/aspect));
  return [w,h];
}

// Compare against the LAST RENDERED pose, not the previous simulation step.
// Upper bound for boat movement includes the displacement of both bow and
// roof. A half-texel threshold is scaled by the fitted shadow frustum.
export function shadowMovement(sun,boat,lamps){
  let y=0,roll=0,pitch=0;
  const prev=lamps.map(v=>v.clone());
  return {
    snapshot(){
      y=boat.position.y;roll=boat.rotation.x;pitch=boat.rotation.z;
      for(let i=0;i<lamps.length;i++)prev[i].copy(lamps[i]);
    },
    visible(){
      const {camera:c,mapSize:s}=sun.shadow;
      const limit=.45*Math.min((c.right-c.left)/s.x,(c.top-c.bottom)/s.y);
      if(Math.abs(boat.position.y-y)+4.5*Math.abs(boat.rotation.x-roll)+8.5*Math.abs(boat.rotation.z-pitch)>limit)return true;
      for(let i=0;i<lamps.length;i++)if(lamps[i].distanceToSquared(prev[i])*4>limit*limit)return true;
      return false;
    }
  };
}
