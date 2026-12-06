import test from 'node:test';
import assert from 'node:assert/strict';
import {PEACH_SITES,createPeachPlan,plantingClearance,pavilionClearance} from '../src/plant-layout.js';
const plans=PEACH_SITES.map(createPeachPlan),TAU=2*Math.PI;
export function crownStats(p){
  const sectors=Array(8).fill(0);let inward=0,near=0,span=[Infinity,-Infinity,Infinity,-Infinity];
  for(const f of p.flowers){const [x,y,z]=f.node,a=((Math.atan2(z,x)-p.site.angle)%TAU+TAU)%TAU;sectors[Math.floor(((a+Math.PI/8)%TAU)/(Math.PI/4))]++;if(x*Math.cos(p.site.angle)+z*Math.sin(p.site.angle)<0)inward++;if(Math.hypot(x,z)>.45&&plantingClearance(p.site,x,y,z)>.1)near++;span=[Math.min(span[0],x),Math.max(span[1],x),Math.min(span[2],z),Math.max(span[3],z)];}
  return {id:p.site.id,primaries:p.branches.filter(b=>b.parent===0&&b.r0>b.r1).length,flowers:p.flowers.length,sectors,inwardShare:inward/p.flowers.length,span:[span[1]-span[0],span[3]-span[2]]};
}
test('five living scaffold directions and flowers occupy all eight azimuth sectors, including pavilion-facing half',()=>{
  for(const p of plans){const s=crownStats(p);console.log(JSON.stringify(s));assert.equal(s.primaries,5);assert.ok(s.sectors.every(n=>n>=s.flowers*.04));assert.ok(s.inwardShare>.24&&s.inwardShare<.65);assert.ok(Math.min(...s.span)/Math.max(...s.span)>.60);}
});
test('finite roof envelope permits the low crown below the eave, but blocks the same horizontal point at roof height',()=>{
  for(const a of [Math.PI/6,5*Math.PI/6,7*Math.PI/6,11*Math.PI/6]){const x=3.8*Math.cos(a),z=3.8*Math.sin(a);assert.ok(pavilionClearance(x,2.5,z)>.5);assert.ok(pavilionClearance(x,4.8,z)<0);assert.ok(pavilionClearance(x,.45,z)<0);}
  assert.ok(pavilionClearance(0,2.5,0)<0);assert.ok(pavilionClearance(0,1,4.4)<0);
});
