import * as THREE from 'three';
import { willow } from './court-layout.js';

// Sculpt only the horizontal cap. Keep the original rim, bevel and every
// shoreline vertex. The paths, tea pavilion, gate, planters, iris and bridge
// remain on their level building pads.
export function relief(x,z){
  const lobe=(u,v,rx,rz,h)=>{
    const k=Math.max(0,1-((x-u)/rx)**2-((z-v)/rz)**2);
    return h*k*k*(3-2*k);
  };
  const rolls=lobe(-5.6,24.2,4.98,5.47,.68)+lobe(-5.95,20.1,3.52,3.17,.294)
    +lobe(-4.21,28.12,3.93,3.05,.356)+lobe(1.05,29.65,4.83,3.56,.179)
    +lobe(10.81,23,3.04,4.82,.50)+lobe(11.5,20.7,2.34,2.21,.162)
    +lobe(3.41,25.24,2.49,1.88,.065);
  const level=THREE.MathUtils.smoothstep(Math.hypot((x+.17)*.54,z-23.31),.92,1.52)*
    THREE.MathUtils.smoothstep(Math.hypot(x-willow.x,z-willow.z),.62,1.27);
  return rolls*level*(1+.063*Math.sin(3.67*x+2*z)+.057*Math.cos(3*z-x*1.33));
}

export function sculptCourt(source,offset=-.89,nr=26){
  if(source.index)throw Error('Expected an extruded court with an unindexed cap');
  const {position:p}=source.attributes;
  source.computeBoundingBox();const y=source.boundingBox.max.y;
  const rim=new Map(),keep=[];
  for(let i=0;i<p.count;i+=3){
    if([0,1,2].every(j=>p.getY(i+j)>y-.00001)){
      for(let j=i;j<i+3;j++){
        const x=p.getX(j),z=p.getZ(j);
        rim.set(x.toFixed(5)+'/'+z.toFixed(5),{x,z,a:Math.atan2(z-23,x-2)});
      }
    }else keep.push(i,i+1,i+2);
  }
  const ring=[...rim.values()].sort((a,b)=>a.a-b.a);
  const points=[2,y+relief(2,23),23],tri=[],N=ring.length;
  if(N<120)throw Error('Incomplete shoreline');
  for(let row=1;row<=nr;row++){
    for(const r of ring){
      const x=2+(r.x-2)*row/nr,z=23+(r.z-23)*row/nr;
      const f=1-THREE.MathUtils.smoothstep(row/nr,.82,1);
      points.push(x,y+f*relief(x,z),z);
    }
    for(let i=0;i<N;i++){
      const a=1+(row-1)*N+i,b=1+(row-1)*N+(i+1)%N;
      if(row===1)tri.push(0,b,a);
      else tri.push(a-N,b,a,a-N,b-N,b);
    }
  }
  const top=new THREE.BufferGeometry();
  top.setAttribute('position',new THREE.Float32BufferAttribute(points,3));top.setIndex(tri);
  top.computeVertexNormals();
  const fields={position:[],normal:[],uv:[],color:[]};
  for(const i of keep)for(const key of Object.keys(fields)){
    const attr=source.attributes[key],s=attr.itemSize;
    for(let k=0;k<s;k++)fields[key].push(attr.array[i*s+k]);
  }
  // Bins make the sample cost independent of the number of grass roots.
  // Query the actual triangle plane, including its diagonal, not the analytic mound.
  const bins=new Map(),key=(i,j)=>64*j+i;
  const pos=top.attributes.position.array;
  let peak=0;
  for(let i=0;i<tri.length;i+=3){
    const a=tri[i]*3,b=tri[i+1]*3,c=tri[i+2]*3;
    const x=pos[a],z=pos[a+2],u=pos[b],v=pos[b+2],s=pos[c],t=pos[c+2];
    const d=(u-x)*(t-z)-(s-x)*(v-z);
    if(d>=-1e-10)throw Error('Overlapping or inverted lawn cells');
    const row=[x,z,pos[a+1]+offset,(t-z)/d,(x-s)/d,(z-v)/d,(u-x)/d,pos[b+1]-pos[a+1],pos[c+1]-pos[a+1]];
    for(let j=Math.floor(Math.min(z,v,t));j<=Math.max(z,v,t);j++)for(let k=Math.floor(Math.min(x,u,s));k<=Math.max(x,u,s);k++){
      const id=key(k,j);if(!bins.has(id))bins.set(id,[]);bins.get(id).push(row);
    }
    for(const at of [a,b,c]){
      const x=pos[at],z=pos[at+2];peak=Math.max(peak,pos[at+1]-y);
      fields.position.push(x,pos[at+1],z);
      const n=top.attributes.normal.array;fields.normal.push(n[at],n[at+1],n[at+2]);
      fields.uv.push(x/64+.5,-z/64+.75);fields.color.push(1,1,1);
    }
  }
  const geometry=new THREE.BufferGeometry();
  for(const [k,v] of Object.entries(fields))geometry.setAttribute(k,new THREE.Float32BufferAttribute(v,k==='uv'?2:3));
  function height(x,z){
    const bucket=bins.get(key(Math.floor(x),Math.floor(z)));
    if(!bucket)return;
    for(const b of bucket){
      const dx=x-b[0],dz=z-b[1],u=b[3]*dx+b[4]*dz,v=b[5]*dx+b[6]*dz;
      if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)return b[2]+u*b[7]+v*b[8];
    }
  }
  top.dispose();
  return {geometry,height,metrics:{peak,cells:tri.length/3,vertices:points.length/3,rim:N}};
}
