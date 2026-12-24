import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {coatPixels,coatFor,koiChoices,koiName} from '../src/koi-coats.js';
import {createFishSchool} from '../src/fish-school.js';
import {deformFishPoint,fishShape} from '../src/fish-shape-v36.js';
import {FISH_STRIDE,FishSimulation} from '../src/fish-simulation.js';
import {koiFrame,followYaw} from '../src/koi-camera.js';
import {frozenKoi} from '../src/koi-snapshot.js';
import {addSpandrels} from '../src/eave-joinery.js';
import {lotusShelf} from '../src/lotus-shelf.js';
import {createBedGrid} from '../src/pond-bed.js';
import {viewOffset} from '../src/view-destinations-v31.js';
import {springWalk} from '../src/spring-walk.js';

test('distinct bicolour, tricolour, crown, metallic and netted coats are shared by both school sizes',()=>{
  const map=coatPixels();
  assert.equal(map.length,4*1024*1024);
  assert.equal(new Set(koiChoices.map(koiName)).size,8);
  for(const n of [96,120]){
    const ids=Array.from({length:n},(_,i)=>coatFor(i));
    assert.equal(new Set(ids).size,16);assert.ok(koiChoices.every(id=>id<n));
  }
  function read(id,x,y){
    const p=((Math.floor(id/4)*256+y)*1024+(id%4)*256+x)*4;
    return Array.from(map.subarray(p,p+3));
  }
  const crown=read(4,216,128),white=read(4,90,128);
  assert.ok(crown[0]>230&&crown[1]<100&&white[1]>210);
  for(const id of [1,2,8,10]){
    let white=0,black=0,red=0;
    for(let x=4;x<252;x+=4)for(let y=78;y<179;y+=4){
      const [r,g,b]=read(id,x,y);
      if(r<60&&g<60&&b<60)black++;
      if(r>195&&g>185)white++;
      if(r>195&&g<105)red++;
    }
    assert.ok(black>85&&white>85&&red>85);
  }
});

test('wrap from one tail beat to the next is continuous, and the tail travels further than the head',()=>{
  const shape=fishShape(),a=[],b=[];
  for(let i=0;i<shape.part.length;i++){
    const p=shape.position.subarray(3*i,3*i+3),w=shape.uv[2*i+1];
    deformFishPoint(...p,shape.part[i],0,.43,.38,a,w);
    deformFishPoint(...p,shape.part[i],2*Math.PI,.43,.38,b,w);
    assert.ok(Math.hypot(...a.map((v,k)=>v-b[k]))<1e-7);
  }
  const span=x=>{
    const points=Array.from({length:40},(_,i)=>deformFishPoint(x,0,0,0,i*Math.PI/20,.47,.1,[])[2]);
    return Math.max(...points)-Math.min(...points);
  };
  assert.ok(span(-.59)>.23&&span(.51)<.012);
});
test('web export captures the currently displayed interpolated school and keeps the per-fish orientation',()=>{
  const school=createFishSchool({workerEnabled:false,count:48}),camera=new T.PerspectiveCamera();
  camera.position.set(6,1,7);
  for(let tick=0;tick<46;tick++)school.update(.019,camera);
  const records=school.snapshot(),pose=school.follow(43),old=Array.from(records.slice(0,12));
  for(const [k,entry] of ['x','y','z','yaw'].entries())assert.ok(Math.abs(pose[entry]-records[43*FISH_STRIDE+k])<.000001);
  const frozen=frozenKoi(records);
  assert.equal(frozen.userData.fishCount,48);assert.equal(frozen.children.length,3);
  assert.equal(frozen.children[0].material.map.image.width,1024);
  const pos=frozen.children[0].geometry.attributes.position;
  assert.ok(pos.array.every(Number.isFinite));
  assert.ok(Math.hypot(pos.getX(0)-records[0],pos.getY(0)-records[1],pos.getZ(0)-records[2])<.50);
  school.update(.03,camera);assert.deepEqual(Array.from(records.slice(0,12)),old);
  school.dispose();
});
test('tracking is continuous at yaw wrap, and the first shot fits all eight subjects on phone and desktop',()=>{
  assert.ok(Math.abs(followYaw(Math.PI-.01,-Math.PI+.01,.1)-Math.PI)<.01);
  const state=new FishSimulation({count:96});
  const f=fishShape(),v=new T.Vector3(),d=[];
  for(const id of koiChoices)for(const [w,h] of [[320,844],[390,844],[768,1024],[1080,1080],[1366,768],[1600,1000]]){
    const yaw=state.yaw[id],size=state.size[id];
    const base=new T.Vector3(state.x[id],state.y[id],state.z[id]);
    const pose=koiFrame({...base,yaw,size},w/h);
    const c=new T.PerspectiveCamera(39,w/h,.1,800);
    c.position.fromArray(pose.position);c.lookAt(...pose.target);c.updateMatrixWorld();c.setViewOffset(...viewOffset('koi',w,h,w<760));
    for(let i=0;i<f.part.length;i++){
      deformFishPoint(...f.position.subarray(i*3,i*3+3),f.part[i],state.phase[id],state.cruise[id],0,d,f.uv[2*i+1]);
      v.fromArray(d);v.z*=state.width[id];v.y*=state.height[id];
      v.multiplyScalar(size).applyAxisAngle(T.Object3D.DEFAULT_UP,-yaw).add(base).project(c);
      assert.ok(Math.abs(v.x)<.999&&Math.abs(v.y)<.81,JSON.stringify({id,w,h,v}));
    }
  }
  assert.equal(springWalk[4][0],'koi');
});
test('tracked koi never pull the camera below water or whip around at an angle wrap',()=>{
  const state=new FishSimulation({count:96}),headings=state.yaw.slice();
  for(let i=0;i<3600;i++){
    state.step();
    for(const id of koiChoices){
      const yaw=followYaw(headings[id],state.yaw[id],1/60);
      assert.ok(Math.abs(headings[id]-yaw)<.025);
      headings[id]=yaw;
      const shot=koiFrame({x:state.x[id],y:state.y[id],z:state.z[id],size:state.size[id],yaw},i%2?1.6:.46);
      assert.ok(shot.position[1]>.28999);
    }
  }
});
test('five mirrored hanging screens keep a clear lantern opening, four seats and a free sign bay',()=>{
  const root=new T.Group(),corners=Array.from({length:6},(_,j)=>new T.Vector3(3.14*Math.cos(j*Math.PI/3),0,3.14*Math.sin(j*Math.PI/3)));
  const mats={wood:new T.MeshStandardMaterial(),darkWood:new T.MeshStandardMaterial(),brass:new T.MeshStandardMaterial()};
  const stats=addSpandrels({mesh(g,m,c){const x=new T.Mesh(g,m);x.position.copy(c);root.add(x);return x;},mats,corners});
  assert.equal(stats.panels,10);assert.equal(stats.bays,5);assert.ok(stats.openings.every(x=>x>.76));
  assert.equal(root.children.filter(x=>x.name==='悬灯·出挑榫座').length,4);
  for(const item of root.children)assert.ok(new T.Box3().setFromObject(item).min.y>3.61);
  for(const item of root.children.filter(x=>x.name==='挂落·小木作'))assert.ok(item.position.z<2.70);
});
test('shelf texture follows the sloping sediment and supports groups of real stones',()=>{
  const shelf=lotusShelf(createBedGrid());
  assert.ok(shelf.stones>=120);
  const {position:p,uv}=shelf.geometry.attributes;
  for(let i=67;i<67*27;i++){
    const dy=Math.abs(p.getY(i)-p.getY(i-67));
    assert.ok(dy<.60);
    if(dy>.29&&p.getY(i)>p.getY(i-67))assert.ok(uv.getY(i)-uv.getY(i-67)>.68);
  }
});
