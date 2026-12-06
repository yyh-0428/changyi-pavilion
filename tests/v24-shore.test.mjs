import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDistantLandscape,surfaceAt,shorelineIndexCount,TERRAIN_SEGMENTS,TERRAIN_ROWS,forestSites} from '../src/distant-landscape.js';
import {WATER_LEVEL} from '../src/water-optics.js';
import fs from 'node:fs';
const data=makeDistantLandscape(),split=shorelineIndexCount();
test('lake perimeter intersects a continuous irregular shore in every azimuth',()=>{
 let min=Infinity,max=-Infinity,land=Infinity;
 for(let i=0;i<720;i++){
  const a=i*Math.PI/360,c=Math.cos(a),s=Math.sin(a);let shore=null;
  for(let r=45;r<100;r+=.25){const hit=surfaceAt(data,r*c,r*s);if(hit&&hit.y>=WATER_LEVEL){shore=r;break;}}
  assert.ok(shore!==null);min=Math.min(min,shore);max=Math.max(max,shore);
  for(let r=101;r<=171;r+=3){const hit=surfaceAt(data,r*c,r*s);assert.ok(hit&&hit.y>WATER_LEVEL+.4,`wet corner at ${r}, ${i}`);land=Math.min(land,hit.y);}
 }
 assert.ok(max-min>12);console.log('shore crossing range',min,max,'minimum dry land height',land);
});
test('water-pass split is exactly one shared ring; far top inside lake footprint is dry',()=>{
 const a=new Set(data.index.subarray(0,split)),b=new Set(data.index.subarray(split));const common=[...a].filter(i=>b.has(i));
 assert.equal(common.length,TERRAIN_SEGMENTS);assert.ok(common.every(i=>data.position[i*3+1]>WATER_LEVEL+.4));
 for(const i of b){const x=data.position[i*3],y=data.position[i*3+1],z=data.position[i*3+2];if(Math.abs(x)<=120&&Math.abs(z)<=120)assert.ok(y>WATER_LEVEL+.4);}
 assert.ok(split>0&&split<data.index.length);console.log('near-shore triangles',split/3,'total top triangles',data.index.length/3);
});
test('near-shore trees grow above the water and water fog no longer uses the opaque scene fog chunk',()=>{
 const trees=forestSites(data).filter(s=>Math.hypot(s.x,s.z)<107);assert.ok(trees.length>30);assert.ok(trees.every(s=>s.y-.48>WATER_LEVEL+.02));
 const source=fs.readFileSync(new URL('../src/lake.js',import.meta.url),'utf8');assert.doesNotMatch(source,/shoreMist=|lakeHaze=/);assert.doesNotMatch(source,/#include <fog_fragment>/);
 console.log('shore trees',trees.length);
});
