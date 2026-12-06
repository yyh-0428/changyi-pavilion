import test from 'node:test';
import assert from 'node:assert/strict';
import {PEACH_SITES,EAVE_PLANE,plantingClearance,createPeachPlan,plantCurve} from '../src/plant-layout.js';
import {FLOWER_DIAMETER,LEAF_LENGTHS} from '../src/plant-organ-v34.js';
import {WATER_LEVEL,LAKE_OPTICS,waterFresnel,waterPath,waterTransmission,surfaceWave} from '../src/water-optics.js';

const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const plans=PEACH_SITES.map(createPeachPlan);
test('the six-sided roof guard includes the projecting eave, not just its centreline',()=>{
  for(const s of PEACH_SITES.filter(s=>s.island)) {
    for(let k=0;k<6;k++){const a=k*Math.PI/3,x=4.823*Math.cos(a),z=4.823*Math.sin(a);assert.ok(x*Math.cos(s.angle)+z*Math.sin(s.angle)<EAVE_PLANE-.10);}
    assert.ok(plantingClearance(s,0,0,0)>s.rootRadius);
  }
});
test('all curve radii and ornament bounding spheres preserve the eave clearance',()=>{
  for(const plan of plans.filter(p=>p.site.island)){
    const {site}=plan;
    for(const b of plan.branches){const c=plantCurve(b.points),radius=Math.max(b.r0,b.r1)*1.32;
      for(let i=0;i<=b.segments*8;i++){const [x,y,z]=c.at(i/(b.segments*8));assert.ok(plantingClearance(site,x,y,z)>radius);}}
    for(const [items,flower] of [[plan.leaves,false],[plan.flowers,true]])for(const item of items){const [x,y,z]=item.node;const extent=flower?FLOWER_DIAMETER*.66:LEAF_LENGTHS[item.slot]*1.22+.004;assert.ok(plantingClearance(site,x,y,z)>extent*item.scale);}
  }
});
test('tree plans are deterministic, botanically sized, with no disconnected child branch',()=>{
  for(const plan of plans){assert.deepEqual(plan,createPeachPlan(plan.site));assert.ok(plan.branches.length>100);assert.ok(plan.leaves.length>500);assert.ok(plan.flowers.length>850);
    for(const b of plan.branches){assert.ok(b.r0>0&&b.r1>0);if(b.parent<0)continue;assert.ok(b.parent<b.id);
      const c=plantCurve(plan.branches[b.parent].points);let nearest=Infinity;
      for(let i=0;i<=400;i++){const p=c.at(i/400);nearest=Math.min(nearest,distance(p,b.points[0]),distance(p,b.points.at(-1)));}
      // Exposed roots join the trunk at their thick end. All shoots begin on
      // their parent's centreline; the roots may enter the trunk eccentrically.
      assert.ok(nearest<(b.id<7?.095:.01),`${plan.site.id} branch ${b.id} disconnected: ${nearest}`);
    }
    for(const leaf of plan.leaves){assert.ok(LEAF_LENGTHS[leaf.slot]*leaf.scale>=.007&&LEAF_LENGTHS[leaf.slot]*leaf.scale<=.15);assert.ok(Math.abs(Math.hypot(...leaf.axis)-1)<1e-8);}
    for(const flower of plan.flowers)assert.ok(flower.scale*FLOWER_DIAMETER>=.025&&flower.scale*FLOWER_DIAMETER<=.042);
  }
});
test('shore peach grows away from the arrival path and moon gate',()=>{
  const plan=plans.find(p=>!p.site.island);
  for(const b of plan.branches){const c=plantCurve(b.points);for(let i=0;i<=40;i++){const p=c.at(i/40);assert.ok(plan.site.x+p[0]+Math.max(b.r0,b.r1)*1.32<-.9);}}
});
test('dielectric water reflects 2% head-on and increasingly at grazing incidence',()=>{
  assert.ok(Math.abs(waterFresnel(1)-.02037)<.0001);assert.equal(waterFresnel(0),1);
  let last=0;for(let i=100;i>=0;i--){const f=waterFresnel(i/100);assert.ok(f>=last-1e-10&&f<=1);last=f;}
});
test('Snell optical path and Beer–Lambert attenuation remain finite and monotonic',()=>{
  for(const c of [0,.1,.5,1]){assert.equal(waterPath(0,c),0);const p=waterPath(2,c);assert.ok(p>=2&&p<=3.1);const t=waterTransmission(p);assert.ok(t[0]<t[1]&&t[1]<t[2]);assert.ok(t.every(v=>v>=0&&v<=1));assert.ok(waterTransmission(p+1).every((v,i)=>v<t[i]));}
  assert.equal(waterPath(100,0),LAKE_OPTICS.maxPath);
});
test('wave derivatives match the snapshot height and remain in the calm-pond range',()=>{
  for(const [x,z,t] of [[0,0,0],[2,4,8],[-19,4,12],[60,70,2]]){const w=surfaceWave(x,z,t),h=1e-5;assert.ok(Math.abs(w.height-WATER_LEVEL)<=.0220001);
    assert.ok(Math.abs(w.dx-(surfaceWave(x+h,z,t).height-surfaceWave(x-h,z,t).height)/(2*h))<1e-8);
    assert.ok(Math.abs(w.dz-(surfaceWave(x,z+h,t).height-surfaceWave(x,z-h,t).height)/(2*h))<1e-8);}
});
