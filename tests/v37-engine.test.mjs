import test from 'node:test';
import assert from 'node:assert/strict';
import {fishShape,deformFishPoint} from '../src/fish-shape-v36.js';
import {fishAnalyticNormal} from '../src/fish-normal-v37.js';
import {makeDistantLandscape,makeForestGeometry,combineLandscapeAndForest,landscapeBatches,compactLandscapeIndices,shorelineIndexCount} from '../src/distant-landscape.js';
import {forestSprig,sprigMatrix,transformSprigPoint,selectSprigTiles,FOREST_EXTRA_BUDGET} from '../src/forest-sprigs-v37.js';
import {makeForestAtlas} from '../src/forest-atlas-v37.js';
import {landscapeCell,packLandscapeColor,packTerrainMask,packForestMask} from '../src/landscape-packing-v37.js';
import {overviewComposition,projectDirection,MOON_DIRECTION,MOON_ANGULAR_RADIUS} from '../src/scenic-composition.js';
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((v,k)=>v-b[k]),dot=(a,b)=>a.reduce((s,v,k)=>s+v*b[k],0),unit=a=>a.map(v=>v/Math.hypot(...a)),point=(p,i)=>Array.from(p.subarray(i*3,i*3+3));
function inside(p,idx,from,to,q){let hits=0;const d=[.023,.137,1];for(let i=from;i<to;i+=3){const a=point(p,idx[i]),b=point(p,idx[i+1]),c=point(p,idx[i+2]),e1=sub(b,a),e2=sub(c,a),h=cross(d,e2),det=dot(e1,h);if(Math.abs(det)<1e-12)continue;const s=sub(q,a),u=dot(s,h)/det;if(u<0||u>1)continue;const v=dot(d,cross(s,e1))/det;if(v<0||u+v>1)continue;const t=dot(e2,cross(s,e1))/det;if(t>1e-8)hits++;}return hits%2===1;}
test('analytic swim normal matches the central numerical derivative for both LODs and phases',()=>{
 let samples=0,max=0,errors=[];
 for(const detail of ['high','low']){const f=fishShape(detail);for(let i=0;i<f.part.length;i++){
  const p=point(f.position,i),n=point(f.normal,i),part=f.part[i],w=f.uv[i*2+1],a=unit(cross(Math.abs(n[1])<.9?[0,1,0]:[1,0,0],n)),b=cross(n,a);
  // At the derivative of clamp/abs there is no unique tangent. Test smooth
  // regions against a numerical central difference, including all fin bases.
  if(Math.abs(p[0]-.562)<2e-5||Math.abs(p[0]+.478)<2e-5||part===1&&Math.abs(p[1])<2e-5||part>=2&&part<=5&&Math.abs(Math.abs(p[2])-.064)<2e-5)continue;
  for(const phase of [0,Math.PI*.5,Math.PI,Math.PI*1.5]){const speed=.39,turn=.81,eps=1e-6,deform=q=>deformFishPoint(...q,part,phase,speed,turn,[],w),derivative=t=>sub(deform(p.map((v,k)=>v+t[k]*eps)),deform(p.map((v,k)=>v-t[k]*eps)));
   const ref=unit(cross(derivative(a),derivative(b))),actual=fishAnalyticNormal(p,n,part,phase,speed,turn,w),error=Math.acos(Math.max(-1,Math.min(1,dot(ref,actual))))*180/Math.PI;errors.push(error);max=Math.max(max,error);samples++;assert.ok(error<.002,`${detail} ${i} ${error}`);}
 }}console.log('analytic normal samples',samples,'max degrees',max);
});
test('each continuous eye is embedded in the actual body, not a separate floating pupil',()=>{
 for(const level of ['high','low']){const f=fishShape(level),body=[];for(let i=0;i<f.solidCount;i+=3)if(f.part[f.index[i]]===0)body.push(...f.index.slice(i,i+3));for(const sign of [-1,1]){const ids=Array.from(f.part.keys()).filter(i=>f.part[i]===8&&Math.sign(f.position[i*3+2])===sign);assert.ok(ids.length>20);let inCount=0;for(const id of ids)if(inside(f.position,body,0,body.length,point(f.position,id)))inCount++;assert.ok(inCount>0&&inCount<ids.length);assert.ok(!f.part.some(x=>x===9));console.log(level,'eye',sign,'embedded',inCount,'total',ids.length);}}
});
test('foliage atlases deterministic, bounded, and have meaningful leaf/needle coverage',()=>{
 for(const pine of [false,true]){const a=makeForestAtlas(pine),b=makeForestAtlas(pine);assert.deepEqual(a.bytes,b.bytes);assert.ok(a.coverage>.68&&a.coverage<.92);assert.ok(a.mean>.4&&a.mean<.8);assert.equal(a.bytes.length,a.size*a.size*4);assert.ok(a.bytes.some((x,i)=>i%4===3&&x===0));console.log(pine?'pine':'broadleaf','coverage',a.coverage);}
});
test('sprig leaves meet their actual twig and all triangles have finite nonzero area',()=>{
 for(const pine of [false,true]){const s=forestSprig(pine);for(const a of s.attachments){assert.deepEqual(point(s.position,a.root),a.base.map(Math.fround));let min=Infinity;for(let i=0;i<5;i++){const p=s.stem(i/5),q=s.stem((i+1)/5),d=sub(q,p),t=Math.max(0,Math.min(1,dot(sub(a.base,p),d)/dot(d,d)));min=Math.min(min,Math.hypot(...sub(a.base,p.map((v,k)=>v+t*d[k]))));}assert.ok(min<.0014);}
 for(let i=0;i<s.index.length;i+=3){const [a,b,c]=Array.from(s.index.slice(i,i+3),id=>point(s.position,id));assert.ok(Math.hypot(...cross(sub(b,a),sub(c,a)))>1e-10);}}
});
const data=makeDistantLandscape(),forest=makeForestGeometry(data,undefined,{withSprigs:true});
test('each added sprig root is inside its actual supporting crown mesh',()=>{
 // Each crown is a contiguous index range. Build lookup from first vertex.
 const byCrown=new Map();let i=0;while(i<forest.index.length){const a=i,first=forest.index[i];let lo=Math.min(...forest.index.subarray(i,i+3)),hi=Math.max(...forest.index.subarray(i,i+3));i+=3;while(i<forest.index.length){const ids=forest.index.subarray(i,i+3);if(Math.min(...ids)>hi)break;hi=Math.max(hi,...ids);lo=Math.min(lo,...ids);i+=3;}byCrown.set(lo,[a,i]);}
 let checked=0;for(const s of forest.sprigs){const range=byCrown.get(s.crownStart);assert.ok(range,`missing crown ${s.crownStart}`);assert.ok(inside(forest.position,forest.index,...range,s.root),`unembedded sprig ${s.root}`);checked++;}console.log('embedded sprigs',checked);
});
test('added foliage cannot enter the moon disk in either default moonlight view',()=>{
 const templates=[forestSprig(false),forestSprig(true)];let near=0;
 for(const [aspect,mobile] of [[1.6,false],[390/844,true]]){const {position,target}=overviewComposition('moonlight',mobile),moon=projectDirection(MOON_DIRECTION,position,target,aspect,mobile),xr=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/aspect/moon[2],yr=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/moon[2];for(const s of forest.sprigs){const q=projectDirection(sub(s.root,position),position,target,aspect,mobile);if(q[2]<=0||Math.abs(q[0]-moon[0])>xr+.15||q[1]<moon[1]-yr-.15)continue;const t=templates[s.pine?1:0],m=sprigMatrix(s);for(let i=0;i<t.position.length;i+=3){const p=transformSprigPoint(m,t.position.subarray(i,i+3)),r=projectDirection(sub(p,position),position,target,aspect,mobile);if(r[2]>0&&Math.abs(r[0]-moon[0])<xr+.015)assert.ok(r[1]<moon[1]-yr-.015);near++;}}}console.log('sprig vertices near lunar safety corridor',near);
});
test('hybrid spatial batches preserve every face; 16-bit local indices, no global quality cut',()=>{
 const dummy=new Float32Array(data.position.length).fill(.1),c=combineLandscapeAndForest(data,{sunset:dummy,moonlight:dummy},forest),split=shorelineIndexCount(),b=landscapeBatches(c,split,landscapeCell,true),faces=new Map();
 const add=idx=>{for(let i=0;i<idx.length;i+=3){const key=`${idx[i]},${idx[i+1]},${idx[i+2]}`;faces.set(key,(faces.get(key)||0)+1);}};add(c.index.subarray(0,split));add(c.index.subarray(data.index.length,c.terrainIndexCount));for(const part of b){assert.ok(compactLandscapeIndices(part.index).index instanceof Uint16Array);add(part.index);}assert.equal(faces.size,c.index.length/3);for(let i=0;i<c.index.length;i+=3)assert.equal(faces.get(`${c.index[i]},${c.index[i+1]},${c.index[i+2]}`),1);assert.ok(c.index.length/3<1350000);console.log('faces',c.index.length/3,'spatial batches',b.length);
});
test('packed color and masks obey strict quantization bounds; HDR falls back to float',()=>{
 const x=Float32Array.from({length:65536},(_,i)=>i/65535),signed=Float32Array.from(x,v=>2*v-1),c=packLandscapeColor(x),t=packTerrainMask(x),f=packForestMask(signed);assert.equal(c.byteLength,x.byteLength/2);assert.equal(t.byteLength,x.byteLength/2);assert.equal(f.byteLength,signed.byteLength/2);for(let i=0;i<x.length;i++){assert.ok(Math.abs(x[i]-c[i]/65535)<=.5/65535+1e-8);assert.ok(Math.abs(x[i]-t[i]/65535)<=.5/65535+1e-8);assert.ok(Math.abs(signed[i]-f[i]/32767)<=.5/32767+1e-8);}const hdr=new Float32Array([.1,1.2]);assert.equal(packLandscapeColor(hdr),hdr);
});
test('sprig tile selection keeps previous tier within hysteresis and caps extra geometry',()=>{
 const tiles=Array.from({length:15},(_,i)=>({id:i,center:[i*2,2,0],radius:2,triangles:20000}));let old=new Set();for(let x=0;x<40;x+=.4){const r=selectSprigTiles(tiles,1080,39,[x,2,1],old);assert.ok(r.used<=FOREST_EXTRA_BUDGET);assert.equal(r.used,[...r.chosen].reduce((n,i)=>n+tiles[i].triangles,0));old=r.chosen;}
 const tile={id:0,center:[100,2,0],radius:0,triangles:100},height=1080,foot=3.6,dist=.20*height/(2*Math.tan(39*Math.PI/360)*foot);assert.equal(selectSprigTiles([tile],height,39,[100-dist,2,0],new Set()).chosen.size,0);assert.equal(selectSprigTiles([tile],height,39,[100-dist,2,0],new Set([0])).chosen.size,1);
});
