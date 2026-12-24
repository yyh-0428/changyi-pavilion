import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {pineLandform,plantPineShore,westPines} from '../src/pine-shore.js';
import {plantGrass} from '../src/grass-patches.js';
import {createGrassLOD,grassRibbons} from '../src/grass-lod.js';
import {grassClumpGeometry} from '../src/detail-geometry.js';
import {QUALITY} from '../src/render-quality.js';
import {viewDestination} from '../src/view-destinations-v31.js';
import {checkPineGround} from '../scripts/verify-ground.mjs';
import {captureScene} from '../src/export-scene.js';

const west=new T.Group(),other=new T.Group();
const mats={soil:new T.MeshStandardMaterial(),stoneDark:new T.MeshStandardMaterial()};
const bank=plantPineShore(west,mats,()=>{});
plantGrass(west,bank.placements,new T.MeshStandardMaterial(),true);
west.updateMatrixWorld(true);

test('western slope and north-facing point have living cover and exact contact on the displayed triangles',()=>{
 const {north,west:longBank,rocks}=bank.metrics;
 assert.ok(north>3000&&longBank>8000&&rocks>150);
 assert.ok(bank.placements.every(p=>p.y>-.09&&p.height>0&&p.spread>0));
 assert.equal(west.getObjectByName('苔丘与听雨汀岸').material,mats.soil);
 checkPineGround(west,north+longBank);
 const {height,geometry}=pineLandform();
 for(const [x,z] of westPines)assert.ok(height(x,z)>-.06);
 const p=geometry.attributes.position;
 for(let i=0;i<p.count;i++)if(p.getX(i)<-33.99||p.getZ(i)<-16.99||p.getX(i)>-7.21||p.getZ(i)>22.99)
  assert.ok(p.getY(i)<-4.65,'the edge should disappear under the lake bed');
});

test('inner and outer gardens use one camera dependent level of detail and restore their rest state',()=>{
 const count=bank.placements.length;
 const lod=createGrassLOD(other,west),camera=new T.PerspectiveCamera(39);
 assert.equal(lod.stats().total,count);
 for(const key of ['pineGrove','pineCove']){
  camera.position.fromArray(viewDestination(key).position);
  lod.update(camera,QUALITY.high,1080);
  assert.ok(lod.stats().detailedPatches>0);
  assert.ok(lod.stats().ribbonPatches>0);
 }
 camera.position.set(44,1,36);lod.update(camera,QUALITY.low,780);
 const visible=lod.stats().visibleInstances;
 assert.ok(visible<count*.28);
 const shot=lod.fullDetail(()=>captureScene(other,{modelObjects:[west],includeContext:false}));
 assert.equal(lod.stats().visibleInstances,visible);
 const exported=shot.children[1];let roots=0;
 exported.traverse(m=>{
  if(!m.userData.meadowDetail)return;
  assert.equal(m.geometry.index.count,21*9);
  roots+=m.count;
 });
 assert.equal(roots,count);lod.dispose();
});

test('each projected ribbon uses its own live stem and tip across all seven shapes',()=>{
 for(let i=0;i<7;i++){
  const g=grassClumpGeometry(true,i),mid=grassRibbons(g),p=g.attributes.position;
  assert.equal(mid.attributes.position,p);
  const id=mid.index.array;
  let start=0;
  for(let blade=0;blade<21;blade++){
   const j=9*blade,tip=id[j+8];
   assert.equal(id[j],start);assert.ok(p.getY(start)<0&&p.getY(tip)>0);
   assert.ok(id.slice(j,j+9).every(k=>k>=start&&k<=tip));
   start=tip+1;
  }
  assert.equal(start,p.count);
 }
});
