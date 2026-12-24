import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {readFile,readdir} from 'node:fs/promises';
import {capillaryField} from '../src/ripple-field.js';
import {grassClumpGeometry,meadowPatch} from '../src/detail-geometry.js';
import {createGrassLOD} from '../src/grass-lod.js';
import {QUALITY} from '../src/render-quality.js';
import {SURFACE_ASSETS} from '../src/material-assets.js';
import {viewDestination} from '../src/view-destinations-v31.js';

test('V54 pond slopes repeat, preserve unit normals and have no dominant tilt',()=>{
 const t=capillaryField(),r=t.image.data;
 assert.equal(t.wrapS,T.RepeatWrapping);assert.equal(t.wrapT,T.RepeatWrapping);
 let x=0,y=0,count=0;
 for(let i=0;i<r.length;i+=4){
  const u=r[i]/127.5-1,v=r[i+1]/127.5-1,w=r[i+2]/127.5-1;
  assert.ok(Math.abs(Math.hypot(u,v,w)-1)<.007&&w>.47);
  x+=u;y+=v;if(Math.abs(u)+Math.abs(v)>.18)count++;
 }
 assert.ok(count>r.length/8);assert.ok(Math.hypot(x,y)*4/r.length<.003);
 assert.deepEqual(capillaryField().image.data,r);
});
test('V54 detailed folded blades are curved, nondegenerate and anchored',()=>{
 const g=grassClumpGeometry(true,5),p=g.attributes.position,idx=g.index;
 assert.ok(p.count>160);
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
 for(let i=0;i<idx.count;i+=3){
   a.fromBufferAttribute(p,idx.getX(i));
   b.fromBufferAttribute(p,idx.getX(i+1));
   c.fromBufferAttribute(p,idx.getX(i+2));
   assert.ok(b.sub(a).cross(c.sub(a)).length()>1e-8);
 }
 const base=grassClumpGeometry(),m=new T.InstancedMesh(base,new T.MeshStandardMaterial(),12);
 m.name='草坪·2,4';m.userData.meadowDetail=true;m.computeBoundingSphere();
 const lod=createGrassLOD(m),cam=new T.PerspectiveCamera(39);cam.position.z=2;
 lod.update(cam,QUALITY.high,1200);const leaf=m.geometry;
 assert.ok(leaf.attributes.position.count>base.attributes.position.count);
 lod.fullDetail(()=>assert.equal(m.geometry,base));
 assert.equal(m.geometry,leaf);lod.dispose();
});
test('V54 earth coverage is bounded, continuous across roots, and nonuniform',()=>{
 let dirt=0,green=0;
 for(let i=0;i<2000;i++){
   const {earth}=meadowPatch(i*.008,12);
   assert.ok(earth>=0&&earth<=1);
   if(earth>.35)dirt++;
   if(earth<.05)green++;
   assert.ok(Math.abs(earth-meadowPatch(i*.008+.0001,12).earth)<.01);
 }
 assert.ok(dirt>40&&green>400);
});
test('the image directory has exactly the maps requested at runtime',async()=>{
 const entries=await readdir(new URL('../public/textures/',import.meta.url));
 assert.deepEqual(entries.filter(f=>/\.(jpg|jpeg|png|webp)$/i.test(f)).sort(),['plaque-atlas.png',...Object.values(SURFACE_ASSETS)].sort());
 const script=await readFile(new URL('../scripts/build-gift.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(script,/readdir/);
});
test('three new inspection cameras face the bank, water, and sky respectively',()=>{
 for(const view of ['waterline','clouds','meadow']){
  const {position,target}=viewDestination(view,'sunset',1.6,false);
  assert.ok(position[1]>target[1]&&target[1]>0);
 }
});
import {createMeadowLayout} from '../src/meadow-layout.js';
import {dressGround} from '../src/bank-litter.js';

test('placement passes bank and wear data to the actual fallen-leaf distribution',()=>{
 const square=z=>[[-7,z-6],[7,z-6],[7,z+6],[-7,z+6]].map(([x,z])=>({x,z}));
 const groundAt=()=>-.05,cover={sample:()=>.38};
 const {placements}=createMeadowLayout({islandOutline:square(0),shoreOutline:square(26),pathPoints:[{x:1,z:20},{x:1,z:32}],groundAt,cover});
 assert.ok(placements.every(p=>p.wear===.38&&Number.isFinite(p.edge)));
 const root=new T.Group(),counts=dressGround(root,placements,groundAt);
 assert.ok(counts.fallen>0&&counts.stones>0);
 assert.ok(root.children[0].geometry.attributes.position.array.every(Number.isFinite));
});
