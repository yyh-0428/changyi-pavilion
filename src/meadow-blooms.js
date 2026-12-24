import * as THREE from 'three';
import {detailRandom as random} from './surface-finishing.js';
import {lawnY} from './garden-sites.js';

// Small, broken sprays at the margins. The material and draw call are
// shared with the existing sedges. No transparent planes or alpha sorting.
export function meadowBlooms(cover,shelter,groundAt=lawnY){
  const p=[],color=[],tri=[];
  function vertex(x,y,z,hex){
    const c=new THREE.Color(hex);color.push(c.r,c.g,c.b);p.push(x,y,z);return p.length/3-1;
  }
  let count=0;
  for(const [k,[x,z,radius]] of [[.68,20.02,.58],[-1.12,20.66,.34],[1.78,18.41,.37],[7.98,19.36,.39],
    [-1.46,22.21,.35],[.99,23.29,.41],[-2.1,15.69,.46],[2.12,27.19,.61],[-3.06,4.21,.23],[3.31,3.73,.26]].entries()){
    for(let j=0;j<11;j++){
      const i=31*k+j,a=2.399963*i,r=radius*Math.sqrt(random(i,233));
      const u=x+r*Math.cos(a),v=z+r*Math.sin(a),base=groundAt(v,u);
      if(cover.sample(u,v)>.37||shelter(u,v,2)>base)continue;
      const h=.175+.162*random(i,152),w=.022+.015*random(i,951);
      const cx=u+.066*Math.sin(a),cz=v-.052*Math.cos(a),cy=base+h;
      const n=vertex(u-.002,base-.01,v,'#355023');
      vertex(u+.002,base-.01,v+.001,'#40502a');
      vertex(cx+.001,cy,cz+.001,'#8b9b46');
      vertex(cx-.001,cy,cz-.001,'#808e3a');
      tri.push(n,n+1,n+2,n,n+2,n+3);
      for(const side of [-1,1]){
        const x0=(u+cx)*.5,z0=(v+cz)*.5;
        const id=vertex(x0,base+h*.5,z0,'#496629');
        vertex(x0+side*.036,base+h*.63,z0-.012,'#6b8737');
        vertex(x0+side*.066,base+h*.72,z0+.018,'#98a541');
        vertex(x0+side*.024,base+h*.59,z0+.019,'#718333');
        tri.push(id,id+1,id+2,id,id+2,id+3);
      }
      const heart=vertex(cx,cy+.005,cz,'#ecad3e');
      const ring=(t,l,y,c)=>vertex(cx+l*Math.cos(t),cy+y,cz+l*Math.sin(t),c);
      for(let q=0;q<6;q++)ring(a+q*Math.PI/3,w*.23,0,'#ffda63');
      for(let q=0;q<6;q++){
        const b=heart+1+q,c=heart+1+(q+1)%6,d=a+(q+.5)*Math.PI/3;
        const cream=i%4?'#fff9df':'#d7c9ee';
        const l=ring(d-.29,w*.85,w*.23,cream);
        ring(d,w,w*.27,'#fff9ef');ring(d+.29,w*.85,w*.18,cream);
        tri.push(heart,b,c,b,l,l+1,b,l+1,c,c,l+1,l+2);
      }
      count++;
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setIndex(tri);
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(color,3));geometry.computeVertexNormals();
  return {geometry,count};
}
