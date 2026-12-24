import {Box3,Vector3} from 'three';

// Sort a fixed, opaque hillside once into narrow angular strips. Triangles
// straddling two strips keep their three vertices and belong to one strip.
// Conservative bounds include the complete triangle, not just its centre.
export function landscapeRange(g,linear=false){
  const idx=g.index,p=g.attributes.position;
  if(!idx||idx.count<3600||g.groups.length||g.drawRange.start||g.drawRange.count!==Infinity||
    p?.itemSize!==3||p.isInterleavedBufferAttribute||p.normalized)return null;
  if(!g.boundingBox)g.computeBoundingBox();
  const c=g.boundingBox.getCenter(new Vector3()),r=Math.hypot(c.x,c.z);
  if(!linear&&r<1)return null;
  const x=c.x/(r||1),z=c.z/(r||1),divisions=Math.min(96,Math.ceil(idx.count/720));
  // Local tangent divided by radial distance is monotone across a tile.
  // The offset prevents an extreme angular stretch at the near corners.
  const ids=idx.array,vertices=p.array,keys=new Float32Array(ids.length/3);
  let lo=Infinity,hi=-Infinity;
  for(let i=0;i<ids.length;i+=3){
    const a=3*ids[i],b=3*ids[i+1],d=3*ids[i+2];
    const u=vertices[a]+vertices[b]+vertices[d],v=vertices[a+2]+vertices[b+2]+vertices[d+2];
    // The long garden spans both sides of the eye. Follow the path depth there.
    const k=keys[i/3]=linear?v:(u*z-v*x)/Math.max(1,u*x+v*z+21);
    lo=Math.min(lo,k);hi=Math.max(hi,k);
  }
  if(!(hi>lo))return null;
  const buckets=Array.from({length:divisions},()=>({box:new Box3(),start:0,end:0}));
  const scale=(divisions-.0001)/(hi-lo);
  for(let i=0;i<keys.length;i++){
    const k=keys[i]=Math.min(divisions-1,Math.max(0,Math.floor((keys[i]-lo)*scale)));
    buckets[k].end+=3;
  }
  let offset=0;
  for(const b of buckets){const n=b.end;b.start=b.end=offset;offset+=n;}
  const sorted=new ids.constructor(ids.length);
  for(let i=0;i<keys.length;i++){
    const b=buckets[keys[i]];
    for(let j=0;j<3;j++)sorted[b.end++]=ids[3*i+j];
  }
  const bands=buckets.filter(b=>b.end!==b.start);
  for(const b of bands){
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
    for(let i=b.start;i<b.end;i++){
      const a=3*sorted[i],u=vertices[a],v=vertices[a+1],w=vertices[a+2];
      x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v);z0=Math.min(z0,w);z1=Math.max(z1,w);
    }
    b.box.min.set(x0,y0,z0);b.box.max.set(x1,y1,z1);b.box.expandByScalar(.025);
  }
  ids.set(sorted);idx.needsUpdate=true;
  const world=new Box3();
  return (f,matrix)=>{
    const intersects=b=>f.intersectsBox(world.copy(b.box).applyMatrix4(matrix));
    let a=0,b=bands.length-1;
    while(a<=b&&!intersects(bands[a]))a++;
    while(b>a&&!intersects(bands[b]))b--;
    // Deliberately retain inner holes so each tile stays a single draw.
    if(a>b){g.setDrawRange(0,0);return 0;}
    const start=bands[a].start,count=bands[b].end-start;
    g.setDrawRange(start,count);
    return count;
  };
}
