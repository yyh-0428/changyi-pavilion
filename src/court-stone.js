import * as THREE from 'three';
import {beveledBoxGeometry,dressedSlabGeometry,bridgeHeight} from './architecture-geometry.js';
import {turnedSurface} from './tea-surfaces.js';
import {atLanding,landing,lampSites} from './court-layout.js';
import {masonryUV} from './moon-gate.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export function pathFrame(curve,t){
  const d=curve.getTangentAt(t);
  return {point:curve.getPointAt(t),across:V(d.z,0,-d.x).normalize()};
}
export const firstFrame=()=>({point:V(0,.015,11.505),across:V(1,0,0)});
// One continuous compacted bed, with an exposed joint 17 mm below the paving.
// A separate cross section at the abutment keeps the start edge square.
export function roadBed(path,start){
  const pos=[],idx=[],uv=[];
  const n=128;
  for(let i=0;i<=n;i++){
    const {point:p,across:d}=i?pathFrame(path,start+(1-start)*i/n):firstFrame();
    for(const side of [-1,1]){
      const x=p.x+d.x*side*.898,z=p.z+d.z*side*.898;
      for(const y of [p.y+.028,-.116]){
        pos.push(x,y,z);uv.push(x+1.4*y,z-.81*y);
      }
    }
    if(i){
      const j=i*4;
      for(const [a,b] of [[0,2],[2,3],[3,1],[1,0]])
        idx.push(j-4+a,j+a,j-4+b,j-4+b,j+a,j+b);
    }
  }
  for(const k of [0,n*4]){
    const face=[k,k+2,k+1,k+2,k+3,k+1];
    idx.push(...(k?face.reverse():face));
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();
  return g;
}

export function addFootings({garden,mats,box,mesh,path,start}){
  let seed=714600;
  const stone=(m,name)=>{m.name=name;m.userData.surfaceSeed=seed++;return m;};
  const slab=(w,h,d,x,y,z,mat=mats.stone,a=0)=>{
    const m=box(w,h,d,x,y,z,mat,garden);m.rotation.y=a;
    return stone(m,'听水台·承石');
  };
  stone(mesh(roadBed(path,start),mats.stoneDark,null,garden),'园路·通长灰土路基');
  // Four equal risers from the stone bridge up to the upper landing. Every
  // tread has a separate bullnose and a riser set back 22 mm from its lip.
  const bridgeTop=bridgeHeight(0)+.09,top=.677,rise=(top-bridgeTop)/4;
  for(let i=0;i<4;i++){
    const z=3.535+i*.416,y=top-rise*i,w=2.13-.032*i;
    stone(slab(w-.068,y+.019,.408,0,(y-.159)/2,z-.018,mats.stoneDark),'踏跺·落地踢面');
    stone(slab(w,.073,.414,0,y-.0365,z),'踏跺·整石踏面');
    for(const k of [-1,1]){
      stone(slab(.151,y+.16,.41,k*(w*.5+.062),(y-.04)*.5,z,mats.stoneDark),'踏跺·垂带石');
    }
  }
  stone(slab(1.826,.169,.224,0,bridgeTop-.0845,4.893,mats.stone),'石桥·过渡落脚石');
  // Low landing widened towards the water. Each cut flag rests on the same
  // core. The long side of the seat faces the garden and the open shore.
  const at=(x,z,y)=>{const [u,v]=atLanding(x,z);return V(u,y,v);};
  const plan=[[-.904,0],[.904,0],[1.5,.53],[1.5,1.57],[1.09,1.96],[-1.09,1.96],[-1.5,1.57],[-1.5,.53]];
  const poly=(xy,h,d,mat,name)=>stone(mesh(dressedSlabGeometry(xy.map(([x,z])=>at(x,z,h)),d,.005),mat,null,garden),name);
  poly(plan,.036,.17,mats.stoneDark,'听水台·八角基座');
  const cx=0,cz=.995,inner=plan.map(([x,z])=>[.62*x,cz+(z-cz)*.62]);
  poly(inner,.075,.042,mats.stone,'听水台·整心石');
  for(let i=0;i<8;i++){
    const j=(i+1)%8,pts=[plan[i],plan[j],inner[j],inner[i]];
    const mx=pts.reduce((u,p)=>u+p[0]/4,0),mz=pts.reduce((u,p)=>u+p[1]/4,0);
    poly(pts.map(([x,z])=>[mx+(x-mx)*.979,mz+(z-mz)*.979]),.075,.042,i%3===0?mats.stoneDark:mats.stone,'听水台·攒边石');
  }
  function seat(u,v,w,d,h,y,mat){
    const [x,z]=atLanding(u,v);
    return slab(w,h,d,x,y,z,mat,landing.angle);
  }
  for(const z of [.685,1.39]){
    seat(-1.12,z,.37,.195,.060,.105,mats.stoneDark);
    seat(-1.12,z,.292,.151,.259,.2605,mats.stone);
    seat(-1.12,z,.396,.219,.057,.4165,mats.stoneDark);
  }
  seat(-1.12,1.038,.465,1.34,.091,.4875,mats.stone);
  for(const [x,z] of lampSites){
    stone(slab(.528,.094,.528,x,-.058,z,mats.stoneDark),'石灯·入土基石');
    stone(slab(.458,.044,.458,x,.008,z,mats.stone),'石灯·须弥座');
    // A four-sided swept hood. Shaped soffit, raised corners and turned cap.
    const cap=turnedSurface([[0,.928],[.329,.938],[.387,.943],[.389,.97],[.356,.976],
      [.275,1.001],[.202,1.036],[.129,1.092],[.064,1.167],[0,1.168]],4);
    cap.rotateY(Math.PI/4);
    const p=cap.attributes.position;
    for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.028*(Math.hypot(p.getX(i),p.getZ(i))/.39)**4);
    cap.computeVertexNormals();
    stone(mesh(masonryUV(cap,.7),mats.stoneDark,V(x,0,z),garden),'石灯·收分坡檐');
    const knob=turnedSurface([[0,1.146],[.071,1.161],[.075,1.182],[.046,1.198],
        [.053,1.229],[.041,1.257],[.014,1.283],[0,1.301]],12);
    stone(mesh(knob,mats.stone,V(x,0,z),garden),'石灯·宝珠');
  }
  return {treads:4,rise,lanternFootings:lampSites.length,apronFlags:9,bedTop:.058,bedBottom:-.116};
}
