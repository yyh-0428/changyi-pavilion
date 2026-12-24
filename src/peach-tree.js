import {packTint,tintScale} from './packing-v47.js';
import {recordTwig} from './twig-lod.js';
import * as THREE from 'three';
import { distantOrgan } from './projection-detail.js';
import { PEACH_SITES, plantingClearance, createPeachPlan } from './plant-layout.js';
import {peachWoodMeshes} from './plant-scaffold-v33.js';
import {peachLeafMesh,peachFlowerMesh,ornamentFrame,FLOWER_DIAMETER,LEAF_LENGTHS} from './plant-organ-v34.js';
import {registerPlantMesh} from './plant-lod-v33.js';

function geometry(data){
  const geo=new THREE.BufferGeometry();
  for(const [key,size] of [['position',3],['normal',3],['uv',2],['color',3]])if(data[key])geo.setAttribute(key,new THREE.Float32BufferAttribute(data[key],size));
  geo.setIndex(data.index);return geo;
}
// The adapter uses the identical swept surface and organ data as the numerical
// audit and offline previews. Three independent tree regions can be culled.
export function addPeachGarden(garden,bark,counts) {
  const leafMat=new THREE.MeshPhysicalMaterial({name:'桃叶·叶柄与叶脉',vertexColors:true,roughness:.68,side:THREE.DoubleSide,sheen:.20,sheenColor:new THREE.Color('#b9c98a')});
  const flowerMat=new THREE.MeshPhysicalMaterial({name:'桃花·花萼五瓣与花蕊',color:0xffffff,vertexColors:true,roughness:.77,side:THREE.DoubleSide,sheen:.32,sheenColor:new THREE.Color('#f5c4c4')});
  // A thin petal transmits some warm incident light on its shaded face.
  // Use the existing key and interpolated petal normals, no extra light pass.
  for(const mat of [leafMat,flowerMat]){
    const tint=mat===flowerMat?'vec3(.139,.127,.101)':'vec3(.073,.118,.036)';
    mat.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <color_vertex>',`#include <color_vertex>
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb*=${tintScale};
        #endif`);
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        #if NUM_DIR_LIGHTS > 0
          float backLight=max(0.,-dot(normal,directionalLights[0].direction));
          outgoingLight+=diffuseColor.rgb*directionalLights[0].color*${tint}*backLight;
        #endif
        #include <opaque_fragment>`);
    };
    mat.customProgramCacheKey=()=>mat.name+'-transmitted';
  }
  const geos=[...Array.from({length:4},(_,i)=>geometry(peachLeafMesh(i,false))),...Array.from({length:3},(_,i)=>geometry(peachFlowerMesh(false,i,true)))];
  const highGeos=[...Array.from({length:4},(_,i)=>geometry(peachLeafMesh(i,true))),...Array.from({length:3},(_,i)=>geometry(peachFlowerMesh(true,i)))];
  const midGeos=[...Array.from({length:3},(_,i)=>geometry(peachLeafMesh(i,'medium'))),highGeos[3],...Array.from({length:3},(_,i)=>geometry(peachFlowerMesh('medium',i)))];
  for(let i=0;i<geos.length;i++){const g=geos[i];g.computeBoundingBox();for(const other of [midGeos[i],highGeos[i]]){other.computeBoundingBox();g.boundingBox.union(other.boundingBox);}g.boundingSphere=g.boundingBox.getBoundingSphere(new THREE.Sphere());}
  const distant=geos.map((_,slot)=>distantOrgan(slot));
  const materials=[leafMat,leafMat,leafMat,leafMat,flowerMat,flowerMat,flowerMat],point=new THREE.Vector3(),matrix=new THREE.Matrix4(),basis=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],reports=[];
  // Keep the old bark texture on mature wood; young twigs are a separate,
  // warmer and smoother surface using the same texture, not an extra image.
  const youngBark=bark.clone();youngBark.name='桃树·一年生枝';youngBark.color.set('#9b6858');youngBark.roughness=.66;youngBark.normalScale.multiplyScalar(.12);
  for(const site of PEACH_SITES){
    if(site.id==='east')continue; // receives its own mature open crown
    const plan=createPeachPlan(site),tree=new THREE.Group();tree.name=`桃树·${site.id}`;tree.userData.batchRegion=true;tree.position.set(site.x,site.y,site.z);garden.add(tree);
    let margin=Infinity;
    const audit=(geo,transform)=>{
      const p=geo.attributes.position;
      for(let i=0;i<p.count;i++){
        point.fromBufferAttribute(p,i);if(transform)point.applyMatrix4(transform);
        const clearance=plantingClearance(site,point.x,point.y,point.z);margin=Math.min(margin,clearance);
        if(clearance< -1e-5)throw new Error(`Tree geometry crosses eave guard: ${site.id}`);
      }
    };
    for(const {data,young,scaffold} of peachWoodMeshes(plan)){
      if(young)recordTwig(tree,data);
      const geo=geometry(data);audit(geo);
      const mesh=new THREE.Mesh(geo,young?youngBark:bark);mesh.name=scaffold?'桃树·连续融合根颈与主枝':'桃树·收分细枝';mesh.castShadow=mesh.receiveShadow=true;tree.add(mesh);
    }
    const groups=[];
    for(let i=0;i<4;i++)groups.push({slot:i,batch:plan.leaves.filter(o=>o.slot===i)});
    // Four flower regions, split by median height then horizontal coordinate.
    // A near flower can be refined without upgrading the complete crown.
    const sorted=[...plan.flowers].sort((a,b)=>a.node[1]-b.node[1]),regions=[];
    for(const half of [sorted.slice(0,Math.ceil(sorted.length/2)),sorted.slice(Math.ceil(sorted.length/2))]){
      half.sort((a,b)=>a.node[2]-b.node[2]);const m=Math.ceil(half.length/2);regions.push(half.slice(0,m),half.slice(m));
    }
    for(const region of regions)for(let i=0;i<3;i++)groups.push({slot:4+i,batch:region.filter(o=>o.slot===i)});
    for(const {slot:i,batch} of groups){
      if(!batch.length)continue;
      const geo=geos[i],highGeo=highGeos[i],mesh=new THREE.InstancedMesh(geo,materials[i],batch.length);mesh.name=i>=4?['桃花·盛放','桃花·初绽','桃花·花蕾'][i-4]:i===3?'桃树·叶芽':`桃叶·嫩叶${i+1}`;
      // Minimum clearance of a finite union of prisms is not affine, so
      // testing only AABB corners can miss an obstacle inside the box. A sphere
      // about the attachment is a conservative shortcut; borderline items
      // fall back to all actual template vertices.
      const bound=geo.boundingBox,radius=Math.hypot(Math.max(Math.abs(bound.min.x),Math.abs(bound.max.x)),Math.max(Math.abs(bound.min.y),Math.abs(bound.max.y)),Math.max(Math.abs(bound.min.z),Math.abs(bound.max.z)));
      batch.forEach((item,j)=>{
        const f=ornamentFrame(item,i>=4);basis[0].fromArray(f.x).multiplyScalar(item.scale);basis[1].fromArray(f.y).multiplyScalar(item.scale);basis[2].fromArray(f.z).multiplyScalar(item.scale);
        matrix.makeBasis(...basis);matrix.setPosition(...item.node);
        const clearance=plantingClearance(site,...item.node)-radius*item.scale;
        if(clearance<0){for(const g of [geo,midGeos[i],highGeo])audit(g,matrix);}else margin=Math.min(margin,clearance);
        mesh.setMatrixAt(j,matrix);mesh.setColorAt(j,new THREE.Color().setRGB(...item.color));
      });
      packTint(mesh);mesh.castShadow=mesh.receiveShadow=true;mesh.computeBoundingBox();mesh.computeBoundingSphere();
      registerPlantMesh(mesh,geo,highGeo,midGeos[i],i>=4?FLOWER_DIAMETER:LEAF_LENGTHS[i],distant[i]);tree.add(mesh);
    }
    const report={id:site.id,branches:plan.branches.length,leaves:plan.leaves.filter(o=>o.slot<3).length,leafBuds:plan.leaves.filter(o=>o.slot===3).length,blossoms:plan.flowers.filter(o=>o.slot<2).length,flowerBuds:plan.flowers.filter(o=>o.slot===2).length,rejectedBranches:plan.rejectedBranches,rejectedOrnaments:plan.rejectedOrnaments,minimumEaveMargin:Number.isFinite(margin)?margin:null};
    reports.push(report);counts.branches+=report.branches;counts.leaves+=report.leaves;counts.blossoms+=report.blossoms;
  }
  return reports;
}
