import * as THREE from 'three';
import {detailRandom} from './surface-finishing.js';

// Radius and depth in units of one end tile's radius. Six pressed petals,
// recessed ground, collar and boss belong to the same closed clay surface.
const profile=[
  [.94,-.25,.58],[1,-.20,.68],[1,.194,.86],[.954,.256,1],
  [.865,.275,.98],[.787,.185,.53],[.682,.19,.62],[.49,.195,.66],
  [.26,.215,.58],[.19,.32,.96],[.12,.354,1]
];
const sides=24;
function faces(rings,step){
  const ids=[],at=(r,j)=>r*sides+j%sides;
  const back=profile.length*sides,front=back+1;
  for(let j=0;j<sides;j+=step){
    const n=j+step;
    ids.push(back,at(0,n),at(0,j),front,at(rings.at(-1),j),at(rings.at(-1),n));
    for(let k=1;k<rings.length;k++){
      const a=rings[k-1],b=rings[k];
      ids.push(at(a,j),at(a,n),at(b,j),at(a,n),at(b,n),at(b,j));
    }
  }
  return ids;
}
export function eaveGeometry(){
  const pos=[],colors=[],uv=[];
  function vertex(x,y,z,tone){
    pos.push(x,y,z);colors.push(tone,tone,tone);uv.push(.52+.14*x,.38+.14*y);
  }
  for(const [k,[radius,height,value]] of profile.entries()){
    for(let j=0;j<sides;j++){
      const a=j*Math.PI*2/sides,petal=.5+.5*Math.cos(6*a);
      const rise=k===7?petal:k===6?.44*petal:0;
      const r=radius+(k===6?.059*petal:0);
      vertex(r*Math.cos(a),r*Math.sin(a),height+rise*.145,value+.325*rise);
    }
  }
  vertex(0,0,-.25,.6);vertex(0,0,.36,1);
  const g=new THREE.BufferGeometry();
  for(const [key,array,dim] of [['position',pos,3],['color',colors,3],['uv',uv,2]])
    g.setAttribute(key,new THREE.Float32BufferAttribute(array,dim));
  g.setIndex(faces(profile.map((_,i)=>i),1));g.computeVertexNormals();
  return g;
}
export function farEaveGeometry(source,middle=false){
  const g=new THREE.BufferGeometry();
  for(const [key,a] of Object.entries(source.attributes))g.setAttribute(key,a);
  // Keep all six angular peaks at the intermediate tier.
  g.setIndex(middle?faces([0,2,4,5,7,8,10],1):faces([0,2,4,5,9],2));
  g.boundingSphere=source.boundingSphere;g.boundingBox=source.boundingBox;
  return g;
}
export function eaveEnds(placements,material){
  const m=new THREE.InstancedMesh(eaveGeometry(),material,placements.length);
  m.name='重檐·莲瓣瓦当';m.userData.eaveEnds=true;
  m.castShadow=m.receiveShadow=true;
  const tmp=new THREE.Object3D(),axis=new THREE.Vector3(0,0,1);
  for(const [i,{end,facing,radius}] of placements.entries()){
    tmp.position.copy(end);tmp.quaternion.setFromUnitVectors(axis,facing);
    tmp.rotateZ(.047*(detailRandom(i,231)-.5));tmp.scale.setScalar(radius);tmp.updateMatrix();
    m.setMatrixAt(i,tmp.matrix);
    const tint=.80+.18*detailRandom(i,238);
    m.setColorAt(i,new THREE.Color(tint,tint,tint*.97));
  }
  return m;
}
