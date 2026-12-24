import * as THREE from 'three';
import {lotusShelf} from './lotus-shelf.js';
import {WATER_LEVEL} from './water-optics.js';
import {lotuses,lotusLeaves} from './lotus-layout.js';
import {detailRandom as rnd} from './surface-finishing.js';

const TAU=Math.PI*2;
const xyz=(x,y,z)=>new THREE.Vector3(x,y,z);
const rgb=s=>new THREE.Color(s);
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=(x,a,b)=>THREE.MathUtils.smoothstep(x,a,b);
const yAxis=xyz(0,1,0);

function meshData(){
  const p=[],uv=[],color=[],index=[];
  function v(point,c,u=0,w=0){
    p.push(point.x,point.y,point.z);color.push(c.r,c.g,c.b);uv.push(u,w);
    return p.length/3-1;
  }
  function quad(a,b,c,d){index.push(a,b,c,a,c,d);}
  function finish(){
    const g=new THREE.BufferGeometry();g.setIndex(index);
    for(const [key,array,n] of [['position',p,3],['color',color,3],['uv',uv,2]])g.setAttribute(key,new THREE.Float32BufferAttribute(array,n));
    g.computeVertexNormals();return g;
  }
  return {v,quad,index,finish};
}

// Thin and secondary veins have a much smaller footprint than the corrugated
// surface. Generate the two little colour maps once and let mip filtering
// integrate the veins, including for tiny blossoms in the lake reflection.
export function botanicalMap(leaf){
  const canvas=document.createElement('canvas'),n=128;
  canvas.width=canvas.height=n;
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(n,n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const u=(i+.5)/n,t=1-(j+.5)/n,x=2*u-1,r=rnd(j*n+i,517)-.5;
    const line=(a,f)=>Math.exp(-Math.pow(Math.sin(a*Math.PI)*f,2));
    const vein=line(x+.033*Math.sin(t*8)*x,16+23*t);
    const fine=line((x*6+.15*Math.sin(7*x+t*3))*Math.sqrt(t+.15),7);
    const branch=line((t*9-Math.abs(x)*.84+.13*Math.sin(9*x+t*8)),8)*Math.min(1,t*3);
    const value=leaf?.852+.12*vein+.076*branch+.054*fine+.056*r+.046*Math.sin(x*5+t*8):.97-.055*fine+.036*r;
    const a=(j*n+i)*4;
    pixels.data[a]=255*value;
    pixels.data[a+1]=255*value*(leaf?1+.02*branch:1-.15*fine*t-.053*vein);
    pixels.data[a+2]=255*value*(leaf?1-.21*vein:1-.063*fine*t);
    pixels.data[a+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  const m=new THREE.CanvasTexture(canvas);m.colorSpace=THREE.SRGBColorSpace;
  m.wrapS=THREE.RepeatWrapping;m.anisotropy=4;m.name=leaf?'荷叶·放射叶脉':'芙蕖·纵向丝脉';return m;
}

function membrane(name,leaf){
  const m=new THREE.MeshStandardMaterial({name,map:botanicalMap(leaf),vertexColors:true,side:THREE.DoubleSide,roughness:leaf?.56:.75});
  m.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
      #if NUM_DIR_LIGHTS > 0
        float thinLight=clamp(.15-dot(normal,directionalLights[0].direction),0.,1.);
        reflectedLight.indirectDiffuse+=directionalLights[0].color*diffuseColor.rgb*
          thinLight*${leaf?'.063':'.115'};
      #endif`);
  };
  m.customProgramCacheKey=()=>leaf?'veined-leaf-46':'cupped-bloom-46';
  return m;
}

export function lotusLeaf(){
  const {v,index,quad,finish}=meshData();
  const sections=48,rings=[.036,.12,.27,.44,.64,.81,.94,1];
  const center=v(xyz(0,0,0),rgb('#dce49c'),.5,0);
  for(const [k,r] of rings.entries()){
    for(let j=0;j<=sections;j++){
      const a=TAU*j/sections;
      const l=r*(1+.035*Math.sin(3*a)+.028*Math.sin(7*a+1.3)-.043*Math.cos(a+.2));
      const flute=Math.cos(16*a),crest=.075*Math.sin(3*a)+.048*Math.sin(5*a+1.7)+.039*Math.cos(8*a);
      const y=.17*r+.074*r*r+r**3*crest+.021*flute*r-.062*smooth(r,.81,1)*(.5+.5*Math.cos(4*a));
      const c=rgb('#568458').lerp(rgb('#9cb451'),.13+.12*Math.cos(4*a+r*5)+.17*flute)
        .lerp(rgb('#d2d995'),1-smooth(r,0,.15)).lerp(rgb('#a3b462'),.53*smooth(r,.94,1));
      const q=v(xyz(l*Math.cos(a),y,l*Math.sin(a)),c,.5+16*j/sections,r);
      if(j===0)continue;
      if(!k)index.push(center,q,q-1);else quad(q-sections-2,q-sections-1,q,q-1);
    }
  }
  return finish();
}

function stem(data,site,tip,height,leaf){
  const {x,z,i}=site,angle=2.4*i+(leaf?1.6:0);
  const bx=x*.982+.109*Math.cos(angle),bz=z*.982+.092*Math.sin(angle);
  const base=height(bx,bz)-.05;
  const a=xyz(bx,base,bz),bend=xyz(.098*Math.cos(angle+1),0,.074*Math.sin(angle+1));
  const radius=(leaf?.009:.0082)*(.91+.19*rnd(i,17)),sides=7;
  for(let k=0;k<=7;k++){
    const t=k/7,center=a.clone().lerp(tip,t).addScaledVector(bend,Math.sin(t*Math.PI));
    for(let j=0;j<sides;j++){
      const theta=TAU*j/sides,w=radius*(1.21-.28*t);
      const q=center.clone().add(xyz(w*Math.cos(theta),0,w*Math.sin(theta)));
      const c=rgb('#47522b').lerp(rgb('#91a044'),smooth(q.y,-.46,.52)).multiplyScalar(.77+.22*(j%2));
      const b=data.v(q,c);
      if(k&&j)data.quad(b-sides-1,b-1,b,b-sides);
      if(k&&j===sides-1)data.quad(b-sides,b,b-j,b-sides-j);
    }
  }
  return {x:bx,y:base,z:bz,depth:WATER_LEVEL-base};
}

// Petals are swept around an inclined axis. Opening the outer whorl first
// keeps an enclosing bud silhouette as the inner petals begin to separate.
export function bloom(data,site,tip,orientation){
  const {open,span,i}=site;
  const radius=span*.5,whorls=open<.25?[5,5]:[8,7,5];
  for(const [layer,n] of whorls.entries())for(let j=0;j<n;j++){
    const id=100*i+10*layer+j;
    const ang=j*TAU/n+i*2.39996+layer*.436+.073*rnd(id,70);
    const length=.942+.123*rnd(id,52),width=.91+.19*rnd(id,51);
    const flare=clamp(open*1.09-.225*layer);
    const blush=rgb(i%3===0?'#ed6096':i%3===1?'#e8588c':'#fa82ab');
    const base=rgb(layer===0&&open<.3?'#92a44c':'#ffd998');
    const milk=rgb(open<.5?'#ffa9c6':layer===2?'#fff2e9':'#ffe3ed');
    const reach=(1-.125*layer)*flare*length;
    const lift=(1.17-.13*layer-.82*flare+.15*layer*flare)*length;
    for(let k=0;k<=8;k++){
      const t=k/8,shoulder=Math.sin(Math.PI*t**1.18);
      const half=(.017+.33*shoulder**.63)*width*(1-.074*layer)*(.62+.38*open);
      const d=.081+reach*t+(.205-.135*flare)*Math.sin(t*Math.PI)-.125*(1-flare)*t*t;
      const h=.022*layer+lift*t+.046*Math.sin(Math.PI*t)-.052*flare*t**4*(.4+rnd(id,54));
      for(let b=0;b<=(k===8?0:4);b++){
        const u=k===8?0:b*.5-1,curl=u*u*shoulder;
        const forward=d-.083*curl,side=half*u+.057*t*t*Math.sin(id);
        const y=h+.083*curl+.017*Math.cos(3*u)*shoulder+.068*u*shoulder+.018*t*t*Math.cos(id*2);
        const p=xyz(forward*Math.cos(ang)-side*Math.sin(ang),y,forward*Math.sin(ang)+side*Math.cos(ang))
          .multiplyScalar(radius).applyQuaternion(orientation).add(tip);
        const tint=base.clone().lerp(milk,smooth(t,0,.38))
          .lerp(blush,smooth(t+.094*u*u,.41+.21*open,1)*(.76+.23*rnd(id,12)))
          .multiplyScalar(.74+.26*smooth(t,0,.57));
        const q=data.v(p,tint,(u+1)/2,t);
        if(k===8){for(let u=q-5;u<q-1;u++)data.index.push(u,u+1,q);}
        else if(k&&b)data.quad(q-6,q-5,q,q-1);
      }
    }
  }
  return whorls.reduce((a,b)=>a+b,0);
}

// The receptacle, seed pits, filaments and pollen are one shared solid-colour
// mesh. Instance it only inside open flowers, with the same inclined axis.
export function receptacle(){
  const {v,quad,index,finish}=meshData();
  const at=(r,h,a)=>xyz(Math.cos(a)*r,h,Math.sin(a)*r);
  let base=0;
  for(const [r,h,hex] of [[.103,-.015,'#a77623'],[.131,.197,'#edb623'],[.144,.226,'#ffe673'],[.12,.24,'#efc93e']]){
    for(let j=0;j<16;j++)v(at(r,h,TAU*j/16),rgb(hex));
    if(base)for(let j=0;j<16;j++){const q=base+j,b=base+(j+1)%16;quad(q-16,q,b,b-16);}
    base+=16;
  }
  const center=v(xyz(0,.246,0),rgb('#f3db51'));
  for(let j=0;j<16;j++)index.push(center,48+(j+1)%16,48+j);
  for(let i=0;i<10;i++){
    const a=at(.086*Math.sqrt(i/10),.25,2.39996*i);
    const b=v(a,rgb('#86542a'));
    for(let j=0;j<5;j++)v(a.clone().add(at(.016,-.006,TAU*j/5)),rgb('#bd8d21'));
    for(let j=0;j<5;j++)index.push(b,b+1+(j+1)%5,b+1+j);
  }
  for(let i=0;i<36;i++){
    const theta=i*2.39996,r=.197+.095*rnd(i,791);
    const t=at(r,.193+.088*rnd(i,39),theta),a=at(.13,.042,theta);
    const delta=at(.0064,0,theta+Math.PI/2),y=rgb('#ffc337');
    const first=v(a.clone().sub(delta),y);
    v(t.clone().sub(delta),rgb('#fff081'));v(t.clone().add(delta),rgb('#ffe680'));v(a.clone().add(delta),y);
    quad(first,first+1,first+2,first+3);
    const b=v(t.clone().add(xyz(0,.028,0)),rgb('#fff8a8'));
    for(let j=0;j<4;j++)v(t.clone().add(at(.012,0,j*Math.PI/2)),rgb('#ffad20'));
    for(let j=0;j<4;j++)index.push(b,b+1+(j+1)%4,b+1+j);
  }
  return finish();
}

export function addLotus(root,pondGrid,sediment){
  const garden=new THREE.Group();garden.name='亭东·一汀荷香';root.add(garden);
  const shelf=lotusShelf(pondGrid);
  const mud=new THREE.Mesh(shelf.geometry,new THREE.MeshStandardMaterial({
    name:'浅滩·砂泥与砾石',vertexColors:true,roughness:1,...sediment,normalScale:new THREE.Vector2(.75,.75)}));
  mud.receiveShadow=true;garden.add(mud);
  const petals=meshData(),stalks=meshData(),roots=[];
  let count=0;
  const coreMat=new THREE.MeshStandardMaterial({name:'莲蓬·花蕊',side:THREE.DoubleSide,vertexColors:true,roughness:.72});
  const cores=new THREE.InstancedMesh(receptacle(),coreMat,lotuses.filter(p=>p.open>.48).length);
  const leaves=new THREE.InstancedMesh(lotusLeaf(),membrane('碧荷·叶盘',true),lotusLeaves.length);
  const matrix=new THREE.Matrix4();
  function add(m,name){m.name=name;m.castShadow=m.receiveShadow=true;garden.add(m);}
  function endpoint(p){return xyz(p.x,WATER_LEVEL+p.rise,p.z);}
  let c=0;
  for(const s of lotuses){
    const tip=endpoint(s),q=new THREE.Quaternion().setFromAxisAngle(xyz(1,0,.56*Math.sin(s.i)).normalize(),s.tilt);
    roots.push(stem(stalks,s,tip,shelf.height,false));
    count+=bloom(petals,s,tip,q);
    if(s.open>.48){
      const r=s.span*.5;
      cores.setMatrixAt(c,matrix.compose(tip,q,xyz(r,r,r)));cores.setColorAt(c++,rgb('#fff9e9'));
    }
  }
  for(const s of lotusLeaves){
    const tip=endpoint(s),r=s.radius;
    roots.push(stem(stalks,s,tip,shelf.height,true));
    const q=new THREE.Quaternion().setFromAxisAngle(yAxis,s.i*2.39996)
      .multiply(new THREE.Quaternion().setFromAxisAngle(xyz(1,0,0),s.tilt));
    leaves.setMatrixAt(s.i,matrix.compose(tip,q,xyz(r,r*(.77+.58*rnd(s.i,31)),r*.983)));
    leaves.setColorAt(s.i,rgb(['#e5f7df','#cce7ef','#fffabe','#e1f5e4'][s.i%4]));
  }
  add(cores,'金蕊与莲蓬');add(leaves,'荷叶·放射叶脉');
  const stemsMat=new THREE.MeshStandardMaterial({vertexColors:true,name:'荷梗·入泥',roughness:.77});
  add(new THREE.Mesh(stalks.finish(),stemsMat),'荷梗');
  add(new THREE.Mesh(petals.finish(),membrane('芙蕖·叠瓣',false)),'荷花');
  return {pebbles:shelf.stones,plants:lotuses.length,leaves:lotusLeaves.length,petals:count,receptacles:c,roots};
}
