import test from 'node:test';
import assert from 'node:assert/strict';
import {makeDistantLandscape,landscapeColors,TERRAIN_SEGMENTS,TERRAIN_ROWS,TERRAIN_INNER,TERRAIN_OUTER,terrainHeight} from '../src/distant-landscape.js';
import {overviewComposition,starlightComposition,projectDirection,MOON_DIRECTION,MOON_ANGULAR_RADIUS,MOON_POSITION,MOON_DISTANCE} from '../src/scenic-composition.js';
import fs from 'node:fs';
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const data=makeDistantLandscape();
test('continuous distant terrain has welded azimuth seam, correct winding and no degenerate faces',()=>{
  assert.equal(data.position.length/3,TERRAIN_SEGMENTS*TERRAIN_ROWS);assert.equal(data.index.length/3,2*TERRAIN_SEGMENTS*(TERRAIN_ROWS-1));
  const edge=new Map();
  for(let i=0;i<data.index.length;i+=3){const ids=Array.from(data.index.slice(i,i+3)),[a,b,c]=ids.map(j=>Array.from(data.position.slice(j*3,j*3+3)));const n=cross(sub(b,a),sub(c,a));assert.ok(n[1]>0);assert.ok(n.every(Number.isFinite));for(let j=0;j<3;j++){const p=ids[j],q=ids[(j+1)%3],k=p<q?`${p}:${q}`:`${q}:${p}`;edge.set(k,(edge.get(k)||0)+1);}}
  assert.equal([...edge.values()].filter(x=>x===1).length,TERRAIN_SEGMENTS*2);
  assert.ok([...edge.values()].every(x=>x===1||x===2));
  assert.equal(terrainHeight(TERRAIN_INNER,0),-8);assert.equal(terrainHeight(0,-TERRAIN_OUTER),-8);
});
test('terrain outside camera orbit; day/night colors finite, and real peaks occupy varied depths',()=>{
  const normals=new Float32Array(data.position.length);for(let i=0;i<normals.length;i+=3)normals[i+1]=1;
  const day=landscapeColors(data,normals,'sunset'),night=landscapeColors(data,normals,'moonlight');
  for(let i=0;i<data.position.length;i+=3){assert.ok(Math.hypot(data.position[i],data.position[i+2])>=TERRAIN_INNER-.001);assert.ok(Math.hypot(data.position[i],data.position[i+1],data.position[i+2])<550);for(let j=0;j<3;j++){assert.ok(day[i+j]>night[i+j]);assert.ok(day[i+j]<1&&night[i+j]>0);}}
  const peaks=[];for(let i=0;i<TERRAIN_SEGMENTS;i+=10){const row=[];for(let j=0;j<TERRAIN_ROWS;j++)row.push(data.position[(j*TERRAIN_SEGMENTS+i)*3+1]);for(let j=2;j<row.length-2;j++)if(row[j]>5&&row[j]>row[j-1]&&row[j]>row[j+1])peaks.push(j);}
  assert.ok(new Set(peaks).size>35,'peaks must not lie along a few shared crest radii');
  // Measure the parallax of actual near/far mountain vertices, not synthetic markers.
  const samples=[];for(let j=0;j<TERRAIN_ROWS;j++){const i=(j*TERRAIN_SEGMENTS+285)*3;samples.push(Array.from(data.position.slice(i,i+3)));}
  const pick=(min,max)=>samples.filter(v=>-v[2]>=min&&-v[2]<=max).sort((a,b)=>b[1]-a[1])[0];
  const near=pick(125,190),far=pick(350,470);assert.ok(near[1]>5&&far[1]>5);
  const movement=point=>Math.abs(projectDirection(point,[0,0,0],[0,0,-1],1.6)[0]-projectDirection(sub(point,[30,0,0]),[30,0,0],[30,0,-1],1.6)[0]);
  assert.ok(movement(near)>2*movement(far));
});
test('moon is inside representative desktop and mobile overview, above all nearby mountain silhouette samples',()=>{
  assert.ok(Math.abs(Math.hypot(...MOON_DIRECTION)-1)<1e-12);assert.ok(Math.abs(Math.hypot(...MOON_POSITION)-MOON_DISTANCE)<1e-9);
  assert.ok(MOON_ANGULAR_RADIUS>.004&&MOON_ANGULAR_RADIUS<.016);
  for(const [w,h,m] of [[1440,900,false],[1920,1080,false],[768,1024,false],[390,844,true],[320,568,true]]){
    const v=overviewComposition('moonlight',m),a=w/h,p=projectDirection(MOON_DIRECTION,v.position,v.target,a,m);
    assert.ok(p[2]>0&&Math.abs(p[0])<.8&&p[1]>.4&&p[1]<.82,`${w} x ${h}: ${p}`);
    const xRadius=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/a/p[2],yRadius=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/p[2];
    for(let i=0;i<data.position.length;i+=3){const q=projectDirection(sub(Array.from(data.position.slice(i,i+3)),v.position),v.position,v.target,a,m);if(q[2]>0&&Math.abs(q[0]-p[0])<xRadius+.04)assert.ok(q[1]<p[1]-yRadius-.04,`${w} x ${h}: ridge overlaps lunar clearance`);}
    const roof=projectDirection(sub([0,8,0],v.position),v.position,v.target,a,m);assert.ok(p[1]-roof[1]>.35);
  }
});
test('fourth poem preserves a distinct roof-and-sky camera with lunar clearance',()=>{
  for(const [w,h,m] of [[1440,900,false],[390,844,true],[320,568,true]]){
    const v=starlightComposition(m),a=w/h,p=projectDirection(MOON_DIRECTION,v.position,v.target,a,m);
    assert.ok(p[2]>0&&Math.abs(p[0])<.9&&p[1]>.35&&p[1]<.85);
    for(let i=0;i<data.position.length;i+=3){const q=projectDirection(sub(Array.from(data.position.slice(i,i+3)),v.position),v.position,v.target,a,m);if(q[2]>0&&Math.abs(q[0]-p[0])<.14)assert.ok(q[1]<p[1]-.08);}
  }
});
test('landscape integration shares the main and reflection layers and excludes new shadow passes',()=>{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),context=fs.readFileSync(new URL('../src/scene-context.js',import.meta.url),'utf8'),lake=fs.readFileSync(new URL('../src/lake.js',import.meta.url),'utf8');
  assert.match(context,/RENDER_LAYERS\.shared/);assert.match(context,/RENDER_LAYERS\.aboveWater/);assert.match(lake,/reflector\.camera\.layers\.enable\(RENDER_LAYERS\.aboveWater\)/);assert.doesNotMatch(lake,/refractor\.camera\.layers\.enable\(RENDER_LAYERS\.aboveWater\)/);
  assert.match(context,/MeshBasicMaterial\(\{vertexColors:true,fog:false\}\)/);assert.match(main,/mountains\.setTheme\(value\)/);assert.match(main,/objects: \[terrain, mountains\.mesh/);assert.match(context,/createDistantMountains\(theme\)\.mesh/);
});
test('fallback displays the moon only when the sky bake is unavailable, and snapshots share the lunar direction',()=>{
  const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),atmosphere=fs.readFileSync(new URL('../src/atmosphere.js',import.meta.url),'utf8'),context=fs.readFileSync(new URL('../src/scene-context.js',import.meta.url),'utf8');
  assert.match(atmosphere,/return probes\.has\(theme\)/);assert.match(main,/moon\.visible=stars\.visible=night&&!skyReady/);assert.match(context,/moon\.position\.set\(\.\.\.MOON_POSITION\)/);assert.match(context,/theme==='moonlight'\?\[createMoonSnapshot\(\)\]/);
});
