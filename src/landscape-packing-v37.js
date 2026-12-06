// Preserve positions and indices exactly. Quantize only bounded linear radiance
// and material masks; normalized WebGL attributes recover their original range.
export function packLandscapeColor(values){
  // Keep HDR data lossless if a future lighting preset exceeds the UNORM range.
  if(!values.every(v=>Number.isFinite(v)&&v>=0&&v<=1))return values;
  return Uint16Array.from(values,v=>Math.round(v*65535));
}
export const packTerrainMask=values=>Uint16Array.from(values,v=>Math.round(Math.max(0,Math.min(1,v))*65535));
export const packForestMask=values=>Int16Array.from(values,v=>Math.round(Math.max(-1,Math.min(1,v))*32767));
// Use smaller spatial cells where the orbit can approach the forest. Far
// batches retain the previous scale. No triangles dropped or reordered in a face.
export function landscapeCell(x,z,near=60,far=105,split=218){
  const r=Math.hypot(x,z),side=r<split?near:far;
  return `${side}:${Math.floor(x/side)},${Math.floor(z/side)}`;
}
