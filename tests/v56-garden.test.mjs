import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {adaptiveMobile} from '../src/light-work.js';
import {lakeVisibility} from '../src/lake-visibility.js';
import {koiShade} from '../src/koi-shadow.js';
import {gardenCells} from '../src/garden-lod.js';
import {buildWalk} from '../src/paved-walk.js';
import {gateCarving} from '../src/threshold.js';
import {fromGate} from '../src/court-layout.js';
import {RENDER_LAYERS} from '../src/render-pipeline.js';

test('water query never waits on a pending result and never carries an occlusion across a zoom or theme',()=>{
 let ready=false,passes=false,queries=0,reads=0,deleted=0;
 const gl={ANY_SAMPLES_PASSED:1,QUERY_RESULT_AVAILABLE:2,QUERY_RESULT:3,createQuery:()=>({id:++queries}),beginQuery(){},endQuery(){},deleteQuery(){deleted++},
  getQueryParameter(q,k){if(k===2)return ready;assert.ok(ready);reads++;return passes;}};
 const v=lakeVisibility(gl),key=Float64Array.of(1,2,3);
 const draw=()=>{const result=v.hidden(key);v.begin();v.end();return result;};
 assert.equal(draw(),false);assert.equal(draw(),false);assert.equal(queries,1);assert.equal(reads,0);
 ready=true;assert.equal(draw(),false);assert.equal(draw(),true);
 key[0]+=.02;assert.equal(draw(),false);assert.equal(draw(),false);assert.equal(draw(),true);
 passes=true;assert.equal(draw(),false);v.invalidate();assert.equal(draw(),false);
 v.dispose();assert.equal(queries,deleted);assert.equal(lakeVisibility().hidden(key),false);
});
test('water datum and mirror projection stay inside the guard band at the lowest supported eye height',()=>{
 for(const h of [.07,.125,2.7,12,45])for(const dy of [-.31,.04,.25])for(const shift of [-.264,-.123,.071]){
  const eye=new T.Vector3(3,h,5),c=new T.PerspectiveCamera(39,1.6,.1,800);
  c.position.copy(eye);c.lookAt(0,h+dy*5,0);c.setViewOffset(1600,1000,-104,1000*shift,1600,1000);c.updateMatrixWorld();
  const mirror=c.clone();mirror.position.y=-.30-h;mirror.up.set(0,-1,0);mirror.lookAt(0,-.30-h-dy*5,0);
  const e=mirror.projectionMatrix.elements;e[8]*=-1;for(const i of [0,5,8,9])e[i]*=.91;mirror.updateMatrixWorld();
  for(const x of [-1,-.3,.5,1])for(const y of [-1,-.81,-.42,0,.5]){
   const ray=new T.Vector3(x,y,.5).unproject(c).sub(eye).normalize();if(ray.y>=0)continue;
   for(const d of [-.022,0,.022]){
    const point=eye.clone().addScaledVector(ray,(-.15+d-h)/ray.y);
    const lookup=point.sub(eye).multiplyScalar((-.15-h)/(-.15+d-h)).add(eye).project(mirror);
    assert.ok(Math.abs(lookup.x+.91*x)<1e-6&&Math.abs(lookup.y-.91*y)<1e-6);
    assert.ok(Math.abs(lookup.y)*.5+.042<.5);
   }
  }
 }
});
test('the shadow map follows a fish and resets on the frame it leaves',()=>{
 const s=koiShade(256),p=new Float32Array([4,-.75,2,.3,.4,.8]),sun=new T.Vector3(-.68,.53,.33).normalize();
 s.update(p,sun);const a=s.tex.image.data.slice();
 assert.ok(a.some(x=>x>120));p[0]+=1.66;s.update(p,sun);
 assert.notDeepEqual(a,s.tex.image.data);s.update([],sun);
 assert.ok(s.tex.image.data.every(x=>x===0));s.tex.dispose();
});
test('phone render budget reacts to sustained load and recovers gradually',()=>{
 const b=adaptiveMobile();b.sample(90);b.sample(1800);assert.equal(b.scale,1);
 for(let i=0;i<150;i++)b.sample(52);assert.equal(b.scale,.64);
 for(let i=0;i<250;i++)b.sample(17);assert.equal(b.scale,.64);
 for(let i=0;i<1100;i++)b.sample(17);assert.equal(b.scale,1);
});
test('live planting cells cull separately, keep their original colours and restore full source even on export failure',()=>{
 const a=new T.Group(),b=new T.Group();
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),3);
 mesh.name='竹庭·林叶';b.add(mesh);
 for(let i=0;i<3;i++){mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(i*10,1,2));mesh.setColorAt(i,new T.Color(.32,i*.27,.54));}
 const c=gardenCells(a,b);assert.equal(c.stats().cells,3);
 assert.ok(a.children.every(m=>m.layers.isEnabled(RENDER_LAYERS.aboveWater)&&m.count===1));
 assert.throws(()=>c.fullDetail(()=>{assert.equal(b.children[0],mesh);assert.equal(a.children.length,0);throw Error('abort');}),/abort/);
 assert.equal(a.children.length,3);assert.equal(b.children.length,0);c.dispose();
});
test('the new portal relief stays clear across the aperture and the paving follows the subbase',()=>{
 const root=new T.Group(),info=gateCarving(root,{});
 assert.equal(info.drips,76);root.updateMatrixWorld(true);
 for(const x of [-.84,0,.84]){
  const [u,z]=fromGate(x,1),[v,w]=fromGate(x,-1);
  const ray=new T.Raycaster(new T.Vector3(u,1.24,z),new T.Vector3(v-u,0,w-z).normalize(),0,2);
  assert.equal(ray.intersectObject(root,true).length,0);
 }
 const line=new T.CatmullRomCurve3([new T.Vector3(0,.015,11.505),new T.Vector3(0,.023,13),new T.Vector3(1,.03,15)]);
 const result=buildWalk(root,line,0,{});
 assert.ok(result.flowers>8&&result.pebbles>300&&result.flags>12);
 root.traverse(m=>{
  if(!m.isMesh)return;
  const p=m.geometry.attributes.position;
  assert.ok(p.array.every(Number.isFinite)&&m.geometry.index.array.every(i=>i<p.count));
 });
});
