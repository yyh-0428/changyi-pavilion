import * as T from 'three';
import {seed,colour,put,paint,batch,v,tau} from './garden-forms.js';
import {surfaceWave} from './water-optics.js';
import {lotusLeaves,lotuses} from './lotus-layout.js';

// An eddy in the lee of the flowering boughs carries a few petals down to
// the lotus shelf. The trajectory is bounded in both axes, including at rest.
export function petalBed(){
  const r=seed(53012),list=[];
  const clumps=[[7.2,-2.6,.8,.71,19],[7.9,-.38,1.04,1.66,22],[7.12,1.11,.46,.94,18],
    [8.02,2.25,.78,.81,13],[7.27,4.19,.68,.69,14],[6.59,5.44,.86,.76,10],
    [4.55,6.69,1.48,.47,8],[9.25,-3.24,.93,1.67,7]];
  for(const [u,w,l,q,count] of clumps)for(let i=0;i<count;i++){
    const a=r(0,tau),d=Math.sqrt(r());
    const x=u+Math.cos(a)*d*l,z=w+Math.sin(a)*d*q;
    if(Math.hypot(x,z/.89)<6.92||list.some(p=>Math.hypot(p.x-x,p.z-z)<.088))continue;
    if([...lotusLeaves,...lotuses].some(p=>Math.hypot(p.x-x,p.z-z)<(p.radius??.175)+.22))continue;
    list.push({x,z,a:r(0,tau),size:r(.71,1.29),phi:r(0,tau),speed:r(.31,.61)});
  }
  return list;
}
export function petalFrame(p,t){
  const s=t*p.speed+p.phi;
  const x=p.x+.064*Math.sin(.71*s)+.031*Math.sin(t*.29);
  const z=p.z+.085*Math.cos(.71*s)+.038*Math.cos(t*.31);
  const {height,dx,dz}=surfaceWave(x,z,t);
  return {x,z,y:height+.0017,dx,dz,a:p.a+.37*Math.sin(.51*s)+.15*Math.cos(s)};
}
export function addDrift(root){
  const data=petalBed(),B=batch(),local=[];
  // Slight cup at the edges, narrow claw and a central notch at the tip.
  for(const [i,pet] of data.entries()){
    const center=B.vertex(v(),colour(0xffc6c1));
    local.push([0,0,0]);
    for(let j=0;j<12;j++){
      const a=j*tau/12,k=(1+Math.cos(a))*.5;
      const x=.0165*Math.sin(a)*(.48+.84*k),z=.0227*Math.cos(a)-(j===0?.006:0);
      const y=x*x*8+.0027*k**3+.001*(.5+.5*Math.sin(a+i));
      local.push([x*pet.size,y,z*pet.size]);
      B.vertex(v(),colour(j>=4&&j<=8?0xe9a3a6:i%3?0xffefe2:0xf2c3d6));
      B.tri(center,center+1+j,center+1+(j+1)%12);
    }
  }
  const g=B.geometry(),p=g.attributes.position,n=g.attributes.normal;
  // Update from the fixed undeformed rest layout. No accumulating shift.
  function update(t){
    let k=0;
    for(const petal of data){
      const {x,y,z,a,dx,dz}=petalFrame(petal,t),c=Math.cos(a),s=Math.sin(a);
      for(let j=0;j<13;j++,k++){
        const [u,h,w]=local[k],l=c*u-s*w,q=s*u+c*w;
        p.setXYZ(k,x+l,y+h+dx*l+dz*q,z+q);
      }
    }
    p.needsUpdate=true;g.computeVertexNormals();
  }
  p.setUsage(T.DynamicDrawUsage);n.setUsage(T.DynamicDrawUsage);update(0);
  g.computeBoundingBox();g.boundingBox.expandByVector(v(.25,.053,.284));g.computeBoundingSphere();g.boundingSphere.radius+=.4;
  const m=put(root,g,paint('落英·水上花瓣',{side:T.DoubleSide,roughness:.5}),'东岸·随波落英',false);
  m.userData.deformingGeometry=true;m.userData.renderMotionMargin={x:.25,y:.053,z:.284};
  return {count:data.length,update};
}
