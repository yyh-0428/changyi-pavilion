import * as THREE from 'three';
import { BOAT,BOAT_MATERIALS,BOAT_LAMP,BOW_FAIRLEAD,ANCHOR_LOCAL,ANCHOR_EYE_HEIGHT,createBoatGeometry,boatPose,toWorld,mooringCurve,hydrostatics } from './boat-geometry-v30.js';
import { WATER_LEVEL } from './water-optics.js';
import { gridHeight } from './pond-bed.js';
import { RENDER_LAYERS } from './render-pipeline.js';
import { beveledBoxGeometry } from './architecture-geometry.js';

// Preserve the existing texture objects; only material instances and boat UVs
// are new. Distinct names avoid the pavilion-specific world-space AO shader.
function boatMaterial(source,key,roughness,metalness){const m=source.clone();m.name=`依汀画舫·${key}`;m.color.set(BOAT_MATERIALS[key]);m.vertexColors=true;m.roughness=roughness;if(metalness!==undefined)m.metalness=metalness;return m;}
function textMap(text,wide){const canvas=document.createElement('canvas');canvas.width=wide?512:384;canvas.height=112;const c=canvas.getContext('2d');c.fillStyle='#273b32';c.fillRect(0,0,canvas.width,112);c.strokeStyle='#bda471';c.lineWidth=3;c.strokeRect(6,6,canvas.width-12,100);c.strokeStyle='#7b7656';c.lineWidth=1;c.strokeRect(13,13,canvas.width-26,86);c.font='58px "Songti SC", "STSong", "Noto Serif CJK SC", serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#e3d2a6';c.fillText(text,canvas.width/2,58,canvas.width-46);const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;map.name=`依汀·${text}`;return map;}
function meshData(data,material,key){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(data.position,3));const normals=new THREE.Int16BufferAttribute(new Int16Array(data.normal.length),3,true);for(let i=0;i<normals.count;i++)normals.setXYZ(i,...data.normal.slice(i*3,i*3+3));g.setAttribute('normal',normals);const colors=new THREE.Uint8BufferAttribute(new Uint8Array(data.color.length),3,true);for(let i=0;i<colors.count;i++)colors.setXYZ(i,...data.color.slice(i*3,i*3+3));g.setAttribute('color',colors);g.setAttribute('uv',new THREE.Float32BufferAttribute(data.uv,2));g.setIndex(new THREE.Uint16BufferAttribute(data.index,1));g.computeBoundingBox();g.computeBoundingSphere();const mesh=new THREE.Mesh(g,material);mesh.name=`依汀画舫·${key}`;mesh.castShadow=true;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;mesh.updateMatrix();
  // The maximum rigid-body deviation is below .10 m (wave amplitude, pitch,
  // roll); .14 also covers the actual surface displacement and clip margin.
  if(g.boundingBox.min.y>.14)mesh.layers.set(RENDER_LAYERS.aboveWater);else if(g.boundingBox.max.y<-.14)mesh.layers.set(RENDER_LAYERS.belowWater);return mesh;}
const makeV=p=>new THREE.Vector3(...p);
export function addGiftBoat(root,{mats,surfaces,porcelain,pondGrid,lightPositions}){
 const {batches,features}=createBoatGeometry(),boat=new THREE.Group();boat.name='依汀画舫 · 予张依婷';boat.userData.dynamic=true;boat.rotation.order='YXZ';root.add(boat);
 const materials={};for(const key of ['hull','deck','trim','frame','panel','roof','roofEdge'])materials[key]=boatMaterial(key==='hull'||key==='trim'||key==='panel'?mats.darkWood:mats.wood,key,key==='hull' ? .78 : .86,0);
 materials.brass=boatMaterial(mats.brass,'brass',.62,.65);materials.iron=boatMaterial(mats.brass,'iron',.81,.65);materials.rope=boatMaterial(mats.bark,'rope',.95,0);materials.rope.normalScale.set(.24,.24);
 materials.linen=new THREE.MeshStandardMaterial({name:'依汀·素麻坐垫',color:BOAT_MATERIALS.linen,...surfaces.linen,roughness:1,vertexColors:true});materials.ceramic=boatMaterial(porcelain,'ceramic',.25,0);materials.paper=mats.lantern;materials.seal=new THREE.MeshStandardMaterial({name:'依汀·朱色灯穗',color:BOAT_MATERIALS.seal,roughness:.95,vertexColors:true});
 for(const [key,data] of Object.entries(batches))boat.add(meshData(data,materials[key],key));
 const nameMat=new THREE.MeshStandardMaterial({name:'依汀画舫·描金匾额',map:textMap('依汀画舫',true),roughness:.88});const dedicationMat=new THREE.MeshStandardMaterial({name:'依汀画舫·赠记',map:textMap('予张依婷',false),roughness:.9});
 function plaque(material,w,h,x,y,z,rot){const g=new THREE.PlaneGeometry(w,h);const o=new THREE.Mesh(g,material);o.name=material.name;o.position.set(x,y,z);o.rotation.y=rot;o.castShadow=false;o.receiveShadow=true;o.layers.set(RENDER_LAYERS.aboveWater);o.matrixAutoUpdate=false;o.updateMatrix();boat.add(o);}
 plaque(nameMat,1.48,.205,.1,2.48,1.363,0);plaque(nameMat,1.48,.205,.1,2.48,-1.363,Math.PI);plaque(dedicationMat,.96,.21,-.25,1.21,-1.211,0);
 // A bed-mounted mooring stone, not a rope disappearing into open water.
 const anchorXZ=toWorld(ANCHOR_LOCAL),floor=gridHeight(pondGrid.height,anchorXZ[0],anchorXZ[2]);
 const anchorMat=mats.stoneDark.clone();anchorMat.vertexColors=false;anchorMat.name='依汀·沉水石';const anchor=new THREE.Mesh(beveledBoxGeometry(.86,.52,.74,.055),anchorMat);anchor.name='依汀画舫·沉水系泊碇石';anchor.position.set(anchorXZ[0],floor+.22,anchorXZ[2]);anchor.receiveShadow=true;anchor.layers.set(RENDER_LAYERS.belowWater);root.add(anchor);
 const anchorEnd=[anchorXZ[0],floor+ANCHOR_EYE_HEIGHT,anchorXZ[2]];
 const ringMat=materials.iron.clone();ringMat.vertexColors=false;const ring=new THREE.Mesh(new THREE.TorusGeometry(.09,.018,6,16),ringMat);ring.name='依汀画舫·系泊环';ring.position.set(anchorXZ[0],floor+.51,anchorXZ[2]);ring.layers.set(RENDER_LAYERS.belowWater);root.add(ring);
 // A small rope eye passes through the fixed metal ring rather than ending in its empty centre.
 const eyeMat=materials.rope.clone();eyeMat.vertexColors=false;const eye=new THREE.Mesh(new THREE.TorusGeometry(.033,.018,6,16),eyeMat);eye.name='依汀画舫·碇环缆眼';eye.rotation.y=Math.PI/2;eye.position.set(...anchorEnd);eye.layers.set(RENDER_LAYERS.belowWater);root.add(eye);
 const segments=12,sides=8,ropeGeometry=new THREE.BufferGeometry(),position=new THREE.Float32BufferAttribute(new Float32Array((segments+1)*sides*3),3).setUsage(THREE.DynamicDrawUsage),normal=new THREE.Float32BufferAttribute(new Float32Array(position.array.length),3).setUsage(THREE.DynamicDrawUsage),uv=[],index=[];
 for(let i=0;i<=segments;i++)for(let j=0;j<sides;j++){uv.push(j/sides,i/segments*3);if(i<segments){const a=i*sides+j,b=i*sides+(j+1)%sides;index.push(a,b,b+sides,a,b+sides,a+sides);}}
 ropeGeometry.setAttribute('position',position);ropeGeometry.setAttribute('normal',normal);ropeGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));ropeGeometry.setIndex(index);
 const lineMat=materials.rope.clone();lineMat.vertexColors=false;const line=new THREE.Mesh(ropeGeometry,lineMat);line.name='依汀画舫·定长泊缆';line.userData.dynamic=true;line.castShadow=false;line.receiveShadow=true;line.frustumCulled=true;root.add(line);
 const initial=toWorld(BOW_FAIRLEAD,boatPose(0)),ropeLength=Math.hypot(...initial.map((v,i)=>v-anchorEnd[i]))*1.035;
 const lamp=makeV(toWorld(BOAT_LAMP,boatPose(0)));lightPositions.push(lamp);
 const point=new THREE.Vector3(),axis=new THREE.Vector3(),u=new THREE.Vector3(),v=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3(),side=new THREE.Vector3(0,0,1);
 const angles=Array.from({length:sides},(_,i)=>[Math.cos(i/sides*Math.PI*2),Math.sin(i/sides*Math.PI*2)]);let lastTime=NaN;
 function update(time){if(time===lastTime)return;lastTime=time;const pose=boatPose(time);boat.position.set(BOAT.x,WATER_LEVEL+pose.heave,BOAT.z);boat.rotation.set(pose.roll,BOAT.yaw,pose.pitch,'YXZ');lamp.set(...toWorld(BOAT_LAMP,pose));const start=toWorld(BOW_FAIRLEAD,pose),path=mooringCurve(start,anchorEnd,ropeLength,segments);for(let i=0;i<=segments;i++){point.set(...path[i]);a.set(...path[Math.max(0,i-1)]);b.set(...path[Math.min(segments,i+1)]);axis.subVectors(b,a).normalize();u.crossVectors(axis,side).normalize();v.crossVectors(axis,u);for(let j=0;j<sides;j++){const [cs,sn]=angles[j],k=i*sides+j,nx=u.x*cs+v.x*sn,ny=u.y*cs+v.y*sn,nz=u.z*cs+v.z*sn;position.setXYZ(k,point.x+nx*.020,point.y+ny*.020,point.z+nz*.020);normal.setXYZ(k,nx,ny,nz);}}position.needsUpdate=normal.needsUpdate=true;}
 update(0);ropeGeometry.computeBoundingBox();ropeGeometry.computeBoundingSphere();
 // The rope's fixed-size conservative bound covers the complete wave envelope.
 ropeGeometry.boundingBox.expandByScalar(.15);ropeGeometry.boundingSphere.radius+=.15;
 const triangleCount=Object.values(batches).reduce((n,g)=>n+g.index.length/3,0);
 boat.userData.design={length:BOAT.length,beam:BOAT.beam,draft:BOAT.draft,hydrostatics:hydrostatics(),features,triangleCount,materialBatches:Object.keys(batches).length,anchor:anchorEnd,ropeLength,theme:'依汀画舫·予张依婷'};
 return {boat,update,stats:boat.userData.design};
}
