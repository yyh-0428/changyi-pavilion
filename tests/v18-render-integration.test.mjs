import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createLakebed } from '../src/lake.js';
import { enableMainSceneLayers, partitionWaterPasses,RENDER_LAYERS } from '../src/render-pipeline.js';
import { createBedGrid } from '../src/pond-bed.js';
import { installCanvas } from '../scripts/node-canvas.mjs';
import { snapshotGeometry, captureScene } from '../src/export-scene.js';

test('full bed meshes use refraction-only live layers but standard exported layers',()=>{
 const grid=createBedGrid(),bed=createLakebed({grid,refractionOnly:true});
 const cam=new THREE.PerspectiveCamera();enableMainSceneLayers(cam);
 const refraction=new THREE.PerspectiveCamera();refraction.layers.enable(RENDER_LAYERS.pondFloor);
 const roots=[];bed.traverse(o=>{if(o.isMesh)roots.push(o);});assert.equal(roots.length,bed.userData.pondBed.patches+1);
 partitionWaterPasses([bed]);for(const m of roots){assert.equal(m.layers.test(cam.layers),false);assert.equal(m.layers.test(refraction.layers),true);assert.equal(m.castShadow,false);assert.ok(m.geometry.index.array.every(i=>i<m.geometry.attributes.position.count));}
 const root=new THREE.Group();root.userData.detailCounts={};const snapshot=captureScene(root,{objects:[bed]});let stones=0;snapshot.traverse(o=>{if(o.name.startsWith('湖底·砂砾和卵石')){stones++;assert.equal(o.layers.mask,1);}});assert.equal(stones,bed.userData.pondBed.patches);
});
test('contact map uses valid second UV set preserved by export geometry snapshots',()=>{
 installCanvas();const bed=createLakebed({detail:true});assert.ok(bed.material.aoMap);assert.equal(bed.material.aoMap.channel,1);
 const uv=bed.geometry.attributes.uv1;assert.equal(uv.count,bed.geometry.attributes.position.count);assert.ok(uv.normalized);
 const copy=snapshotGeometry(bed.geometry);assert.equal(copy.attributes.uv1.count,uv.count);for(let i=0;i<uv.count;i+=127){assert.ok(Math.abs(copy.attributes.uv1.getX(i)-uv.getX(i))<1e-6);assert.ok(Math.abs(copy.attributes.uv1.getY(i)-uv.getY(i))<1e-6);}
});
