import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BOAT,createBoatGeometry,hullSection,sidePoint,deckHeight,hydrostatics,toWorld,boatPose,mooringCurve,curveLength,BOW_FAIRLEAD,ANCHOR_LOCAL,ANCHOR_EYE_HEIGHT,boatShadowPoints,boatInspectionComposition} from '../src/boat-geometry-v30.js';
import {WATER_LEVEL,surfaceWave} from '../src/water-optics.js';
import {createBedGrid,gridHeight} from '../src/pond-bed.js';
import {overviewComposition,projectDirection,cameraBasis,MOON_DIRECTION} from '../src/scenic-composition.js';
import {shadowRegionCorners,shadowMapDimensions} from '../src/shadow-fit-v25.js';
const data=createBoatGeometry(),grid=createBedGrid();
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const floor=p=>gridHeight(grid.height,p[0],p[2]);const anchor=toWorld(ANCHOR_LOCAL);anchor[1]=floor(anchor)+ANCHOR_EYE_HEIGHT;const ropeLength=Math.hypot(...sub(toWorld(BOW_FAIRLEAD,boatPose(0)),anchor))*1.035;
const fishRadius=p=>Math.hypot(p[0]/15.8,p[2]/14.4);
function vertices(g){return Array.from({length:g.position.length/3},(_,i)=>g.position.slice(i*3,i*3+3));}
test('each exact live boat triangle is finite, nondegenerate, with normalized normals and 16-bit-safe indices',()=>{
 let triangles=0,verts=0;for(const [key,g] of Object.entries(data.batches)){const n=g.position.length/3;verts+=n;triangles+=g.index.length/3;assert.ok(n<65535,key);assert.equal(g.uv.length,2*n);assert.equal(g.color.length,3*n);assert.equal(g.normal.length,3*n);for(const array of [g.position,g.normal,g.color,g.uv])assert.ok(array.every(Number.isFinite),key);for(let i=0;i<n;i++)assert.ok(Math.abs(Math.hypot(...g.normal.slice(i*3,i*3+3))-1)<1e-5,key);for(let i=0;i<g.index.length;i+=3){const ids=g.index.slice(i,i+3);assert.ok(ids.every(v=>Number.isInteger(v)&&v>=0&&v<n));const [a,b,c]=ids.map(j=>g.position.slice(j*3,j*3+3));assert.ok(Math.hypot(...cross(sub(b,a),sub(c,a)))>1e-10,key);}}
 assert.ok(triangles>51142&&triangles<90000);assert.ok(verts<75000);assert.ok(Object.keys(data.batches).length<=14);assert.equal(data.features.deckPlanks,17);assert.equal(data.features.roofBoards,52);assert.equal(data.features.cabinPosts,12);
});
test('the exact hull is a closed, consistently outward-wound manifold with positive volume',()=>{
 const g=data.hull,p=vertices(g),edges=new Map();let volume=0;for(let i=0;i<g.index.length;i+=3){const ids=g.index.slice(i,i+3),[a,b,c]=ids.map(k=>p[k]);volume+=dot(a,cross(b,c))/6;for(let j=0;j<3;j++){const a=ids[j],b=ids[(j+1)%3],key=a<b?`${a}:${b}`:`${b}:${a}`,e=edges.get(key)??[0,0];e[0]++;e[1]+=a<b?1:-1;edges.set(key,e);}}
 assert.ok([...edges.values()].every(([count,orientation])=>count===2&&orientation===0));assert.ok(volume>45&&volume<49,volume);assert.ok(volume>hydrostatics().volume);
});
test('waterline section hydrostatics are monotone and plausible; deck and hull meet',()=>{
 const lower=hydrostatics(-.08),nom=hydrostatics(),upper=hydrostatics(.08);assert.ok(lower.volume<nom.volume&&nom.volume<upper.volume);assert.ok(nom.volume>17.2&&nom.volume<17.5);assert.ok(nom.centreOfBuoyancyY<0&&nom.centreOfBuoyancyY>-.56);assert.ok(Math.abs((upper.volume-lower.volume)/.16-nom.waterplane)<.4);
 for(let x=-7.2;x<=7.2;x+=.12){const h=hullSection(x);assert.ok(h.keel<h.sheer);for(const sign of [-1,1]){const p=sidePoint(x,1,sign);assert.ok(Math.abs(deckHeight(x,p[2])-p[1])<1e-9);}}
 for(const x of [-3.72,-2.18,-.64,.90,2.44,3.12])assert.ok(hullSection(x).width>1.28+.11);
});
test('boat and anchor are outside fish habitat and clear the actual triangulated bed',()=>{
 let minBed=Infinity,minFish=Infinity;for(const g of Object.values(data.batches))for(const p of vertices(g)){const w=toWorld(p);minBed=Math.min(minBed,w[1]-floor(w));minFish=Math.min(minFish,fishRadius(w));}assert.ok(minBed>4);assert.ok(minFish>1.28);assert.ok(fishRadius(anchor)>1.9);
});
test('601 wave poses retain freeboard and fixed-length mooring with both ends attached',()=>{
 let maxError=0,freeboard=Infinity,minBed=Infinity;for(let i=0;i<=600;i++){const t=i/10,p=boatPose(t);assert.ok(Math.abs(p.heave)<.03&&Math.abs(p.pitch)<.01&&Math.abs(p.roll)<.015);for(let x=-7.2;x<=7.2;x+=.6)for(const sign of [-1,1]){const v=toWorld(sidePoint(x,1,sign),p);freeboard=Math.min(freeboard,v[1]-surfaceWave(v[0],v[2],t).height);}const bow=toWorld(BOW_FAIRLEAD,p),path=mooringCurve(bow,anchor,ropeLength);assert.ok(Math.hypot(...sub(path[0],bow))<1e-9);assert.ok(Math.hypot(...sub(path.at(-1),anchor))<1e-9);maxError=Math.max(maxError,Math.abs(curveLength(path)-ropeLength));for(const v of path){minBed=Math.min(minBed,v[1]-floor(v));assert.ok(fishRadius(v)>1.9);}}
 assert.ok(freeboard>.50,freeboard);assert.ok(minBed>.50,minBed);assert.ok(maxError<.00001,maxError);
});
test('actual boat geometry fits five dedicated inspection aspect ratios, preserving original camera FOV',()=>{
 const pts=Object.values(data.batches).flatMap(vertices);for(const [w,h,mobile] of [[1440,900,false],[390,844,true],[320,568,true],[768,1024,false],[844,390,false]]){const v=boatInspectionComposition(w/h,mobile);assert.ok(Math.hypot(...sub(v.position,v.target))<70);for(const p of pts){const q=projectDirection(sub(toWorld(p),v.position),v.position,v.target,w/h,mobile);q[0]-=mobile?0:.2;q[1]+=mobile?.09:0;assert.ok(q[2]>0&&Math.abs(q[0])<.9&&Math.abs(q[1])<.9,`${w}x${h}: ${q}`);}}
 // The eastern cove clears the opening view. At both times of day,
 // the nearest corner of the boat sits beyond the right side of the frame.
 for(const theme of ['sunset','moonlight']){
  const v=overviewComposition(theme,false);
  for(const p of pts){
    const q=projectDirection(sub(toWorld(p),v.position),v.position,v.target,1.6,false);
    assert.ok(q[2]>0&&q[0]-.2+2*(theme==='sunset'?.087:.068)>1.02);
  }
 }
});
test('existing shadow budget covers new caster bounds without a third water or shadow pass',()=>{
 for(const key of [[-47,23,21],MOON_DIRECTION.map(x=>x*62)]){const b=cameraBasis(key,[0,0,0]),original=shadowRegionCorners(),points=[...original,...boatShadowPoints(key)];const bounds=(p,axis)=>{const q=p.map(v=>dot(v,axis));return [Math.min(...q)-.5,Math.max(...q)+.5];};const x=bounds(points,b.right),y=bounds(points,b.up),w=x[1]-x[0],h=y[1]-y[0],[tw,th]=shadowMapDimensions(1536,w,h);assert.ok(tw*th<=1536**2);for(const g of Object.values(data.batches))for(const p of vertices(g)){const v=toWorld(p);assert.ok(dot(v,b.right)>=x[0]&&dot(v,b.right)<=x[1]&&dot(v,b.up)>=y[0]&&dot(v,b.up)<=y[1]);}}
 const main=fs.readFileSync(new URL('../src/main.js',import.meta.url),'utf8');assert.match(main,/partitionWaterPasses\(\[model.root,model.boatRoot,model.outerRoot,lakebed,terrain\]\)/);assert.match(main,/extraShadowPoints:boatShadowPoints/);assert.match(main,/modelObjects:\[model.boatRoot,model.outerRoot\]/);
});
