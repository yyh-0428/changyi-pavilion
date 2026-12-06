import * as THREE from 'three';
import { fishShape } from './fish-shape-v36.js';
export { deformFishPoint } from './fish-shape-v36.js';
export function createFishGeometry(detail='high'){
  const d=fishShape(detail),g=new THREE.BufferGeometry();
  for(const [name,arr,size] of [['position',d.position,3],['normal',d.normal,3],['uv',d.uv,2],['fishPart',d.part,1]])g.setAttribute(name,new THREE.BufferAttribute(arr,size));
  g.setIndex(new THREE.BufferAttribute(d.index,1));g.addGroup(0,d.solidCount,0);g.addGroup(d.solidCount,d.index.length-d.solidCount,1);
  g.computeBoundingBox();g.computeBoundingSphere();g.name=`锦鲤·${detail==='high'?'近景细作':'远景轮廓'}`;
  g.userData={detail,triangles:d.index.length/3,anatomy:['continuous carp profile','embedded long dorsal base','paired pectoral and pelvic fins','forked caudal fin','recessed mouth','four barbels','paired eyes','scaleless operculum']};return g;
}
