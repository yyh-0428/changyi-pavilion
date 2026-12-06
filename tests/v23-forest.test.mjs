import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDistantLandscape,forestSites,surfaceAt,makeForestGeometry,combineLandscapeAndForest,TERRAIN_SEGMENTS} from '../src/distant-landscape.js';
import {overviewComposition,projectDirection,MOON_DIRECTION,MOON_ANGULAR_RADIUS} from '../src/scenic-composition.js';
const data=makeDistantLandscape(),sites=forestSites(data);
function closed(idx){const edges=new Map();for(let i=0;i<idx.length;i+=3)for(let j=0;j<3;j++){const a=idx[i+j],b=idx[i+(j+1)%3],k=a<b?`${a}:${b}`:`${b}:${a}`;const e=edges.get(k)||[0,0];e[0]++;e[1]+=a<b?1:-1;edges.set(k,e);}for(const e of edges.values())assert.deepEqual(e,[2,0]);}
test('forest roots rest on the actual triangulated mountain surface, not the analytic height',()=>{
  assert.ok(sites.length>6000);for(const s of sites){const hit=surfaceAt(data,s.x,s.z);assert.ok(Math.abs(hit.y-s.y)<1e-6);assert.ok(hit.weights.every(w=>w>=-1e-6));const xyz=[0,0,0];for(let j=0;j<3;j++)for(let k=0;k<3;k++)xyz[k]+=data.position[hit.ids[j]*3+k]*hit.weights[j];assert.ok(Math.hypot(xyz[0]-s.x,xyz[1]-s.y,xyz[2]-s.z)<1e-5);}
});
test('trunks, branches and crowns are closed volumes with finite vertices, not textured cards',()=>{
  const sample=[sites.find(s=>s.pine),sites.find(s=>!s.pine),sites.find(s=>Math.hypot(s.x,s.z)>342)];const forest=makeForestGeometry(data,sample);closed(forest.index);
  assert.ok(forest.position.every(Number.isFinite));assert.ok(forest.colors.sunset.every(Number.isFinite));assert.ok(forest.colors.moonlight.every(Number.isFinite));
  let volume=0;const p=forest.position;
  for(let i=0;i<forest.index.length;i+=3){const [a,b,c]=Array.from(forest.index.slice(i,i+3),v=>v*3);const u=[p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2]],v=[p[c]-p[a],p[c+1]-p[a+1],p[c+2]-p[a+2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];assert.ok(Math.hypot(...n)>1e-8);volume+=(p[a]*n[0]+p[a+1]*n[1]+p[a+2]*n[2])/6;}
  assert.ok(volume>1);
});
test('mountain base and sides close the terrain into a single oriented volume',()=>{
  const dummy=new Float32Array(data.position.length).fill(.1),empty=makeForestGeometry(data,[]),combined=combineLandscapeAndForest(data,{sunset:dummy,moonlight:dummy},empty);assert.equal(combined.terrainVertexCount,data.position.length/3+2*TERRAIN_SEGMENTS);closed(combined.index);assert.ok(combined.position.every(Number.isFinite));
});
test('all forest crowns preserve moon clearance at desktop and mobile overview',()=>{
  const forest=makeForestGeometry(data);for(const [aspect,mobile] of [[1.6,false],[390/844,true]]){const {position,target}=overviewComposition('moonlight',mobile),moon=projectDirection(MOON_DIRECTION,position,target,aspect,mobile);const xr=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/aspect/moon[2],yr=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/moon[2];for(let i=0;i<forest.position.length;i+=3){const point=Array.from(forest.position.subarray(i,i+3),(x,j)=>x-position[j]),q=projectDirection(point,position,target,aspect,mobile);if(q[2]>0&&Math.abs(q[0]-moon[0])<xr+.015)assert.ok(q[1]<moon[1]-yr-.015);}}
});
