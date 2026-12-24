import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {peakGeometry,peakPose} from '../src/xiangyi-peak.js';
import {rockGarden} from '../src/stone-garden.js';
import {pavilionClearance} from '../src/plant-layout.js';
import {viewDestination,viewOffset} from '../src/view-destinations-v31.js';
import {addCourtPlanting} from '../src/court-planting.js';
import {sceneLamp, applyLighting, LIGHTING} from '../src/lighting.js';
import {bankLamp} from '../src/peak-lamp.js';

const geometry=peakGeometry(),position=geometry.attributes.position;
const peak=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
peak.position.set(peakPose.x,0,peakPose.z);peak.rotation.y=peakPose.yaw;peak.updateMatrixWorld(true);

test('the peak is one watertight surface with a single fan at each vertex, including the crown',()=>{
  const ids=geometry.index.array,links=Array.from({length:position.count},()=>new Map());
  const a=new T.Vector3(),b=a.clone(),c=a.clone(),cross=a.clone();let volume=0;
  for(let i=0;i<ids.length;i+=3){
    a.fromBufferAttribute(position,ids[i]);
    b.fromBufferAttribute(position,ids[i+1]);
    c.fromBufferAttribute(position,ids[i+2]);
    volume+=a.dot(cross.crossVectors(b,c))/6;
    assert.ok(cross.crossVectors(b.sub(a),c.sub(a)).lengthSq()>1e-19);
    for(let k=0;k<3;k++){
      const link=links[ids[i+k]],prev=ids[i+(k+1)%3];
      assert.ok(!link.has(prev),'each directed edge belongs to just one face');
      link.set(prev,ids[i+(k+2)%3]);
    }
  }
  assert.ok(volume>0);
  const queue=[0],seen=new Set(queue);
  for(const i of queue){
    const link=links[i],first=link.keys().next().value;
    let v=first;
    for(let n=0;n<link.size;n++){
      assert.ok(link.has(v)&&(!n||v!==first),'closed, unsplit neighbourhood');
      if(!seen.has(v)){queue.push(v);seen.add(v);}
      v=link.get(v);
    }
    assert.equal(v,first);
  }
  assert.equal(seen.size,position.count,'no stray flakes or internal shells');
});

test('the stone clears the stairs and plinth, and its foot is inside the island',()=>{
  const ring=Array.from({length:64},(_,i)=>{
    const a=Math.PI*2*i/64,r=6.22*(1+.025*Math.sin(7*a)+.012*Math.sin(13*a+.7));
    return new T.Vector2(r*Math.cos(a),r*.89*Math.sin(a));
  });
  const v=new T.Vector3();
  let margin=Infinity,inside=0;
  for(let i=0;i<position.count;i++){
    const {x,y,z}=v.fromBufferAttribute(position,i).applyMatrix4(peak.matrixWorld);
    margin=Math.min(margin,pavilionClearance(x,y,z));
    if(y<.04){
      let inBank=false;
      for(const [j,u] of ring.entries()){
        const w=ring[(j+1)%64];
        if((u.y>z)!==(w.y>z)&&x<u.x+(w.x-u.x)*(z-u.y)/(w.y-u.y))inBank=!inBank;
      }
      assert.ok(inBank);inside++;
    }
  }
  assert.ok(inside>150&&margin>.15);
  geometry.computeBoundingBox();
  assert.ok(geometry.boundingBox.min.y<-.16&&geometry.boundingBox.max.y>2.8&&geometry.boundingBox.max.y<3);
});

test('the lamp is framed by stone across portrait and landscape night presets',()=>{
  const lamp=new T.Vector3(-.75*3.14*1.04,3.59,Math.sqrt(3)*3.14*1.04/4);
  const ray=new T.Raycaster();
  for(const [w,h] of [[320,844],[390,844],[768,1024],[844,390],[1440,900],[1920,1080]]){
    const view=viewDestination('rockery','moonlight',w/h,w<=760);
    const eye=new T.Vector3(...view.position);
    const cam=new T.PerspectiveCamera(39,w/h,.1,800);cam.position.copy(eye);cam.lookAt(...view.target);
    cam.setViewOffset(...viewOffset('rockery',w,h,w<=760,'moonlight'));cam.updateMatrixWorld();
    const point=lamp.clone().project(cam);
    assert.ok(Math.abs(point.x)<.37&&Math.abs(point.y)<.71);
    function hits(y,z=0){
      const target=lamp.clone().add(new T.Vector3(0,y,z));
      ray.set(eye,target.sub(eye).normalize());return ray.intersectObject(peak).length;
    }
    for(const y of [-.06,0,.065])assert.equal(hits(y),0);
    assert.ok(hits(-.49)>0&&hits(.47)>0);
  }
});

test('the fern and mondo crowns follow actual stone shelves or the soil',()=>{
  const {geometry:g,metrics:{roots,blades,fronds}}=rockGarden(peak,()=>-2);
  const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
  let high=0;
  for(const [x,y,z] of roots){
    ray.ray.origin.set(x,3.12,z);
    const hit=ray.intersectObject(peak)[0];
    if(y<0){assert.equal(y,-.055);assert.equal(hit,undefined);}
    else{assert.ok(Math.abs(hit.point.y-y-.009)<1e-6);high++;}
  }
  assert.ok(high>=4&&blades>=200&&fronds>=12);
  assert.ok(g.attributes.position.array.every(Number.isFinite));
});

test('willow tips swing without slipping or accumulating drift at attachments',()=>{
  const garden=new T.Group(),breeze=[];
  const {leaves,tresses}=addCourtPlanting({garden,breeze,mats:{bark:new T.MeshBasicMaterial()},shelter:()=>-2,groundAt:()=>-.07});
  assert.equal(leaves,tresses*46);assert.equal(breeze.length,2);
  const branch=garden.getObjectByName('垂柳·下垂小枝0');
  const pose=t=>{for(const step of breeze)step(t);return branch.instanceMatrix.array.slice();};
  const a=pose(0),b=pose(4.2);
  for(let i=0;i<a.length;i+=16)assert.deepEqual(a.slice(i+12,i+15),b.slice(i+12,i+15));
  assert.notDeepEqual(a,b);assert.deepEqual(pose(0),a);
});

test('the stone lamp stays dimmer than the silk lamps, with a lower output at sunset',()=>{
  const bank=new T.Vector3(bankLamp.x,bankLamp.h,bankLamp.z);
  const lamps=[sceneLamp(bank,bank),sceneLamp(new T.Vector3(0,3,1),bank)];
  const lights={lamps,sun:new T.DirectionalLight(),fill:new T.DirectionalLight()};
  applyLighting('moonlight',lights);
  assert.equal(lamps[1].intensity,LIGHTING.moonlight.lampIntensity);
  assert.ok(lamps[0].intensity>0&&lamps[0].intensity<lamps[1].intensity);
  const previous=lamps.map(l=>l.intensity);
  applyLighting('sunset',lights);
  assert.equal(lamps[1].intensity,LIGHTING.sunset.lampIntensity);
  assert.ok(lamps.every((l,i)=>l.intensity>0&&l.intensity<previous[i]));
  assert.ok(lamps[0].intensity<lamps[1].intensity);
});
