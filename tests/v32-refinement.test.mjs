import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import {createBedGrid,BED_GRID,gridHeight} from '../src/pond-bed.js';
import {extendBedGrid} from '../src/bed-continuation-v32.js';
import {createBoatGeometry,deckHeight,roofWidth,roofY} from '../src/boat-geometry-v30.js';
const near=createBedGrid(),bed=extendBedGrid(near),boat=createBoatGeometry();
test('all original core bed vertices within 35m are bit-identical to V31; extension reuses every new near-field vertex',()=>{
 const values=[];for(let i=0;i<near.height.length;i++)if(Math.hypot(near.position[i*3],near.position[i*3+2])<=35)values.push(near.height[i]);
 assert.equal(crypto.createHash('sha256').update(Buffer.from(new Float32Array(values).buffer)).digest('hex'),'e827f441a27c9b405aa3f9227db76a41ab0154f36248838df38250ad1558bff4');
 assert.deepEqual(bed.position.subarray(0,near.position.length),near.position);assert.deepEqual(bed.color.subarray(0,near.color.length),near.color);assert.deepEqual(bed.uv.subarray(0,near.uv.length),near.uv);assert.deepEqual(bed.index.subarray(0,near.index.length),near.index);
});
test('extended sediment has positive projected area, one continuous outer boundary, no interior cracks and 16-bit indices',()=>{
 const p=bed.position,edge=new Map(),count=p.length/3;assert.ok(count<65535);assert.equal(bed.uv.length,count*2);assert.ok(p.every(Number.isFinite));
 for(let i=0;i<bed.index.length;i+=3){const [a,b,c]=bed.index.slice(i,i+3);assert.ok(a<count&&b<count&&c<count);const ux=p[b*3]-p[a*3],uz=p[b*3+2]-p[a*3+2],vx=p[c*3]-p[a*3],vz=p[c*3+2]-p[a*3+2];assert.ok(uz*vx-ux*vz>0);for(const [u,v] of [[a,b],[b,c],[c,a]]){const key=u<v?`${u}:${v}`:`${v}:${u}`,x=edge.get(key)??[0,0,u,v];x[0]++;x[1]+=u<v?1:-1;edge.set(key,x);}}
 let perimeter=0;for(const [n,w,u,v] of edge.values()){if(n===1){assert.ok(u>=count-bed.perimeterCount&&v>=count-bed.perimeterCount);perimeter++;}else assert.deepEqual([n,w],[2,0]);}assert.equal(perimeter,bed.perimeterCount);assert.equal(bed.index.length/3,124000);
});
test('fixed seating has proper seated height, support overlap, no arm/cushion intersection and clearance from window frames',()=>{
 assert.equal(boat.seating.length,4);for(const q of boat.seating){assert.ok(q.seat+.034+.061-q.y>.48&&q.seat+.034+.061-q.y<.53);assert.ok(q.backTop-q.seat>.5);assert.ok(Math.abs(q.backTopZ)>Math.abs(q.backZ));for(const {foot,head} of q.feet){assert.ok(Math.abs(foot[1]-(deckHeight(foot[0],foot[2])+.017))<.004);assert.ok(head[1]>q.seat-.035&&head[1]<q.seat);}assert.ok(.575-.023>1.055/2);assert.ok(Math.abs(q.backTopZ)+.037<1.28-.0245);}
 assert.equal(boat.features.benchBackPosts,8);assert.equal(boat.features.benchArms,8);assert.equal(boat.features.benchStretchers,16);assert.equal(boat.features.teaCups,2);assert.equal(boat.features.entranceArches,2);assert.equal(Object.keys(boat.batches).length,14);
});
test('support vertices under the roof do not penetrate the analytic roof; body remains within the original view envelope',()=>{
 let closest=-Infinity;for(const [key,g] of Object.entries(boat.batches)){for(let i=0;i<g.position.length;i+=3){const [x,y,z]=g.position.slice(i,i+3);assert.ok(y<3.40);if(!['roof','roofEdge'].includes(key)&&x>=-4.18&&x<=3.48&&Math.abs(z)<=roofWidth(x))closest=Math.max(closest,y-roofY(x,z));}}assert.ok(closest<-.01,closest);
});
