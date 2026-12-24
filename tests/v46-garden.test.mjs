import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { limestone } from '../src/limestone.js';
import { groundPlan,steps,beds,seat,peaks } from '../src/garden-sites.js';
import { bankShelter } from '../src/shore-rock.js';
import { lotuses,lotusLeaves,avoidLotus } from '../src/lotus-layout.js';
import { addLotus } from '../src/lotus-garden.js';
import { lotusShelf } from '../src/lotus-shelf.js';
import { createBedGrid,gridHeight } from '../src/pond-bed.js';
import { WATER_LEVEL } from '../src/water-optics.js';
import { createGrassLOD } from '../src/grass-lod.js';
import { grassClumpGeometry } from '../src/detail-geometry.js';
import { installCanvas } from '../scripts/node-canvas.mjs';
import { QUALITY } from '../src/render-quality.js';

installCanvas();

function audit(g){
  const a=new THREE.Vector3(),b=a.clone(),c=a.clone();
  const {position:p,normal:n}=g.attributes,tri=g.index.array;
  for(let i=0;i<n.count;i++)assert.ok(Math.abs(a.fromBufferAttribute(n,i).length()-1)<1e-5,'unit normal '+i);
  for(let i=0;i<tri.length;i+=3){
    a.fromBufferAttribute(p,tri[i]);b.fromBufferAttribute(p,tri[i+1]);c.fromBufferAttribute(p,tri[i+2]);
    assert.ok(b.sub(a).cross(c.sub(a)).lengthSq()>1e-22,'triangle '+i/3);
  }
}
test('the three limestone volumes are outward, closed, perforated two-manifolds',()=>{
  for(const [form,n] of [30,24,20].entries()){
    const g=limestone(form,n),p=g.attributes.position,tri=g.index.array;
    audit(g);
    const edges=new Map(),a=new THREE.Vector3(),b=a.clone(),c=a.clone();
    let volume=0;
    for(let i=0;i<tri.length;i+=3){
      volume+=a.fromBufferAttribute(p,tri[i]).dot(b.fromBufferAttribute(p,tri[i+1]).cross(c.fromBufferAttribute(p,tri[i+2])))/6;
      for(let j=0;j<3;j++){
        const x=tri[i+j],y=tri[i+(j+1)%3],key=Math.min(x,y)*p.count+Math.max(x,y);
        const e=edges.get(key)??[0,0];e[+(x>y)]++;edges.set(key,e);
      }
    }
    for(const e of edges.values())assert.deepEqual(e,[1,1]);
    assert.ok(volume>.03);
    assert.equal(p.count-edges.size+tri.length/3,form===1?0:-2);
  }
});

test('stone stamps, worn borders and roots use one footprint, with seating clear of boulders',()=>{
  const field=groundPlan([]);
  for(const [x,z] of [...peaks,...beds,...steps,seat])assert.ok(field.sample(x,z)>.96);
  assert.equal(field.sample(-6,22),0);
  const [x,z,w,,d,a]=seat;
  for(const [u,v,r,,s] of beds){
    const dx=Math.abs((u-x)*Math.cos(a)-(v-z)*Math.sin(a));
    const dz=Math.abs((u-x)*Math.sin(a)+(v-z)*Math.cos(a));
    assert.ok(Math.hypot(Math.max(dx-w,0),Math.max(dz-d,0))>Math.max(r,s));
  }
  assert.ok(steps.every(([u,v,r,,s])=>Math.hypot(u-x,v-z)>Math.max(r,s)+d));
});

test('the shoreline planting mask follows a rotated boulder in world space',()=>{
  const group=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.88,.6,.28));
  m.name='临水·层理驳石';m.position.set(-1,.07,3);m.rotation.y=Math.PI/2;group.add(m);
  const shelter=bankShelter(group);
  assert.ok(Math.abs(shelter(-1,3.35)-.37)<.001);
  assert.ok(shelter(-.7,3)<-.1&&shelter(-1,3.58)<-.1&&shelter(-1,3.49,3)>.3);
});

test('one compact patch holds exactly ten flowers, twelve separate leaves and space for fish',()=>{
  assert.equal(lotuses.length,10);assert.equal(lotusLeaves.length,12);
  const out=[],stations=[...lotuses,...lotusLeaves];
  for(const s of stations){
    assert.ok(s.x>2.7&&s.x<7.2&&s.z>2.5&&s.z<6.5);
    out[0]=Infinity;avoidLotus(s.x,s.z,out);assert.ok(out[0]<-.15);
    for(const t of stations){
      if(s===t)continue;
      assert.ok(Math.hypot(t.x-s.x,t.z-s.z)>(s.radius??.022)+(t.radius??.022));
    }
  }
  for(const [x,z] of [[-6,4],[0,0],[9,9],[6,-4]]){
    out[0]=.12;avoidLotus(x,z,out);assert.equal(out[0],.12);
  }
});

test('root sockets match the triangulated shelf, leaves clear wave crests and the mud stays underwater',()=>{
  const grid=createBedGrid(),shelf=lotusShelf(grid),group=new THREE.Group(),stats=addLotus(group,grid,{});
  assert.equal(stats.roots.length,22);assert.equal(stats.petals,190);
  assert.equal(stats.receptacles,8);assert.equal(group.children[0].children.length,5);
  const muddy=new THREE.Mesh(shelf.geometry),down=new THREE.Vector3(0,-1,0);
  for(const {x,y,z} of stats.roots){
    const hits=new THREE.Raycaster(new THREE.Vector3(x,0,z),down).intersectObject(muddy);
    assert.ok(hits.length>0&&hits[0].point.y>=y+.049&&y<WATER_LEVEL-.25);
    assert.ok(hits.some(h=>Math.abs(h.point.y-y-.05)<1e-5)||Math.abs(gridHeight(grid.height,x,z)-y-.05)<1e-5);
  }
  const p=shelf.geometry.attributes.position,clear=[];
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),y=p.getY(i);assert.ok(y<WATER_LEVEL-.15);
    if(y>gridHeight(grid.height,x,z)){
      clear[0]=Infinity;avoidLotus(x,z,clear);assert.ok(clear[0]<0);
    }
  }
  const point=new THREE.Vector3(),matrix=new THREE.Matrix4();
  group.traverse(m=>{
    if(!m.isMesh)return;
    audit(m.geometry);
    const p=m.geometry.attributes.position;
    if(m.name.startsWith('荷叶'))for(let i=0;i<m.count;i++){
      m.getMatrixAt(i,matrix);
      for(let j=0;j<p.count;j++)assert.ok(point.fromBufferAttribute(p,j).applyMatrix4(matrix).y>WATER_LEVEL+.025);
    }
    if(m.name==='荷梗')for(let j=0;j<p.count;j++){
      clear[0]=Infinity;avoidLotus(p.getX(j),p.getZ(j),clear);assert.ok(clear[0]<-.04);
    }
  });
});

test('screen-space grass detail preserves wind buffers and full export even after exceptions',()=>{
  const g=grassClumpGeometry(),m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial(),15);
  m.name='草坪·1,2';m.computeBoundingSphere();
  const lod=createGrassLOD(m),camera=new THREE.PerspectiveCamera(39);
  const set=z=>{camera.position.z=z;lod.update(camera,QUALITY.balanced,600);return m.geometry.index.count;};
  assert.equal(set(4),54);assert.equal(set(27),42);assert.equal(set(65),18);
  assert.equal(m.geometry.attributes.position,g.attributes.position);
  const count=m.count,far=m.geometry;
  assert.throws(()=>lod.fullDetail(()=>{assert.equal(m.geometry,g);assert.equal(m.count,15);throw Error('check');}),/check/);
  assert.equal(m.geometry,far);assert.equal(m.count,count);assert.equal(set(3),54);
});

import {viewDestination} from '../src/view-destinations-v31.js';
test('the ten flowers fit the pond view from phone portrait to desktop',()=>{
  const group=new THREE.Group();addLotus(group,createBedGrid(),{});
  const petals=group.children[0].children.find(m=>m.material.name==='芙蕖·叠瓣').geometry.attributes.position;
  for(const aspect of [320/844,360/800,390/844,430/932,768/1024,1,1.23,1.25,4/3,1.6,16/9]){
    const camera=new THREE.PerspectiveCamera(39,aspect,.1,800);
    const pose=viewDestination('fish','sunset',aspect,aspect<.91);
    camera.position.set(...pose.position);camera.lookAt(...pose.target);camera.updateMatrixWorld();
    const p=new THREE.Vector3();
    for(let i=0;i<petals.count;i++){
      p.fromBufferAttribute(petals,i).project(camera);
      assert.ok(Math.abs(p.x)<.995&&Math.abs(p.y)<.94,'petal cropped at '+aspect+' '+p.toArray().join(','));
    }
  }
});

import {woodRings,woodMesh} from '../src/plant-tube-v33.js';
import {plantCurve} from '../src/plant-layout.js';
import {recordTwig,createTwigLOD,fullTwigGeometry} from '../src/twig-lod.js';

test('distant twig indices retain capped ends, source attributes and full-detail export',()=>{
  const group=new THREE.Group();
  const branch={r0:.0069,r1:.002,segments:16,parent:3};
  const curve=plantCurve([[0,0,0],[.1,.02,.01],[.22,.05,.035],[.33,.078,.04]]);
  const {rings,sides}=woodRings(curve,branch),data=woodMesh({rings,sides,length:curve.length});
  recordTwig(group,data);
  const g=new THREE.BufferGeometry();
  for(const key of ['position','normal'])g.setAttribute(key,new THREE.Float32BufferAttribute(data[key],3));
  g.setIndex(data.index);g.computeBoundingBox();g.computeBoundingSphere();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({name:'桃树·一年生枝'}));group.add(m);
  const lod=createTwigLOD(group),cam=new THREE.PerspectiveCamera(39);
  cam.position.set(0,0,20);assert.ok(lod.update(cam,600));
  assert.equal(fullTwigGeometry(m),g);
  assert.equal(m.geometry.attributes.position,g.attributes.position);
  assert.ok(lod.saved()>100);audit(m.geometry);
  const edges=new Map(),p=g.attributes.position,ids=m.geometry.index.array;
  const key=i=>[p.getX(i),p.getY(i),p.getZ(i)].join(',');
  for(let i=0;i<ids.length;i+=3)for(let j=0;j<3;j++){
    const a=key(ids[i+j]),b=key(ids[i+(j+1)%3]);
    const name=[a,b].sort().join('/');
    edges.set(name,(edges.get(name)??0)+(a<b?1:-1));
  }
  for(const e of edges.values())assert.equal(e,0);
  cam.position.z=.63;assert.ok(lod.update(cam,600));assert.equal(m.geometry,g);
  assert.equal(lod.saved(),0);
});

import {underwaterIndex,refractionDetail,pondRange,installPondRange} from '../src/pond-visibility.js';
import {partitionWaterPasses} from '../src/render-pipeline.js';
import {passFrustum} from '../src/pass-culling.js';

test('oblique refraction retains every wet or crossing triangle and restores on failure',()=>{
  const g=new THREE.PlaneGeometry(7,4,40,40),m=new THREE.Mesh(g);
  m.position.set(1,WATER_LEVEL+.21,3);m.rotation.set(.25,.51,.17);
  const root=new THREE.Group();root.add(m);root.rotation.z=-.09;
  const records=partitionWaterPasses([root]).records;
  const p=g.attributes.position,a=g.index.array,v=new THREE.Vector3();
  const y=i=>v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).y;
  const kept=[];
  for(let i=0;i<a.length;i+=3)if(Math.min(y(a[i]),y(a[i+1]),y(a[i+2]))<=WATER_LEVEL+.03)
    kept.push(a[i],a[i+1],a[i+2]);
  const part=underwaterIndex(m);
  assert.equal(part.attributes.position,p);assert.deepEqual([...part.index.array],kept);
  assert.ok(kept.length>a.length*.2&&kept.length<a.length*.8);
  const run=refractionDetail(records);
  assert.throws(()=>run(()=>{
    assert.equal(m.geometry.index.count,kept.length);
    throw Error('interrupted pass');
  }),/interrupted pass/);
  assert.equal(m.geometry,g);
  root.position.y=-2;root.updateMatrixWorld();run(()=>assert.equal(m.geometry,g));
  root.position.y=0;root.updateMatrixWorld();root.userData.dynamic=true;
  refractionDetail(records)(()=>assert.equal(m.geometry,g));
});

test('water prefix retains displaced triangles at oblique, close, off-axis and horizon views',()=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(144,144,48,48));
  m.rotation.x=-Math.PI*.5;m.position.y=WATER_LEVEL;
  const g=m.geometry,a=g.index.array,p=g.attributes.position;
  const labels=()=>Array.from({length:a.length/3},(_,i)=>a.slice(i*3,i*3+3).join(',')).sort();
  const before=labels(),count=pondRange(m);
  assert.deepEqual(labels(),before);
  let min=Infinity;
  const cam=new THREE.PerspectiveCamera(39,1.6,.08,300);
  const v=new THREE.Vector3(),box=new THREE.Box3();
  for(const [x,y,z,lens] of [[0,4,8,0],[29,4,22,2],[-10,1,32,-4],[4,18,3,6],[-24,30,47,0]]){
    cam.position.set(x,y,z);cam.lookAt(0,0,0);cam.filmOffset=lens;cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const f=passFrustum(cam),n=count(f);min=Math.min(min,n);
    assert.equal(n%3,0);
    for(let i=n;i<a.length;i+=3){
      box.makeEmpty();
      for(let j=0;j<3;j++)box.expandByPoint(v.fromBufferAttribute(p,a[i+j]).applyMatrix4(m.matrixWorld));
      assert.ok(!f.intersectsBox(box.expandByScalar(.022)),'wave crest incorrectly excluded');
    }
  }
  assert.ok(min<a.length*.35);
  m.position.y++;m.updateMatrixWorld();assert.equal(count(passFrustum(cam)),a.length);
  installPondRange(m);
  m.onBeforeRender({getRenderTarget:()=>null},null,cam,g);
  assert.ok(g.drawRange.count<=a.length);m.onAfterRender(null,null,cam,g);
  assert.equal(g.drawRange.count,Infinity);
});
