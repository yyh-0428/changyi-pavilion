import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makeDistantLandscape,surfaceAt} from '../src/distant-landscape.js';
import {MIST_CELLS,mistDensity,mistCellIntegral,mistOpticalDepth,mistNightSky,mistDaySkyFragment} from '../src/valley-mist-v40.js';
import {nightSkyFragment} from '../src/night-sky-v28.js';
import {bakeUnderstoryContact} from '../src/forest-contact-v40.js';
const p=c=>[c.x,c.y,c.z];
const source=name=>readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
test('mist cells use actual terrain elevations and stay above water',()=>{
 const terrain=makeDistantLandscape();assert.equal(MIST_CELLS.length,16);
 for(const c of MIST_CELLS){assert.ok(Math.abs(surfaceAt(terrain,c.x,c.z).y-c.floor)<.02);assert.ok(c.y-c.ry>=.35-1e-9);assert.ok(Math.hypot(c.x,c.z)-Math.max(c.rx,c.rz)>102);assert.equal(mistDensity(p(c),c),c.sigma);}
});
test('analytic density integral matches numerical quadrature',()=>{
 let maxError=0,count=0;const n=4096;
 for(const c of MIST_CELLS)for(let j=0;j<24;j++){
  const a=j*2.399963,b=.43*Math.sin(j*1.3),dir=[Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)];
  const origin=p(c).map((x,i)=>x-dir[i]*65+(i===1?2.4*Math.sin(j*.81):0));
  const lo=j%3===0?0:48,hi=j%4===0?62:125;let numerical=0;const ds=(hi-lo)/n;
  for(let k=0;k<n;k++){const t=lo+(k+.5)*ds;numerical+=mistDensity(origin.map((x,i)=>x+t*dir[i]),c)*ds;}
  const actual=mistCellIntegral(c,origin,dir,lo,hi);maxError=Math.max(maxError,Math.abs(actual-numerical));count++;assert.ok(Math.abs(actual-numerical)<2e-5);
 }console.log({rays:count,maxError});
});
test('foreground stays clear; opacity clips at opaque surface',()=>{
 for(const eye of [[20,8,35],[-32,11,12]])for(const target of [[0,3,0],[14,.1,-8],[-55,4,30]])assert.equal(mistOpticalDepth(eye,target),0);
 for(const c of MIST_CELLS){const d=[c.cos,0,c.sin],eye=p(c).map((x,i)=>x-d[i]*70),endpoint=t=>eye.map((x,i)=>x+d[i]*t);assert.equal(mistOpticalDepth(eye,endpoint(20),false,[c]),0);const mid=mistOpticalDepth(eye,p(c),false,[c]),full=mistOpticalDepth(eye,endpoint(140),false,[c]);assert.ok(mid>0);assert.ok(Math.abs(2*mid-full)<1e-12);assert.equal(mistOpticalDepth(eye,endpoint(140),true,[c]),full*1.22);}
});
test('mirror rays integrate the same stationary medium after the reflection point',()=>{
 const eye=[18,-8.3,32];for(const c of MIST_CELLS){const target=p(c),t=(-.15-eye[1])/(target[1]-eye[1]),reflection=eye.map((x,i)=>x+t*(target[i]-x));assert.ok(Math.abs(mistOpticalDepth(eye,target)-mistOpticalDepth(reflection,target))<1e-10);}
});
test('ground contact shades nearby soil, not underwater or unrelated terrain',()=>{
 const terrain={position:new Float32Array([150,-1,0,150,3,0,200,3,0])},combined={colors:{sunset:new Float32Array(9).fill(.5),moonlight:new Float32Array(9).fill(.4)}};
 const metrics=bakeUnderstoryContact(combined,terrain,{sites:[{x:150,y:3,z:0,rx:2,rz:2,height:3}]});assert.equal(metrics.touched,1);for(const c of Object.values(combined.colors)){assert.deepEqual(c.slice(0,3),c.slice(6,9));assert.ok(c[3]<c[0]&&c[3]>0);}
});
test('sky and terrain integrate same fog; extra water tint removed',()=>{
 for(const frag of [mistNightSky(nightSkyFragment),mistDaySkyFragment])assert.ok(frag.includes('valleyMist(')&&frag.includes('cameraPosition,d,1200.'));
 assert.match(source('landscape-air-v40.js'),/mistDistance,uLandscapeNight/);assert.doesNotMatch(source('lake.js'),/shoreMist|lakeHaze/);assert.match(source('atmosphere.js'),/mistDaySkyFragment/);assert.match(source('scene-context.js'),/bakeUnderstoryContact/);
});
