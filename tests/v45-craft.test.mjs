import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {installCanvas,loadPlaqueMap} from '../scripts/node-canvas.mjs';
import {CUP_PROFILE,CUP_SCALE, POT_SCALE,potBody} from '../src/tea-craft.js';
import {ventedLid,piercedPot,pulledHandle,paintedPorcelain} from '../src/kiln.js';
import {columnBaseGeometry,collarGeometry,timberColumnGeometry,PAVING_TOP,pavingStoneGeometry} from '../src/architecture-geometry.js';
import {traceGilding,inscription} from '../src/gilding.js';
import {eaveGeometry,farEaveGeometry,eaveEnds} from '../src/eaves.js';
import {fullRoofGeometry,createRoofLOD,roofIndexLOD} from '../src/projection-detail.js';
import {roofTileSectors} from '../src/roof-geometry.js';
import {createSurface} from '../src/surface-materials.js';
import {captureScene} from '../src/export-scene.js';
import {clothProfile,CLOTH_TIE_Y} from '../src/cloth.js';
installCanvas();
const v=(...xyz)=>new THREE.Vector3(...xyz);

// Check raw attributes before the Int16 conversion can hide nonfinite entries.
// Pair geometric edges across UV meridians and across hard shading boundaries.
function solid(g){
  const {normal:n,position:p}=g.attributes;
  const ids=g.index?.array??Array.from({length:p.count},(_,i)=>i);
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite));
  for(let i=0;i<n.count;i++)assert.ok(Math.abs(v().fromBufferAttribute(n,i).length()-1)<1e-4);
  const edges=new Map();let volume=0;
  const points=Array.from({length:p.count},(_,i)=>v().fromBufferAttribute(p,i));
  const keys=points.map(point=>point.toArray().map(x=>Math.round(x*1e6)).join('/'));
  for(let i=0;i<ids.length;i+=3){
    const [a,b,c]=[points[ids[i]],points[ids[i+1]],points[ids[i+2]]];
    const face=b.clone().sub(a).cross(c.clone().sub(a));
    assert.ok(face.lengthSq()>1e-16);volume+=a.dot(face)/6;
    for(let k=0;k<3;k++){
      const a=keys[ids[i+k]],b=keys[ids[i+(k+1)%3]],key=a<b?a+'|'+b:b+'|'+a;
      const [count,wind]=edges.get(key)??[0,0];edges.set(key,[count+1,wind+(a<b?1:-1)]);
    }
  }
  for(const [key,[count,wind]] of edges)assert.ok(count===2&&wind===0,key);
  assert.ok(volume>0);
}
function unobstructed(g,path){
  const mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));mesh.updateMatrixWorld();
  for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j],dir=b.clone().sub(a);
    assert.equal(new THREE.Raycaster(a,dir.clone().normalize(),0,dir.length()).intersectObject(mesh).length,0);
  }
}

test('pot and spout are one shell with an open airway through the return wall',()=>{
  const pot=piercedPot(potBody);
  solid(pot);
  const centre=new THREE.CubicBezierCurve3(v(.108,.083,0),v(.145,.091,0),v(.146,.148,0),v(.18,.169,0));
  for(const z of [-.007,0,.007]){
    const line=centre.getPoints(22).map(p=>p.add(v(0,0,z)));
    unobstructed(pot,[v(0,.083,z),...line,v(.194,.177,z)]);
  }
  assert.ok(Math.abs(Math.max(...potBody.map(p=>p[0]))*2*POT_SCALE-.1496)<1e-6);
  assert.ok(Math.abs(Math.max(...CUP_PROFILE.map(p=>p[0]))*2*CUP_SCALE-.11284)<1e-6);
});
test('lid has a real axial vent and pulled handle is capped at both embedded ends',()=>{
  const lid=ventedLid();solid(lid);solid(pulledHandle());
  unobstructed(lid,[v(0,.065,0),v(0,-.03,0)]);
});
test('solid column seats meet the paving and retain finite unit normals at both poles',()=>{
  const g=columnBaseGeometry();solid(g);solid(timberColumnGeometry());solid(collarGeometry(.181,.052));
  g.computeBoundingBox();
  const paving=pavingStoneGeometry([[0,0],[.7,0],[.7,.4],[0,.4]].map(p=>new THREE.Vector2(...p)));
  paving.computeBoundingBox();
  assert.ok(Math.abs(g.boundingBox.min.y+PAVING_TOP-(.671+paving.boundingBox.max.y))<1e-7);
});
test('inscription follows the supplied gold image and the opening of 亭 is correctly wound',async()=>{
  const map=await loadPlaqueMap(),g=inscription(map);
  assert.ok(traceGilding(map).length>=8);solid(g);
  g.computeBoundingBox();assert.ok(g.boundingBox.max.z>.007&&g.boundingBox.min.z<0);
  unobstructed(g,[v(.28,.004,.017),v(.28,.004,-.015)]);
});
test('pressed clay ends keep sealed shells, shared vertex buffers and full export detail',()=>{
  const g=eaveGeometry();solid(g);
  for(const mid of [true,false]){
    const lod=farEaveGeometry(g,mid);solid(lod);
    assert.equal(lod.attributes.normal,g.attributes.normal);
  }
  const m=eaveEnds([{facing:v(0,0,1),end:v(0,4.6,4.1),radius:.05}],new THREE.MeshStandardMaterial());
  const root=new THREE.Group();root.add(m);
  const lod=createRoofLOD(root),cam=new THREE.PerspectiveCamera(39),counts=[];
  for(const z of [4.6,8.95,32]){
    cam.position.set(0,4.7,z);lod.update(cam,900);counts.push(m.geometry.index.count);
    assert.equal(lod.update(cam,900),false);
  }
  assert.ok(counts[0]>counts[1]&&counts[1]>counts[2]);
  assert.equal(fullRoofGeometry(m).index.count,counts[0]);
});
test('each distant roof lip shares both end points with the resampled top across every tile',()=>{
  const spec={inner:1,outer:4.66,rows:5,lanes:8,base:4.48,height:1.94};
  const colors=Array.from({length:40},()=>new THREE.Color(.51,.52,.59));
  for(const pan of [true,false]){
    const {geometry:g}=roofTileSectors(spec,pan,colors,colors,new THREE.MeshStandardMaterial());
    const lod=roofIndexLOD(g,spec,pan),n=pan?2:4,columns=spec.lanes-(pan?0:1);
    const ids=lod.index.array,p=lod.attributes.position,at=i=>v().fromBufferAttribute(p,ids[i]);
    for(let j=0;j<columns*(spec.rows-1);j++){
      const i=j*(18*n+24);
      for(let col=0;col<n;col++){
        const a=i+n*6+col*6,b=i+n*12+12+(n-1-col)*6;
        assert.ok(at(a+2).distanceTo(at(b+2))<1e-7);
        assert.ok(at(a+5).distanceTo(at(b))<1e-7);
      }
    }
  }
});
test('underglaze and copper use distinct colour and relief channels, with a scalar metal factor in glTF',()=>{
  const m=paintedPorcelain(new THREE.MeshPhysicalMaterial());
  assert.equal(m.map.colorSpace,THREE.SRGBColorSpace);assert.equal(m.normalMap.colorSpace,THREE.NoColorSpace);
  const brass=new THREE.MeshStandardMaterial({...createSurface('patina'),metalness:.84}),root=new THREE.Group();
  root.add(new THREE.Mesh(new THREE.BoxGeometry(),brass));
  const copy=captureScene(root,{includeContext:false}).children[0].children[0].material;
  assert.equal(brass.metalnessMap,null);
  assert.equal(copy.metalness,.84);assert.equal(copy.metalnessMap,copy.roughnessMap);
  const image=copy.roughnessMap.image,bytes=image.getContext('2d').getImageData(0,0,image.width,image.height).data;
  for(let i=2;i<bytes.length;i+=4)assert.equal(bytes[i],255);
});
test('all six new drapes stay within the original rings at the waist',()=>{
  for(const side of [-1,1])for(const i of [0,2,3])for(let j=0;j<=38;j++){
    const p=clothProfile(-.38+.02*j,CLOTH_TIE_Y,side,i);
    const middle=clothProfile(0,CLOTH_TIE_Y).z;
    assert.ok((p.x/.085)**2+((p.z-middle)/.0306)**2<1);
  }
});

import {createFishSchool} from '../src/fish-school.js';
test('shader warmup does not expire the initial fish worker watchdog',t=>{
  let clock=12,stopped=false;
  t.mock.method(performance,'now',()=>clock);
  const before=Object.getOwnPropertyDescriptor(globalThis,'Worker');
  Object.defineProperty(globalThis,'Worker',{configurable:true,value:class {
    postMessage(){} terminate(){stopped=true;}
  }});
  t.after(()=>{
    if(before)Object.defineProperty(globalThis,'Worker',before);
    else delete globalThis.Worker;
  });
  const school=createFishSchool({count:16}),cam=new THREE.PerspectiveCamera();
  try{
    clock+=6200;school.update(0,cam);
    assert.ok(school.stats().worker&&!stopped);
    clock+=1980;school.update(0,cam);
    assert.ok(school.stats().worker&&!stopped);
    clock+=100;school.update(0,cam);
    assert.ok(!school.stats().worker&&stopped);
    assert.equal(school.stats().near+school.stats().far,16);
  }finally{school.dispose();}
});
