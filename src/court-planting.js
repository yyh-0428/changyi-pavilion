import {recordBlades} from './twig-lod.js';
import * as THREE from 'three';
import {willow,shrubs} from './court-layout.js';
import {detailRandom as rand} from './surface-finishing.js';
import {plantCurve} from './plant-layout.js';
import {woodRings,woodMesh} from './plant-tube-v33.js';

const vec=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),tau=Math.PI*2;
const polar=(a,r,h)=>vec(r*Math.cos(a),h,r*Math.sin(a));
function arrayGeometry(data){
  const g=new THREE.BufferGeometry();
  for(const [a,n] of [['position',3],['normal',3],['uv',2],['color',3]])
    if(data[a])g.setAttribute(a,new THREE.Float32BufferAttribute(data[a],n));
  g.setIndex(data.index);if(!data.normal)g.computeVertexNormals();return g;
}
// Lines are swept stems, never screen-facing planes. Leaves use a raised
// midrib and folded shoulders, with the first vertex on a stem node.
function sprig(kind,variant){
  const p=[],rgb=[],idx=[],blades=[];
  const emit=(x,hex,gain=1)=>{
    const c=new THREE.Color(hex).multiplyScalar(gain);
    // Conserve the pigment hue within glTF's unit vertex-colour range.
    c.multiplyScalar(1/Math.max(1,c.r,c.g,c.b));
    p.push(x.x,x.y,x.z);rgb.push(c.r,c.g,c.b);return p.length/3-1;
  };
  function stem(nodes,radius){
    for(let j=0;j<nodes.length;j++){
      const r=radius*(1-.74*j/(nodes.length-1));
      for(let k=0;k<3;k++){
        const t=tau*k/3;
        const b=emit(nodes[j].clone().add(polar(t,r,0)),'#736641',.74+.21*k);
        if(j===0)continue;
        const c=b+(k===2?-2:1);idx.push(b-3,c-3,b,c-3,c,b);
      }
    }
  }
  function blade(o,d,angle,width,tone,shade,twist=0){
    const half=o.clone().addScaledVector(d,.48);
    const unit=d.clone().normalize();
    const across=vec(-Math.sin(angle),twist,Math.cos(angle));
    across.addScaledVector(unit,-across.dot(unit)).normalize();
    const spine=across.clone().cross(unit).normalize();
    if(spine.y<0)spine.negate();
    const a=emit(o,tone,shade*.65);
    emit(half.clone().addScaledVector(across,-width),tone,.90*shade);
    emit(half.clone().addScaledVector(spine,width*.31),tone,1.15*shade);
    emit(half.clone().addScaledVector(across,width),tone,.96*shade);
    emit(o.clone().add(d),tone,shade*1.15);
    blades.push({start:idx.length,a,lift:width*.31});
    idx.push(a,a+1,a+2,a,a+2,a+3,a+1,a+4,a+2,a+2,a+4,a+3);
  }
  const leafy=kind==='willow',nodes=[];
  if(leafy){
    for(let j=0;j<=9;j++){
      const t=j/9;
      nodes.push(vec(.095*Math.sin(t*2.2)+.08*t,-t,.039*Math.sin(4*t+variant)*t));
    }
    stem(nodes,.0034);
    for(let k=1;k<=30;k++){
      const t=k*.30,j=Math.min(8,Math.floor(t)),o=nodes[j].clone().lerp(nodes[j+1],t-j);
      const a=k*2.39996+variant*1.33,r=(.061+.047*rand(k,76))*(1-.37*k/30);
      const d=polar(a,r,-.053-.055*rand(k,11));
      blade(o,d,a,.010+.006*rand(k,12),['#7d993e','#9eae51','#678336','#b0bb67'][(k+variant)%4],.78+.25*rand(k,85),.63*(rand(k,23)-.5));
    }
    // Each primary pendant carries two flexible laterals. Their origins
    // are vertices on the parent stem, with a shorter drop at the tip.
    for(const side of [-1,1]){
      const n=side===1?1:4,origin=nodes[n],a=1.45*side+.61*variant;
      const shoot=[origin,...[.33,.68,1].map(t=>origin.clone().add(polar(a+.31*t,.18*Math.sin(t*2.6),-.43*t)))];
      stem(shoot,.0019);
      for(let k=0;k<8;k++){
        const t=.28+k*.38,j=Math.floor(t),o=shoot[j].clone().lerp(shoot[j+1],t-j);
        const az=a+2.4*k,r=.09+.036*rand(k,457+side);
        blade(o,polar(az,r,-.044-.043*rand(k,776)),az,.013+.003*rand(k,810),k%2?'#90ab4e':'#7f9e44',.81+.19*rand(k,722),.12);
      }
    }
  }else{
    // The base of every spray coincides with the actual planting surface.
    const n=[vec(),vec(.029,.41,.07),vec(.19,.74,.09),vec(.41,.98,.11)];
    stem(n,.014);
    for(let j=0;j<3;j++){
      const a=variant*1.2+j*2.39996;
      const o=n[1+(j%2)],q=o.clone().add(polar(a,.25,.12)),end=o.clone().add(polar(a,.38,.31));
      stem([o,q,end],.009);
      for(let k=0;k<6;k++){
        const t=k/5,w=k*2.39996+a;
        const base=t>.5?q.clone().lerp(end,2*t-1):o.clone().lerp(q,2*t);
        blade(base,polar(w,.13+.069*rand(k,j+643),.10*t-.021),w,.041+.02*rand(k,130),
          ['#526938','#75843e','#879946','#435c31'][(j+k)%4],.66+.29*t,.41*Math.sin(w));
      }
    }
    for(let k=0;k<6;k++){
      const a=k*2.39996,t=k/5;
      blade(n[2].clone().lerp(n[3],t),polar(a,.166,.066),a,.057,k%2?'#98a451':'#698343',.84);
    }
    if(variant===1){
      const o=n[3];
      for(let j=0;j<5;j++){
        const t=j*tau/5;
        blade(o,polar(t,.062,.052+.012*Math.sin(t)),t,.032,j%2?'#f4e2c6':'#f8eee0',1.0);
      }
      const a=emit(o.clone().add(vec(0,.045,0)),'#f3c64a');
      for(let j=0;j<5;j++)emit(o.clone().add(polar(j*tau/5,.027,.025)),'#e8a249');
      for(let j=0;j<5;j++)idx.push(a,a+1+j,a+1+(j+1)%5);
    }
  }
  const geometry=arrayGeometry({position:p,color:rgb,index:idx});
  recordBlades(geometry,blades);
  return geometry;
}

export function addCourtPlanting({garden,mats,groundAt,shelter,breeze=[]}){
  const willowBase=groundAt(willow.z,willow.x);
  const tree=new THREE.Group();tree.name='西汀·垂柳';tree.userData.batchRegion=true;
  tree.position.set(willow.x,willowBase,willow.z);garden.add(tree);
  const mat=new THREE.MeshStandardMaterial({name:'庭院·透光叶簇',side:THREE.DoubleSide,vertexColors:true,roughness:.74});
  mat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
      #if NUM_DIR_LIGHTS > 0
        float transmit = max(0., -dot(normal,directionalLights[0].direction));
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*vec3(.087,.107,.046)*transmit;
      #endif`);
  };
  mat.customProgramCacheKey=()=> 'court-thin-leaves-v47';
  let wood=0;
  function limb(nodes,r0,r1,segments){
    const curve=plantCurve(nodes.map(p=>p.toArray()));
    const data=woodMesh(woodRings(curve,{r0,r1,parent:wood?0:-1,segments}));
    const g=arrayGeometry(data);
    const m=new THREE.Mesh(g,mats.bark);m.name='柳木·连续收分枝';
    m.userData.surfaceSeed=831030+wood++;m.castShadow=m.receiveShadow=true;tree.add(m);
    return t=>vec(...curve.at(t));
  }
  const trunk=limb([vec(0,-.24,0),vec(-.055,.39,-.05),vec(-.36,1.16,-.115),vec(-.39,1.87,.08),vec(-.56,2.45,.03),vec(-.89,3.18,-.06),vec(-.9,4.36,.34)],.236,.026,23);
  for(let j=0;j<6;j++){
    const a=j*tau/6+.34;
    limb([trunk(.117),polar(a,.202,.146),polar(a,.438,.027),polar(a,.76,-.14)],.108,.024,6);
  }
  const pendants=[[],[]],sprays=[[],[]],dummy=new THREE.Object3D();
  function put(entries,v,az,tilt,sx,sy,sz,color){
    dummy.position.copy(v);dummy.rotation.set(0,-az,tilt,'YXZ');dummy.scale.set(sx,sy,sz);
    dummy.updateMatrix();entries.push({matrix:dummy.matrix.clone(),color:new THREE.Color(color)});
  }
  let lowest=Infinity;
  for(let i=0;i<9;i++){
    const a=i*2.399963+.64,start=trunk(.39+i*.069);
    const length=1.52+.72*rand(i,246)-.057*i,lift=.96+rand(i,241)*.85;
    const at=(r,y,delta=0)=>start.clone().add(polar(a+delta,r,y));
    const main=limb([start,at(length*.26,lift*.65,-.13),at(length*.65,lift*.92,.04),
      at(length,.92*lift),at(length*1.21,lift*.76,.11)],.092-.005*i,.009,13);
    for(let j=0;j<4;j++){
      const k=i*4+j,center=main(.36+j*.202);
      const b=a+(j%2?1:-1)*(.57+rand(i,314+j)),width=.58+.42*rand(k,18);
      const branch=limb([center,center.clone().add(polar(b,.31,.31)),center.clone().add(polar(b,width*.77,.36)),
        center.clone().add(polar(b+.12,width,.157))],.033,.0045,7);
      for(let h=0;h<6;h++){
        const id=k*6+h,p=branch(.15+.165*h);
        // Follow the raised bank under the footprint of this moving spray.
        // Include flexible side shoots and allow for the last leaf below it.
        const x=willow.x+p.x,z=willow.z+p.z;
        let soil=groundAt(z,x)??-.15;
        for(let ray=0;ray<12;ray++){
          const a=ray*Math.PI/6;
          soil=Math.max(soil,groundAt(z+.55*Math.sin(a),x+.55*Math.cos(a))??-.15);
        }
        const drop=Math.min(.73+.84*rand(id,55)+h*.128,p.y-.61,(p.y+willowBase-soil-.275)/1.116);
        const factor=.86+.35*rand(id,43);
        put(pendants[id%2],p,b+Math.sin(id*3.58)*1.47,.127*(rand(id,15)-.31),factor,drop,factor,
          [0xc3d284,0xebedb1,0xd6e8ae,0xfaf6ce][(i+j+h)%4]);
        lowest=Math.min(lowest,p.y-drop);
      }
    }
  }
  function batch(name,g,items,parent){
    const m=new THREE.InstancedMesh(g,mat,items.length);
    m.name=name;m.receiveShadow=m.castShadow=true;
    items.forEach(({matrix,color},i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color);});
    parent.add(m);
    if(parent===tree){
      // Rotate only around the world-space stem attachment. Start each
      // evaluation from the immutable rest pose, including after suspension.
      const original=m.instanceMatrix.array.slice(),out=m.instanceMatrix.array;
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.userData.renderMotionMargin={x:.15,y:.04,z:.09};
      m.userData.deformingGeometry=true;
      breeze.push(time=>{
        for(let j=0;j<original.length;j+=16){
          const phase=original[j+12]*.73+original[j+14]*.66;
          const a=.031*Math.sin(time*1.15+phase)+.014*Math.sin(time*.83-phase*.6);
          const c=Math.cos(a),s=Math.sin(a);
          for(let i=j;i<j+12;i+=4){
            out[i]=c*original[i]-s*original[i+1];
            out[i+1]=s*original[i]+c*original[i+1];
          }
        }
        m.instanceMatrix.needsUpdate=true;
      });
    }
  }
  let plants=0;
  for(const [i,[x,z,r,h]] of shrubs.entries()){
    const y=groundAt(z,x);
    if(shelter(x,z)>y)continue;
    plants++;
    for(let j=0;j<11;j++){
      const id=11*i+j,a=j*2.39996+i*.972,t=Math.sqrt(j/11),q=.84+.34*rand(id,315);
      const u=x+r*t*.17*Math.cos(a),v=z+r*t*.17*Math.sin(a);
      const o=vec(u,groundAt(v,u)-.013,v);
      const scale=r*q*.87,flowers=(j+i*3)%5===0&&i%3!==0;
      put(sprays[+flowers],o,a,-.695*t,scale,h*(1-.20*t)*q,scale,
        [0xd7e4b1,0xe3e0c7,0xc9d4b7,0xf7ecda][(i+j)%4]);
    }
  }
  for(const v of [0,1]){
    batch('垂柳·下垂小枝'+v,sprig('willow',v),pendants[v],tree);
    // Two local culling boxes avoid shading the distant seat behind the eye.
    const shrub=sprig('shrub',v);
    for(const far of [false,true]){
      const items=sprays[v].filter(o=>(o.matrix.elements[14]>24)===far);
      if(items.length)batch(v?'石畔·白花枝':'石畔·常绿灌木',shrub,items,garden);
    }
  }
  return {willowLimbs:wood,tresses:pendants.flat().length,leaves:pendants.flat().length*46,lowest,
    shrubs:plants,shrubSprays:sprays.flat().length,flowers:sprays[1].length};
}
