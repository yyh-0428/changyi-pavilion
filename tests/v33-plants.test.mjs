import test from 'node:test';
import assert from 'node:assert/strict';
import {PEACH_SITES,plantCurve,createPeachPlan,plantingClearance} from '../src/plant-layout.js';
import {fusedScaffold,scaffoldBarkUV} from '../src/plant-scaffold-v33.js';
import {sampledBranch,unexpectedWoodContact} from '../src/plant-clearance-v33.js';
import {woodRings,woodMesh,ringAttachment,sub,cross,dot} from '../src/plant-tube-v33.js';
import {peachLeafMesh,peachFlowerMesh,ornamentFrame} from '../src/plant-organ-v34.js';
import {plantDetailAt} from '../src/plant-lod-v33.js';
import {POT_SITES,IRIS_SITES,irisClumps,gardenPlantFootprint} from '../src/garden-planting-v33.js';
const plans=PEACH_SITES.map(createPeachPlan),scaffolds=plans.map(p=>fusedScaffold(p.branches));
const L=Array.from({length:4},(_,i)=>[peachLeafMesh(i,false),peachLeafMesh(i,true),peachLeafMesh(i,'medium')]),F=Array.from({length:3},(_,i)=>[peachFlowerMesh(false,i),peachFlowerMesh('medium',i),peachFlowerMesh(true,i)]);
// Reuse the exact triangle planes. Projected AABBs skip triangles a ray
// cannot intersect; the same odd/even test remains, without repeated slices.
const ray=[.814,.353,.462],rayTriangles=new WeakMap();
function inside(m,o){
  if(!rayTriangles.has(m)){
    const triangles=[];
    for(let i=0;i<m.index.length;i+=3){const [a,b,c]=m.index.slice(i,i+3).map(j=>m.position.slice(j*3,j*3+3)),e1=sub(b,a),e2=sub(c,a),h=cross(ray,e2),det=dot(e1,h);
      if(Math.abs(det)<1e-10)continue;
      const pr=p=>[p[1]-p[0]*ray[1]/ray[0],p[2]-p[0]*ray[2]/ray[0]],pts=[a,b,c].map(pr);
      triangles.push({a,e1,e2,h,det,minY:Math.min(...pts.map(p=>p[0])),maxY:Math.max(...pts.map(p=>p[0])),minZ:Math.min(...pts.map(p=>p[1])),maxZ:Math.max(...pts.map(p=>p[1]))});
    }rayTriangles.set(m,triangles);
  }
  const py=o[1]-o[0]*ray[1]/ray[0],pz=o[2]-o[0]*ray[2]/ray[0];let count=0;
  for(const t of rayTriangles.get(m)){if(py<t.minY-1e-9||py>t.maxY+1e-9||pz<t.minZ-1e-9||pz>t.maxZ+1e-9)continue;
    const s=sub(o,t.a),u=dot(s,t.h)/t.det;if(u<0||u>1)continue;const q=cross(s,t.e1),v=dot(ray,q)/t.det;if(v<0||u+v>1)continue;if(dot(t.e2,q)/t.det>1e-7)count++;
  }return count%2===1;
}
function validate(m){assert.equal(m.normal.length,m.position.length);assert.equal(m.uv.length,m.position.length/3*2);assert.ok(m.position.every(Number.isFinite)&&m.normal.every(Number.isFinite)&&m.uv.every(Number.isFinite));for(let i=0;i<m.normal.length;i+=3)assert.ok(Math.abs(Math.hypot(...m.normal.slice(i,i+3))-1)<1e-5);}
test('mature root and scaffold surface is a connected oriented closed shell; UV charts preserve every triangle',()=>{
  for(let k=0;k<plans.length;k++){
    const m=scaffolds[k];validate(m);const edges=new Map(),used=new Set(),parents=Int32Array.from({length:m.position.length/3},(_,i)=>i);
    function find(x){while(parents[x]!==x){parents[x]=parents[parents[x]];x=parents[x];}return x;}
    let volume=0;for(let i=0;i<m.index.length;i+=3){const ids=m.index.slice(i,i+3),[a,b,c]=ids.map(i=>m.position.slice(i*3,i*3+3));assert.ok(Math.hypot(...cross(sub(b,a),sub(c,a)))>0);volume+=dot(a,cross(b,c))/6;
      for(let j=0;j<3;j++){const a=ids[j],b=ids[(j+1)%3],key=a<b?`${a}:${b}`:`${b}:${a}`,v=edges.get(key)??[0,0];v[0]++;v[1]+=a<b?1:-1;edges.set(key,v);parents[find(a)]=find(b);used.add(a);}}
    assert.ok(volume>0);assert.ok([...edges.values()].every(e=>e[0]===2&&e[1]===0));assert.equal(new Set([...used].map(find)).size,1);
    const chart=scaffoldBarkUV(m,plans[k].branches);validate(chart);assert.equal(chart.index.length,m.index.length);for(let i=0;i<m.index.length;i++){const a=m.index[i],b=chart.index[i];assert.deepEqual(chart.position.slice(b*3,b*3+3),m.position.slice(a*3,a*3+3));}
  }
});
test('all secondary branch bases lie inside the actual fused parent surface',()=>{
  for(let k=0;k<plans.length;k++){const p=plans[k],m=scaffolds[k],ids=new Set(m.scaffoldIds);for(const b of p.branches)if(!ids.has(b.id)&&ids.has(b.parent))assert.ok(inside(m,b.points[0]),`${p.site.id} disconnected branch ${b.id}`);}
});
test('rerouted exposed branches have no detected non-junction capsule contacts',()=>{
  for(const p of plans){const s=p.branches.map(b=>sampledBranch(b,plantCurve(b.points)));for(let i=0;i<s.length;i++)for(let j=0;j<i;j++)assert.ok(!unexpectedWoodContact(s[i],s[j]),`${p.site.id} ${i}/${j}`);assert.ok(p.branches.length>=240&&p.flowers.length>=2200);}
});
test('actual high and low leaf/flower vertices keep eave clearance and attachment halfspace',()=>{
  let checked=0,min=Infinity;for(let k=0;k<plans.length;k++){
    const p=plans[k],site=p.site,rings=p.branches.map(b=>woodRings(plantCurve(b.points),b));
    for(const m of [scaffolds[k],...p.branches.filter(b=>!scaffolds[k].scaffoldIds.includes(b.id)).map(b=>woodMesh(rings[b.id]))]){
      for(let i=0;i<m.position.length;i+=3){const q=m.position.slice(i,i+3),clear=plantingClearance(site,...q);min=Math.min(min,clear);assert.ok(clear>0);}
    }
    for(const [items,flower] of [[p.leaves,false],[p.flowers,true]])for(const item of items){
      const attach=ringAttachment(rings[item.branch],item.ring,item.angle);assert.ok(Math.abs(Math.hypot(...sub(attach.surface,item.node))-.00045)<1e-8);assert.ok(dot(item.axis,attach.radial)>.7);
      const f=ornamentFrame(item,flower),k=item.scale;
      const rad=[f.x,f.y,f.z].map(v=>k*dot(v,attach.radial));
      for(const m of flower?F[item.slot]:L[item.slot]){const a=m.position;for(let i=0;i<a.length;i+=3){const x=a[i],y=a[i+1],z=a[i+2];
        const wx=item.node[0]+k*(x*f.x[0]+y*f.y[0]+z*f.z[0]),wy=item.node[1]+k*(x*f.x[1]+y*f.y[1]+z*f.z[1]),wz=item.node[2]+k*(x*f.x[2]+y*f.y[2]+z*f.z[2]);
        const clear=plantingClearance(site,wx,wy,wz);min=Math.min(min,clear);if(!(clear>0))assert.fail(`eave ${site.id} ${item.branch} ${clear}`);if(y>(flower?.0055:.010)&&x*rad[0]+y*rad[1]+z*rad[2]-.00045<-.0045)assert.fail(`organ halfspace ${site.id} ${item.branch} ${item.slot}`);checked++;}}


    }
  }console.log('plant audit: organ vertices',checked,'minimum conservative eave margin',min);
});
test('both LOD templates are bounded, finite and attachment-identical; detail hysteresis is stable',()=>{
  for(const m of [...L.flat(),...F.flat()])validate(m);assert.ok(F[0][0].index.length/F[0][2].index.length<.3);assert.ok(L[0][0].index.length/L[0][1].index.length<.65);
  assert.equal(plantDetailAt(10,900,39),false);assert.equal(plantDetailAt(3,900,39),true);assert.equal(plantDetailAt(8,900,39,false),false);assert.equal(plantDetailAt(8,900,39,true),true);
});
test('pots and iris roots are buried into the established ground and excluded from grass placement',()=>{
  for(const p of POT_SITES){assert.ok(Math.abs(p.y+.01-(-.07))<.01);const x=4.7+Math.cos(.57)*p.x+Math.sin(.57)*p.z,z=16.3-Math.sin(.57)*p.x+Math.cos(.57)*p.z;assert.ok(gardenPlantFootprint(x,z,false));}
  for(const [i,s] of IRIS_SITES.entries()){assert.ok(s.y<(s.island?-.045:-.07));for(const c of irisClumps(i))assert.ok(gardenPlantFootprint(s.x+c.x,s.z+c.z,s.island));}
});
