import { grassClumpGeometry } from './detail-geometry.js';
import { BufferGeometry } from 'three';
import { grassFraction } from './render-quality.js';
// Reuse the live wind positions and normals. In the filtered reflection,
// an unresolved bend can use a chord with the same two roots and tip.
export function meadowChords(full,partial=false){
  if(full?.attributes?.position?.count!==30||full.index?.count!==54)return full;
  const g=new BufferGeometry(),indices=[];
  for(const [name,attribute] of Object.entries(full.attributes))g.setAttribute(name,attribute);
  // At the intermediate tier only replace the two least curved blades.
  for(let i=0;i<30;i+=5){
    if(partial&&i!==5&&i!==20)indices.push(...full.index.array.subarray(i/5*9,i/5*9+9));
    else indices.push(i,i+1,i+4);
  }
  g.setIndex(indices);g.boundingBox=full.boundingBox;g.boundingSphere=full.boundingSphere;
  return g;
}

// A narrower set of indices retains all tillers in distant patches and
// in compact exports. The outer edge and endpoint of each arch stay fixed.
export function grassRibbons(g){
  const out=new BufferGeometry(),ids=[];
  for(const [key,attr] of Object.entries(g.attributes))out.setAttribute(key,attr);
  let start=0;
  for(let blade=0;blade<21;blade++){
    const steps=blade<6?5:3;
    const mid=start+Math.ceil(steps/2)*3,tip=start+steps*3;
    ids.push(start,start+2,mid,start+2,mid+2,mid,mid,mid+2,tip);
    start=tip+1;
  }
  if(start!==g.attributes.position.count)throw Error('Unexpected grass topology');
  out.setIndex(ids);out.computeBoundingSphere();out.computeBoundingBox();return out;
}
// Permute matrix and colour pairs together to thin the whole patch consistently.
export function createGrassLOD(...roots){
  const patches=[],fineClumps=new Map(),ribbons=new Map();
  for(const root of roots)root.traverse(mesh=>{
    if(!mesh.isInstancedMesh||!mesh.name.startsWith('草坪·'))return;
    const count=mesh.count,order=Array.from({length:count},(_,i)=>i);
    let seed=2166136261;for(const c of mesh.name)seed=Math.imul(seed^c.charCodeAt(0),16777619);
    for(let i=count-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];}
    for(const attribute of [mesh.instanceMatrix,mesh.instanceColor])if(attribute){const copy=attribute.array.slice(),n=attribute.itemSize;for(let i=0;i<count;i++)attribute.array.set(copy.subarray(order[i]*n,order[i]*n+n),i*n);attribute.needsUpdate=true;}
    const center=mesh.boundingSphere.center.clone().applyMatrix4(mesh.matrixWorld);
    const variant=mesh.userData?.variant??seed%7;
    patches.push({variant,mesh,count,center,fraction:1,full:mesh.geometry,intermediate:meadowChords(mesh.geometry,true),chord:meadowChords(mesh.geometry),simple:mesh.geometry});
  });
  return {
    mirrorEntries:patches,
    update(camera,profile,bufferHeight=0){
      const mainLens=bufferHeight/(2*Math.tan(camera.fov*Math.PI/360)),focal=mainLens*profile.reflection;
      let changed=false;
      for(const p of patches){
        const distance=camera.position.distanceTo(p.center);
        p.fraction=grassFraction(distance,profile,p.fraction);
        const count=Math.ceil(p.count*p.fraction);
        if(count!==p.mesh.count){p.mesh.count=count;changed=true;}
        // Project the deviation from a straight root-to-tip chord. Use
        // hysteresis and measure from the nearest edge of the whole patch.
        const scale=mainLens/Math.max(.1,distance-p.mesh.boundingSphere.radius);
        const current=p.mesh.geometry;
        const gap=p.mesh.boundingBox?.distanceToPoint(camera.position)??distance-p.mesh.boundingSphere.radius;
        const fine=current===fineClumps.get(p.variant),medium=current===ribbons.get(p.variant);
        const range=profile.nearBlades??4.6;
        const close=p.mesh.userData?.meadowDetail&&bufferHeight&&gap<range*(range>6?.49:.30)+(fine?.34:0);
        const inRange=p.mesh.userData?.meadowDetail&&bufferHeight&&gap<range*1.48+(medium?.77:0);
        if(inRange&&!fineClumps.has(p.variant)){
          const high=grassClumpGeometry(true,p.variant);
          fineClumps.set(p.variant,high);ribbons.set(p.variant,grassRibbons(high));
        }
        const main=close?fineClumps.get(p.variant):inRange?ribbons.get(p.variant):!bufferHeight?p.full:
          .046*scale<(current===p.chord?1.28:1.06)?p.chord:
          .029*scale<(current!==p.full?1.35:1.11)?p.intermediate:p.full;
        if(current!==main){p.mesh.geometry=main;changed=true;}
        // 30 mm maximum rest curvature times 1.25 horizontal scale, plus wind.
        const bend=.046*focal/Math.max(.1,distance-p.mesh.boundingSphere.radius);
        const simple=bend<(p.simple===p.chord?2.55:2.1)?p.chord:p.full;
        if(p.simple!==simple){p.simple=simple;changed=true;}
      }
      return changed;
    },
    fullDetail(callback){
      const saved=patches.map(p=>[p.mesh.count,p.mesh.geometry]);
      try{for(const p of patches){p.mesh.count=p.count;p.mesh.geometry=p.full;}return callback();}
      finally{patches.forEach((p,i)=>{[p.mesh.count,p.mesh.geometry]=saved[i];});}
    },
    dispose(){for(const g of fineClumps.values())g.dispose();fineClumps.clear();for(const g of ribbons.values())g.dispose();ribbons.clear();},
    stats(){return {ribbonPatches:patches.filter(p=>p.mesh.geometry===ribbons.get(p.variant)).length,detailedPatches:patches.filter(p=>p.mesh.geometry===fineClumps.get(p.variant)).length,total:patches.reduce((n,p)=>n+p.count,0),visibleInstances:patches.reduce((n,p)=>n+p.mesh.count,0),patches:patches.length};}};
}
