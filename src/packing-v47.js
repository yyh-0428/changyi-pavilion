import * as THREE from 'three';
// The peach tints include values slightly brighter than 1.0. Encode their
// full linear range in the instance buffer and invert it in shader / GLB.
export const tintScale=1.25;
export function packTint(mesh){
  const c=mesh.instanceColor;
  if(!c||c.normalized||!c.array.every(v=>v>=0&&v<=tintScale))throw Error('Bad tree tint range');
  const bytes=new Uint8Array(c.array.length);
  for(let k=0;k<bytes.length;k++)bytes[k]=Math.round(255*c.array[k]/tintScale);
  mesh.instanceColor=new THREE.InstancedBufferAttribute(bytes,3,true);
  mesh.userData.instanceTintScale=tintScale;
  mesh.getColorAt=function(i,out){return out.fromBufferAttribute(this.instanceColor,i).multiplyScalar(tintScale);};
}
// Merge small leafless corners of the grass grid with their closest neighbour
// on the same bank. The sphere is recomputed after all matrices are present.
export function joinMargins(patches){
  const cells=[...patches].map(([id,items])=>{
    const [i,j]=id.split(',').map(Number);return {i,j,id,items};
  });
  let joins=0;
  for(const c of cells){
    if(c.items.length>170)continue;
    const next=cells.filter(b=>b!==c&&b.items.length>170&&b.items.length<2750&&
      (b.j<2)===(c.j<2)&&Math.abs(b.i-c.i)+Math.abs(b.j-c.j)===1).sort((a,b)=>a.items.length-b.items.length)[0];
    if(!next)continue;
    next.items.push(...c.items);patches.delete(c.id);joins++;
  }
  return joins;
}
