// Smooth implicit union of the mature scaffold only. Fine branches retain the
// actual swept surfaces used for their flower/leaf attachments. The grid is
// sparse, and tetrahedral extraction welds shared edge vertices.
import {add,sub,mul,dot,cross,unit,woodRings,woodMesh} from './plant-tube-v33.js';
import {plantCurve} from './plant-layout.js';
const corners=Array.from({length:8},(_,i)=>[i&1,(i>>1)&1,(i>>2)&1]);
const smin=(a,b,k)=>Math.min(a,b)-Math.max(k-Math.abs(a-b),0)**2/(4*k);
export function fusedScaffold(branches,step=.030){
  const selected=branches.filter(b=>b.parent<0||b.parent===0),curves=selected.map(b=>woodRings(plantCurve(b.points),b));
  const all=curves.flatMap(c=>c.rings);const pad=.064;
  const lo=[0,1,2].map(a=>Math.floor(Math.min(...all.map(r=>r.center[a]-r.radius-pad))/step)-2),hi=[0,1,2].map(a=>Math.ceil(Math.max(...all.map(r=>r.center[a]+r.radius+pad))/step)+2);
  const nx=hi[0]-lo[0]+1,ny=hi[1]-lo[1]+1,nz=hi[2]-lo[2]+1,plane=nx*ny;
  const id=(x,y,z)=>x+y*nx+z*plane,ijk=k=>[k%nx,Math.floor(k/nx)%ny,Math.floor(k/plane)];
  const world=(x,y,z)=>[(x+lo[0]+.173)*step,(y+lo[1]+.307)*step,(z+lo[2]+.419)*step];
  const field=new Map();
  for(const {rings} of curves){
    const branchField=new Map();
    for(let i=0;i<rings.length-1;i++){
      const a=rings[i],b=rings[i+1],d=sub(b.center,a.center),den=dot(d,d),rad=Math.max(a.radius,b.radius)+pad;
      const start=[0,1,2].map(k=>Math.max(0,Math.floor((Math.min(a.center[k],b.center[k])-rad)/step)-lo[k]));
      const end=[0,1,2].map(k=>Math.min(hi[k]-lo[k],Math.ceil((Math.max(a.center[k],b.center[k])+rad)/step)-lo[k]));
      for(let z=start[2];z<=end[2];z++)for(let y=start[1];y<=end[1];y++)for(let x=start[0];x<=end[0];x++){
        const dx=(x+lo[0]+.173)*step-a.center[0];
        const dy=(y+lo[1]+.307)*step-a.center[1];
        const dz=(z+lo[2]+.419)*step-a.center[2];
        const t=Math.max(0,Math.min(1,(dx*d[0]+dy*d[1]+dz*d[2])/den));
        const dist=Math.hypot(dx-t*d[0],dy-t*d[1],dz-t*d[2])-(a.radius+(b.radius-a.radius)*t);
        if(dist>pad)continue;const k=id(x,y,z);if(dist<(branchField.get(k)??pad))branchField.set(k,dist);
      }
    }
    for(const [k,v] of branchField)field.set(k,smin(field.get(k)??pad,v,.036));
  }
  const cells=new Set(),get=k=>field.get(k)??pad;
  for(const [k,v] of field){if(v>=0)continue;const [x,y,z]=ijk(k);for(const [a,b,c] of corners)if(x>=a&&y>=b&&z>=c)cells.add(id(x-a,y-b,z-c));}
  const position=[],normal=[],uv=[],index=[],vertexCache=new Map();
  const offsets=corners.map(([x,y,z])=>id(x,y,z));
  // Fixed Freudenthal subdivision; adjoining cubes choose identical face
  // diagonals. This resolves the ambiguous saddle cases in surface nets.
  const tets=[[0,1,3,7],[0,3,2,7],[0,2,6,7],[0,6,4,7],[0,4,5,7],[0,5,1,7]];
  for(const k of cells){
    const values=offsets.map(o=>get(k+o));if(values.every(v=>v<0)||values.every(v=>v>=0))continue;
    const p=ijk(k),points=corners.map(c=>world(p[0]+c[0],p[1]+c[1],p[2]+c[2]));
    const vertex=(a,b)=>{const i=k+offsets[a],j=k+offsets[b],key=i<j?`${i}:${j}`:`${j}:${i}`;if(vertexCache.has(key))return vertexCache.get(key);const t=values[a]/(values[a]-values[b]),q=add(points[a],mul(sub(points[b],points[a]),t)),v=position.length/3;position.push(...q);normal.push(0,0,0);uv.push((q[0]*.83+q[2]*.56)*2.6,q[1]/.9);vertexCache.set(key,v);return v;};
    for(const tet of tets){const inside=tet.filter(i=>values[i]<0),outside=tet.filter(i=>values[i]>=0);if(!inside.length||!outside.length)continue;
      const mid=ids=>mul(ids.reduce((a,i)=>add(a,points[i]),[0,0,0]),1/ids.length),out=sub(mid(outside),mid(inside));
      let poly;
      if(inside.length===1)poly=outside.map(i=>vertex(inside[0],i));
      else if(outside.length===1)poly=inside.map(i=>vertex(i,outside[0]));
      else poly=[vertex(inside[0],outside[0]),vertex(inside[0],outside[1]),vertex(inside[1],outside[1]),vertex(inside[1],outside[0])];
      const [a,b,c]=poly.slice(0,3).map(i=>position.slice(i*3,i*3+3));if(dot(cross(sub(b,a),sub(c,a)),out)<0)poly.reverse();
      index.push(poly[0],poly[1],poly[2]);if(poly.length===4)index.push(poly[0],poly[2],poly[3]);
    }
  }
  // A sub-voxel taper may leave tiny separate tetrahedral shells. Keep only
  // the connected scaffold containing the trunk; never draw floating chips.
  const parent=Int32Array.from({length:position.length/3},(_,i)=>i);
  function find(i){let root=i;while(parent[root]!==root)root=parent[root];while(parent[i]!==i){const next=parent[i];parent[i]=root;i=next;}return root;}
  for(let i=0;i<index.length;i+=3){const a=find(index[i]);parent[find(index[i+1])]=a;parent[find(index[i+2])]=a;}
  const sizes=new Map();for(let i=0;i<parent.length;i++){const k=find(i);sizes.set(k,(sizes.get(k)??0)+1);}
  const largest=[...sizes].sort((a,b)=>b[1]-a[1])[0][0],remap=new Int32Array(parent.length).fill(-1),p2=[],uv2=[],i2=[];
  for(let i=0;i<parent.length;i++)if(find(i)===largest){remap[i]=p2.length/3;p2.push(...position.slice(i*3,i*3+3));uv2.push(...uv.slice(i*2,i*2+2));}
  for(let i=0;i<index.length;i+=3)if(remap[index[i]]>=0)i2.push(remap[index[i]],remap[index[i+1]],remap[index[i+2]]);
  position.length=uv.length=index.length=normal.length=0;
  for(const v of p2)position.push(v);for(const v of uv2)uv.push(v);for(const v of i2)index.push(v);for(let i=0;i<p2.length;i++)normal.push(0);
  for(let i=0;i<index.length;i+=3){const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3,n=cross(sub(position.slice(b,b+3),position.slice(a,a+3)),sub(position.slice(c,c+3),position.slice(a,a+3)));for(const o of [a,b,c])for(let k=0;k<3;k++)normal[o+k]+=n[k];}
  for(let i=0;i<normal.length;i+=3){const n=unit(normal.slice(i,i+3));normal[i]=n[0];normal[i+1]=n[1];normal[i+2]=n[2];}
  return {position,normal,uv,index,scaffoldIds:selected.map(b=>b.id),gridStep:step,removedComponents:sizes.size-1};
}
export function peachWoodMeshes(plan){
  const scaffold=fusedScaffold(plan.branches),ids=new Set(scaffold.scaffoldIds);
  return [{data:scaffoldBarkUV(scaffold,plan.branches),young:false,scaffold:true},...plan.branches.filter(b=>!ids.has(b.id)).map(b=>({data:woodMesh(woodRings(plantCurve(b.points),b)),young:b.r0<.012,branch:b.id}))];
}

// Branch-aligned cylindrical bark mapping. Vertices are duplicated only at UV
// charts; positions/normals stay identical. This avoids the planar projection
// stretching bark horizontally at roots and along angled scaffold limbs.
export function scaffoldBarkUV(mesh,branches){
  const curves=branches.filter(b=>mesh.scaffoldIds.includes(b.id)).map(b=>woodRings(plantCurve(b.points),b));
  const segments=curves.map(c=>c.rings.slice(0,-1).map((a,i)=>{
    const b=c.rings[i+1],d=sub(b.center,a.center);return {a,b,d,den:dot(d,d),i,count:c.rings.length-1,length:c.length};}));
  const N=mesh.position.length/3,choice=new Uint16Array(N),cache=new Map();
  // Choose the closest surface first. Only the winning segment needs a
  // transported frame and cylindrical coordinates. Avoid temporary arrays
  // and atan2 calls for every trial segment of every branch at startup.
  function project(p,bi){
    let best=Infinity,winner=null,u=0,branch=bi;
    const end=bi<0?segments.length:bi+1;
    for(let bIndex=Math.max(0,bi);bIndex<end;bIndex++)for(const s of segments[bIndex]){
      const a=s.a,b=s.b,d=s.d,x=p[0]-a.center[0],y=p[1]-a.center[1],z=p[2]-a.center[2];
      const t=Math.max(0,Math.min(1,(x*d[0]+y*d[1]+z*d[2])/s.den)),r=a.radius+(b.radius-a.radius)*t;
      const dx=x-t*d[0],dy=y-t*d[1],dz=z-t*d[2];
      if(dx*dx+dy*dy+dz*dz>(best+r)**2)continue;
      const len=Math.hypot(dx,dy,dz),cost=Math.abs(len-r)+.06*len;
      if(cost<best){best=cost;winner=s;u=t;branch=bIndex;}
    }
    const {a,b,d,i,count,length}=winner;
    const off=sub(sub(p,a.center),mul(d,u));
    const n=unit(add(mul(a.n,1-u),mul(b.n,u))),q=unit(add(mul(a.q,1-u),mul(b.q,u)));
    return {u:Math.atan2(dot(off,q),dot(off,n))/(2*Math.PI)+.5,v:(i+u)/count*length/.9,cost:best,branch};
  }
  for(let i=0;i<N;i++){
    const selectedUV=project(mesh.position.slice(i*3,i*3+3),-1);
    choice[i]=selectedUV.branch;cache.set(i*segments.length+selectedUV.branch,selectedUV);
  }
  const position=[],normal=[],uv=[],index=[],mapped=new Map();
  const repeats=curves.map(c=>Math.max(1,Math.round(c.rings[0].radius*2*Math.PI/.42)));
  for(let i=0;i<mesh.index.length;i+=3){
    const face=mesh.index.slice(i,i+3),ids=face.map(j=>choice[j]);const b=ids[0]===ids[1]||ids[0]===ids[2]?ids[0]:ids[1]===ids[2]?ids[1]:ids[0];
    const coords=face.map(j=>{const key=j*segments.length+b;if(!cache.has(key))cache.set(key,project(mesh.position.slice(j*3,j*3+3),b));return cache.get(key);});
    const wrap=Math.max(...coords.map(p=>p.u))-Math.min(...coords.map(p=>p.u))>.5;
    for(let k=0;k<3;k++){
      const j=face[k],c=coords[k],shift=wrap&&c.u<.5?1:0,key=(j*segments.length+b)*2+shift;
      if(!mapped.has(key)){mapped.set(key,position.length/3);position.push(...mesh.position.slice(j*3,j*3+3));normal.push(...mesh.normal.slice(j*3,j*3+3));uv.push((c.u+shift)*repeats[b],c.v);}
      index.push(mapped.get(key));
    }
  }
  return {...mesh,position,normal,uv,index};
}
