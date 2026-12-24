import * as THREE from 'three';
import {gridHeight,stoneGeometryData,bedColor} from './pond-bed.js';
import {pocket} from './lotus-layout.js';
import {detailRandom as random} from './surface-finishing.js';

// Mud accumulated among the roots. The shelf is inside the same capsule
// that the simulation avoids. Its apron disappears into the actual triangle
// grid of the lake, not a horizontal plane at an assumed depth.
export function lotusShelf(grid){
  const {x:x0,z:z0,dx,dz,radius}=pocket,length=Math.hypot(dx,dz);
  const c=dx/length,s=dz/length,margin=radius+.15;
  const point=(u,v)=>[x0+u*c-v*s,z0+u*s+v*c];
  const nx=66,nz=26,du=(length+2*margin)/nx,dv=2*margin/nz;
  const position=[],index=[],uv=[],color=[],levels=[];
  const smooth=THREE.MathUtils.smoothstep;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const u=i*du-margin,v=j*dv-margin,[x,z]=point(u,v);
    const d=Math.hypot(Math.max(0,-u,u-length),v);
    const noise=.046*Math.sin(x*7+z*4)+.03*Math.sin(x*13-3*z)+.023*Math.cos(x*21+z*16);
    // A submerged fan of silt tapers over the full width of the protected
    // area. Let the outer stems root deeper than the bank-side leaves.
    const r=Math.max(0,d+noise*.38);
    const mix=1-smooth(r,.014,radius-.048);
    const floor=gridHeight(grid.height,x,z);
    const apron=floor-.071;
    const crown=Math.min(-.50,-.79+v*.24+noise*.65);
    const fill=Math.max(0,crown-apron);
    const y=apron+mix*(.78*fill+.078*Math.sin(u*4.4+v*3.9));
    const stain=.5+.25*Math.sin(5.3*x-4.1*z)+.25*Math.cos(7*x+1.3*z);
    const grain=(.86+.26*random(i,j+81)+noise)*(.85+.27*stain);
    const tint=bedColor(x,z).map((k,b)=>THREE.MathUtils.lerp(k,[.217,.176,.105][b],mix)*grain);
    const id=levels.length;
    position.push(x,y,z);levels.push(y);uv.push(u/.415,(v+(y+.7)*.76)/.415);color.push(...tint);
    if(i&&j)index.push(id-nx-2,id-1,id-nx-1,id-1,id,id-nx-1);
  }
  // Barycentric interpolation follows exactly the diagonal used above.
  function height(x,z){
    const a=x-x0,b=z-z0;
    const tx=(a*c+b*s+margin)/du,tz=(-a*s+b*c+margin)/dv;
    const i=Math.floor(tx),j=Math.floor(tz),u=tx-i,v=tz-j;
    const id=j*(nx+1)+i,k=id+nx+1;
    const y=u+v<=1?levels[id]*(1-u-v)+levels[id+1]*u+levels[k]*v:
      levels[k+1]*(u+v-1)+levels[k]*(1-u)+levels[id+1]*(1-v);
    return Math.max(y,gridHeight(grid.height,x,z));
  }
  const stones=[];
  for(let i=0;i<640&&stones.length<167;i++){
    const u=random(i,251)*(length+1.09)-.545;
    const v=(random(i,252)-.53)*1.61;
    const [x,z]=point(u,v);
    const r=.024+.155*random(i,253)**2*(v<0?1:.66);
    if(Math.hypot(Math.max(0,-u,u-length),v)+1.14*r>radius-.015)continue;
    if(stones.some(t=>Math.hypot(x-t.x,z-t.z)<(r+t.radius)*.88+.008))continue;
    const h=height(x,z);
    if(h>-.46||h<-2.17)continue;
    const spec={x,z,radius:r,base:h-r*1.32,top:h+r*.87,yaw:i*2.4,stretch:.59+.25*random(i,254),seed:random(i,255),phase:random(i,256)*6};
    stones.push(spec);
    const chip=stoneGeometryData(spec),offset=position.length/3;
    position.push(...chip.position);color.push(...chip.color.map((k,j)=>k*(j%3===0?1.25:1.1)));
    const dist=1.9*r;
    for(let j=0;j<levels.length;j++){
      const d=Math.hypot(position[j*3]-x,position[j*3+2]-z)/dist;
      if(d>1)continue;
      const shade=.46+.54*smooth(d,.18,.94);
      for(let k=0;k<3;k++)color[3*j+k]*=shade;
    }uv.push(...chip.uv);
    for(const id of chip.index)index.push(id+offset);
  }
  const g=new THREE.BufferGeometry();g.setIndex(index);
  for(const [name,arr,dim] of [['position',position,3],['color',color,3],['uv',uv,2]])g.setAttribute(name,new THREE.Float32BufferAttribute(arr,dim));
  g.computeVertexNormals();
  return {geometry:g,height,stones:stones.length};
}
