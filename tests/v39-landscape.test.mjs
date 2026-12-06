import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDistantLandscape,surfaceAt,makeForestGeometry,combineLandscapeAndForest,landscapeBatches,compactLandscapeIndices,shorelineIndexCount,landscapeGroundCover} from '../src/distant-landscape.js';
import {makeForestUnderstory,appendForestUnderstory,UNDERSTORY_TRIANGLE_BUDGET} from '../src/forest-understory-v39.js';
import {landscapeAir,encodeLandscapeColor,AIR_PRESETS} from '../src/landscape-air-v39.js';
import {makeGroundCanopy} from '../src/ground-canopy-v39.js';
import {landscapeCell} from '../src/landscape-packing-v37.js';
import {overviewComposition,starlightComposition,projectDirection,MOON_DIRECTION,MOON_ANGULAR_RADIUS} from '../src/scenic-composition.js';
const data=makeDistantLandscape(),u=makeForestUnderstory(data);
test('V39 understory consists of grounded, finite, closed oriented volumes within its triangle budget',()=>{
 assert.ok(u.sites.length>10000);assert.ok(u.index.length/3<=UNDERSTORY_TRIANGLE_BUDGET);
 assert.ok(u.position.every(Number.isFinite));assert.ok(u.colors.sunset.every(c=>c>=0&&c<=1));assert.ok(u.colors.moonlight.every(c=>c>=0&&c<=1));
 let cursor=0,minHeight=Infinity,volume=0;
 for(const s of u.sites){const edges=new Map(),count=2*s.rings*s.sides;let signed=0;assert.ok(Math.abs(surfaceAt(data,s.x,s.z).y-s.y)<1e-7);assert.ok(Math.abs(u.position[s.start*3+1]-(s.y-.25))<.00004);
  for(let k=cursor;k<cursor+3*count;k+=3){const ids=Array.from(u.index.subarray(k,k+3));assert.ok(ids.every(i=>i>=s.start&&i<s.end));const [a,b,c]=ids.map(i=>Array.from(u.position.subarray(i*3,i*3+3),(x,j)=>x-[s.x,s.y,s.z][j]));const x=b.map((q,i)=>q-a[i]),y=c.map((q,i)=>q-a[i]);const n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];assert.ok(Math.hypot(...n)>1e-8);signed+=a.reduce((sum,q,i)=>sum+q*n[i],0)/6;
   for(let j=0;j<3;j++){const a=ids[j],b=ids[(j+1)%3],key=`${Math.min(a,b)}:${Math.max(a,b)}`,e=edges.get(key)??[0,0];e[0]++;e[1]+=a<b?1:-1;edges.set(key,e);}}
  for(const [count,orientation] of edges.values()){assert.equal(count,2);assert.equal(orientation,0);}assert.ok(signed>0);volume+=signed;cursor+=count*3;
  for(let i=s.start;i<s.end;i++)minHeight=Math.min(minHeight,u.position[i*3+1]);}
 assert.equal(cursor,u.index.length);assert.ok(minHeight>-.15);console.log({understorySites:u.sites.length,triangles:u.index.length/3,minHeight,volume});
});
test('understory never obscures the original moon disk in eight scene camera conditions',()=>{
 for(const [aspect,mobile] of [[1.6,false],[390/844,true],[320/568,true],[768/1024,false]])for(const cam of [overviewComposition('moonlight',mobile),starlightComposition(mobile)]){
 const moon=projectDirection(MOON_DIRECTION,cam.position,cam.target,aspect,mobile),ry=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/moon[2],rx=ry/aspect;
 for(let i=0;i<u.position.length;i+=3){const q=projectDirection(Array.from(u.position.subarray(i,i+3),(v,j)=>v-cam.position[j]),cam.position,cam.target,aspect,mobile);if(q[2]>0&&Math.abs(q[0]-moon[0])<rx+.015)assert.ok(q[1]<moon[1]-ry-.015);}
 }});
test('original mature forest geometry preserved and all batches retain uint16 draw indices',()=>{
 const forest=makeForestGeometry(data,undefined,{withSprigs:true}),combinedForest=appendForestUnderstory(forest,u);
 assert.ok(forest.position.every((x,i)=>x===combinedForest.position[i]));assert.ok(forest.index.every((x,i)=>x===combinedForest.index[i]));assert.equal(combinedForest.sites.length,8403);
 const dummy=new Float32Array(data.position.length).fill(.1),c=combineLandscapeAndForest(data,{sunset:dummy,moonlight:dummy},combinedForest);let max=0,faces=0;
 for(const {index} of landscapeBatches(c,shorelineIndexCount(),landscapeCell,true)){const p=compactLandscapeIndices(index);assert.ok(p.index instanceof Uint16Array);max=Math.max(max,p.ids.length);faces+=index.length/3;}
 console.log({maxVertices:max,batchTriangles:faces});
});
test('air transport is bounded, fades with distance, preserves underwater radiance and decodes reference colors',()=>{
 for(const theme of Object.keys(AIR_PRESETS)){let t=1;for(let d=0;d<700;d+=4){const a=landscapeAir(d,10,0,0,10,0,theme);assert.ok(a.every(x=>Number.isFinite(x)&&x>=0&&x<=1));assert.ok(a[0]<=t+1e-12);t=a[0];}assert.deepEqual(landscapeAir(200,-1,0,0,8,0,theme),[1,0,0,0]);
  for(const p of [[100,8,22],[400,85,-55],[120,-2,35]]){const raw=[.05,.16,.07],b=encodeLandscapeColor(raw,p,theme),[t,...a]=landscapeAir(...p,0,8,0,theme);assert.ok(b.every((v,i)=>Math.abs((v-a[i])/t-raw[i])<1e-14));}
 }
});
test('mirrored ray height integral matches numerical atmospheric density reference',()=>{
 const p=AIR_PRESETS.sunset,eye=[0,-8.3,0],point=[200,42,15],d=Math.hypot(...point.map((x,i)=>x-eye[i]));let density=0;const n=20000;
 for(let i=0;i<n;i++){const f=(i+.5)/n;density+=Math.exp(-Math.abs(eye[1]+.15+(point[1]-eye[1])*f)/p.height)/n;}
 const expected=Math.exp(-Math.max(0,d-48)*(p.base+p.ground*density));assert.ok(Math.abs(expected-landscapeAir(...point,...eye,'sunset')[0])<1e-8);
});
test('ground atlas is deterministic, bounded, nonconstant and compact',()=>{const a=makeGroundCanopy(),b=makeGroundCanopy();assert.equal(a.bytes.length,512*512*4);assert.deepEqual(a.bytes,b.bytes);let lo=255,hi=0;for(let i=2;i<a.bytes.length;i+=4){lo=Math.min(lo,a.bytes[i]);hi=Math.max(hi,a.bytes[i]);}assert.ok(hi-lo>10);});
