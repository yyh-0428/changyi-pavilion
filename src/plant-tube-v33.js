// Dependency-free swept wood surfaces. The exact same ring positions are used
// to place leaves/calyces and to render the branch, not an approximate axis.
export const add=(a,b)=>a.map((x,i)=>x+b[i]);
export const sub=(a,b)=>a.map((x,i)=>x-b[i]);
export const mul=(a,s)=>a.map(x=>x*s);
export const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const unit=a=>mul(a,1/(Math.hypot(...a)||1));
export function woodRadius(b,t,length){
  const collar=b.parent>=0&&b.r0>b.r1?b.r0*.14*Math.exp(-t*length/Math.max(b.r0*2.1,.012)):0;
  const flare=b.parent<0?b.r0*.18*Math.exp(-t*length/.15):0;
  return b.r1+(b.r0-b.r1)*(1-t)**.86+collar+flare;
}
export function woodRings(curve,b){
  const sides=b.r0>=.09?14:b.r0>=.023?10:b.r0>=.008?8:6;
  const rings=[];let prev=null;
  for(let i=0;i<=b.segments;i++){
    const t=i/b.segments,center=curve.at(t),axis=unit(sub(curve.at(Math.min(1,t+.0005)),curve.at(Math.max(0,t-.0005))));
    const ref=prev??(Math.abs(axis[1])<.9?[0,1,0]:[1,0,0]);
    let n=unit(sub(ref,mul(axis,dot(ref,axis))));
    if(Math.hypot(...n)<.5)n=unit(cross(axis,[0,0,1]));
    const q=unit(cross(axis,n));prev=n;
    const radius=woodRadius(b,t,curve.length),vertices=[];
    for(let j=0;j<sides;j++){
      const a=j/sides*2*Math.PI;
      const corr=1+.027*Math.sin(a*3+t*9)+.014*Math.cos(a*5-t*7);
      vertices.push(add(center,mul(add(mul(n,Math.cos(a)),mul(q,Math.sin(a))),radius*corr)));
    }
    rings.push({center,axis,n,q,radius,vertices});
  }
  return {rings,sides,length:curve.length};
}
// Interpolate on an actual polygon edge of the chosen ring. There is no
// approximation of a circle that might put an attachment in empty space.
export function ringAttachment(data,i,angle){
  const ring=data.rings[i],u=((angle/(Math.PI*2)%1+1)%1)*data.sides,j=Math.floor(u),f=u-j;
  const surface=add(mul(ring.vertices[j],1-f),mul(ring.vertices[(j+1)%data.sides],f));
  const radial=unit(sub(surface,ring.center));
  return {surface,radial,tangent:ring.axis,center:ring.center,radius:Math.hypot(...sub(surface,ring.center))};
}
export function woodMesh(data){
  const {rings,sides,length}=data,position=[],normal=[],uv=[],index=[];
  for(let i=0;i<rings.length;i++){
    const ring=rings[i];
    for(let j=0;j<=sides;j++){
      const k=j%sides,p=ring.vertices[k],a=ring.vertices[(k+sides-1)%sides],b=ring.vertices[(k+1)%sides];
      const prev=rings[Math.max(0,i-1)].vertices[k],next=rings[Math.min(rings.length-1,i+1)].vertices[k];
      const n=unit(cross(sub(b,a),sub(next,prev)));
      position.push(...p);normal.push(...n);uv.push(j/sides*Math.max(1,Math.round(rings[0].radius*2*Math.PI/.42)),i/(rings.length-1)*length/.9);
      if(i<rings.length-1&&j<sides){const a=i*(sides+1)+j,b=a+sides+1;index.push(a,a+1,b,b,a+1,b+1);}
    }
  }
  for(const end of [0,1]){
    const ring=rings[end?rings.length-1:0],base=position.length/3,n=mul(ring.axis,end?1:-1);
    position.push(...ring.center);normal.push(...n);uv.push(.5,.5);
    for(let j=0;j<=sides;j++){const a=j/sides*Math.PI*2;position.push(...ring.vertices[j%sides]);normal.push(...n);uv.push(.5+.5*Math.cos(a),.5+.5*Math.sin(a));}
    for(let j=0;j<sides;j++)if(end)index.push(base,base+1+j,base+2+j);else index.push(base,base+2+j,base+1+j);
  }
  return {position,normal,uv,index};
}
