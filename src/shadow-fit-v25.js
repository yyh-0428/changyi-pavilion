// Conservative feature envelopes rather than a single tall box over the entire
// garden. The bridge, moon gate, arrival peach, path end and low bank all fit.
export const SHADOW_REGIONS=Object.freeze([
  Object.freeze([-10.5,10.5,-5.3,9,-8,8]),
  Object.freeze([-10.5,10.5,-5.3,5.5,8,21]),
  Object.freeze([-12.5,16.5,-1.2,1.4,9,37]),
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
