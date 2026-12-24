// Validate placements from the exported buffers, independently of the CPU
// planting field. Index actual upward-facing triangles in half-metre tiles.
import assert from 'node:assert/strict';
import * as THREE from 'three';

function groundSampler(soils){
  const grid=new Map(),key=(i,j)=>i*1024+j;
  for(const mesh of soils){
    const g=mesh.geometry,p=g.attributes.position,idx=g.index;
    const points=Array.from({length:p.count},(_,i)=>new THREE.Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld));
    const at=i=>points[idx?idx.getX(i):i];
    for(let i=0;i<(idx??p).count;i+=3){
      const a=at(i),b=at(i+1),c=at(i+2);
      if(new THREE.Triangle(a,b,c).getNormal(new THREE.Vector3()).y<=0)continue;
      const x0=Math.floor(Math.min(a.x,b.x,c.x)*2),x1=Math.floor(Math.max(a.x,b.x,c.x)*2);
      const z0=Math.floor(Math.min(a.z,b.z,c.z)*2),z1=Math.floor(Math.max(a.z,b.z,c.z)*2);
      const tri=[a,b,c];
      for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
        const k=key(x,z);
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(tri);
      }
    }
  }
  const ray=new THREE.Ray(new THREE.Vector3(),new THREE.Vector3(0,-1,0)),hit=new THREE.Vector3();
  return (x,z)=>{
    ray.origin.set(x,2,z);
    const tris=grid.get(key(Math.floor(2*x),Math.floor(2*z)));
    let top=-Infinity;
    if(tris)for(const [a,b,c] of tris)if(ray.intersectTriangle(a,b,c,true,hit))top=Math.max(top,hit.y);
    return top;
  };
}

export function checkGround(root){
  const soils=[],plants=[],counts=root.userData.detailCounts;
  root.traverse(o=>{
    if(!o.isMesh)return;
    if(o.material.name==='soil')soils.push(o);
    if(o.isInstancedMesh && /^(草坪·|垂柳·|石畔·)/.test(o.name))plants.push(o);
  });
  const at=groundSampler(soils);
  const matrix=new THREE.Matrix4(),p=new THREE.Vector3();
  const report={grassRoots:0,maxRootErrorMetres:0,shrubSprays:0,maxShrubErrorMetres:0,willowVertices:0,minWillowClearanceMetres:Infinity};
  for(const m of plants)for(let i=0;i<m.count;i++){
    m.getMatrixAt(i,matrix);matrix.premultiply(m.matrixWorld);
    if(m.name.startsWith('垂柳·')){
      const pos=m.geometry.attributes.position;
      for(let j=0;j<pos.count;j++){
        p.fromBufferAttribute(pos,j).applyMatrix4(matrix);
        const d=p.y-Math.max(-.15,at(p.x,p.z));
        report.willowVertices++;
        report.minWillowClearanceMetres=Math.min(report.minWillowClearanceMetres,d);
      }
    }else{
      p.setFromMatrixPosition(matrix);
      const embedded=at(p.x,p.z)-p.y;
      if(m.name.startsWith('草坪·')){
        report.grassRoots++;
        report.maxRootErrorMetres=Math.max(report.maxRootErrorMetres,Math.abs(embedded-.001));
      }else{
        report.shrubSprays++;
        report.maxShrubErrorMetres=Math.max(report.maxShrubErrorMetres,Math.abs(embedded-.013));
      }
    }
  }
  console.log('Ground contacts',JSON.stringify(report));
  assert.equal(report.grassRoots,counts.grass.island+counts.grass.arrival);
  assert.equal(report.shrubSprays,counts.courtPlants.shrubSprays);
  assert.ok(report.willowVertices>0&&report.minWillowClearanceMetres>.15);
  assert.ok(report.maxRootErrorMetres<.001 && report.maxShrubErrorMetres<.001);
  return report;
}

// Re-intersect the decoded western promontory with all exported roots.
export function checkPineGround(west,count){
 const mesh=west.getObjectByName('苔丘与听雨汀岸');
 assert.ok(mesh?.isMesh);
 const sample=groundSampler([mesh]),mat=new THREE.Matrix4(),p=new THREE.Vector3();
 let roots=0,error=0;
 west.traverse(m=>{
  if(!m.isInstancedMesh||!m.name.startsWith('草坪·松汀·'))return;
  for(let i=0;i<m.count;i++){
   m.getMatrixAt(i,mat);p.setFromMatrixPosition(mat.premultiply(m.matrixWorld));
   error=Math.max(error,Math.abs(sample(p.x,p.z)-p.y-.001));
   roots++;
  }
 });
 assert.equal(roots,count);assert.ok(error<.001,String(error));
 console.log('Pine bank contacts',JSON.stringify({roots,error}));
}
