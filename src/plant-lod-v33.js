// Preserve immutable instance transforms. Regional LOD is selected once, before
// the main/water/shadow passes, and uses a bounded extra-triangle budget.
const variants=new WeakMap();
export const PLANT_DETAIL_BUDGET=950000;
export function registerPlantMesh(mesh,low,high,medium=high,diameter=.055,far=low){variants.set(mesh,{low,medium,high,diameter,far});}
export function plantDetailAt(distance,bufferHeight,fov,previous=false){
  const footprint=.055*bufferHeight/(2*Math.tan(fov*Math.PI/360)*Math.max(.2,distance));
  return footprint>(previous?8:11);
}
export function plantTierAt(distance,bufferHeight,fov,diameter,previous=0){
  const footprint=diameter*bufferHeight/(2*Math.tan(fov*Math.PI/360)*Math.max(.2,distance));
  return tierForFootprint(footprint,previous);
}
function tierForFootprint(footprint,previous){
  return footprint>(previous===2?24:32)?2:footprint>(previous>=1?8:11)?1:0;
}
export function plantExportGeometry(mesh){return variants.get(mesh)?.high??mesh.geometry;}
export function selectPlantTiers(records,budget=PLANT_DETAIL_BUDGET){
  let remaining=budget;const result=new Map();
  // Closest/largest projected details first; deterministic tie-break by id.
  for(const r of [...records].sort((a,b)=>b.priority-a.priority||a.id-b.id)){
    let tier=r.wanted;while(tier>0&&r.costs[tier]>remaining)tier--;
    remaining-=r.costs[tier];result.set(r.id,tier);
  }
  return {result,used:budget-remaining};
}
export function createPlantLOD(root){
  const records=[];let trees=0,used=0;
  root.traverse(group=>{
    if(!group.isGroup||!group.name.startsWith('桃树·'))return;
    const meshes=group.children.filter(m=>variants.has(m));if(!meshes.length)return;trees++;
    for(const mesh of meshes){const v=variants.get(mesh),box=mesh.boundingBox,geometries=[v.low,v.medium,v.high],faces=g=>(g.index?.count??g.attributes.position.count)/3;
      const costs=geometries.map(g=>Math.max(0,faces(g)-faces(v.low))*mesh.count);records.push({id:records.length,group,mesh,box,v,costs,geometries,tier:0});}
  });
  return {mirrorEntries:records.map(r=>({mesh:r.mesh,simple:r.v.far})),update(camera,bufferHeight,fine=false){
    let changed=false,requested=0;
    const p=camera.position,lens=2*Math.tan(camera.fov*Math.PI/360);
    for(const r of records){
      const g=r.group.position,b=r.box,x=p.x-g.x,y=p.y-g.y,z=p.z-g.z;
      const distance=Math.max(.2,Math.hypot(Math.max(b.min.x-x,0,x-b.max.x),Math.max(b.min.y-y,0,y-b.max.y),Math.max(b.min.z-z,0,z-b.max.z)));
      const px=r.v.diameter*bufferHeight/(lens*distance);
      r.distant=px<(fine?(r.distant?3.35:2.8):(r.distant?5.05:4.10));
      r.wanted=tierForFootprint(px,r.tier);
      r.priority=r.v.diameter/distance;
      requested+=r.costs[r.wanted];
    }
    // Priority can affect the result only if the desired tiers exceed the
    // budget. Most normal views need neither a sort nor a fresh result map.
    const limited=requested>PLANT_DETAIL_BUDGET?selectPlantTiers(records):null;
    used=limited?limited.used:requested;
    for(const r of records){
      const tier=limited?limited.result.get(r.id):r.wanted;
      const next=r.distant?r.v.far:r.geometries[tier];
      if(next!==r.mesh.geometry){r.tier=tier;r.mesh.geometry=next;changed=true;}
    }
    return changed;
  },stats(){return {trees,distant:records.filter(r=>r.distant).length,nearDetail:records.filter(r=>r.tier>0).length,macroRegions:records.filter(r=>r.tier===2).length,extraTriangles:used,budget:PLANT_DETAIL_BUDGET};}};
}
