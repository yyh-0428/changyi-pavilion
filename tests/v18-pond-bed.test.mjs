import test from 'node:test';
import assert from 'node:assert/strict';
import {BED_GRID,createBedGrid,gridHeight,gridBounds,planBedStones,stoneGeometryData,createStonePatches,sedimentTexel,originalBedHeight,habitatRectCap,createBedOcclusion} from '../src/pond-bed.js';
import {sampleHabitat,bottomHeight} from '../src/fish-habitat.js';
import {splitBankFaces,TURF_EDGE_Y,bankFoundation} from '../src/bank-soil.js';
import {WATER_LEVEL} from '../src/water-optics.js';
const g=createBedGrid(),plan=planBedStones(g);
test('basin grid has positive normals, no holes, original footprint, and does not rise into the old floor',()=>{
 assert.equal(g.position.length/3,53261);assert.equal(g.index.length/3,105600);
 for(let i=0;i<g.height.length;i++){assert.ok(Number.isFinite(g.height[i]));assert.ok(g.height[i]<=g.original[i]+1e-6);}
 for(let j=0;j<=BED_GRID.nz;j++)for(const i of [0,BED_GRID.nx])assert.ok(g.height[j*(BED_GRID.nx+1)+i]<=-5.05); // continuous shelf replaces the old rectangular depression
 for(let i=0;i<g.index.length;i+=3){const [a,b,c]=Array.from(g.index.slice(i,i+3),x=>x*3);const ux=g.position[b]-g.position[a],uz=g.position[b+2]-g.position[a+2],vx=g.position[c]-g.position[a],vz=g.position[c+2]-g.position[a+2];assert.ok(uz*vx-ux*vz>0);}
});
test('exact clipped-grid bounds enclose dense samples and never exceed enclosing bounds',()=>{
 for(let i=0;i<500;i++){const x=Math.sin(i*19.17)*17,z=Math.cos(i*7.71)*20,r=.06+(i%20)*.026;const b=gridBounds(g.original,x,z,r);for(let j=0;j<=8;j++)for(let k=0;k<=8;k++){const h=gridHeight(g.original,x-r+2*r*j/8,z-r+2*r*k/8);assert.ok(h>=b.min-1e-6&&h<=b.max+1e-6);}}
});
test('all stone bodies are closed, outward-wound, embedded, separated and below previous bed envelope',()=>{
 let smallest=Infinity,maxTop=-Infinity,triangles=0;const stones=plan.stones;assert.ok(stones.length>500);assert.ok(stones.some(s=>s.top>-1));
 for(let k=0;k<stones.length;k++){
  const s=stones[k],a=stoneGeometryData(s),edges=new Map();let volume=0;triangles+=a.index.length/3;const p=a.position;
  assert.ok(s.base<gridHeight(g.height,s.x,s.z));assert.ok(s.top>gridHeight(g.height,s.x,s.z));assert.ok(s.top<WATER_LEVEL-.04);assert.ok(s.top<=habitatRectCap(s.x,s.z,s.bound)-.00399);maxTop=Math.max(maxTop,s.top);
  for(let i=0;i<p.length;i+=3){const [x,y,z]=p.slice(i,i+3);assert.ok(Math.hypot(x-s.x,z-s.z)<=s.bound+1e-7);assert.ok(y<=gridHeight(g.original,x,z)-.01399);}
  for(let i=0;i<a.index.length;i+=3){const [ia,ib,ic]=a.index.slice(i,i+3);for(const [u,v] of [[ia,ib],[ib,ic],[ic,ia]]){const key=u<v?`${u},${v}`:`${v},${u}`;const e=edges.get(key)??[0,0];e[0]++;e[1]+=u<v?1:-1;edges.set(key,e);}const A=p.slice(ia*3,ia*3+3),B=p.slice(ib*3,ib*3+3),C=p.slice(ic*3,ic*3+3);volume+=(A[0]-s.x)*((B[1]-s.base)*(C[2]-s.z)-(B[2]-s.z)*(C[1]-s.base))+(A[1]-s.base)*((B[2]-s.z)*(C[0]-s.x)-(B[0]-s.x)*(C[2]-s.z))+(A[2]-s.z)*((B[0]-s.x)*(C[1]-s.base)-(B[1]-s.base)*(C[0]-s.x));}
  assert.ok(volume>0);for(const e of edges.values())assert.deepEqual(e,[2,0]);
  for(let l=0;l<k;l++){const t=stones[l],gap=Math.hypot(s.x-t.x,s.z-t.z)-s.bound-t.bound;smallest=Math.min(smallest,gap);assert.ok(gap>=.008-1e-9);}
 }
 console.log('bed stones',JSON.stringify({count:stones.length,triangles,minFootprintGap:smallest,maxTop,shallow:stones.filter(s=>s.top>-2).length,patches:createStonePatches(stones).size}));
});
test('dense fish-habitat floor test preserves the conservative bound',()=>{
 const out=new Float64Array(4);let worst=-Infinity,n=0;for(let z=-15;z<=15;z+=.06)for(let x=-16;x<=16;x+=.06){sampleHabitat(x,z,out);if(out[0]<=0)continue;n++;worst=Math.max(worst,gridHeight(g.height,x,z)-bottomHeight(x,z));}
 assert.ok(worst<=1e-6,`new ground above habitat ceiling ${worst}`);console.log('habitat floor',JSON.stringify({samples:n,worst}));
});
test('grit material periodicity and bounded channels including physical height',()=>{
 let min=Infinity,max=-Infinity;for(let j=0;j<40;j++)for(let i=0;i<40;i++){const u=i/39,v=j/39,a=sedimentTexel(u,v),b=sedimentTexel(u+1,v-1);for(const k of ['height','roughness'])assert.ok(Math.abs(a[k]-b[k])<1e-9);for(let c=0;c<3;c++)assert.ok(Math.abs(a.color[c]-b.color[c])<1e-9&&a.color[c]>=0&&a.color[c]<=1);min=Math.min(min,a.height);max=Math.max(max,a.height);assert.ok(a.roughness>=.65&&a.roughness<=1);}
 assert.ok(max-min>.12);
});
test('bank clipping partitions original surface without cracks, area loss or changes to lawn UV',()=>{
 const data={position:[0,0,0,1,-.4,0,0,-.4,1],normal:[0,1,0,0,1,0,0,1,0],uv:[0,0,1,0,0,1],color:[1,1,1,1,1,1,1,1,1]};const {turf,earth}=splitBankFaces(data,0);
 const area=p=>{let sum=0;for(let i=0;i<p.length;i+=9){const a=p.slice(i,i+3),b=p.slice(i+3,i+6).map((v,k)=>v-a[k]),c=p.slice(i+6,i+9).map((v,k)=>v-a[k]);sum+=Math.hypot(b[1]*c[2]-b[2]*c[1],b[2]*c[0]-b[0]*c[2],b[0]*c[1]-b[1]*c[0])/2;}return sum;};
 assert.ok(Math.abs(area(turf.position)+area(earth.position)-area(data.position))<1e-10);for(let i=1;i<turf.position.length;i+=3)assert.ok(turf.position[i]>=TURF_EDGE_Y-1e-10);for(let i=1;i<earth.position.length;i+=3)assert.ok(earth.position[i]<=TURF_EDGE_Y+1e-10);
 for(let i=0;i<turf.position.length/3;i++){assert.ok(Math.abs(turf.uv[i*2]-turf.position[i*3])<1e-10);assert.ok(Math.abs(turf.uv[i*2+1]-turf.position[i*3+2])<1e-10);}
});

test('bank foundation uses the exact existing bottom perimeter and continuously embeds in the new bed',()=>{
 const p=[];for(let i=0;i<64;i++){const a=i/64*Math.PI*2;p.push(Math.cos(a)*6.8,-.275,Math.sin(a)*6.8*.89);p.push(Math.cos(a)*6.22,.275,Math.sin(a)*6.22*.89);}p.push(0,-.275,0);
 const f=bankFoundation(p,-.32,0,0,(x,z,r)=>gridBounds(g.height,x,z,r));assert.equal(f.rim.length,64);assert.ok(f.lower.some(v=>v<f.top-.2));
 for(let i=0;i<f.rim.length;i++){const j=(i+1)%f.rim.length,a=f.rim[i],b=f.rim[j];for(let k=0;k<=20;k++){const t=k/20,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,y=f.lower[i]+(f.lower[j]-f.lower[i])*t;assert.ok(y<gridHeight(g.height,x,z)-.075);}}
});

test('static contact occlusion is localized, deterministic and neutral outside stone footprints',()=>{
 const s={x:0,z:0,radius:.32,stretch:.75,yaw:.4},a=createBedOcclusion([s],{size:128,x0:-2,z0:-2,width:4,depth:4}),b=createBedOcclusion([s],{size:128,x0:-2,z0:-2,width:4,depth:4});
 assert.deepEqual(a.data,b.data);assert.equal(a.data[0],255);assert.ok(a.data[64*128+64]<190);assert.ok(a.data[64*128+96]===255);assert.ok(a.visited<128**2*.08);assert.ok(a.data.every(x=>x>=160&&x<=255));
});
