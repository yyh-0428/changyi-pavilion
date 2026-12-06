import test from 'node:test';
import assert from 'node:assert/strict';
import {fishShape,deformFishPoint,FISH_OFFSET} from '../src/fish-shape-v36.js';
import {makeDistantLandscape,makeForestGeometry,forestSites,combineLandscapeAndForest,landscapeBatches,compactLandscapeIndices,shorelineIndexCount} from '../src/distant-landscape.js';
import {FishSimulation} from '../src/fish-simulation.js';
import {landscapeCell} from '../src/landscape-packing-v37.js';
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((v,k)=>v-b[k]),dot=(a,b)=>a.reduce((s,v,k)=>s+v*b[k],0);
const point=(p,i)=>Array.from(p.subarray(i*3,i*3+3));
function inside(p,faces,q){let hits=0;const d=[.023,.137,1];for(const ids of faces){const [a,b,c]=ids.map(i=>point(p,i)),e1=sub(b,a),e2=sub(c,a),h=cross(d,e2),det=dot(e1,h);if(Math.abs(det)<1e-12)continue;const s=sub(q,a),u=dot(s,h)/det;if(u<0||u>1)continue;const v=dot(d,cross(s,e1))/det;if(v<0||u+v>1)continue;const t=dot(e2,cross(s,e1))/det;if(t>1e-8)hits++;}return hits%2===1;}
test('all fin roots lie inside the real triangulated body, with a long continuous dorsal insertion',()=>{
  for(const detail of ['high','low']){const f=fishShape(detail),body=[];for(let i=0;i<f.solidCount;i+=3){const ids=Array.from(f.index.slice(i,i+3));if(ids.every(id=>f.part[id]===0))body.push(ids);}
    const dorsal=f.bases.filter(x=>x.kind===6);assert.ok(dorsal[0].x-dorsal.at(-1).x>.52);
    for(const root of f.bases){const q=point(f.position,root.id);assert.ok(inside(f.position,body,q),`${detail} fin ${root.kind} root ${root.id} is outside skin: ${q}`);assert.equal(f.uv[root.id*2+1],0);for(const phase of [0,Math.PI/2,Math.PI,Math.PI*1.5]){let a=[],b=[];deformFishPoint(...q,root.kind,phase,.55,.7,a,0);deformFishPoint(...q,0,phase,.55,.7,b,0);assert.deepEqual(a,b);}}
    console.log(detail,'embedded fin roots',f.bases.length);
  }
});
test('fish mesh groups, normals, nondegenerate triangles and swept collision envelope',()=>{
 for(const detail of ['high','low']){const f=fishShape(detail);assert.ok(f.index.length/3<(detail==='high'?5000:1800));let max=0,volume=0;for(let i=0;i<f.index.length;i+=3){const ids=Array.from(f.index.slice(i,i+3)),[a,b,c]=ids.map(j=>point(f.position,j)),n=cross(sub(b,a),sub(c,a));assert.ok(Math.hypot(...n)>1e-9);assert.ok(ids.every(id=>f.part[id]===f.part[ids[0]]));const fin=f.part[ids[0]]>=1&&f.part[ids[0]]<=7;assert.equal(fin,i>=f.solidCount);if(f.part[ids[0]]===0)volume+=dot(a,cross(b,c))/6;}assert.ok(volume>0);
 for(let i=0;i<f.part.length;i++){const p=point(f.position,i),normal=point(f.normal,i);assert.ok(Math.abs(Math.hypot(...normal)-1)<1e-5);for(let phase=0;phase<8;phase++)for(const turn of [-1.05,1.05]){let q=[];deformFishPoint(...p,f.part[i],phase*Math.PI/4,.6,turn,q,f.uv[i*2+1]);max=Math.max(max,Math.hypot(q[0],q[1]*1.08,q[2]*1.10));}}assert.ok(max<.68);console.log(detail,'triangles',f.index.length/3,'maximum swept radius',max);}
});
test('all close-tree closed pieces belong to a single intersecting structural chain',()=>{
 const data=makeDistantLandscape(),sites=forestSites(data).filter(s=>Math.hypot(s.x,s.z)<107);let checks=0;
 // For every fourth near tree: union mesh connectivity, then test overlap
 // graph between closed pieces. Mean interior points and vertex containment
 // are tested on actual triangles (not on nominal bounding volumes).
 for(let k=0;k<sites.length;k+=4){const f=makeForestGeometry(data,[sites[k]]),parents=Array.from({length:f.position.length/3},(_,i)=>i),root=i=>{while(parents[i]!==i)i=parents[i];return i;};
  const fs=[];for(let i=0;i<f.index.length;i+=3){let a=Array.from(f.index.slice(i,i+3));parents[root(a[1])]=root(a[0]);parents[root(a[2])]=root(a[0]);fs.push(a);}
  const map=new Map();for(const face of fs){const id=root(face[0]);if(!map.has(id))map.set(id,[]);map.get(id).push(face);}
  const parts=Array.from(map.values(),faces=>{const ids=[...new Set(faces.flat())],verts=ids.map(id=>point(f.position,id)),min=[0,1,2].map(j=>Math.min(...verts.map(v=>v[j]))),max=[0,1,2].map(j=>Math.max(...verts.map(v=>v[j]))),center=[0,1,2].map(j=>verts.reduce((a,v)=>a+v[j],0)/verts.length);return {faces,verts,min,max,center};});
  const links=parts.map(()=>[]);
  for(let a=0;a<parts.length;a++)for(let b=0;b<a;b++){const u=parts[a],v=parts[b];if(u.min.some((m,j)=>m>v.max[j]||v.min[j]>u.max[j]))continue;const has=(x,y)=>[x.center,...x.verts].some(q=>q.every((v,j)=>v>=y.min[j]&&v<=y.max[j])&&inside(f.position,y.faces,q));if(has(u,v)||has(v,u)){links[a].push(b);links[b].push(a);}}
  const visited=new Set([0]),queue=[0];for(let i=0;i<queue.length;i++)for(const j of links[queue[i]])if(!visited.has(j)){visited.add(j);queue.push(j);}
  assert.equal(visited.size,parts.length,`detached tree pieces at ${sites[k].x},${sites[k].z}`);checks+=parts.length;
 }console.log('connected sampled tree pieces',checks);
});
test('forest texture masks are finite and zero on all terrain; every spatial batch fits 16-bit indices',()=>{
 const data=makeDistantLandscape(),f=makeForestGeometry(data),dummy=new Float32Array(data.position.length).fill(.1),c=combineLandscapeAndForest(data,{sunset:dummy,moonlight:dummy},f);assert.equal(f.sites.length,8403);assert.equal(f.detail.length,f.position.length/3);assert.ok(f.detail.every(x=>Number.isFinite(x)&&x>=-1&&x<=1));assert.ok(c.forestDetail.subarray(0,c.terrainVertexCount).every(x=>x===0));assert.ok(c.index.length/3<1350000);const b=landscapeBatches(c,shorelineIndexCount(),landscapeCell,true);assert.ok(b.every(x=>compactLandscapeIndices(x.index).index instanceof Uint16Array));console.log('terrain+forest triangles',c.index.length/3,'batches',b.length,'max vertices',Math.max(...b.map(x=>compactLandscapeIndices(x.index).ids.length)));
});
test('unchanged 120-fish physics stays clear of other fish, banks, surface and bed',()=>{
 const sim=new FishSimulation();let gap=Infinity;for(let i=0;i<1800;i++){sim.step();if(i%10===0){const a=sim.audit();gap=Math.min(gap,a.minimumGap);assert.ok(a.minimumGap>=-1e-5&&a.minimumShore>0&&a.minimumSurface>0&&a.minimumBottom>0);}}console.log('30 simulated seconds; minimum clearance',gap);
});
