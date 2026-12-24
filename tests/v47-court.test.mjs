import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {wings,fromGate,atLanding,willow,lampSites} from '../src/court-layout.js';
import {POT_SITES} from '../src/garden-planting-v33.js';
import {steps} from '../src/garden-sites.js';
import {addCourtScreens,screenFret} from '../src/court-screen.js';
import {roadBed} from '../src/court-stone.js';
import {sculptCourt} from '../src/garden-relief.js';
import {shoreExposure} from '../src/architectural-lighting.js';
import {packTint,tintScale} from '../src/packing-v47.js';
import {createTwigLOD,recordBlades,fullTwigGeometry} from '../src/twig-lod.js';
import {mirrorDetail} from '../src/water-work.js';
const v=(...x)=>new THREE.Vector3(...x);
function closed(g){
  const balance=new Map(),idx=g.index.array;
  for(let j=0;j<idx.length;j+=3)for(let k=0;k<3;k++){
    const a=idx[j+k],b=idx[j+(k+1)%3],pair=[Math.min(a,b),Math.max(a,b)].join(',');
    const edges=balance.get(pair)??[];
    edges.push(Math.sign(a-b));balance.set(pair,edges);
  }
  for(const [pair,edges] of balance)assert.deepEqual(edges.sort(),[-1,1],pair);
}
test('paving bed is closed, squared at the bridge and sunk below the lawn',()=>{
  const g=roadBed(new THREE.CatmullRomCurve3([v(0,.015,11.505),v(0,.03,12.3),v(1,.03,14),v(3,.03,15)]),0);
  closed(g);
  const p=g.attributes.position;
  for(const k of [0,2])assert.ok(Math.abs(p.getZ(k)-11.505)<1e-6);
  for(let i=1;i<p.count;i+=2)assert.ok(p.getY(i)<-.07&&p.getY(i-1)>.03);
});
test('each openwork window transmits a ray and has closed pantile end faces',()=>{
  const gate=new THREE.Group(),brick=new THREE.MeshBasicMaterial(),lime=brick.clone(),mortar=brick.clone();
  const meta=addCourtScreens(gate,{brick,lime,mortar,uv:g=>g});
  assert.equal(screenFret().length,52);assert.equal(meta.windowBars,104);
  gate.updateMatrixWorld(true);
  for(const [i,wall] of gate.children.filter(c=>c.isGroup).entries()){
    const y=wings[i].height*.54;
    const hits=x=>new THREE.Raycaster(wall.localToWorld(v(x,y,1)),v(0,0,-1).transformDirection(wall.matrixWorld)).intersectObject(wall,true);
    assert.equal(hits(0).length,0);
    assert.ok(hits(.34).length&&hits(.52).length&&hits(.67).length);
    closed(wall.getObjectByName('折墙·双坡筒瓦').geometry);
  }
});
test('planters clear the new wall footprint and strides reach the sitting stone',()=>{
  for(const pot of POT_SITES)for(const w of wings){
    const [a,b]=w.start,[u,v]=w.end,dx=u-a,dz=v-b;
    const t=THREE.MathUtils.clamp(((pot.x-a)*dx+(pot.z-b)*dz)/w.length**2,0,1);
    const dist=Math.hypot(pot.x-a-dx*t,pot.z-b-dz*t);
    assert.ok(dist>.68);
  }
  for(let i=1;i<steps.length;i++){
    const [x,z]=steps[i],[u,v]=steps[i-1],stride=Math.hypot(x-u,z-v);
    assert.ok(stride>.46&&stride<.67);
  }
  assert.ok(Math.abs(steps.at(-1)[0]+.17)<.2);
});
test('paving, wet abutments and dry inland masonry have distinct exposure',()=>{
  assert.equal(shoreExposure(6.12,0),1);
  assert.equal(shoreExposure(0,7.2),1);
  for(const [x,z] of [...steps,fromGate(0,0),[7.3,24.4],atLanding(0,.3)])assert.equal(shoreExposure(x,z),0);
});
test('court bin height matches actual triangle ray hits and preserves flat pads',()=>{
  const outline=Array.from({length:120},(_,i)=>new THREE.Vector2(2+13*Math.cos(i*Math.PI/60),-23-12.5*Math.sin(i*Math.PI/60)));
  const base=new THREE.ExtrudeGeometry(new THREE.Shape(outline),{depth:.65,bevelSize:.3,bevelThickness:.17,bevelSegments:2});
  base.rotateX(-Math.PI/2);
  base.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(base.attributes.position.count*3).fill(1),3));
  const {geometry,height,metrics}=sculptCourt(base);
  const surface=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial());surface.position.y=-.89;surface.updateMatrixWorld();
  assert.equal(metrics.rim,120);assert.ok(metrics.peak>.91&&metrics.peak<1.015);
  for(let i=0;i<80;i++){
    const x=2+9*Math.sin(i*.7),z=23+6*Math.cos(i*.31);
    const hit=new THREE.Raycaster(v(x,2,z),v(0,-1,0)).intersectObject(surface)[0];
    assert.ok(Math.abs(hit.point.y-height(x,z))<1e-6);
  }
  for(const [x,z] of [fromGate(0,0),...lampSites,...steps,[willow.x,willow.z],atLanding(0,1)])assert.ok(Math.abs(height(x,z)+.07)<.00002);
  assert.equal(height(-19,-19),undefined);
});
test('instance tint compression preserves values above white with bounded error',()=>{
  const m=new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial(),3);
  for(let i=0;i<3;i++)m.setColorAt(i,new THREE.Color(1.014+i*.08,.7+.03*i,.96));
  const before=m.instanceColor.array.slice();packTint(m);
  assert.equal(m.instanceColor.array.byteLength,before.byteLength/4);
  for(let i=0;i<3;i++){
    const c=new THREE.Color();m.getColorAt(i,c);
    c.toArray().forEach((x,k)=>assert.ok(Math.abs(x-before[3*i+k])<tintScale/510+.000001));
  }
});
test('a distant blade only loses its ridge and a failed reflection restores full detail',()=>{
  const root=new THREE.Group(),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-.03,0,.1,0,.006,.1,.03,0,.1,0,0,.2],3));
  g.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);recordBlades(g,[{a:0,start:0,lift:.006}]);
  const m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial(),2);root.add(m);root.updateMatrixWorld(true);
  const lod=createTwigLOD(root),cam=new THREE.PerspectiveCamera(50,1,.1,100);
  cam.position.set(0,1,22);assert.ok(lod.update(cam,900));assert.equal(lod.saved(),4);
  assert.equal(fullTwigGeometry(m),g);assert.deepEqual([...m.geometry.index.array],[0,1,4,0,4,3]);
  cam.position.set(0,1,1);assert.ok(lod.update(cam,900));assert.equal(m.geometry,g);
  assert.throws(()=>mirrorDetail(lod.mirrorEntries,[])(()=>{assert.notEqual(m.geometry,g);throw Error('draw');}),/draw/);
  assert.equal(m.geometry,g);
});

import {landscapeRange} from '../src/landscape-range.js';
import {installPassCulling,passFrustum} from '../src/pass-culling.js';
function ridge(){
  const g=new THREE.PlaneGeometry(90,54,88,46);
  g.rotateX(-Math.PI*.49);g.translate(0,-3,-48);
  return g;
}
function triangles(g){
  const a=g.index.array,out=[];
  for(let i=0;i<a.length;i+=3)out.push(a[i]+' '+a[i+1]+' '+a[i+2]);
  return out.sort();
}
test('strip selection retains every potentially visible triangle for shifted lenses and clipped mirrors',()=>{
  for(const path of [false,true]){
    const g=ridge();
    if(path)g.translate(0,0,48).rotateY(Math.PI/2).translate(0,0,-48);
    const before=triangles(g),select=landscapeRange(g,path),idx=g.index.array;
    assert.deepEqual(triangles(g),before);
    const world=new THREE.Matrix4().makeRotationY(.23).setPosition(5,1,2);
    const cam=new THREE.PerspectiveCamera(39,1.6,.1,800);
    cam.position.set(11,7,23);
    const box=new THREE.Box3(),point=new THREE.Vector3();
    let reduced=0;
    for(let i=0;i<18;i++){
      cam.lookAt(8*i-70,-1,-40);
      if(path){cam.position.set(63,7,-61);cam.lookAt(0,-1,6*i-98);}
      cam.setViewOffset(960,600,35,-46,960,600);cam.updateMatrixWorld();
      const f=passFrustum(cam,i%2?{scissorTest:true,scissor:new THREE.Vector4(0,0,960,286),height:600}:null);
      const count=select(f,world),start=g.drawRange.start;
      if(count>0&&count<idx.length*.8)reduced++;
      assert.equal(start%3,0);assert.equal(count%3,0);
      for(let k=0;k<idx.length;k+=3){
        if(k>=start&&k<start+count)continue;
        box.makeEmpty();
        for(let j=k;j<k+3;j++)box.expandByPoint(point.fromBufferAttribute(g.attributes.position,idx[j]));
        assert.ok(!f.intersectsBox(box.applyMatrix4(world)));
      }
    }
    assert.ok(reduced>2);
  }
});
test('colour-pass ranges restore after draw, interruption and a different submerged index',()=>{
  const s=new THREE.Scene(),terrain=new THREE.Group(),m=new THREE.Mesh(ridge(),new THREE.MeshBasicMaterial());
  s.add(terrain);terrain.add(m);terrain.userData.scenicLandscape=true;m.name='远山·空间块 测试';
  const camera=new THREE.PerspectiveCamera(32,1.1,.1,800);camera.lookAt(24,0,-34);
  s.add(camera);s.updateMatrixWorld();
  const r={getRenderTarget:()=>null,shadowMap:{enabled:false}},before=m.onBeforeRender,after=m.onAfterRender;
  const guard=installPassCulling(s,[terrain]),g=m.geometry;
  const start=()=>m.onBeforeRender(r,s,camera,m.geometry,m.material,null);
  start();assert.ok(g.drawRange.count>0&&g.drawRange.count<g.index.count);
  m.onAfterRender(r,s,camera,g,m.material,null);assert.equal(g.drawRange.count,Infinity);
  start();guard.restore();assert.equal(g.drawRange.count,Infinity);
  m.geometry=ridge();start();assert.equal(m.geometry.drawRange.count,Infinity);
  m.geometry=g;guard.dispose();assert.equal(m.onBeforeRender,before);assert.equal(m.onAfterRender,after);
});
