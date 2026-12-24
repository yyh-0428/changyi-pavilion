import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createRoofLOD, fullRoofGeometry, distantOrgan } from '../src/projection-detail.js';
import { mirrorDetail, waterRows, limitWaterTarget } from '../src/water-work.js';
import { shadowMovement } from '../src/shadow-fit-v25.js';
import { createFishSchool } from '../src/fish-school.js';
import { roofTileSectors } from '../src/roof-geometry.js';
import { letterGeometry, NOTE, CUP_PROFILE } from '../src/tea-craft.js';
import { bankSedges } from '../src/bank-sedges.js';
import { viewDestination,viewOffset } from '../src/view-destinations-v31.js';
import { projectDirection,SUN_DIRECTION } from '../src/scenic-composition.js';
import { keepsakeRatio } from '../src/keepsake.js';
import { lanternAir } from '../src/lantern-air.js';
import { partitionWaterPasses, RENDER_LAYERS } from '../src/render-pipeline.js';
import { captureScene } from '../src/export-scene.js';

test('all downward view rays fit inside both water scissors, including roll and lens shift',()=>{
  const cam=new THREE.PerspectiveCamera(39,1.5,.1,800);
  const v=new THREE.Vector3(),h=512;
  for(const tilt of [-1.25,-.45,-.14,0,.31])for(const roll of [-.27,0,.17]){
    cam.rotation.set(tilt,1.1,roll,'YXZ');cam.updateMatrixWorld();
    cam.setViewOffset(990,660,-135,47,990,660);
    for(const shift of [.025,.042]){
      const rows=waterRows(cam,h,shift);
      assert.ok(rows>0 && rows<=h);
      for(let i=0;i<=26;i++)for(let j=0;j<=100;j++){
        v.set(i/13-1,j/50-1,.5).unproject(cam);
        if(v.y<0)assert.ok(Math.min(h,(j/100+shift)*h+3)<=rows);
      }
    }
  }
  const t=new THREE.WebGLRenderTarget(1024,h);
  cam.rotation.set(0,0,0);cam.clearViewOffset();cam.updateMatrixWorld();
  assert.ok(limitWaterTarget(t,cam,.042)<.56 && t.scissorTest);
  cam.rotation.x=-1;cam.updateMatrixWorld();
  assert.equal(limitWaterTarget(t,cam,.042),1);assert.equal(t.scissorTest,false);
  t.dispose();
});

test('mirror restores geometry, hidden groups and instance counts after an interrupted nested draw',()=>{
  const mesh={geometry:'detailed'},grass={count:101},twigs={visible:false};
  const run=mirrorDetail([{mesh,simple:'folded'}],[{mesh:grass}],twigs);
  assert.throws(()=>run(()=>{
    assert.equal(mesh.geometry,'folded');assert.ok(grass.count<101);
    assert.equal(twigs.visible,false);throw Error('interrupted');
  }),/interrupted/);
  assert.equal(mesh.geometry,'detailed');assert.equal(grass.count,101);assert.equal(twigs.visible,false);
});

test('both kinds of roof tile share vertex storage, keep the eave, restore closed shells for export',()=>{
  const spec={inner:.34,outer:4.6,rows:4,lanes:6,base:4.48,height:1.9};
  const colors=Array.from({length:24},()=>new THREE.Color(.51,.52,.59));
  for(const pan of [false,true]){
    const mat=new THREE.MeshStandardMaterial({name:pan?'tile':'tileLight'});
    const mesh=roofTileSectors(spec,pan,colors,colors,mat),root=new THREE.Group();
    root.add(mesh);root.userData.detailCounts={};
    const high=mesh.geometry,lod=createRoofLOD(root),cam=new THREE.PerspectiveCamera(39);
    cam.position.set(35,5,41);assert.equal(lod.update(cam,720),true);
    const simple=mesh.geometry;
    assert.equal(simple.attributes.position,high.attributes.position);
    assert.ok(simple.index.count<high.index.count*.70);
    const course=high.index.count/spec.rows;
    assert.deepEqual(simple.index.array.slice(-course),high.index.array.slice(-course));
    assert.equal(fullRoofGeometry(mesh),high);
    const doc=captureScene(root,{includeContext:false});
    assert.equal(doc.children[0].children[0].geometry.index.count,high.index.count);
    assert.equal(mesh.geometry,simple);
    cam.position.set(3.5,5.3,0);assert.equal(lod.update(cam,720),true);assert.equal(mesh.geometry,high);
  }
});

test('tiny flower, bud, leaf and shore meshes have no collapsed faces or invalid normals',()=>{
  for(const g of [...Array.from({length:7},(_,i)=>distantOrgan(i)),bankSedges()]){
    const {position,normal}=g.attributes,a=new THREE.Vector3(),b=a.clone(),c=a.clone();
    for(let i=0;i<normal.count;i++)assert.ok(Math.abs(a.fromBufferAttribute(normal,i).length()-1)<1e-5);
    const ix=g.index.array;
    for(let i=0;i<ix.length;i+=3){
      a.fromBufferAttribute(position,ix[i]);b.fromBufferAttribute(position,ix[i+1]);c.fromBufferAttribute(position,ix[i+2]);
      assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-18);
    }
  }
});

test('fish outside the view use no instance slots but preserve wakes and reappear on return',()=>{
  const fish=createFishSchool({workerEnabled:false,count:32}),c=new THREE.PerspectiveCamera(39,1.6,.1,800);
  try{
    c.position.set(0,30,0);c.lookAt(0,80,1);c.updateMatrixWorld();
    const wake=fish.renderPose(c).slice();
    assert.equal(fish.stats().near+fish.stats().far,32);
    assert.deepEqual(fish.renderPose(c,{cull:true}),wake);
    assert.equal(fish.stats().culled,32);assert.equal(fish.stats().drawCalls,0);
    c.position.set(0,110,0);c.lookAt(0,0,.01);c.updateMatrixWorld();fish.renderPose(c,{cull:true});
    assert.equal(fish.stats().culled,0);assert.equal(fish.stats().far,32);
  }finally{fish.dispose();}
});

test('shadow movement accumulates relative to rendered boat and lamp poses and responds to texel size',()=>{
  const sun=new THREE.DirectionalLight(),boat=new THREE.Group(),lamp=new THREE.Vector3();
  const state=shadowMovement(sun,boat,[lamp]);
  sun.shadow.mapSize.set(1000,1000);state.snapshot();
  boat.position.y+=.002;assert.equal(state.visible(),false);
  boat.position.y+=.003;assert.equal(state.visible(),true);
  state.snapshot();boat.rotation.z=.001;assert.equal(state.visible(),true);
  state.snapshot();lamp.x=.0015;assert.equal(state.visible(),false);
  sun.shadow.mapSize.set(2000,2000);assert.equal(state.visible(),true);
});

test('letter clears tabletop and cup has a raised lip with a recessed bowl',()=>{
  const letter=letterGeometry();letter.computeBoundingBox();
  assert.ok(letter.boundingBox.min.y+NOTE.y>1.435);
  assert.ok(letter.boundingBox.max.y>.004 && letter.boundingBox.max.y<.006);
  assert.ok(Math.hypot(NOTE.x+.65,NOTE.z+.70)+Math.hypot(NOTE.width,NOTE.height)*.5<.646);
  assert.ok(CUP_PROFILE.at(-1)[1]>.01 && CUP_PROFILE.at(-1)[1]<.03);
  assert.ok(Math.max(...CUP_PROFILE.map(p=>p[1]))>.088);
});

test('even in portrait both the note and the sun stay in frame',()=>{
  for(const [w,h] of [[360,800],[390,844],[430,932],[768,1024],[1280,800],[1920,1080]]){
    const mobile=w<=760,aspect=w/h;
    const view=viewDestination('tea','sunset',aspect,mobile);
    const cam=new THREE.PerspectiveCamera(39,aspect,.1,800);
    cam.position.fromArray(view.position);cam.lookAt(...view.target);
    cam.setViewOffset(...viewOffset('tea',w,h,mobile));cam.updateMatrixWorld();
    const note=letterGeometry().rotateY(NOTE.angle).translate(NOTE.x,NOTE.y,NOTE.z);
    const p=note.attributes.position;
    for(let i=0;i<p.count;i++){
      const pt=new THREE.Vector3().fromBufferAttribute(p,i).project(cam);
      assert.ok(Math.abs(pt.x)<.99 && Math.abs(pt.y)<.8,JSON.stringify([w,h,pt]));
    }
    {
      const {position,target}=viewDestination('overview','sunset',aspect,mobile);
      const [x,y]=projectDirection(SUN_DIRECTION,position,target,aspect,mobile||aspect<.90);
      assert.ok(Math.abs(x)<.96 && Math.abs(y)<.96);
    }
  }
});

test('one instanced glow follows moving lights and stays out of underwater rendering',()=>{
  const lamps=[new THREE.Vector3(1,2,3),new THREE.Vector3(4,5,6)],air=lanternAir(lamps);
  assert.equal(air.mesh.geometry.instanceCount,2);assert.equal(air.mesh.layers.mask,1<<RENDER_LAYERS.aboveWater);
  assert.ok(air.mesh.material.depthTest && !air.mesh.material.depthWrite);
  lamps[1].y+=.25;air.sync();assert.equal(air.mesh.geometry.attributes.source.getY(1),5.25);
});

test('portrait keepsake boosts the capture without lowering live quality or exceeding its separate budget',()=>{
  for(const [w,h,dpr] of [[390,844,1],[430,930,1.2],[1920,1080,1.3],[1280,720,1],[844,390,1]]){
    const r=keepsakeRatio(w,h,dpr);
    assert.ok(r>=dpr);if(r>dpr)assert.ok(w*h*r*r<=1500001);
    if(w<400)assert.ok(r>2);
  }
});

test('dynamic water layers accumulate all vertical sweeps, unknown motion always remains shared',()=>{
  const pivot=new THREE.Group(),tie=new THREE.Group(),mesh=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.2));
  pivot.add(tie);tie.add(mesh);pivot.position.y=.2;
  pivot.userData.dynamic=true;tie.userData.dynamic=true;
  const layer=()=>{mesh.layers.set(0);return partitionWaterPasses([pivot]).records[0].layer;};
  assert.equal(layer(),RENDER_LAYERS.shared);
  pivot.userData.verticalSweep=.1;tie.userData.verticalSweep=.05;
  assert.equal(layer(),RENDER_LAYERS.aboveWater);
  tie.userData.verticalSweep=.14;
  assert.equal(layer(),RENDER_LAYERS.shared);
});
