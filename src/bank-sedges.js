import * as THREE from 'three';
import {detailRandom} from './surface-finishing.js';

// Root each fan in the banks, with sparse dry panicles above the green blades.
// A single indexed mesh, batched into the existing double-sided garden material.
export function bankSedges(shelter){
  const pos=[],colors=[],index=[],rand=(i,n)=>detailRandom(i,721+n);
  function vertex(x,y,z,c){pos.push(x,y,z);colors.push(c.r,c.g,c.b);return pos.length/3-1;}
  function blade(x,z,a,h,bend,width,base,tip,dry){
    const ca=Math.cos(a),sa=Math.sin(a),n=dry?6:4,color=new THREE.Color();
    let last;
    for(let j=0;j<=n;j++){
      const t=j/n,u=t*t,dx=x+ca*bend*u,dz=z+sa*bend*u;
      const y=-.22+h*(t-.40*bend/h*t*t*t);
      color.copy(base).lerp(tip,t);
      if(dry && t>.78)color.set('#c8a169');
      if(j===n){index.push(last,last+1,vertex(dx,y,dz,color));break;}
      const w=dry?(t>.78?.010:.0026):width*(1-.75*u);
      const spin=a+t*.68,wx=Math.sin(spin)*w,wz=-Math.cos(spin)*w;
      const k=vertex(dx-wx,y,dz-wz,color);vertex(dx+wx,y,dz+wz,color);
      if(j)index.push(last,last+1,k,k,last+1,k+1);
      last=k;
    }
  }
  let id=0;
  for(const [angle,size] of [[-.52,.9],[-.11,1.2],[.25,.75],[.81,1.1],[.94,.72],[2.14,.76],[2.66,1.0],[3.09,1.13],[3.66,.75],[4.98,.82]]){
    for(let j=0;j<7;j++){
      const k=id++,a=angle+(rand(k,1)-.5)*.145;
      const r=6.22*(1+.025*Math.sin(7*a)+.012*Math.sin(13*a+.7))-.18+rand(k,2)*.34;
      let x=r*Math.cos(a),z=.89*r*Math.sin(a);
      if(shelter){
        let planted=false;
        for(let n=0;n<50;n++){
          const d=a+.014*(n%5-2),rad=r-.105*Math.floor(n/5);
          x=rad*Math.cos(d);z=.89*rad*Math.sin(d);
          if(shelter(x,z,4)>-.06||rad>6.22*(1+.025*Math.sin(7*d)+.012*Math.sin(13*d+.7))-.09)continue;
          planted=true;break;
        }
        if(!planted)continue;
      }
      const h=size*(.52+rand(k,3)*.42);
      const base=new THREE.Color('#343d1d');
      for(let m=0;m<18;m++){
        const i=k*31+m,dry=m===0&&k%2===0;
        const tip=new THREE.Color().setHSL(.17+.065*rand(i,4),.29+.19*rand(i,7),.33+.29*rand(i,9),THREE.SRGBColorSpace);
        const u=x+.11*(rand(i,10)-.5),v=z+.11*(rand(i,11)-.5),bearing=a+m*2.39996;
        const tall=h*(dry?1.32:.61+.49*rand(i,5));
        let bend=h*(dry?.14:.14+.64*rand(i,6));
        if(shelter)for(let step=1;step<=8;step++){
          const t=step/8,l=bend*t*t;
          if(shelter(u+l*Math.cos(bearing),v+l*Math.sin(bearing),1)>-.22+tall*t-.4*l*t-.025){bend*=.18;break;}
        }
        blade(u,v,bearing,tall,bend,.007+.008*rand(i,8),base,tip,dry);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(index);g.computeVertexNormals();return g;
}
