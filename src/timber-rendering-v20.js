import * as THREE from 'three';
import { partitionTimberFaces,compactTimberPart } from './timber-detail-v20.js';
export function installTimberCuts(root,endgrain){
  const candidates=[],materials=new Map(),old=new Set();
  root.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&!o.userData.deforming&&['wood','darkWood'].includes(o.material?.name)&&Number.isInteger(o.geometry.userData.timberAxis)&&!o.geometry.morphAttributes.position?.length)candidates.push(o);});
  const stats={components:0,triangles:0,materials:0};
  for(const [ordinal,mesh] of candidates.entries()){
    const source=mesh.geometry,{position,normal,uv}=source.attributes;
    if(!position||!normal||!uv||Object.values(source.attributes).some(a=>a.isInterleavedBufferAttribute||a.normalized))continue;
    const split=partitionTimberFaces(position.array,normal.array,source.index?.array,source.userData.timberAxis,mesh.userData.surfaceSeed??ordinal+1);
    if(!split.end.length||!split.side.length)continue;
    const part=(ids,fn)=>{
      const data=compactTimberPart(source.attributes,ids,fn),g=new THREE.BufferGeometry();
      for(const [name,array] of Object.entries(data.attributes)){const a=source.attributes[name];g.setAttribute(name,new THREE.BufferAttribute(array,a.itemSize,a.normalized).setUsage(a.usage));}
      g.setIndex(new THREE.BufferAttribute(data.index,1));g.userData={...source.userData};return g;
    };
    if(!materials.has(mesh.material)){
      const material=endgrain.clone();material.name=`${mesh.material.name}·木端面`;material.color.copy(mesh.material.color);
      material.vertexColors=mesh.material.vertexColors;materials.set(mesh.material,material);
    }
    const cap=mesh.clone(false);cap.name=`${mesh.name||'木构'}·截面年轮`;cap.geometry=part(split.end,split.uv);cap.material=materials.get(mesh.material);
    mesh.geometry=part(split.side,null);mesh.parent.add(cap);old.add(source);stats.components++;stats.triangles+=split.end.length/3;
  }
  const retained=new Set();root.traverse(o=>{if(o.isMesh)retained.add(o.geometry);});for(const g of old)if(!retained.has(g))g.dispose();
  stats.materials=materials.size;return stats;
}
