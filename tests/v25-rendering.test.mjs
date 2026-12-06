import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {makeDistantLandscape,makeForestGeometry,combineLandscapeAndForest,landscapeBatches,landscapeDetailWeights,shorelineIndexCount} from '../src/distant-landscape.js';
import {shadowRegionCorners,shadowMapDimensions} from '../src/shadow-fit-v25.js';
import {cameraBasis,MOON_DIRECTION} from '../src/scenic-composition.js';
import {installLandscapeDetail,landscapeDetailGLSL} from '../src/landscape-detail-v25.js';
const data=makeDistantLandscape(),forest=makeForestGeometry(data),dummy=new Float32Array(data.position.length).fill(.1),combined=combineLandscapeAndForest(data,{sunset:dummy,moonlight:dummy},forest);
const split=shorelineIndexCount();
test('spatial batches preserve every oriented face exactly once, including watertight base',()=>{
 const batches=landscapeBatches(combined,split,105,true),actual=new Map();
 const add=idx=>{for(let i=0;i<idx.length;i+=3){const key=`${idx[i]},${idx[i+1]},${idx[i+2]}`;actual.set(key,(actual.get(key)||0)+1);}};
 add(combined.index.subarray(0,split));add(combined.index.subarray(data.index.length,combined.terrainIndexCount));for(const b of batches)add(b.index);
 assert.ok(batches.length>20&&batches.length<150);assert.equal(actual.size,combined.index.length/3);
 for(let i=0;i<combined.index.length;i+=3)assert.equal(actual.get(`${combined.index[i]},${combined.index[i+1]},${combined.index[i+2]}`),1);
});
test('all terrain detail is world-fixed, bounded and absent on water, shore and trees',()=>{
 const normals=new Float32Array(data.position.length);for(let i=1;i<normals.length;i+=3)normals[i]=1;
 const w=landscapeDetailWeights(data,normals,combined);assert.equal(w.length,combined.position.length/3);
 let positive=0;for(let i=0;i<w.length;i++){const p=i*3;assert.ok(w[i]>=0&&w[i]<=1);if(w[i]>0)positive++;if(i>=data.position.length/3||Math.hypot(combined.position[p],combined.position[p+2])<=96||combined.position[p+1]<=.8)assert.equal(w[i],0);}
 assert.ok(positive>10000);assert.match(landscapeDetailGLSL,/dFdx\(layersUV\)/);assert.match(landscapeDetailGLSL,/if\(mask<\.001/);
 const material=installLandscapeDetail({}),shader={vertexShader:'#include <begin_vertex>',fragmentShader:'#include <color_fragment>'};material.onBeforeCompile(shader);assert.match(shader.vertexShader,/vMountainPoint=position/);assert.match(shader.fragmentShader,/diffuseColor.rgb\*=mountainDetail/);
});
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
test('shadow projection covers the end of the actual path and all feature envelope corners in day and night',()=>{
 const path=[8.5,.03,31],points=shadowRegionCorners();
 const old=shadowRegionCorners([[-10.5,10.5,-.9,9,-8,21]]);
 for(const light of [[-47,23,21],MOON_DIRECTION.map(v=>v*62)]){
  const {forward,right,up}=cameraBasis(light,[0,0,0]),project=p=>[right,up,forward].map(a=>dot(a,p.map((x,i)=>x-light[i])));
  const bounds=p=>{const ps=p.map(project);return [0,1,2].map(k=>[Math.min(...ps.map(q=>q[k]))-.5,Math.max(...ps.map(q=>q[k]))+.5]);};
  const a=bounds(old),b=bounds(points),inside=(p,bb)=>project(p).every((v,k)=>v>=bb[k][0]&&v<=bb[k][1]);assert.equal(inside(path,a),false);assert.equal(inside(path,b),true);assert.ok(points.every(p=>inside(p,b)));assert.ok(b[2][0]>.1);
  const [w,h]=b.map(([lo,hi])=>hi-lo);const [rw,rh]=shadowMapDimensions(1536,w,h,4096);assert.ok(rw*rh<=1536**2);console.log('shadow map',JSON.stringify({worldWidth:w,worldHeight:h,map:[rw,rh],texelMetres:Math.max(w/rw,h/rh),oldSquareTexelMetres:Math.max(a[0][1]-a[0][0],a[1][1]-a[1][0])/1536}));
 }
});
test('rectangular shadow budget never exceeds the square area or hardware texture limit',()=>{
 for(const side of [1024,1536,3072])for(const aspect of [.2,.6,1,1.8,2.6,5])for(const cap of [1024,2048,4096,8192]){const [w,h]=shadowMapDimensions(side,100*aspect,100,cap);assert.ok(w>=1&&h>=1&&w<=cap&&h<=cap&&w*h<=side**2);}
 const s=fs.readFileSync(new URL('../src/lake.js',import.meta.url),'utf8');assert.match(s,/waterShadowNormalBias.value=shadow.normalBias/);assert.match(s,/point\+vec3\(0\.0,waterShadowNormalBias,0\.0\)/);
});
// Ray parity against each actual crown, with an oblique ray (avoids shared edges).
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((x,i)=>x-b[i]);
function contains(point,faces,p){let hits=0;const d=[1,.137,.023];for(const ids of faces){const [a,b,c]=ids.map(i=>Array.from(p.subarray(i*3,i*3+3))),e1=sub(b,a),e2=sub(c,a),h=cross(d,e2),det=dot(e1,h);if(Math.abs(det)<1e-10)continue;const q=sub(point,a),u=dot(q,h)/det;if(u<0||u>1)continue;const v=dot(d,cross(q,e1))/det;if(v<0||u+v>1)continue;const t=dot(e2,cross(q,e1))/det;if(t>1e-7)hits++;}return hits%2===1;}
test('simplified distant solid crowns still intersect their actual trunk, not float independently',()=>{
 const sites=forest.sites.filter(s=>Math.hypot(s.x,s.z)>=218);let checked=0;
 for(let k=0;k<sites.length;k+=41){const s=sites[k],f=makeForestGeometry(data,[s]),parent=Array.from({length:f.position.length/3},(_,i)=>i);const root=i=>{while(parent[i]!==i)i=parent[i];return i;};const faces=[];
  for(let i=0;i<f.index.length;i+=3){const a=Array.from(f.index.slice(i,i+3));parent[root(a[1])]=root(a[0]);parent[root(a[2])]=root(a[0]);faces.push(a);}
  const parts=new Map();for(const face of faces){const k=root(face[0]);if(!parts.has(k))parts.set(k,[]);parts.get(k).push(face);}
  const trunk=root(0),phase=s.seed*2*Math.PI,dx=s.h*.095*Math.cos(phase),dz=s.h*.095*Math.sin(phase);
  for(const [key,triangles] of parts){if(key===trunk)continue;let connected=false;for(let i=1;i<80;i++){const t=i/80,p=[s.x+dx*t,s.y-.48+(s.h*.87+.48)*t,s.z+dz*t];if(contains(p,triangles,f.position)){connected=true;break;}}assert.ok(connected,`floating crown at ${s.x},${s.z}`);checked++;}
 }
 assert.ok(checked>100);console.log('sampled crown/trunk intersections',checked);
});
