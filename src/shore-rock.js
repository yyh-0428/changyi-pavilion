import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { detailRandom } from './surface-finishing.js';

// A radial support function keeps the stone a closed solid. Intersect a rounded
// block with tilted bedding planes and two oblique fractures. The narrow ledge
// changes along the strike instead of repeating in a band around the rock.
export function shoreRock(radius,seed,detail=2){
  const raw=new THREE.IcosahedronGeometry(1,detail);
  raw.deleteAttribute('normal');
  const g=mergeVertices(raw,.0001);raw.dispose();
  const {position:p,uv}=g.attributes;
  const rnd=s=>detailRandom(seed,920+s);
  const slope=.37*(rnd(0)-.5),cross=.32*(rnd(1)-.5),phase=rnd(2)*6.28;
  const top=.54+rnd(3)*.28,base=.58+rnd(4)*.21,k=2.9+1.65*rnd(5);
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const bed=y+x*slope+z*cross;
    const envelope=Math.pow(Math.abs(x)**k+Math.abs(z)**k+Math.abs(bed)**k,1/k);
    const cut=Math.max(envelope,bed/top,-bed/base,.8*x+.36*y-.73*z+.11,
      -.86*x+.39*y+.58*z+.07,.27*x-.43*y+.95*z+.09);
    const crack=(bed/cut+.065*Math.sin(3*x+phase)+.22-.46*rnd(6));
    const chip=.06*Math.sin(7*z+2*x+phase)*Math.cos(6*bed-3*x)+.039*Math.cos(9*x-4*z+phase);
    const s=radius*(1+chip-.115*Math.exp(-crack*crack*69))/cut;
    p.setXYZ(i,s*x,s*y,s*z);
    // Preserve the seam in the spherical UV, with a common grain scale.
    uv.setXY(i,uv.getX(i)*5.7*radius,uv.getY(i)*2.9*radius);
  }
  g.computeVertexNormals();
  return g;
}

// Retain each original anchor's random sequence. Clusters use an independent
// seed including for the small shims at the base of larger layered stones.
export function setShoreCluster(rock,seed,azimuth,add,material){
  const rnd=s=>detailRandom(seed,810+s);
  const outward=new THREE.Vector3(Math.cos(azimuth),0,Math.sin(azimuth));
  const along=new THREE.Vector3(-outward.z,0,outward.x);
  const size=.76+.40*rnd(0);
  rock.scale.set(size*(1.05+.51*rnd(1)),.58+.72*rnd(2),.69+.35*rnd(3));
  rock.rotation.set(.25*(rnd(4)-.5),-azimuth-Math.PI/2+.73*(rnd(5)-.5),.28*(rnd(6)-.5),'YXZ');
  rock.position.addScaledVector(along,.32*(rnd(7)-.5)).addScaledVector(outward,.19*(rnd(8)-.5));
  rock.name='临水·层理驳石';
  const count=rnd(9)<.20?0:(rnd(10)<.65?2:3);
  for(let j=0;j<count;j++){
    const id=1000+seed*4+j;
    const r=.096+.152*rnd(11+j);
    const p=rock.position.clone().addScaledVector(along,(j===0?-.37:j===1?.34:0)+.19*(rnd(20+j)-.5))
      .addScaledVector(outward,.23+.13*rnd(24+j));
    p.y=-.165+.071*rnd(30+j);
    const chip=add(shoreRock(r,id,1),material,p,rock.parent);
    chip.name='临水·嵌缝片石';
    chip.scale.set(1.25,.64+.38*rnd(40+j),.88);
    chip.rotation.set(.32*(rnd(44+j)-.5),-azimuth+1.1+.82*rnd(50+j),.52*(rnd(60+j)-.5),'YXZ');
    chip.userData.surfaceSeed=610000+id;
  }
}

// Project the actual transformed, above-ground rock triangles once at 32
// samples per metre. Only used for planting. No texture or per-frame raycasts.
export function bankShelter(garden,include=stone=>stone.name.startsWith('临水·')){
  const width=960,depth=1408,top=new Float32Array(width*depth).fill(-2);
  const a=new THREE.Vector3(),b=a.clone(),c=a.clone();
  function toGrid(v,p,i,m){
    v.fromBufferAttribute(p,i).applyMatrix4(m);
    v.x=(v.x+13)*32;v.z=(v.z+7)*32;
  }
  for(const stone of garden.children){
    if(!stone.isMesh||!include(stone))continue;
    stone.updateMatrixWorld(true);
    const p=stone.geometry.attributes.position,ids=stone.geometry.index.array;
    for(let i=0;i<ids.length;i+=3){
      toGrid(a,p,ids[i],stone.matrixWorld);toGrid(b,p,ids[i+1],stone.matrixWorld);toGrid(c,p,ids[i+2],stone.matrixWorld);
      if(Math.max(a.y,b.y,c.y)<-.10)continue;
      const bx=b.x-a.x,bz=b.z-a.z,cx=c.x-a.x,cz=c.z-a.z,den=bx*cz-bz*cx;
      if(Math.abs(den)<1e-8)continue;
      const x1=Math.max(a.x,b.x,c.x),z1=Math.max(a.z,b.z,c.z);
      for(let z=Math.ceil(Math.min(a.z,b.z,c.z));z<=z1;z++)for(let x=Math.ceil(Math.min(a.x,b.x,c.x));x<=x1;x++){
        const u=((x-a.x)*cz-(z-a.z)*cx)/den,v=((z-a.z)*bx-(x-a.x)*bz)/den;
        if(u<0||v<0||u+v>1)continue;
        const at=x+z*width;
        top[at]=Math.max(top[at],a.y+u*(b.y-a.y)+v*(c.y-a.y));
      }
    }
  }
  return (x,z,pad=0)=>{
    const k=Math.round((x+13)*32)+width*Math.round((z+7)*32);
    let highest=top[k];
    for(let i=-pad;i<=pad;i++)for(let j=-pad;j<=pad;j++)highest=Math.max(highest,top[k+i+j*width]);
    return highest;
  };
}

// Reset the exposed bank in pockets of tilted limestone. Retain the outmost
// bearing blocks so saved framing and cut lines for the garden remain valid.
export function dressOuterBank(outer,edge){
  const bounds=new THREE.Box3(),p=new THREE.Vector3();
  function extent(rock){
    rock.updateMatrix();
    const b=new THREE.Box3(),pos=rock.geometry.attributes.position;
    for(let i=0;i<pos.count;i++)b.expandByPoint(p.fromBufferAttribute(pos,i).applyMatrix4(rock.matrix));
    return b;
  }
  for(const o of outer){o.bounds=extent(o.rock);bounds.union(o.bounds);}
  let groups=0,count=0;
  for(let j=0;j<outer.length;){
    const n=Math.min(outer.length-j,3+Math.floor(3*detailRandom(j,9601)));
    const inset=.013+.032*detailRandom(j,9603);
    for(let k=0;k<n;k++){
      const {i,a,radius,rock,bounds:b}=outer[j+k];
      if(b.min.x===bounds.min.x||b.max.x===bounds.max.x||b.max.z===bounds.max.z)continue;
      const orig=rock.clone(),rnd=s=>detailRandom(i,9710+s);
      const t=k-(n-1)/2;
      const angle=a-.018*t+.011*(rnd(1)-.5);
      const h=Math.exp(-t*t*.72);
      rock.geometry=shoreRock(radius,4400+i);
      rock.position.copy(edge(angle,1-inset*(.4+.67*rnd(2))+.011));
      rock.position.y=-.194+.072*rnd(3)+.036*h;
      rock.scale.set(1.02+.38*rnd(4)+.12*h,.43+.31*rnd(5)+.53*h,.72+.33*rnd(6));
      rock.rotation.set(.33*(rnd(7)-.5),-angle-Math.PI/2+.71*(rnd(8)-.5),.28*(rnd(9)-.5),'YXZ');
      const changed=extent(rock);
      if(changed.min.x<bounds.min.x||changed.max.x>bounds.max.x||changed.max.z>bounds.max.z){
        rock.geometry.dispose();rock.copy(orig);
      }else{
        orig.geometry.dispose();count++;rock.name='外汀·斜纹坡石';
      }
    }
    groups++;j+=n;
  }
  return {groups,count};
}
