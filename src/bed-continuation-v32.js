// Preserve the exact near-field grid (fish and anchor geometry depend on it).
// Extend its actual boundary vertices to a submerged circular outer rim.
// One continuous indexed surface, with shared normals, UVs and sediment material.
import { BED_GRID,bedColor,refinedBedHeight } from './pond-bed.js';
export function extendBedGrid(grid){
 const {nx,nz}=BED_GRID,stride=nx+1,edge=[];
 for(let j=0;j<nz;j++)edge.push(j*stride);
 for(let i=0;i<nx;i++)edge.push(nz*stride+i);
 for(let j=nz;j>0;j--)edge.push(j*stride+nx);
 for(let i=nx;i>0;i--)edge.push(i);
 const rings=[.025,.055,.095,.15,.22,.31,.43,.58,.76,1],n=edge.length,base=grid.position.length/3;
 const count=base+n*rings.length;
 if(count>=65535)throw new Error('Sediment continuation exceeds 16-bit index budget');
 const position=new Float32Array(count*3),color=new Float32Array(count*3),uv=new Float32Array(count*2),index=new Uint16Array(grid.index.length+rings.length*n*6);
 position.set(grid.position);color.set(grid.color);uv.set(grid.uv);index.set(grid.index);
 let prev=edge,offset=grid.index.length;
 for(let k=0;k<rings.length;k++){
  const t=rings[k],next=[];
  for(let j=0;j<n;j++){
   const id=edge[j],x=grid.position[id*3],z=grid.position[id*3+2],radius=Math.hypot(x,z),f=(radius+(115-radius)*t)/radius;
   const xx=x*f,zz=z*f,yy=refinedBedHeight(xx,zz),at=base+k*n+j;
   position.set([xx,yy,zz],at*3);color.set(bedColor(xx,zz),at*3);uv.set([xx/1.35,-zz/1.35],at*2);next.push(at);
  }
  for(let j=0;j<n;j++){const jj=(j+1)%n;index.set([prev[j],next[j],next[jj],prev[j],next[jj],prev[jj]],offset);offset+=6;}
  prev=next;
 }
 return {position,color,uv,index,nearVertexCount:base,perimeterCount:n,ringCount:rings.length};
}
