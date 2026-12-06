import { grassFraction } from './render-quality.js';
// Runtime-only LOD. Deterministically permute each patch once, preserving matrix
// and colour pairs; selecting a prefix samples the entire patch, not one corner.
export function createGrassLOD(root){
  const patches=[];
  root.traverse(mesh=>{
    if(!mesh.isInstancedMesh||!mesh.name.startsWith('草坪·'))return;
    const count=mesh.count,order=Array.from({length:count},(_,i)=>i);
    let seed=2166136261;for(const c of mesh.name)seed=Math.imul(seed^c.charCodeAt(0),16777619);
    for(let i=count-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];}
    for(const attribute of [mesh.instanceMatrix,mesh.instanceColor])if(attribute){const copy=attribute.array.slice(),n=attribute.itemSize;for(let i=0;i<count;i++)attribute.array.set(copy.subarray(order[i]*n,order[i]*n+n),i*n);attribute.needsUpdate=true;}
    const center=mesh.boundingSphere.center.clone().applyMatrix4(mesh.matrixWorld);
    patches.push({mesh,count,center,fraction:1});
  });
  return {update(camera,profile){let changed=false;for(const p of patches){p.fraction=grassFraction(camera.position.distanceTo(p.center),profile,p.fraction);const count=Math.ceil(p.count*p.fraction);if(count!==p.mesh.count){p.mesh.count=count;changed=true;}}return changed;},
    fullDetail(callback){const counts=patches.map(p=>p.mesh.count);try{for(const p of patches)p.mesh.count=p.count;return callback();}finally{patches.forEach((p,i)=>p.mesh.count=counts[i]);}},
    stats(){return {total:patches.reduce((n,p)=>n+p.count,0),visibleInstances:patches.reduce((n,p)=>n+p.mesh.count,0),patches:patches.length};}};
}
