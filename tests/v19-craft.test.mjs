import test from 'node:test';import assert from 'node:assert/strict';
import {archSection,planVault,vaultStone,lanternShell,lanternPoint,lanternRadius,lanternTransmission,LANTERN_THICKNESS} from '../src/craft-detail-v19.js';
import {sampleHabitat} from '../src/fish-habitat.js';
import {WATER_LEVEL} from '../src/water-optics.js';
import {causticFocus,causticGain} from '../src/caustics-v19.js';
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function checkMesh(g){const p=g.position,n=g.normal,ids=g.index??Array.from({length:p.length/3},(_,i)=>i),edges=new Map();let volume=0;
 const key=i=>p.slice(i*3,i*3+3).map(x=>Math.abs(x)<1e-7?'0.000000':x.toFixed(6)).join(',');
 for(let i=0;i<ids.length;i+=3){const is=ids.slice(i,i+3),[a,b,c]=is.map(i=>p.slice(i*3,i*3+3)),normal=cross(sub(b,a),sub(c,a));assert.ok(Math.hypot(...normal)>1e-10);assert.ok(dot(normal,n.slice(is[0]*3,is[0]*3+3))>0);volume+=dot(a,cross(b,c))/6;
  for(let j=0;j<3;j++){const a=key(is[j]),b=key(is[(j+1)%3]),k=[a,b].sort().join('|'),record=edges.get(k)??[0,0];record[0]++;record[1]+=a<b?1:-1;edges.set(k,record);}}
 for(const e of edges.values())assert.deepEqual(e,[2,0]);assert.ok(volume>0);return volume;}
test('97 closed staggered vault stones and 32 mortar backing segments fit original arch',()=>{const {stones,beds}=planVault();assert.equal(stones.length,97);assert.equal(beds.length,32);
 for(const s of [...stones,...beds]){assert.ok(s.x0>=-.685&&s.x1<=.685+1e-10&&s.t0>=0&&s.t1<=1);checkMesh(vaultStone(s.x0,s.x1,s.t0,s.t1,s));}
 for(const r of [0,1,2]){const row=stones.filter(s=>s.row===r);assert.equal(row[0].t0,0);assert.equal(row.at(-1).t1,1);for(let i=1;i<row.length;i++)assert.ok(row[i].t0>row[i-1].t1);}
});
test('central vault remains above water throughout sampled valid fish habitat; abutments remain outside habitat',()=>{const a=[];let min=Infinity,count=0;
 for(let i=0;i<=2000;i++){const [y,z]=archSection(i/2000,-.16);for(let j=0;j<=60;j++){const x=-.685+j*1.37/60;sampleHabitat(x,z,a);if(a[0]>=0){min=Math.min(min,y);count++;assert.ok(y>WATER_LEVEL+.04);}}}
 assert.ok(count>40000);for(const z of [5.05,11.45])for(let i=0;i<=30;i++)for(let j=0;j<=30;j++){sampleHabitat(-.535+i*1.07/30,z-.35+j*.7/30,a);assert.ok(a[0]<0);}
 console.log('valid habitat samples',count,'minimum clearance to water',min-WATER_LEVEL);
});
test('paper shell is manifold, has real thickness and smoothly attached collars/ribs',()=>{const g=lanternShell();checkMesh(g);assert.equal(g.index.length/3,4416);for(let i=0;i<=100;i++){const t=i/100,a=lanternPoint(t,.125),b=lanternPoint(t,.125,true);assert.ok(Math.abs(Math.hypot(...sub(a,b))-LANTERN_THICKNESS)<1e-10);assert.ok(lanternRadius(t)<=.214);}
 assert.equal(lanternRadius(0),.073);assert.ok(Math.abs(lanternRadius(1)-.073)<1e-10);
});
test('emission is periodic, bounded and brighter away from collar and rib',()=>{for(let j=0;j<=128;j++){const t=j/128;assert.ok(Math.abs(lanternTransmission(0,t)-lanternTransmission(1,t))<1e-10);for(let i=0;i<=128;i++){const a=lanternTransmission(i/128,t);assert.ok(a>=.12&&a<=1);}}
 assert.ok(lanternTransmission(.0625,.5)>lanternTransmission(0,.5));assert.ok(lanternTransmission(.0625,.5)>lanternTransmission(.0625,.02));});
test('caustics remain bounded, nearly energy neutral and fade with depth/shadow',()=>{assert.equal(causticGain(1,2,3,0,.42),1);assert.equal(causticGain(1,2,3,1,0),1);for(const depth of [.15,.5,1,2,4]){let total=0,count=0;for(let i=0;i<160;i++)for(let j=0;j<160;j++){const x=i*.061,z=j*.073,focus=causticFocus(x,z,1.6,depth),gain=causticGain(x,z,1.6,depth,.42);assert.ok(focus>=.66&&focus<=1.8);assert.ok(gain>.85&&gain<1.15);total+=gain;count++;}assert.ok(Math.abs(total/count-1)<.012);}
});

import {createPassCache} from '../src/render-quality.js';
test('reused camera key cannot mutate the previously committed pass state',()=>{const cache=createPassCache(),key=new Float64Array([1,2,3]);cache.commit(key,0);assert.equal(cache.shouldRender(key,.01,10),false);key[1]=4;assert.equal(cache.shouldRender(key,.01,10),true);cache.commit(key,.01);assert.equal(cache.shouldRender(key,.02,10),false);assert.equal(cache.shouldRender(key,.12,10),true);cache.invalidate();assert.equal(cache.shouldRender(key,.02,10),true);});
