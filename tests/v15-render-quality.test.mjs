import test from 'node:test';
import assert from 'node:assert/strict';
import {QUALITY,pixelRatio,targetSize,createPassCache,createQualityGovernor,grassFraction} from '../src/render-quality.js';
import {createGrassLOD} from '../src/grass-lod.js';

test('all profiles honor screen pixel limits and independent water buffer budgets',()=>{
  for(const profile of Object.values(QUALITY))for(const [w,h,dpr] of [[1440,900,2],[390,844,3],[3840,2160,1],[1,1,1]]){
    const ratio=pixelRatio(w,h,dpr,profile);assert.ok(ratio>0&&ratio<=dpr&&ratio<=profile.dpr);
    assert.ok(w*h*ratio*ratio<=profile.pixels+.00001);
    for(const factor of [profile.reflection,profile.refraction]){
      const [rw,rh]=targetSize(w,h,ratio,factor,profile.waterMax);
      assert.ok(rw>=1&&rh>=1&&Math.max(rw,rh)<=profile.waterMax);
      assert.ok(rw<=Math.ceil(w*ratio)&&rh<=Math.ceil(h*ratio));
    }
  }
});
test('camera movement, projection changes, theme/resize invalidation and stationary updates never reuse stale camera transforms',()=>{
  const cache=createPassCache(),key=[0,1,2,3,4];assert.ok(cache.shouldRender(key,0,12));cache.commit(key,0);
  assert.equal(cache.shouldRender(key,.02,12),false);assert.equal(cache.shouldRender(key,.1,12),true);
  assert.equal(cache.shouldRender([0,1,2,3,4.0001],.02,12),true);assert.equal(cache.shouldRender([0,1,2,3,4,5],.02,12),true);
  assert.equal(cache.shouldRender(key,999,0),false);cache.invalidate();assert.ok(cache.shouldRender(key,0,12));
});
test('governor reacts to sustained frame time pressure, not a single hitch, and recovers slowly',()=>{
  const g=createQualityGovernor('balanced');for(let i=0;i<200;i++)g.sample(16.6);assert.equal(g.sample(150),null);assert.equal(g.level,'balanced');
  for(let i=0;i<160;i++)g.sample(45);assert.equal(g.level,'low');
  for(let i=0;i<200;i++)g.sample(16);assert.equal(g.level,'low');
  for(let i=0;i<1500;i++)g.sample(16);assert.equal(g.level,'balanced');
  const verySlow=createQualityGovernor('balanced');for(let i=0;i<12;i++)verySlow.sample(850);assert.equal(verySlow.level,'low');
});
test('grass selection is distance dependent with hysteresis and retains full near detail',()=>{
  const p=QUALITY.balanced;assert.equal(grassFraction(5,p),1);assert.equal(grassFraction(25,p),.5);assert.equal(grassFraction(70,p),.25);
  assert.equal(grassFraction(16,p,1),1);assert.equal(grassFraction(16,p,.5),.5);
});
test('grass runtime permutation retains color/matrix pairs and export restores all instances even on errors',()=>{
  const count=20, attr=(n,fn)=>({itemSize:n,array:Float32Array.from({length:count*n},(_,i)=>fn(Math.floor(i/n),i%n))});
  const mesh={isInstancedMesh:true,name:'草坪·1,2',count,instanceMatrix:attr(16,(i,j)=>i*100+j),instanceColor:attr(3,(i,j)=>i*10+j),boundingSphere:{center:{clone:()=>({applyMatrix4(){return this;}})}}};
  const lod=createGrassLOD({traverse:fn=>fn(mesh)});
  const ids=new Set();for(let i=0;i<count;i++){const id=mesh.instanceMatrix.array[i*16]/100;ids.add(id);assert.equal(mesh.instanceColor.array[i*3],id*10);}
  assert.equal(ids.size,count);lod.update({position:{distanceTo:()=>100}},QUALITY.low);assert.equal(mesh.count,5);
  assert.equal(lod.fullDetail(()=>mesh.count),count);assert.equal(mesh.count,5);
  assert.throws(()=>lod.fullDetail(()=>{throw Error('test');}),/test/);assert.equal(mesh.count,5);
  lod.update({position:{distanceTo:()=>0}},QUALITY.low);assert.equal(mesh.count,count);
});
