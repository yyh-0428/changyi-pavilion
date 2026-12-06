import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeDistantLandscape,forestSites,surfaceAt} from '../src/distant-landscape.js';
import {refineTerrainRelief,reprojectForestSites} from '../src/mountain-relief-v41.js';
import {FLOW_SIZE,FLOW_STEP,createValleyFlow,bilinear,valleyFlowGLSL} from '../src/valley-flow-v41.js';
const original=makeDistantLandscape(),terrain=refineTerrainRelief(original),flow=createValleyFlow(terrain);
const source=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
test('drainage incision protects the shoreline, topology and original skyline; roots reproject',()=>{
 assert.equal(terrain.index,original.index);assert.ok(terrain.reliefMetrics.changed>10000);assert.ok(terrain.reliefMetrics.maxIncision<1.85);
 for(let i=0;i<terrain.position.length;i+=3){const [x,y,z]=original.position.subarray(i,i+3);assert.equal(terrain.position[i],x);assert.equal(terrain.position[i+2],z);assert.ok(terrain.position[i+1]<=y+1e-6);if(Math.hypot(x,z)<=135||y<=3)assert.equal(terrain.position[i+1],y);}
 const sites=forestSites(original),next=reprojectForestSites(sites,terrain);assert.equal(sites.length,next.length);for(let i=0;i<sites.length;i++){assert.equal(next[i].x,sites[i].x);assert.equal(next[i].z,sites[i].z);assert.ok(Math.abs(surfaceAt(terrain,next[i].x,next[i].z).y-next[i].y)<1e-8);}
 console.log(terrain.reliefMetrics);
});
test('bounded deterministic moisture and terrain-deflected wind, no fog in the lake',()=>{
 assert.equal(flow.bytes.length,FLOW_SIZE**2*4);assert.deepEqual(flow.bytes,createValleyFlow(terrain).bytes);
 let n=0;for(let i=0;i<flow.current.length;i++){assert.ok(Number.isFinite(flow.vx[i])&&Number.isFinite(flow.vz[i]));assert.ok(Math.abs(flow.vx[i])<=1.550001&&Math.abs(flow.vz[i])<=1.550001);assert.ok(flow.current[i]>=0&&flow.current[i]<=1);const x=(i%FLOW_SIZE+.5)*560/FLOW_SIZE-280,z=(Math.floor(i/FLOW_SIZE)+.5)*560/FLOW_SIZE-280;if(Math.hypot(x,z)<99)assert.equal(flow.current[i],0);if(flow.current[i]>.02)n++;}
 assert.ok(n>500&&n<4000);assert.notEqual(bilinear(flow.vx,145,-90),bilinear(flow.vx,-145,90));
});
test('advection really changes the field, temporal texture endpoints are continuous',()=>{
 const f=createValleyFlow(terrain),a=f.current.slice(),before=f.bytes.slice();assert.deepEqual(f.update(FLOW_STEP*.5),{changed:false,blend:.5});const b=f.current.slice();assert.equal(f.update(FLOW_STEP).changed,true);assert.deepEqual(f.previous,b);assert.notDeepEqual(f.bytes,before);
 for(let i=2;i<31;i++)f.update(i*FLOW_STEP+.01);let sum=0;for(let i=0;i<a.length;i++){sum+=Math.abs(a[i]-f.current[i]);assert.ok(f.current[i]>=0&&f.current[i]<=1);}assert.ok(sum>10);console.log({transportMeanChange:sum/a.length,bytes:f.bytes.length});
});
test('same world field is used by sky and terrain; simulation clock honors reduced motion',()=>{
 assert.match(valleyFlowGLSL,/texture2D\(uValleyField,p.xz\/560/);assert.match(valleyFlowGLSL,/hi=min\(limit/);assert.match(valleyFlowGLSL,/p.y-floorY/);assert.match(source('atmosphere.js'),/\.\.\.flowUniforms/);assert.match(source('landscape-air-v41.js'),/Object.assign\(shader.uniforms,flowUniforms\)/);assert.match(source('main.js'),/mountains\.update\(camera,renderer.domElement.height,reducedMotion\?0:elapsed\)/);
});
