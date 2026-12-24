import * as THREE from 'three';
import { beveledBoxGeometry } from './architecture-geometry.js';
import { bankShelter,shoreRock } from './shore-rock.js';
import { gardenMineral } from './surface-materials.js';
import {rockGarden} from './stone-garden.js';
import { peakGeometry,peakPose } from './xiangyi-peak.js';
import { limestone } from './limestone.js';
import { peaks,beds,steps,seat,lawnY } from './garden-sites.js';
import {pathClearance} from './meadow-layout.js';
import { detailRandom as random } from './surface-finishing.js';

function mottled(g,seed,base,moss=true){
  const p=g.attributes.position,attr=[];
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    const stripe=Math.sin(4*x+2*z+7*y+seed);
    const m=THREE.MathUtils.smoothstep(.6*stripe-y,.04,.84);
    const c=new THREE.Color(base).multiplyScalar(.62+.27*random(seed,901)+.10*stripe);
    if(moss)c.lerp(new THREE.Color('#657042'),m*.87);
    attr.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(attr,3));
  return g;
}

// A shallow, chipped shoulder with a nearly level top. Keep seams on the
// arris, rather than lighting the whole walking surface as a rounded pebble.
function tread(seed){
  const n=21,pos=[],uv=[],idx=[];
  for(const [r,t] of [[.84,-1.24],[1,.36],[.95,.84],[.78,1]]){
    for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n,f=r*(.93+.059*Math.sin(3*a+seed)+.042*Math.cos(6*a+.3*seed)+.067*(random(seed,i+41)-.5));
      const flatten=u=>Math.sign(u)*Math.abs(u)**(.64+.22*random(seed,472));
      const x=f*flatten(Math.cos(a)),z=f*flatten(Math.sin(a));
      pos.push(x,t+.051*random(i,seed),z);uv.push(x*.32+.091*t+.41*seed,-z*.49+.143*t-.73*seed);
    }
  }
  for(let i=0;i<n;i++){
    const next=(i+1)%n;
    for(let row=0;row<3;row++){
      const a=row*n+i,b=row*n+next;
      idx.push(a,a+n,b,b,a+n,b+n);
    }
    if(i>0&&i<n-1)idx.push(0,i,next,n*3,n*3+next,n*3+i);
  }
  const g=new THREE.BufferGeometry();g.setIndex(idx);
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();return g;
}

// The rachis and pinnae are a single instanced frond. Use a cambered broad
// leaf in the lower storey to vary the edge and scale of each planting.
function frond(plume){
  const p=[],color=[],idx=[];
  function vertex(x,y,z,hex,shade=1){
    const tone=new THREE.Color(hex).multiplyScalar(shade);
    color.push(tone.r,tone.g,tone.b);p.push(x,y,z);return p.length/3-1;
  }
  const rise=t=>t*(1.68-1.17*t),reach=t=>t*(.54+.45*t);
  const n=plume?9:14;
  for(let i=0;i<=n;i++){
    const t=i/n,x=reach(t),y=rise(t),z=.038*Math.sin(t*5);
    if(!plume){
      const dz=.0018+.081*Math.sin(Math.PI*t)**.85*(1.19-.34*t);
      for(let j=0;j<=8;j++){
        const u=j*.25-1,r=Math.abs(u);
        const vein=.5+.5*Math.cos(39*t-6*r);
        const curl=.021*r*r*Math.sin(4.7*t)+.009*Math.sin(t*17.+3*u)*r*r;
        const height=(.013*(1-r)+.004*vein+curl)*Math.sin(Math.PI*t);
        const tone=j===4?'#94aa62':j===0||j===8?'#83a651':'#528041';
        const id=vertex(x+.022*r*r*Math.sin(t*5),y+height,z+u*dz,tone,
          (.42+.53*t)*(.78+.29*vein));
        if(i&&j)idx.push(id-10,id-9,id-1,id-9,id,id-1);
      }
      continue;
    }
    const w=.009-.006*t;
    const a=vertex(x,y,z-w,'#90a54d',.46+.54*t);
    vertex(x,y+(.003)*Math.sin(t*Math.PI),z,'#a5b96b',.41+.59*t);
    vertex(x,y+.024*w,z+w,'#728c4c',.47+.53*t);
    if(i)for(let j=0;j<2;j++)idx.push(a+j-3,a+j-2,a+j,a+j-2,a+j+1,a+j);
    if(!i||i===n)continue;
    for(const side of [-1,1]){
      const l=(.037+Math.sin(Math.PI*(t**.75))*.135)*(side===1?1:.91);
      const base=vertex(x+.013,y+.019,z+side*l*.47,'#65803d',.64+.42*t);
      vertex(x+.047,y+.034,z+side*l*.44,'#96b950',.7+.3*t);
      vertex(x+.082,y+.009,z+side*l*.40,'#516f32',.70+.30*t);
      vertex(x+.096,y-.025,z+side*l,'#82a84e',.81+.19*t);
      idx.push(a+1,base,base+1,a+1,base+1,base+2,base,base+3,base+1,base+1,base+3,base+2);
    }
  }
  const g=new THREE.BufferGeometry();g.setIndex(idx);
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(color,3));g.computeVertexNormals();return g;
}

export function addGardenStones(root,surfaces,shore,pathPoints,groundAt=lawnY){
  const limestoneMat=new THREE.MeshStandardMaterial({name:'山石·青灰石灰岩',vertexColors:true,
    ...(surfaces.crag??{...surfaces.stone,map:gardenMineral()}),roughness:.98,normalScale:new THREE.Vector2(.9,.9)});
  const foliage=new THREE.MeshStandardMaterial({name:'蕨草·林下叶',side:THREE.DoubleSide,vertexColors:true,roughness:.94});
  const zones=['亭畔','月门庭'].map(name=>{const group=new THREE.Group();group.name=name;root.add(group);return group;});
  const flagstone=new THREE.MeshStandardMaterial({name:'汀步·旧青石',vertexColors:true,
    ...surfaces.stone,roughness:1,normalScale:new THREE.Vector2(.89,.89)});
  function place(g,x,y,z,rx,ry,rz,a,material=limestoneMat){
    const m=new THREE.Mesh(g,material);m.position.set(x,y,z);m.scale.set(rx,ry,rz);m.rotation.y=a;
    m.castShadow=m.receiveShadow=true;zones[+(z>8)].add(m);
  }
  for(const [x,z,w,h,d,a,f] of peaks)if(f!==2)place(limestone(f,[30,24][f]),x,groundAt(z,x)-.04,z,w,h,d,a);
  const ridge=peakGeometry();
  // Keep the small stones at the foot and the main peak in one draw.
  const massif=zones[0];massif.name='相依峰';
  const hero=new THREE.Mesh(ridge,limestoneMat);hero.position.set(peakPose.x,0,peakPose.z);
  hero.rotation.y=peakPose.yaw;hero.castShadow=hero.receiveShadow=true;massif.add(hero);
  const rockery={triangles:ridge.index.count/3,position:hero.position.toArray()};
  ridge.computeBoundingBox();rockery.height=ridge.boundingBox.max.y;
  const planting=[],tone=['#b2b2a9','#979e98','#c3bbab','#97978c'];
  let chips=0;
  for(const [i,[x,z,rx,h,rz,a]] of beds.entries()){
    const y=groundAt(z,x);
    place(mottled(shoreRock(1,i+480,1),i,tone[i%4]),x,y+h*.19,z,rx,h,rz,a);
    const phase=i*2.39996;
    for(let j=0;j<4;j++){
      const t=phase+.72*j, r=.038+.105*random(i,j+831);
      const u=x+Math.cos(t)*rx*1.08,v=z+Math.sin(t)*rz*1.17;
      if(z<8&&Math.hypot(u,v/.89)>5.91)continue;
      place(mottled(shoreRock(1,i*4+j,0),i*4+j,tone[(i+j)%4]),u,groundAt(v,u)+.004,v,r*1.3,r*.81,r,t);chips++;
    }
    for(const side of [-1,1]){
      const t=phase+side*.97,dx=Math.cos(t)*rx*1.07,dz=Math.sin(t)*rz*1.07;
      const u=x+dx*Math.cos(a)+dz*Math.sin(a),v=z+dz*Math.cos(a)-dx*Math.sin(a);
      if(z<8&&(Math.hypot(u,v/.89)>5.68||Math.abs(u)<1.44))continue;
      planting.push([u,v,.32+.26*random(i,941+side),Math.atan2(v-z,u-x)]);
    }
  }
  for(const [i,[x,z,rx,h,rz,a]] of steps.entries()){
    place(mottled(tread(i),i,'#b6b5a5'),x,groundAt(z,x)-.022,z,rx,h,rz,a,flagstone);
  }
  const [x,z,w,h,d,a]=seat;
  const slab=(u,y,width,height,depth,id)=>{
    const g=beveledBoxGeometry(width,height,depth,.018);
    place(mottled(g,7880+id,'#bbb7a9',id!==0),x+u*Math.cos(a),y,z-u*Math.sin(a),1,1,1,a,flagstone);
  };
  slab(0,.392-h/2,w*2,h,d*2,0);
  for(const sign of [-1,1]){
    slab(sign*.706,.070,.27,.356,.464,sign);
    slab(sign*.706,-.048,.39,.089,.562,sign+3);
  }
  // Test the swept rachis as well as its root. A fern placed from the
  // nominal rock radius alone can emerge halfway through a sloping face.
  const stoneTop=bankShelter({children:zones.flatMap(group=>group.children)},()=>true);
  const heightAt=(x,z,pad=0)=>Math.max(shore(x,z,pad),stoneTop(x,z,pad));
  const under=rockGarden(hero,heightAt);
  const foliageGroup=new THREE.Mesh(under.geometry,foliage);
  foliageGroup.castShadow=foliageGroup.receiveShadow=true;massif.add(foliageGroup);
  rockery.planting=under.metrics;
  let fronds=0,clumps=0;
  for(const plume of [true,false])for(const zone of zones){
    const instances=[];
    for(const [k,[px,pz,l,orientation]] of planting.entries()){
      if(zone!==zones[+(pz>8)]||plume!==(k%3===0))continue;
      let x=px,z=pz;
      for(let trial=0;trial<6&&heightAt(x,z)>groundAt(z,x);trial++){
        x+=.056*Math.cos(orientation);z+=.056*Math.sin(orientation);
      }
      if(heightAt(x,z)>groundAt(z,x)||(z>8?pathClearance(x,z,pathPoints)<1.21:Math.hypot(x,z/.89)>5.66))continue;
      const before=instances.length;
      for(let j=0;j<(plume?5:6);j++){
        const id=k*17+j,scale=l*(1.04+.49*random(id,773));
        const dummy=new THREE.Object3D();
        dummy.position.set(x,groundAt(z,x)-.013,z);
        const a=orientation+((j*2.399+1.8)%4.45-2.22);
        dummy.rotation.set(.16*random(id,780),-a,.72*random(id,778)-.22,'YXZ');
        dummy.scale.set(scale,scale*(.82+.51*random(id,775)),scale);
        dummy.updateMatrix();
        let clear=true;
        for(let n=1;n<=7;n++){
          const t=n/7,p=new THREE.Vector3(t*(.54+.45*t),t*(1.68-1.17*t),.038*Math.sin(t*5)).applyMatrix4(dummy.matrix);
          if(heightAt(p.x,p.z)>p.y-.025){clear=false;break;}
        }
        if(clear)instances.push({matrix:dummy.matrix,id});
      }
      if(instances.length>before)clumps++;
    }
    if(!instances.length)continue;
    const m=new THREE.InstancedMesh(frond(plume),foliage,instances.length);
    instances.forEach(({matrix,id},j)=>{
      m.setMatrixAt(j,matrix);m.setColorAt(j,new THREE.Color().setRGB(.81+.44*random(id,19),.84+.28*random(id,24),.82+.48*random(id,37)));
    });
    m.name=zone.name+(plume?'·凤尾蕨':'·玉簪叶');m.receiveShadow=true;zone.add(m);fronds+=instances.length;
  }
  return {rockery,peaks:peaks.length,rocks:beds.length,steps:steps.length,benches:1,chips,planting:clumps,fronds};
}
