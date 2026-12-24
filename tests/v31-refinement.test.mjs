import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {VERSES,VIEW_LABELS,defaultVerse,validTheme,validView,cameraFlight,sampleFlight} from '../src/view-state-v31.js';
import {viewDestination,viewLimits,viewOffset} from '../src/view-destinations-v31.js';
import {createBoatGeometry,turnedVessel,CUP_PROFILE,TEA_TOP,ANCHOR_EYE_HEIGHT,roofY,toWorld,boatPose,BOAT} from '../src/boat-geometry-v30.js';
import {WATER_LEVEL} from '../src/water-optics.js';
const names=Object.keys(VIEW_LABELS),screens=[[1440,900,false],[390,844,true],[320,568,true],[768,1024,false],[844,390,false]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dist=(a,b)=>Math.hypot(...sub(a,b));
const data=createBoatGeometry();
test('the original eight lines and four theme/view associations are preserved and every view is reachable from the menu',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),menu=html.match(/id="view-menu"[\s\S]*?<\/div>/)[0];
 assert.deepEqual(new Set([...menu.matchAll(/data-view="([^"]+)"/g)].map(m=>m[1])),new Set(names));
 for(const [i,v] of VERSES.entries()){assert.ok(validTheme(v.theme)&&validView(v.view));assert.ok(html.includes(v.lines[0]+'<br />'+v.lines[1]));assert.equal(v.theme,i===0||i===3?'moonlight':'sunset');}
 assert.equal(defaultVerse('moonlight'),0);assert.equal(defaultVerse('sunset'),2);assert.equal(validView('__proto__'),false);assert.equal(validTheme('anything'),false);
});
test('all production camera endpoints satisfy distance, polar and above-water limits; boat projection is centered',()=>{
 for(const [w,h,mobile] of screens)for(const theme of ['sunset','moonlight'])for(const name of names){const v=viewDestination(name,theme,w/h,mobile),l=viewLimits(name,v.target),r=dist(v.position,v.target),p=Math.acos((v.position[1]-v.target[1])/r);assert.ok(r>=l.minDistance&&r<=l.maxDistance,`${name}: ${r}`);assert.ok(p>=l.minPolarAngle&&p<=l.maxPolarAngle,`${name}: ${p}`);assert.ok(v.position[1]>=WATER_LEVEL+.22);assert.equal(viewOffset(name,w,h,mobile)===null,name==='boat'||name==='fish'||name==='gallery');}
 assert.equal(viewDestination('not-a-view'),null);
});
test('all directed preset pairs, 101 samples each, have finite flight poses, exact endpoints and safe water clearance',()=>{
 let count=0;for(const [w,h,mobile] of screens)for(const theme of ['sunset','moonlight']){const views=names.map(n=>viewDestination(n,theme,w/h,mobile));for(const a of views)for(const b of views){const f=cameraFlight(a.position,a.target,b.position,b.target);assert.deepEqual(sampleFlight(f,0),a);assert.deepEqual(sampleFlight(f,1),b);for(let i=0;i<=100;i++){const s=sampleFlight(f,i/100,WATER_LEVEL+.22);assert.ok([...s.position,...s.target].every(Number.isFinite));assert.ok(s.position[1]>=WATER_LEVEL+.22-1e-9);assert.ok(dist(s.position,s.target)>1);count++;}}}assert.equal(count,names.length**2*screens.length*2*101);
});
test('opposed camera offsets use the short angular path without collapsing through the target',()=>{
 const f=cameraFlight([8,3,0],[0,0,0],[-8,3,0],[0,0,0]);for(let i=0;i<=100;i++)assert.ok(dist(sampleFlight(f,i/100).position,[0,0,0])>=8);
});
test('hollow cup mesh is a closed positive-volume vessel with finite wall and floor thickness',()=>{
 const g=turnedVessel(0,0,0,CUP_PROFILE,24).result(),p=i=>g.position.slice(i*3,i*3+3),edges=new Map();let volume=0;for(let i=0;i<g.index.length;i+=3){const [a,b,c]=g.index.slice(i,i+3),x=p(a),y=p(b),z=p(c);volume+=(x[0]*(y[1]*z[2]-y[2]*z[1])+x[1]*(y[2]*z[0]-y[0]*z[2])+x[2]*(y[0]*z[1]-y[1]*z[0]))/6;for(const [u,v] of [[a,b],[b,c],[c,a]]){const k=u<v?`${u}:${v}`:`${v}:${u}`,e=edges.get(k)??[0,0];e[0]++;e[1]+=u<v?1:-1;edges.set(k,e);}}
 assert.ok([...edges.values()].every(([n,w])=>n===2&&w===0));assert.ok(volume>0&&volume<Math.PI*.053**2*.068);assert.ok(CUP_PROFILE.at(-1)[1]>=.01);assert.equal(TEA_TOP,.72+.065/2);
});
test('lantern UV seams are split without discontinuous normals; added joinery remains in the same 14 materials',()=>{
 const g=data.batches.paper;for(let r=0;r<=12;r++){const a=r*25,b=a+24;assert.ok(dist(g.position.slice(3*a,3*a+3),g.position.slice(3*b,3*b+3))<1e-10);assert.equal(g.uv[a*2],0);assert.equal(g.uv[b*2],1);assert.deepEqual(g.normal.slice(3*a,3*a+3),g.normal.slice(3*b,3*b+3));}
 assert.equal(Object.keys(data.batches).length,14);assert.equal(data.features.capitalBlocks,12);assert.equal(data.features.roofKnees,12);assert.equal(data.features.lowerFretwork,40);assert.equal(data.features.fretLinks,160);assert.equal(data.features.teaCups,2);assert.ok(roofY(-4.18,1.63)>roofY(0,1.63));assert.equal(ANCHOR_EYE_HEIGHT,.60);
});
