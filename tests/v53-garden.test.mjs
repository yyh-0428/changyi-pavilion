import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {latticePanel} from '../src/carved-rails.js';
import {addGraniteRanges} from '../src/granite-ranges.js';
import {viewDestination,viewOffset} from '../src/view-destinations-v31.js';
import {SUN_DIRECTION,MOON_DIRECTION} from '../src/scenic-composition.js';
import {RENDER_LAYERS} from '../src/render-pipeline.js';
import {plantWaterfront} from '../src/willow-bank.js';
import {addSpringAir} from '../src/spring-air.js';

test('a ray passes through the center of a pierced bay, while the four sides are solid',()=>{
 const g=latticePanel(),mesh=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide}));
 const hit=(x,y)=>new T.Raycaster(new T.Vector3(x,y,1),new T.Vector3(0,0,-1)).intersectObject(mesh).length;
 assert.equal(hit(0,0),0);
 for(const [x,y] of [[0,.134],[0,-.134],[.14,0],[-.14,0]])assert.ok(hit(x,y)>=2);
});

test('the sunset and moon are inside the composition through both passes in the ridges',()=>{
 const ranges=new T.Group(),release=addGraniteRanges(ranges,{value:0});
 assert.equal(ranges.children.length,48);
 for(const m of ranges.children){
  assert.ok(m.layers.isEnabled(RENDER_LAYERS.aboveWater));
  assert.ok(m.geometry.attributes.position.array.every(Number.isFinite));
 }
 const probe=new T.Raycaster();probe.layers.enable(RENDER_LAYERS.aboveWater);
 for(const [theme,dir] of [['sunset',SUN_DIRECTION],['moonlight',MOON_DIRECTION]]){
  for(const [w,h] of [[390,844],[360,800],[768,1024],[1200,900],[1600,1000],[1920,1080],[844,390]]){
   const camera=new T.PerspectiveCamera(39,w/h,.1,800),plan=viewDestination('overview',theme,w/h,w<=760);
   camera.position.fromArray(plan.position);camera.lookAt(...plan.target);
   camera.setViewOffset(...viewOffset('overview',w,h,w<=760,theme));camera.updateMatrixWorld();
   probe.set(camera.position,new T.Vector3(...dir));
   const pt=probe.ray.at(570,new T.Vector3()).project(camera);
   assert.ok(Math.abs(pt.x)<.97&&Math.abs(pt.y)<.97,theme+' '+w+'x'+h+' '+pt.toArray());
   assert.equal(probe.intersectObject(ranges,true).length,0,theme+' occluded '+w+'x'+h);
  }
 }
 release();
});

test('the bank has anchored strokes of vegetation and a time-controlled wind',()=>{
 const root=new T.Group(),shoreEdge=(a,s)=>new T.Vector3(2+13*Math.cos(a)*s,0,23+12.5*Math.sin(a)*s);
 const result=plantWaterfront(root,{mats:{bark:new T.MeshStandardMaterial()},shoreEdge,groundAt:()=>-.07});
 assert.ok(result.counts.blossoms>10&&result.counts.leafCount>1000);
 assert.equal(root.children.length,3);
 for(const mesh of root.children){
  const p=mesh.geometry.attributes.position;
  assert.ok(p.array.every(Number.isFinite));
  assert.ok(mesh.geometry.index.array.every(i=>i<p.count));
 }
 const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <opaque_fragment>'};
 root.children[1].material.onBeforeCompile(shader);result.update(3.1);
 assert.equal(shader.uniforms.windTime.value,3.1);
});
test('the petals follow the crown, steam is local, and night lights are absent in daylight',()=>{
 const scene=new T.Scene(),root=new T.Group(),tree=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),5);
 tree.name='东汀·花簇';tree.setMatrixAt(0,new T.Matrix4().makeTranslation(7,3,0));root.add(tree);
 const air=addSpringAir(scene,{root}),cam=new T.PerspectiveCamera();
 cam.position.set(16,3,16);air.update(0,false,cam,900);
 const petals=scene.getObjectByName('东汀·随风飞花'),first=petals.instanceMatrix.array.slice();
 assert.ok(first.every(Number.isFinite));
 assert.equal(scene.getObjectByName('茶案·热气').visible,false);
 assert.equal(scene.getObjectByName('荷岸·流萤').visible,false);
 cam.position.set(.2,2,.4);air.update(1,true,cam,900);
 assert.notDeepEqual(first,petals.instanceMatrix.array);
 assert.ok(scene.getObjectByName('茶案·热气').visible&&scene.getObjectByName('荷岸·流萤').visible);
 air.dispose();assert.equal(scene.children.length,0);
});
