import test from 'node:test';
import assert from 'node:assert/strict';
import { compactLandscapeIndices } from '../src/distant-landscape.js';
import { QUALITY, grassFraction, createPassCache } from '../src/render-quality.js';

test('local landscape index compaction is lossless and reserves the restart sentinel',()=>{
  for(const length of [3,65535,65536]){
    const source=Uint32Array.from({length:length+3},(_,i)=>(i%length)*7+80000);
    const result=compactLandscapeIndices(source);
    assert.equal(result.index.BYTES_PER_ELEMENT,length<=65535?2:4);
    assert.equal(result.ids.length,length);
    for(let i=0;i<source.length;i++)assert.equal(result.ids[result.index[i]],source[i]);
  }
});
test('grass far hysteresis uses the previous far tier consistently',()=>{
  for(const p of Object.values(QUALITY)){
    assert.equal(grassFraction(p.grassFar+1,p,1),.5);
    assert.equal(grassFraction(p.grassFar+1,p,.5),.5);
    assert.equal(grassFraction(p.grassFar+1,p,.25),.25);
    assert.equal(grassFraction(p.grassFar-4,p,.25),.5);
  }
});
test('zero-cadence cache ignores elapsed time, not camera motion or invalidation',()=>{
  const c=createPassCache(),key=[1,2,3];c.commit(key,0);
  assert.equal(c.shouldRender(key,1000,0),false);
  assert.equal(c.shouldRender([1,2,3.001],1000,0),true);
  assert.equal(c.shouldRender(key,1,8),true);c.invalidate();assert.equal(c.shouldRender(key,1,0),true);
});
