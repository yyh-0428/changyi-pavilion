// Shared placement definitions: the flower beds, roots and grass exclusions
// use the same locations and actual top elevations from model.js.
export const POT_SITES=Object.freeze([
  Object.freeze({id:'evergreen',x:-3.24,z:.46,y:-.085,scale:1.18}),
  Object.freeze({id:'bamboo',x:3.43,z:1.66,y:-.085,scale:1.18}),
]);
export const IRIS_SITES=Object.freeze([
  Object.freeze({x:-2.22,z:12.70,y:-.079,island:false}),
  Object.freeze({x:2.70,z:12.95,y:-.079,island:false}),
  Object.freeze({x:-3.85,z:3.10,y:-.054,island:true}),
  Object.freeze({x:4.12,z:3.25,y:-.054,island:true}),
]);
export function irisClumps(bed){
  return Array.from({length:7},(_,i)=>{const a=i*2.399963+bed*.43,rad=i===0?.035:.13+.23*Math.sqrt(i/6);return {x:Math.cos(a)*rad,z:Math.sin(a)*rad,angle:a+.65};});
}
const ROOTS=IRIS_SITES.map((bed,i)=>({...bed,clumps:irisClumps(i)}));
export function gardenPlantFootprint(x,z,island){
  if(!island){const a=.57,dx=x-4.7,dz=z-16.3,gx=dx*Math.cos(a)-dz*Math.sin(a),gz=dx*Math.sin(a)+dz*Math.cos(a);
    if(POT_SITES.some(p=>Math.hypot(gx-p.x,gz-p.z)<.40*p.scale+.055))return true;}
  return ROOTS.some(bed=>bed.island===island&&bed.clumps.some(c=>Math.hypot(x-bed.x-c.x,z-bed.z-c.z)<.105));
}
