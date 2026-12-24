import * as THREE from 'three';
import {toIsland, peakPose} from './xiangyi-peak.js';
import {detailRandom as rand} from './surface-finishing.js';
const up=new THREE.Vector3(0,1,0);
const polar=(a,r,h=0)=>new THREE.Vector3(Math.cos(a)*r,h,Math.sin(a)*r);

// A crown grows from a single point. The inner blades are upright, the
// outer ones reach over the bed. Roots on a shelf use its actual triangle.
export function rockGarden(peak,shore){
  const vertices=[],colors=[],idx=[],roots=[];
  const tone=new THREE.Color();
  function pt(v,hex,k){
    vertices.push(v.x,v.y,v.z);
    tone.set(hex).multiplyScalar(k);
    colors.push(tone.r,tone.g,tone.b);return vertices.length/3-1;
  }
  function strip(a,b){idx.push(a,a+1,b,b,a+1,b+1);}
  let blades=0,fronds=0;
  function mondo(o,size,id,angle){
    const amount=size<.65?11:18;
    for(let i=0;i<amount;i++){
      const s=id*113+i,a=i*2.399963+angle+.21*rand(s,231);
      const age=(i+.3)/amount,h=size*(.21+.16*rand(s,818))*(1-.11*age);
      const reach=size*(.092+.235*age)*(.77+.56*rand(s,459));
      const w=size*(.004+.0047*rand(s,721)),lean=rand(s,717);
      const tip=[0x799952,0xabb765,0x91aa4c,0x628045,0x477046][i%5];
      let previous;
      for(let j=0;j<=5;j++){
        const t=j*.2,dy=t*h*(1.52-.61*t-.73*t*t*age),r=reach*(.04+.96*t**1.49);
        const mid=o.clone().add(polar(a+.18*lean*t*t,r,dy));
        if(j===5){idx.push(previous,previous+1,pt(mid,tip,1.04));break;}
        const side=polar(a+1.5708+.34*t,w*(.92-.50*t**3),.003*lean);
        const col=j===0?0x2c4530:tip,lum=.29+.81*Math.sqrt(t);
        const k=pt(mid.clone().sub(side),col,lum);pt(mid.add(side),col,.72*lum);
        if(j)strip(previous,k);
        previous=k;
      }
      blades++;
    }
  }
  // Arching fronds on a darkening petiole. Alternate pinnae along the
  // rachis and taper both ends. Each pinna folds about a brighter rib.
  function fern(o,size,id,az,count){
    for(let k=0;k<count;k++){
      const a=az+((k*2.39996)%(Math.PI*1.14)-1.78)*.82;
      const len=size*(.42+.21*rand(id,k+237));
      const arch=.46+.53*rand(id,k+27);
      const vector=polar(a,1),side=polar(a+1.57,1);
      const at=t=>o.clone().addScaledVector(vector,len*t*(.29+.68*t))
        .addScaledVector(up,len*(t*(1.72-1.09*t)*arch+.04*Math.sin(5*t)))
        .addScaledVector(side,len*.061*Math.sin(4.6*t));
      let last;
      for(let i=0;i<=10;i++){
        const t=i/10,p=at(t),w=(.0035-.0026*t)*size;
        const b=pt(p.clone().addScaledVector(side,-w),0x4b5837,.65+.3*t);
        pt(p.clone().addScaledVector(side,w),0xafbb59,.64+.31*t);
        if(i)strip(last,b);
        last=b;
        if(i<2||i===10)continue;
        for(const direction of [-1,1]){
          const atBase=direction<0?at(t-.1).lerp(p,.62):p;
          const l=len*(.048+.165*Math.sin(Math.PI*(t-.03))**.92)*(1.04-.21*t);
          const offset=direction*l;
          const tip=atBase.clone().addScaledVector(side,offset).addScaledVector(vector,len*(.053+.107*t));
          tip.y+=l*(.15-.4*t);
          const m=atBase.clone().lerp(tip,.41);m.y+=.013*size;
          const col=[0x588542,0x809f46,0x658841,0x86a754][(id+k)%4],light=.57+.41*t;
          const j=pt(atBase,0x546c31,light*.8);
          pt(m.clone().addScaledVector(vector,-.032*len),col,light*.79);
          pt(m.clone().addScaledVector(up,.009*size),0xa6bf6f,light);
          pt(m.addScaledVector(vector,.043*len),col,light);
          pt(tip,0x98b961,light+.08);
          idx.push(j,j+1,j+2,j,j+2,j+3,j+1,j+4,j+2,j+2,j+4,j+3);
        }
      }
      fronds++;
    }
  }
  // Exclude roots over open water. At each ground site try the closest
  // unoccupied patch first. A few small crowns settle in the low fissures.
  const ray=new THREE.Raycaster(new THREE.Vector3(),new THREE.Vector3(0,-1,0),0,3.4);
  peak.updateWorldMatrix(true,false);
  const ground=[
    [-1.58,.08,.84],[-1.55,.33,.69],[-1.31,.45,.92],[-1.13,.55,.64],
    [-.94,.58,.78],[-.68,.58,1.00],[-.45,.62,.76],[.18,.68,.70],[.40,.64,.93],
    [.60,.64,.68],[.84,.51,.74],[1.1,.44,.89],[1.39,.33,1.0],[1.51,.08,.94],
    [-1.18,-.47,1.05],[.24,-.62,.71],[.70,-.45,.88],[1.48,-.25,.87],
    [-.82,.63,.85,4],[.92,.57,.92,4],[-1.53,-.14,.9,4],[1.56,-.17,.9,4]
  ];
  const plants=[...ground,[-1.06,.22,.58,4],[-.62,.31,.4],[.59,.30,.53,3],[1.13,.2,.46],[-.10,.31,.46,3],[.25,.24,.42]];
  for(const [i,[u,v,scale,pairs]] of plants.entries()){
    let root;
    const ledge=i>=ground.length;
    for(let j=0;j<25;j++){
      const r=.032*Math.sqrt(j),a=2.39996*j;
      const [x,z]=toIsland(u+r*Math.cos(a),v+r*Math.sin(a));
      if(Math.hypot(x,z/.89)>5.99||Math.hypot(x,z)<4.31||roots.some(q=>Math.hypot(x-q[0],z-q[2])<.093))continue;
      ray.ray.origin.set(x,3.12,z);
      const hit=ray.intersectObject(peak,false)[0];
      if(ledge){
        if(!hit||hit.point.y<.12||hit.point.y>1.05||hit.face.normal.y<.61)continue;
        root=hit.point.clone();root.y-=.009;
      }else{
        if(hit||shore(x,z,1)>-.045)continue;
        root=new THREE.Vector3(x,-.055,z);
      }
      break;
    }
    if(!root)continue;
    roots.push(root.toArray());
    const angle=Math.PI/2-peakPose.yaw+(v<0?Math.PI:0)+(u<-.7?.53:u>.68?-.66:0);
    if(pairs)fern(root,scale,i,angle,pairs);else mondo(root,scale,i,angle);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(idx);g.computeVertexNormals();
  return {geometry:g,metrics:{roots,blades,fronds,triangles:idx.length/3}};
}
