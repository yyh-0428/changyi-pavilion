// Geometry-only timber cut classification. Never extend a joint or add a
// coplanar decal: the same source triangles are partitioned into two materials.
export function partitionTimberFaces(position, normal, index, axis, seed=0) {
  if (![0,1,2].includes(axis)) throw new RangeError('Invalid timber axis');
  const a=(axis+1)%3,b=(axis+2)%3,lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
  for(let i=0;i<position.length;i+=3)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],position[i+k]);hi[k]=Math.max(hi[k],position[i+k]);}
  const extent=hi[axis]-lo[axis],tol=Math.max(1e-6,extent*1e-5),scale=Math.max(1e-6,hi[a]-lo[a],hi[b]-lo[b])*(seed?1.35:1);
  const ca=(hi[a]+lo[a])*.5,cb=(hi[b]+lo[b])*.5;
  const ra=(hi[a]-lo[a])/(2*scale),rb=(hi[b]-lo[b])/(2*scale);
  const hash=s=>{const n=Math.sin(seed*17.137+s*71.61)*43758.5453;return n-Math.floor(n);};
  let da=0,db=0;
  if(seed){
    const shift=(range,other,s)=>{const margin=Math.max(0,.49-range);const flat=range<other*.42;return flat?(hash(s)>.5?1:-1)*Math.min(margin,range+.10+hash(s+9)*.055):(hash(s)-.5)*Math.min(margin*2,.19);};
    da=shift(ra,rb,1);db=shift(rb,ra,2);
  }
  const side=[],end=[],count=index?.length??position.length/3;
  for(let t=0;t<count;t+=3){
    const tri=[index?index[t]:t,index?index[t+1]:t+1,index?index[t+2]:t+2];
    // Only perpendicular extreme planes are sawn cuts. Preserve chamfers,
    // sloping mitres, carved profiles and internal stepped surfaces as-is.
    const cut=extent>tol&&[-1,1].some(s=>tri.every(i=>s*normal[i*3+axis]>.995&&Math.abs(position[i*3+axis]-(s>0?hi[axis]:lo[axis]))<=tol));
    (cut?end:side).push(...tri);
  }
  return {side,end,uv(i){
    // Isotropic cross-section scale preserves the circular growth rings even
    // on a narrow rectangular cut. Mirror the negative cap so the UV basis
    // follows the outward normal; both ends use the same log centre.
    const sign=normal[i*3+axis]>=0?1:-1;
    return [.5+sign*((position[i*3+a]-ca)/scale+da),.5+(position[i*3+b]-cb)/scale+db];
  }};
}

// Exact index partition with compact vertex buffers. Preserve all existing
// attributes (including patina), and leave positions and normals unchanged.
export function compactTimberPart(attributes, ids, endUV=null){
  const remap=new Map(),vertices=[],indices=[];
  for(const old of ids){if(!remap.has(old)){remap.set(old,vertices.length);vertices.push(old);}indices.push(remap.get(old));}
  const result={};
  for(const [name,{array,itemSize}] of Object.entries(attributes)){
    const data=new array.constructor(vertices.length*itemSize);
    for(let i=0;i<vertices.length;i++){
      const source=vertices[i];
      if(name==='uv'&&endUV){const uv=endUV(source);data[i*itemSize]=uv[0];data[i*itemSize+1]=uv[1];}
      else for(let j=0;j<itemSize;j++)data[i*itemSize+j]=array[source*itemSize+j];
    }
    result[name]=data;
  }
  return {attributes:result,index:vertices.length>65535?Uint32Array.from(indices):Uint16Array.from(indices)};
}
