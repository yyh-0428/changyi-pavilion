import {skyBudget} from '../src/atmosphere.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {tableUV,turnedSurface,teaReturn,fallenPetal} from '../src/tea-surfaces.js';
import {CUP_PROFILE} from '../src/tea-craft.js';
import {passFrustum,installPassCulling} from '../src/pass-culling.js';
import {tileShading} from '../src/roof-light.js';
import {shoreRock} from '../src/shore-rock.js';
import {reflectionScene} from '../src/local-reflection.js';
import {viewOffset,viewDestination} from '../src/view-destinations-v31.js';
import {SUN_DIRECTION} from '../src/scenic-composition.js';
import {distantOrgan} from '../src/projection-detail.js';

test('the live layout and glass styles match the supplied V42 stylesheet',()=>{
  const css=readFileSync(new URL('../src/style.css',import.meta.url));
  assert.equal(createHash('sha256').update(css).digest('hex'),'1ba0f89fc609c13addbbe02ae32301a88c88ed4453abb6027e60ac11c58b4d81');
});

test('lathe poles use the same tabletop UV as every other part of the upper face',()=>{
  const g=turnedSurface([[0,0],[.637,0],[.637,.04],[.636,.043],[0,.043]],24);
  tableUV(g);
  const {position:p,normal:n,uv}=g.attributes;
  for(let j=0;j<p.count;j++){
    assert.ok(Math.abs(new THREE.Vector3().fromBufferAttribute(n,j).length()-1)<1e-5);
    if(n.getY(j)>.99){
      assert.ok(Math.abs(uv.getX(j)-(p.getX(j)+.11)/.45)<1e-5);
      assert.ok(Math.abs(uv.getY(j)-(p.getZ(j)+.32)/1.55)<1e-5);
    }
  }
  assert.equal(g.index.count/3,24*6);
});

test('tea path length follows bowl profile and absorbs more blue at depth',()=>{
  const a=teaReturn(0,CUP_PROFILE),b=teaReturn(.0817,CUP_PROFILE);
  assert.ok(a.every((s,i)=>s>0&&s<b[i]&&b[i]<=1));
  assert.ok(a[0]>a[1]&&a[1]>a[2]);
  for(const angle of [0,1,2,3,4]){
    const g=fallenPetal(angle);g.computeBoundingBox();
    assert.ok(g.boundingBox.min.y>=0&&g.boundingBox.max.y<.008);
  }
});

test('shore rocks are deterministic solids with no zero area faces',()=>{
  for(const detail of [1,2])for(const seed of [0,1,17,39,146]){
    const g=shoreRock(.42,seed,detail),p=g.attributes.position,ix=g.index.array;
    assert.deepEqual(p.array,shoreRock(.42,seed,detail).attributes.position.array);
    for(let i=0;i<ix.length;i+=3){
      const [a,b,c]=Array.from(ix.slice(i,i+3),j=>new THREE.Vector3().fromBufferAttribute(p,j));
      assert.ok(b.sub(a).cross(c.sub(a)).dot(a)>0);
    }
  }
});
test('kiln highlights are strongest on the crown and visibility falls at the overlap',()=>{
  for(const pan of [false,true]){
    const n=pan?5:7,k=(n-1)/2;
    assert.ok(tileShading(pan,k,false)[0]<tileShading(pan,k,true)[0]);
    assert.ok(tileShading(pan,n+k,false)[1]>tileShading(pan,n,false)[1]);
  }
});
test('subpixel peach has a single continuous throat and fifteen triangles',()=>{
  for(const slot of [4,5]){
    const g=distantOrgan(slot),ids=g.index.array;
    assert.equal(ids.length,45);
    for(let i=0;i<ids.length;i+=3){
      assert.equal(ids[i],0);assert.equal(ids[i+2],ids[(i+4)%ids.length]);
    }
  }
});

test('static radiance proxy shares the cabin, omits ceramics and does not reparent meshes',()=>{
  const root=new THREE.Group(),room=new THREE.Group();room.name='六角重檐亭';root.add(room);
  const wood=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial({name:'wood'}));
  room.position.set(1,2,3);wood.position.y=1;
  room.add(wood,new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial({name:'青瓷茶器'})));
  const world=reflectionScene(root,new THREE.CubeTexture(),false);
  assert.equal(world.children.length,1);assert.equal(world.children[0].geometry,wood.geometry);
  assert.deepEqual(world.children[0].matrix,wood.matrixWorld);
  assert.equal(wood.parent,room);
});
test('off-axis scissor frustum includes every active raster row, with a one pixel guard',()=>{
  const c=new THREE.PerspectiveCamera(39,1.6,.1,600);c.setViewOffset(960,600,-90,-120,960,600);
  c.position.set(3,6,-2);c.lookAt(0,0,0);c.updateMatrixWorld();
  const f=passFrustum(c,{scissorTest:true,scissor:new THREE.Vector4(0,0,960,235),height:600});
  for(const x of [-.97,.1,.98])for(const row of [1,145,234,235,242,418]){
    const pt=new THREE.Vector3(x,2*row/600-1,.55).unproject(c);
    assert.equal(f.containsPoint(pt),row<236);
  }
});
test('nested camera can see a tile outside the main frustum and all layers are restored',()=>{
  const scene=new THREE.Scene(),obj=new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial());
  scene.add(obj);obj.position.set(8,0,0);obj.layers.enable(2);scene.updateMatrixWorld();
  const a=new THREE.PerspectiveCamera(),b=a.clone();b.lookAt(8,0,0);b.updateMatrixWorld();
  const r={shadowMap:{enabled:true,needsUpdate:false}};
  const guard=installPassCulling(scene,[scene]);
  scene.onBeforeRender(r,scene,a);assert.equal(obj.layers.mask,0);
  scene.onBeforeRender(r,scene,b);assert.equal(obj.layers.mask,5);
  scene.onAfterRender();assert.equal(obj.layers.mask,0);
  guard.restore();assert.equal(obj.layers.mask,5);
  obj.castShadow=true;r.shadowMap.needsUpdate=true;
  scene.onBeforeRender(r,scene,a);assert.equal(obj.layers.mask,5);
  guard.dispose();assert.equal(obj.layers.mask,5);
});
test('sun remains within the real shifted evening view for phone, tablet and desktop',()=>{
  for(const [w,h] of [[390,844],[320,568],[768,1024],[960,620],[1366,768],[1920,1080]]){
    const v=viewDestination('overview','sunset',w/h,w<=760);
    const c=new THREE.PerspectiveCamera(39,w/h,.1,800);
    c.position.fromArray(v.position);c.lookAt(...v.target);
    c.setViewOffset(...viewOffset('overview',w,h,w<=760,'sunset'));c.updateMatrixWorld();
    const p=new THREE.Vector3(...SUN_DIRECTION).multiplyScalar(350).add(c.position).project(c);
    assert.ok(Math.abs(p.x)<.95&&Math.abs(p.y)<.95);
  }
});

test('fine mode restores V42 sky budget, without lifting the default startup cost',()=>{
  assert.deepEqual(skyBudget(false,true),{size:512,steps:40});
  assert.deepEqual(skyBudget(false,false),{size:384,steps:32});
  assert.deepEqual(skyBudget(true,true),{size:256,steps:24});
  assert.deepEqual(skyBudget(true,false),{size:256,steps:22});
});

import { bakeSnapshotAir } from '../src/export-scene.js';
import { encodeLandscapeColor } from '../src/landscape-air-v39.js';
import { installLandscapeAirV41 } from '../src/landscape-air-v41.js';
import { meadowChords } from '../src/grass-lod.js';
import { grassClumpGeometry } from '../src/detail-geometry.js';
import { mirrorDetail } from '../src/water-work.js';

test('only the static landscape snapshot uses reference air and the two cameras keep their own air paths',()=>{
  const g=new THREE.BufferGeometry(),rgb=[.122,.217,.103],p=[172,6,-44];
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true}));
  const scene=new THREE.Group();scene.add(m);
  bakeSnapshotAir(scene,'sunset');
  assert.ok(encodeLandscapeColor(rgb,p,'sunset').every((v,i)=>Math.abs(v-g.attributes.color.array[i])<1e-6));
  const shader={vertexShader:'#include <project_vertex>',fragmentShader:'#include <opaque_fragment>',uniforms:{}};
  installLandscapeAirV41(m.material,{value:0}).onBeforeCompile(shader);
  assert.doesNotMatch(shader.vertexShader,/referenceAir/);
  assert.match(shader.vertexShader,/viewAir\(vMistWorld\)/);
  assert.match(shader.vertexShader,/cameraPosition.y<-.15/);
});
test('mirror grass shares animated vertices, retains each tip and restores the full main pass',()=>{
  const full=grassClumpGeometry(),simple=meadowChords(full);
  assert.equal(simple.attributes.position,full.attributes.position);
  assert.equal(simple.attributes.normal,full.attributes.normal);
  assert.equal(simple.index.count,18);
  for(let i=0;i<6;i++)assert.equal(simple.index.getX(3*i+2),5*i+4);
  const mesh={geometry:full,count:100};
  mirrorDetail([],[{mesh,simple}])(()=>{
    assert.equal(mesh.geometry,simple);assert.equal(mesh.count,69);
  });
  assert.equal(mesh.count,100);assert.equal(mesh.geometry,full);
});
