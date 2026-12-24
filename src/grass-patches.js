import * as T from 'three';
import {grassClumpGeometry} from './detail-geometry.js';
import {joinMargins} from './packing-v47.js';

// Wind is evaluated once in the shared vertex shader. Keep rest positions
// immutable so every bank, the GLB and the mirror share the same blade axes.
export function plantGrass(root,sites,material,west=false){
 const cells=new Map(),dummy=new T.Object3D(),variants=new Map();
 for(const site of sites){
  const key=Math.floor(site.x/5)+','+Math.floor(site.z/5);
  if(!cells.has(key))cells.set(key,[]);
  cells.get(key).push(site);
 }
 const joined=joinMargins(cells);
 for(const [key,items] of cells){
  const [i,j]=key.split(',').map(Number);
  const variant=Math.abs(13*i+31*j)%7;
  if(!variants.has(variant)){
   const g=grassClumpGeometry(false,variant);
   g.computeBoundingBox();
   g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
   variants.set(variant,g);
  }
  const m=new T.InstancedMesh(variants.get(variant),material,items.length);
  m.name='草坪·'+(west?'松汀·':'')+key;
  m.userData.meadowDetail=true;m.userData.variant=variant;
  m.userData.deformingGeometry=true;m.userData.renderMotionMargin={x:.36,y:.003,z:.36};
  m.instanceColor=new T.InstancedBufferAttribute(new Uint8Array(items.length*3),3,true);
  m.getColorAt=function(k,target){return target.fromBufferAttribute(this.instanceColor,k);};
  items.forEach(({x,y,z,height,spread,angle,color},k)=>{
   dummy.position.set(x,y,z);dummy.rotation.y=angle;
   dummy.scale.set(spread,height,spread);dummy.updateMatrix();m.setMatrixAt(k,dummy.matrix);
   m.instanceColor.setXYZ(k,...color.map(c=>Math.min(1,c/1.8)));
  });
  m.receiveShadow=true;m.computeBoundingBox();m.computeBoundingSphere();m.boundingSphere.radius+=.38;root.add(m);
 }
 return joined;
}
