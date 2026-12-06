import test from 'node:test';
import assert from 'node:assert/strict';
import {PEACH_SITES,createPeachPlan} from '../src/plant-layout.js';
import {peachFlowerMesh,peachLeafMesh,PETAL_COUNT,SEPAL_COUNT,STAMEN_COUNT,FLOWER_DIAMETER,LEAF_LENGTHS} from '../src/plant-organ-v34.js';
import {plantTierAt,selectPlantTiers,PLANT_DETAIL_BUDGET} from '../src/plant-lod-v33.js';
const plans=PEACH_SITES.map(createPeachPlan);
const flower=(detail,stage)=>peachFlowerMesh(detail,stage);
function points(mesh,part){return mesh.parts[part].flatMap(([a,b])=>[...new Set(mesh.index.slice(a,b))].map(i=>mesh.position.slice(i*3,i*3+3)));}
const spread=(pts,axis)=>Math.max(...pts.map(p=>p[axis]))-Math.min(...pts.map(p=>p[axis]));
test('peach blossom high-detail topology has five petals and sepals, 24 stamens and one pistil',()=>{
  const m=flower(true,0);assert.equal(m.parts.petal.length,PETAL_COUNT);assert.equal(m.parts.sepal.length,SEPAL_COUNT);assert.equal(m.parts.stamen.length,STAMEN_COUNT);assert.equal(m.parts.pistil.length,1);assert.equal(m.parts.ovary.length,1);assert.equal(m.parts.hypanthium.length,1);
  const p=points(m,'petal');assert.ok(spread(p,0)>.028&&spread(p,0)<.039);assert.ok(spread(p,2)>.028&&spread(p,2)<.039);
  for(let s=0;s<3;s++)for(const detail of [false,'medium',true]){const g=flower(detail,s);assert.equal(g.parts.petal.length,5);assert.equal(g.parts.sepal.length,5);assert.ok(g.position.every(Number.isFinite)&&g.normal.every(Number.isFinite));assert.ok(g.index.every(i=>i>=0&&i<g.position.length/3));}
});
test('closed flower buds differ in shape and do not expose stamens; expanded petals have a wider span',()=>{
  const shapes=[0,1,2].map(s=>flower(true,s));const widths=shapes.map(m=>spread(points(m,'petal'),0));assert.ok(widths[0]>widths[1]&&widths[1]>widths[2]);assert.ok(!shapes[2].parts.stamen&&!shapes[2].parts.pistil);
  const bud=peachLeafMesh(3,true);assert.ok(bud.parts['closed-leaf-bud']&&!bud.parts.blade);
  for(let i=0;i<3;i++){const m=peachLeafMesh(i,true),p=points(m,'blade');assert.ok(m.parts.petiole&&m.parts['bud-scales']);assert.ok(Math.abs(spread(p,1)-LEAF_LENGTHS[i])<1e-6);assert.ok(spread(p,0)/spread(p,1)>.18&&spread(p,0)/spread(p,1)<.32);}
});
test('all floral organs occupy one-year shoots, never a terminal bud; paired buds flank the vegetative axis',()=>{
  for(const p of plans){const groups=new Map();for(const f of p.flowers){assert.equal(p.branches[f.branch].age,1);const n=p.nodes[f.nodeId];assert.equal(n.branch,f.branch);assert.equal(n.ring,f.ring);assert.equal(n.terminal,false);assert.ok(Math.abs(Math.abs(f.angle-n.az)-1.06)<1e-9);assert.ok(f.scale*FLOWER_DIAMETER<.041);if(!groups.has(f.nodeId))groups.set(f.nodeId,[]);groups.get(f.nodeId).push(f);}
    for(const [i,g] of groups){assert.ok(g.length>=1&&g.length<=2);if(g.length===2)assert.ok((g[0].angle-p.nodes[i].az)*(g[1].angle-p.nodes[i].az)<0);}
    const veg=new Map(p.leaves.map(l=>[l.nodeId,l]));assert.ok(p.nodes.filter(n=>n.terminal).every(n=>veg.has(n.id)&&veg.get(n.id).slot<3));
    assert.ok(p.leaves.filter(l=>l.slot===3).length>p.leaves.filter(l=>l.slot<3).length);assert.ok(p.flowers.filter(f=>f.slot===0).length>p.flowers.length*.65);
  }
});
test('LOD has hysteresis and extra triangle budget is never exceeded for any tested distance',()=>{
  const records=Array.from({length:48},(_,id)=>({id,priority:(id*31%47)/47,costs:[0,10000+(id%8)*6000,65000+(id%9)*37000],wanted:2}));
  for(const d of [.2,.6,1,2,3,4,7,12,30,80]){const wanted=plantTierAt(d,1440,50,.035);const r=selectPlantTiers(records.map(x=>({...x,wanted})));assert.ok(r.used<=PLANT_DETAIL_BUDGET);assert.equal(r.used,records.reduce((s,x)=>s+x.costs[r.result.get(x.id)],0));assert.ok([...r.result.values()].every(x=>x<=wanted));}
  const d=.035*1000/(2*Math.tan(25*Math.PI/180)*10);assert.equal(plantTierAt(d,1000,50,.035,0),0);assert.equal(plantTierAt(d,1000,50,.035,1),1);
});
console.log('V34 botanical audit:',JSON.stringify(plans.map(p=>({tree:p.site.id,branches:p.branches.length,nodes:p.nodes.length,expandedLeaves:p.leaves.filter(o=>o.slot<3).length,leafBuds:p.leaves.filter(o=>o.slot===3).length,flowers:p.flowers.filter(o=>o.slot<2).length,flowerBuds:p.flowers.filter(o=>o.slot===2).length,stages:[0,1,2].map(s=>p.flowers.filter(o=>o.slot===s).length),height:Math.max(...p.branches.flatMap(b=>b.points.map(q=>q[1]+b.r0))),avoidedContacts:p.avoidedContacts}))), 'triangle templates:',JSON.stringify({flowers:[0,1,2].map(s=>[false,'medium',true].map(t=>flower(t,s).index.length/3)),leaves:[0,1,2,3].map(s=>[false,true].map(t=>peachLeafMesh(s,t).index.length/3))}));
