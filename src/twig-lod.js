import * as THREE from 'three';

// Save only the ring topology, in the same insertion order as batchModel.
// Never try to recognise branch boundaries from floating-point positions.
const shapes=new WeakMap(),originals=new WeakMap();
export function recordTwig(tree,data){
  const stride=data.index[2],ends=2*(stride+1);
  const rows=(data.position.length/3-ends)/stride;
  if(!Number.isInteger(rows)||rows<2||stride<5||data.index.length!==6*rows*(stride-1))throw Error('Unexpected twig profile');
  let pieces=shapes.get(tree);
  if(!pieces){pieces=[];shapes.set(tree,pieces);}
  pieces.push({rows,stride});
}
export const fullTwigGeometry=mesh=>originals.get(mesh);

const along=.0016,across=.005;
function deviation2(p,a,b,k,t){
  const x=p[k*3]-p[a*3]*(1-t)-p[b*3]*t;
  const y=p[k*3+1]-p[a*3+1]*(1-t)-p[b*3+1]*t;
  const z=p[k*3+2]-p[a*3+2]*(1-t)-p[b*3+2]*t;
  return x*x+y*y+z*z;
}

// Compress the full swept surface, not just its centreline. Require every
// vertex on every omitted ring to stay within 1.6 mm of its chord. A second
// test permits a coarser circumference for thin shoots. Keep both end caps
// and UV seams, and reuse the original position, normal and colour buffers.
export function twigIndex(full,tree){
  const sections=shapes.get(tree);
  if(!sections?.length)return full;
  const p=full.attributes.position.array,out=[];
  let first=0;
  for(const {rows,stride} of sections){
    const sides=stride-1,keep=[0];
    function reduce(a,b){
      let max=along**2,cut=-1;
      for(let i=a+1;i<b;i++)for(let j=0;j<sides;j++){
        const err=deviation2(p,first+a*stride+j,first+b*stride+j,first+i*stride+j,(i-a)/(b-a));
        if(err>max){cut=i;max=err;}
      }
      if(cut<0)keep.push(b);
      else{reduce(a,cut);reduce(cut,b);}
    }
    reduce(0,rows-1);
    let step=sides%2===0&&sides>=6?2:1;
    if(step===2)for(let i=0;i<rows&&step===2;i++)for(let j=1;j<sides;j+=2){
      const k=first+i*stride+j;
      if(deviation2(p,k-1,k+1,k,.5)>across**2){step=1;break;}
    }
    for(let i=1;i<keep.length;i++)for(let j=0;j<sides;j+=step){
      const a=first+keep[i-1]*stride+j,b=first+keep[i]*stride+j;
      out.push(a,a+step,b,b,a+step,b+step);
    }
    const start=first+stride*rows,end=start+stride+1;
    for(let j=1;j<=sides;j+=step)out.push(start,start+j+step,start+j,end,end+j,end+j+step);
    first=end+stride+1;
  }
  if(first!==full.attributes.position.count)throw Error('Incomplete twig batch');
  const g=new THREE.BufferGeometry();
  for(const [key,attr] of Object.entries(full.attributes))g.setAttribute(key,attr);
  g.setIndex(out);g.boundingBox=full.boundingBox;g.boundingSphere=full.boundingSphere;
  return g;
}
// Each five-point folded blade can lose its centre ridge without changing
// its contour or attachment. Keep the entire stem mesh and every flower.
const bladeRidges=new WeakMap();
export function recordBlades(geometry,blades){bladeRidges.set(geometry,blades);}
function bladeEntry(mesh){
  const full=mesh.geometry,blades=bladeRidges.get(full),index=full.index.array,out=[];
  let skip=0,maxLift=0;
  for(const {start,a,lift} of blades){
    while(skip<start)out.push(index[skip++]);
    out.push(a,a+1,a+4,a,a+4,a+3);
    skip=start+12;maxLift=Math.max(maxLift,lift);
  }
  while(skip<index.length)out.push(index[skip++]);
  const simple=new THREE.BufferGeometry();
  for(const [key,attr] of Object.entries(full.attributes))simple.setAttribute(key,attr);
  simple.setIndex(out);simple.boundingBox=full.boundingBox;simple.boundingSphere=full.boundingSphere;
  const matrix=new THREE.Matrix4();let scale=0;
  for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,matrix);scale=Math.max(scale,matrix.getMaxScaleOnAxis());
  }
  mesh.computeBoundingBox();
  originals.set(mesh,full);
  const box=mesh.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
  return {mesh,full,simple,box,error:maxLift*scale*mesh.matrixWorld.getMaxScaleOnAxis()};
}
export function createTwigLOD(root){
  const branches=[];
  root.traverse(m=>{
    if(m.isInstancedMesh&&bladeRidges.has(m.geometry)){
      branches.push(bladeEntry(m));return;
    }
    if(!m.isMesh||m.material.name!=='桃树·一年生枝'||!shapes.has(m.parent))return;
    const full=m.geometry,simple=twigIndex(full,m.parent);
    originals.set(m,full);
    const box=full.boundingBox.clone().applyMatrix4(m.matrixWorld);
    branches.push({mesh:m,full,simple,box});
  });
  return {
    mirrorEntries:branches,
    update(camera,height,fine=false){
      const projected=height/(2*Math.tan(camera.fov*Math.PI/360));
      let changed=false;
      for(const b of branches){
        const px=(b.error??(along+across))*projected/Math.max(.1,b.box.distanceToPoint(camera.position));
        const limit=(b.mesh.geometry===b.simple?.92:.79)*(fine?.64:1);
        const g=px<limit?b.simple:b.full;
        if(g!==b.mesh.geometry){b.mesh.geometry=g;changed=true;}
      }
      return changed;
    },
    saved:()=>branches.reduce((sum,b)=>sum+(b.full.index.count-b.mesh.geometry.index.count)*(b.mesh.isInstancedMesh?b.mesh.count:1)/3,0)
  };
}
