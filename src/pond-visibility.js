import * as THREE from 'three';
import { WATER_LEVEL } from './water-optics.js';
import { RENDER_LAYERS } from './render-pipeline.js';
import { passFrustum } from './pass-culling.js';

// The oblique near plane rejects every fragment above the lake. For fixed
// batches that straddle the plane, also skip transforming those triangles.
// The vertex test retains all crossing triangles, including the curved bank.
export function underwaterIndex(m,level=WATER_LEVEL){
  const g=m.geometry,p=g.attributes.position,a=g.index.array,w=m.matrixWorld.elements;
  const above=new Uint8Array(p.count);
  for(let i=0;i<p.count;i++)
    above[i]=+(p.getX(i)*w[1]+p.getY(i)*w[5]+p.getZ(i)*w[9]+w[13]>level+.03);
  let n=0;
  for(let i=0;i<a.length;i+=3)if(!(above[a[i]]&&above[a[i+1]]&&above[a[i+2]]))n+=3;
  if(n>=a.length*.85)return g;
  const kept=new a.constructor(n);
  for(let i=0,j=0;i<a.length;i+=3)if(!(above[a[i]]&&above[a[i+1]]&&above[a[i+2]])){
    kept[j++]=a[i];kept[j++]=a[i+1];kept[j++]=a[i+2];
  }
  const part=new THREE.BufferGeometry();
  for(const [key,attr] of Object.entries(g.attributes))part.setAttribute(key,attr);
  part.setIndex(new THREE.BufferAttribute(kept,1));
  part.boundingBox=g.boundingBox;part.boundingSphere=g.boundingSphere;
  return part;
}
export function refractionDetail(records){
  const parts=[];
  for(const {object:m,layer,range} of records){
    const g=m.geometry;
    if(!range||layer!==RENDER_LAYERS.shared||m.isInstancedMesh||m.isSkinnedMesh||
      !g.index||g.index.count<3000||g.groups.length||g.drawRange.start||g.drawRange.count!==Infinity||
      g.morphAttributes.position||Array.isArray(m.material)||m.material.displacementMap)continue;
    let moving=false;
    for(let t=m;t;t=t.parent)if(t.userData.dynamic||t.userData.deforming||t.userData.deformingGeometry){moving=true;break;}
    if(moving)continue;
    const part=underwaterIndex(m);
    if(part!==g)parts.push({m,g,part,matrix:m.matrixWorld.clone(),active:false});
  }
  return draw=>{
    try{
      for(const e of parts){
        e.active=e.m.geometry===e.g&&e.m.matrixWorld.equals(e.matrix);
        if(e.active)e.m.geometry=e.part;
      }
      return draw();
    }finally{for(const e of parts)if(e.active)e.m.geometry=e.g;}
  };
}

// The two continuous pond surfaces are drawn once each. Reorder the existing
// index once from the centre outwards, with an exact world box for each tile.
// Submit the prefix up to the last intersecting tile. No extra draw calls,
// per-frame index uploads or changes to shared vertices / shoreline normals.
export function pondRange(m,margin=.04){
  m.updateWorldMatrix(true,false);
  const g=m.geometry,a=g.index.array,p=g.attributes.position,world=m.matrixWorld.clone();
  const cells=new Map(),q=new THREE.Vector3(),mid=new THREE.Vector3();
  const corners=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
  for(let i=0;i<a.length;i+=3){
    mid.set(0,0,0);
    for(let j=0;j<3;j++)mid.add(corners[j].fromBufferAttribute(p,a[i+j]).applyMatrix4(world));
    const x=Math.floor(mid.x/24),z=Math.floor(mid.z/24),key=x*1024+z; // 3 vertices × 8 m
    let cell=cells.get(key);
    if(!cell){cell={indices:[],box:new THREE.Box3()};cells.set(key,cell);}
    for(let j=0;j<3;j++){cell.indices.push(a[i+j]);cell.box.expandByPoint(corners[j]);}
  }
  const tiles=[];
  for(const {indices,box} of cells.values()){
    box.getCenter(q);
    tiles.push({indices,box:box.expandByScalar(margin),distance:q.x*q.x+q.z*q.z,end:0});
  }
  tiles.sort((a,b)=>a.distance-b.distance);
  let end=0;
  for(const t of tiles){a.set(t.indices,end);t.end=end+=t.indices.length;t.indices=null;}
  g.index.needsUpdate=true;
  return frustum=>{
    if(!m.matrixWorld.equals(world))return a.length;
    for(let i=tiles.length-1;i>=0;i--)if(frustum.intersectsBox(tiles[i].box))return tiles[i].end;
    return 0;
  };
}
export function installPondRange(m){
  const count=pondRange(m),frustum=new THREE.Frustum(),vp=new THREE.Matrix4();
  const before=m.onBeforeRender,after=m.onAfterRender;
  m.onBeforeRender=function(renderer,scene,camera,g,material,group){
    before.call(this,renderer,scene,camera,g,material,group);
    g.setDrawRange(0,count(passFrustum(camera,renderer.getRenderTarget(),frustum,vp)));
  };
  m.onAfterRender=function(renderer,scene,camera,g,material,group){
    g.setDrawRange(0,Infinity);
    after.call(this,renderer,scene,camera,g,material,group);
  };
}
