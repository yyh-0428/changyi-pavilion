import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {installCanvas} from '../scripts/node-canvas.mjs';
import {waterGallery} from '../src/water-gallery.js';
import {createBedGrid} from '../src/pond-bed.js';
import {addDrift,petalBed} from '../src/peach-drift.js';
import {surfaceWave} from '../src/water-optics.js';
import {addMetalwork,lotusCap} from '../src/metalwork.js';
import {roofPoint} from '../src/roof-geometry.js';
import {blossomLamp} from '../src/spring-pattern.js';
import {viewDestination} from '../src/view-destinations-v31.js';

test('each gallery surface keeps its own mapped finish and texture coordinates',()=>{
  const root=new T.Group();
  const surfaces=Object.fromEntries(['wood','tile','plaster','stone'].map(k=>[k,{map:new T.Texture(),normalMap:new T.Texture(),roughnessMap:new T.Texture()}]));
  const result=waterGallery(root,{lantern:new T.MeshStandardMaterial()},createBedGrid(),()=>0,surfaces);
  assert.deepEqual(result.surfaces,Object.keys(surfaces));
  for(const [i,key] of result.surfaces.entries()){
    const mesh=root.children[i];
    for(const slot of ['map','normalMap','roughnessMap'])assert.equal(mesh.material[slot],surfaces[key][slot]);
    const uv=mesh.geometry.attributes.uv;
    assert.equal(uv.count,mesh.geometry.attributes.position.count);
    const bounds=new T.Box2();for(let j=0;j<uv.count;j++)bounds.expandByPoint(new T.Vector2().fromBufferAttribute(uv,j));
    assert.ok(bounds.getSize(new T.Vector2()).length()>1);
  }
});
test('six jade centres and cords hang vertically from the raised eaves with finite unit normals',()=>{
  const root=new T.Group(),meta=addMetalwork(root,{});
  assert.equal(meta.bells,6);
  const g=root.getObjectByName('檐铎·平安扣').geometry;
  const p=g.attributes.position,step=p.count/6;
  for(let i=0;i<6;i++){
    const tip=roofPoint(i,1,0,1,4.66,4.48,1.94);
    const c=new T.Vector3();
    for(let j=0;j<step;j++)c.add(new T.Vector3().fromBufferAttribute(p,i*step+j));
    c.divideScalar(step);tip.y-=.686;
    assert.ok(tip.distanceTo(c)<1e-5);
  }
  for(const mesh of [...root.children.map(x=>x.geometry),lotusCap()]){
    const n=mesh.attributes.normal;
    for(let i=0;i<n.count;i++)assert.ok(Math.abs(new T.Vector3().fromBufferAttribute(n,i).length()-1)<1e-5);
  }
  const focus=roofPoint(1,1,0,1,4.66,4.48,1.94);focus.y-=.455;
  for(const aspect of [.46,1.5]){
    const {position,target}=viewDestination('bell','sunset',aspect,aspect<1);
    const cam=new T.PerspectiveCamera(40,aspect,.1,100);
    cam.position.fromArray(position);cam.lookAt(...target);cam.updateMatrixWorld();
    for(const dy of [.215,-.46]){
      const pt=focus.clone().add(new T.Vector3(0,dy,0)).project(cam);
      assert.ok(Math.abs(pt.x)<.66 && Math.abs(pt.y)<.8 && pt.z<1);
    }
  }
});
test('petals ride the analytic surface at any timestamp without accumulating offsets',()=>{
  const root=new T.Group(),drift=addDrift(root);
  const g=root.children[0].geometry,p=g.attributes.position,rest=p.array.slice();
  assert.equal(drift.count,petalBed().length);assert.equal(drift.count,96);
  for(const t of [0,1.975,19.3,50.2,100,4321]){
    drift.update(t);
    for(let i=0;i<p.count;i++){
      const lift=p.getY(i)-surfaceWave(p.getX(i),p.getZ(i),t).height;
      if(i%13===0)assert.ok(Math.abs(lift-.0017)<.00001);
      assert.ok(lift>.0005&&lift<.011);
      assert.ok(g.boundingBox.containsPoint(new T.Vector3().fromBufferAttribute(p,i)));
    }
  }
  drift.update(0);assert.deepEqual(p.array,rest);
});
test('a painted peach spray modulates the lamp without modifying the plain paper',()=>{
  installCanvas();
  const paper=new T.MeshStandardMaterial(),painted=blossomLamp(paper);
  assert.equal(paper.emissiveMap,null);
  const m=painted.emissiveMap,c=m.image;
  assert.equal(m.colorSpace,T.SRGBColorSpace);
  const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
  let red=0,light=0;
  for(let i=0;i<d.length;i+=4){
    if(d[i]>d[i+1]*1.48)red++;
    if(d[i+1]>170)light++;
    assert.equal(d[i+3],255);
  }
  assert.ok(red>200&&light>3000);
});
