import test from 'node:test';import assert from 'node:assert/strict';
import {chamferedBoxData,joineryBevel} from '../src/solid-box-v20.js';
import {partitionTimberFaces,compactTimberPart} from '../src/timber-detail-v20.js';
import {solarEntry,resolvedCausticWeight} from '../src/water-light-v20.js';
import fs from 'node:fs';
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const key=p=>p.map(x=>(Math.abs(x)<1e-8?0:x).toFixed(8)).join(',');
function checkSolid(g,dims){let volume=0;const edges=new Map();
 for(let i=0;i<g.index.length;i+=3){const ids=g.index.slice(i,i+3),[a,b,c]=ids.map(j=>g.position.slice(j*3,j*3+3));const n=cross(sub(b,a),sub(c,a));assert.ok(Math.hypot(...n)>1e-12);assert.ok(dot(n,g.normal.slice(ids[0]*3,ids[0]*3+3))>0);volume+=dot(a,cross(b,c))/6;
 for(let j=0;j<3;j++){const p=key(g.position.slice(ids[j]*3,ids[j]*3+3)),q=key(g.position.slice(ids[(j+1)%3]*3,ids[(j+1)%3]*3+3)),k=[p,q].sort().join('|'),v=edges.get(k)??[0,0];v[0]++;v[1]+=p<q?1:-1;edges.set(k,v);}}
 for(const e of edges.values())assert.deepEqual(e,[2,0]);assert.ok(volume>0&&volume<dims.reduce((a,b)=>a*b,1));for(let i=0;i<g.position.length;i++)assert.ok(Math.abs(g.position[i])<=dims[i%3]/2+1e-12);return volume;
}
test('small wood and stone dressing is closed and fits exactly within prior dimensions',()=>{
 for(const dims of [[.036,.21,.045],[.066,.49,.066],[.105,.09,2.5],[.18,.26,.045],[.018,.177,2.7]])for(const kind of ['wood','stone']){const r=joineryBevel(...dims,kind),g=chamferedBoxData(...dims,r);assert.equal(g.index.length/3,44);checkSolid(g,dims);}
 assert.equal(joineryBevel(.017,.2,.3,'wood'),0);assert.equal(joineryBevel(.1,.1,.1,'other'),0);assert.equal(joineryBevel(.1,.1,.1,'wood'),.003);assert.equal(joineryBevel(.1,.1,.1,'stone'),.006);
});
test('material partition preserves every original triangle and all positions and colours without duplicating surfaces',()=>{
 for(let axis=0;axis<3;axis++){const dims=[.16,.24,.32];dims[axis]=2.5;const g=chamferedBoxData(...dims,.003),s=partitionTimberFaces(g.position,g.normal,g.index,axis);assert.equal(s.end.length/3,4);assert.equal(s.side.length/3,40);
 const attrs={position:{array:Float32Array.from(g.position),itemSize:3},normal:{array:Float32Array.from(g.normal),itemSize:3},uv:{array:Float32Array.from(g.uv),itemSize:2},color:{array:Float32Array.from(g.position,(_,i)=>i%3*.2+.5),itemSize:3}};
 for(const [ids,uv] of [[s.side,null],[s.end,s.uv]]){const p=compactTimberPart(attrs,ids,uv);for(let i=0;i<ids.length;i++){const a=ids[i],b=p.index[i];for(const name of ['position','normal','color'])for(let j=0;j<3;j++)assert.equal(p.attributes[name][b*3+j],attrs[name].array[a*3+j]);if(uv)assert.ok(p.attributes.uv[b*2]>=0&&p.attributes.uv[b*2]<=1&&p.attributes.uv[b*2+1]>=0&&p.attributes.uv[b*2+1]<=1);}}
 }
});
test('sawn cross sections use isotropic UV scale and outward UV handedness, sloping cuts are not reclassified',()=>{
 const g=chamferedBoxData(.12,.24,2,.003),s=partitionTimberFaces(g.position,g.normal,g.index,2);for(let i=0;i<s.end.length;i+=3){const ids=s.end.slice(i,i+3),p=ids.map(j=>g.position.slice(j*3,j*3+3)),uv=ids.map(s.uv);const a=sub(uv[1],uv[0]),b=sub(uv[2],uv[0]);assert.ok(a[0]*b[1]-a[1]*b[0]>0);const len=Math.hypot(...sub(p[1],p[0]));assert.ok(Math.abs(Math.hypot(...a)/len-1/.24)<1e-9);}
 const skew=g.position.map((v,i)=>i%3===2?v+g.position[i-2]*.2:v);assert.equal(partitionTimberFaces(skew,g.normal,g.index,2).end.length,0);
});
test('sun entry is the opposite of transmitted travel and independent of viewer; unresolved caustics cost zero',()=>{
 const sun=[-47,23,21],len=Math.hypot(...sun),ior=1.333,x=sun[0]/len/ior,z=sun[2]/len/ior,cos=Math.sqrt(1-x*x-z*z);
 for(let d=0;d<5;d+=.01){const [a,b]=solarEntry(2,3,d,sun);assert.ok(Math.abs(a-x*d/cos-2)<1e-12);assert.ok(Math.abs(b-z*d/cos-3)<1e-12);assert.equal(resolvedCausticWeight(d,.20,.42),0);assert.equal(resolvedCausticWeight(d,.03,0),0);}
 assert.deepEqual(solarEntry(2,3,1,[0,1,0]),[2,3]);assert.equal(solarEntry(2,3,1,[0,-1,0]),null);assert.ok(resolvedCausticWeight(.5,.03,.42)>resolvedCausticWeight(2,.03,.42));
});
test('new endgrain field is deterministic and bounded across the complete cut face',()=>{
 const source=fs.readFileSync(new URL('../src/surface-materials.js',import.meta.url),'utf8');const code=source.slice(source.indexOf('const TAU'),source.indexOf('function textureFromPixels')).replace('THREE.MathUtils.lerp','((a,b,t)=>(1-t)*a+t*b)');const field=new Function(`${code}\nreturn field`)();let min=1,max=0;
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){const q=field('endgrain',x/256,y/256);assert.ok(q.color.every(v=>v>=0&&v<=1));assert.ok(q.height>=0&&q.height<=1);assert.ok(q.roughness>=0&&q.roughness<=1);min=Math.min(min,q.color[0]);max=Math.max(max,q.color[0]);}assert.ok(max-min>.12);
});

test('off-centre seeded timber cuts are bounded and narrow planks omit the central pith',()=>{
 const g=chamferedBoxData(.045,.21,.5,.003);for(let seed=1;seed<=200;seed++){const s=partitionTimberFaces(g.position,g.normal,g.index,2,seed);const uv=s.end.map(s.uv);assert.ok(uv.every(p=>p.every(v=>v>=0&&v<=1)));for(const sign of [-1,1]){const cut=s.end.filter(i=>Math.sign(g.normal[i*3+2])===sign).map(s.uv);assert.ok(Math.min(...cut.map(p=>p[0]))>.53||Math.max(...cut.map(p=>p[0]))<.47);}}
});
