import test from 'node:test';
import assert from 'node:assert/strict';
import { pondGridCoordinate } from '../src/water-optics.js';
import { shelterVisibility,stoneWetness,columnContactVisibility,installArchitecturalShading } from '../src/architectural-lighting.js';
import { QUALITY,createPassCache,createFrameScheduler } from '../src/render-quality.js';

test('nonuniform pond grid keeps the horizon, allocates more samples near garden and has no reversed cells',()=>{
  for(const focus of [-8,0,8]){
    assert.equal(pondGridCoordinate(-1,focus),-120);assert.equal(pondGridCoordinate(1,focus),120);assert.equal(pondGridCoordinate(0,focus),focus);
    let prev=-Infinity;for(let i=0;i<=192;i++){const x=pondGridCoordinate(i/96-1,focus);assert.ok(x>prev);prev=x;}
    assert.ok(pondGridCoordinate(1/96,focus)-focus<.34);
    assert.ok(120-pondGridCoordinate(95/96,focus)>1.8);
  }
});
test('shelter occlusion is local, gradual, bounded and does not darken open sky or submerged stone',()=>{
  assert.equal(shelterVisibility(0,-.2,0),1);assert.equal(shelterVisibility(0,5,0),1);
  assert.equal(shelterVisibility(0,2,10),1);
  assert.ok(shelterVisibility(0,3.8,0)<shelterVisibility(0,1,0));
  assert.ok(shelterVisibility(0,2,0)<shelterVisibility(4,2,0));
  for(let x=-6;x<=6;x+=.1)for(let y=0;y<=6;y+=.1)assert.ok(shelterVisibility(x,y,0)>=.58&&shelterVisibility(x,y,0)<=1);
});
test('column contact is confined to the six real supports and floor height',()=>{
  assert.ok(columnContactVisibility(3.14,.69,0)<.85);
  assert.ok(columnContactVisibility(1.57,.69,2.71932)<.85);
  assert.equal(columnContactVisibility(0,.69,0),1);
  assert.equal(columnContactVisibility(3.14,1,0),1);
  assert.equal(columnContactVisibility(3.14,-.2,0),1);
});
test('wet stone follows the actual pond waterline and leaves dry paving dry',()=>{
  for(let x=-10;x<10;x+=.7)for(let z=-10;z<10;z+=.9){
    assert.equal(stoneWetness(.3,x,z),0);assert.equal(stoneWetness(-.35,x,z),1);
    assert.ok(stoneWetness(-.2,x,z)>stoneWetness(0,x,z));
  }
});
test('runtime shader hooks are idempotent, use model-space transforms, preserve old hook and skip peach/fish',()=>{
  let oldCalls=0;
  const mat=name=>({name,isMeshStandardMaterial:true,userData:{},onBeforeCompile(){oldCalls++;},customProgramCacheKey:()=> 'base'});
  const stone=mat('stone'),wood=mat('wood'),tree=mat('bark'),fish=mat('fish');
  const mesh=m=>({isMesh:true,material:m});const root={traverse:fn=>[stone,wood,tree,fish,stone].map(mesh).forEach(fn)};
  assert.equal(installArchitecturalShading(root),2);const hook=stone.onBeforeCompile;installArchitecturalShading(root);assert.equal(stone.onBeforeCompile,hook);
  const shader=()=>({vertexShader:'#include <project_vertex>',fragmentShader:'#include <roughnessmap_fragment>\n#include <aomap_fragment>'});
  const a=shader(),b=shader();stone.onBeforeCompile(a);wood.onBeforeCompile(b);assert.equal(oldCalls,2);
  assert.match(a.vertexShader,/instanceMatrix\*pavilionShadePoint/);assert.match(a.fragmentShader,/roughnessFactor=mix/);assert.match(a.fragmentShader,/reflectedLight.indirectDiffuse/);
  assert.doesNotMatch(b.fragmentShader,/roughnessFactor=mix/);assert.notEqual(stone.customProgramCacheKey(),wood.customProgramCacheKey());assert.equal(tree.customProgramCacheKey(),'base');
});
test('shadow budgets are reduced, but full quality keeps the same map sizes and stopped cache is explicitly valid',()=>{
  assert.deepEqual(Object.values(QUALITY).map(q=>q.shadowHz),[3,5,10]);assert.deepEqual(Object.values(QUALITY).map(q=>q.shadow),[1024,1536,3072]);
  const c=createPassCache();c.commit([1,2],0);assert.equal(c.shouldRender([1,2],100,0),false);assert.equal(c.shouldRender([1,2.01],100,0),true);
});

test('single animation loop survives tab hide and history cache restore, rejecting stale callbacks',()=>{
  let serial=0,steps=0;const queue=new Map();
  const loop=createFrameScheduler(fn=>{queue.set(++serial,fn);return serial;},id=>queue.delete(id),()=>steps++);
  loop.start();loop.start();assert.equal(queue.size,1);
  const stale=queue.get(serial);loop.stop();assert.equal(queue.size,0);
  loop.start();stale(1);assert.equal(steps,0);assert.equal(queue.size,1);
  const id=serial,fn=queue.get(id);queue.delete(id);fn(2);assert.equal(steps,1);assert.equal(queue.size,1);
  loop.stop();assert.equal(queue.size,0);assert.equal(loop.running,false);
});
