import * as T from 'three';
import {RENDER_LAYERS} from './render-pipeline.js';

// Index-only reductions. Sampling along an actual midrib preserves the root,
// bend and tip of every leaf, and the stem attachments in each LOD.
export function outlineGeometry(g,kind){
 const result=new T.BufferGeometry(),ids=[];
 for(const [name,a] of Object.entries(g.attributes))result.setAttribute(name,a);
 function face(a,b,c){ids.push(a,b,c);}
 function quad(a,b,c,d){face(a,b,d);face(b,c,d);}
 function blade(i){quad(i,i+4,i+10,i+6);}
 function stem(i,k){
  // Reuse opposite edges of two rings as a thin continuous strip.
  for(let j=0;j<k;j+=2){
   const a=i+j*3,b=i+Math.min(k,j+2)*3;
   quad(a,b,b+1,a+1);
  }
 }
 if(kind==='杜鹃叶丛'){
  stem(0,4);for(let j=0;j<12;j++)blade(17+j*11);
 }else if(kind==='映山红'){
  for(let j=0;j<5;j++){
   const s=j*35;
   quad(s+2,s+16,s+18,s+3);quad(s+16,s+25,s+29,s+18);quad(s+25,s+31,s+33,s+29);
  }
 }else if(kind==='溪蕨'){
  stem(0,13);
  for(let k=0;k<30;k++){
   const i=44+18*k;
   quad(i,i+6,i+8,i+2);face(i+6,i+16,i+8);
  }
 }else if(kind==='细穗'){
  for(let j=0;j<4;j++){
   const base=j*69;stem(base,4);
   for(let k=0;k<13;k+=2){const i=base+17+4*k;face(i,i+2,i+3);}
  }
 }else if(kind==='野花'){
  for(let j=0;j<3;j++){
   const base=j*90;stem(base,4);
   for(let l=0;l<4;l++)blade(base+17+11*l);
   for(let k=0;k<7;k++){const i=base+62+4*k;face(base+61,i+1,i+3);}
  }
 }else throw Error('Unknown leaf geometry '+kind);
 if(Math.max(...ids)>=g.attributes.position.count)throw Error('Invalid '+kind+' vertex references');
 result.setIndex(ids);result.boundingBox=g.boundingBox;result.boundingSphere=g.boundingSphere;
 return result;
}

// The offline model keeps all originals. Partition live draws into garden
// cells; elevation alone does not decide whether a batch is near the eye.
export function gardenCells(root,outer){
 const cells=[],full=[],memo=new Map(),matrix=new T.Matrix4(),color=new T.Color(),p=new T.Vector3();
 const names=['杜鹃叶丛','映山红','溪蕨','细穗','野花'];
 for(const parent of [root,outer].filter(Boolean))for(const mesh of [...parent.children]){
  const kind=mesh.name.split('·')[1];
  const tree=kind==='云松'||kind==='林叶';
  if(!mesh.isInstancedMesh||(!names.includes(kind)&&!tree))continue;
  full.push({mesh,parent});
  const bins=new Map();
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix);p.setFromMatrixPosition(matrix);
   const cell=Math.floor((p.x+2)/7)+','+Math.floor((p.z+2)/7);
   if(!bins.has(cell))bins.set(cell,[]);bins.get(cell).push(i);
  }
  const g=mesh.geometry;
  if(!memo.has(g))memo.set(g,tree?g:outlineGeometry(g,kind));
  const reduced=memo.get(g);
  for(const [key,list] of bins){
   const part=new T.InstancedMesh(reduced,mesh.material,list.length);
   part.name=mesh.name+'·'+key;
   part.castShadow=mesh.castShadow&&kind==='杜鹃叶丛';
   part.receiveShadow=true;
   list.forEach((id,k)=>{
    mesh.getMatrixAt(id,matrix);part.setMatrixAt(k,matrix);
    mesh.getColorAt(id,color);part.setColorAt(k,color);
   });
   part.computeBoundingBox();part.boundingBox.expandByScalar(.034);
   part.boundingSphere=part.boundingBox.getBoundingSphere(new T.Sphere());
   // All ground layers are planted on the dry side of the measured bank.
   // Skip buried stems when drawing the clipped, underwater-only image.
   part.layers.set(RENDER_LAYERS.aboveWater);
   root.add(part);
   cells.push({mesh:part,simple:reduced,originalGeometry:g,near:false,kind,fullShadow:mesh.castShadow});
  }
  parent.remove(mesh);
 }
 return {
  mirrorEntries:cells,
  update(camera,quality){
   const radius=quality==='high'?6.6:quality==='low'?2.45:3.68;
   let changed=false;
   for(const entry of cells){
    const m=entry.mesh;
    // The precision tier also casts every flowering twig and pine needle.
    m.castShadow=entry.fullShadow&&(quality==='high'||entry.kind==='杜鹃叶丛');
    const distance=m.boundingBox.distanceToPoint(camera.position);
    const range=(entry.kind==='溪蕨'||entry.kind==='野花'?.77:1)*radius;
    // A distant 2 mm seed stalk projects to a fraction of a pixel.
    // The coarse grass silhouette is still present in every cell.
    const fine=entry.kind==='细穗'||entry.kind==='野花';
    const limit=quality==='high'?48:quality==='low'?11:18;
    const active=!fine||distance<limit+(m.visible?1:0);
    if(m.visible!==active){m.visible=active;changed=true;}
    const near=distance<range+(entry.near?.62:0);
    if(near===entry.near)continue;
    entry.near=near;m.geometry=near?entry.originalGeometry:entry.simple;changed=true;
   }
   return changed;
  },
  fullDetail(fn){
   for(const e of cells)root.remove(e.mesh);
   for(const {mesh,parent} of full)parent.add(mesh);
   try{return fn();}
   finally{for(const {mesh,parent} of full)parent.remove(mesh);for(const e of cells)root.add(e.mesh);}
  },
  stats:()=>({cells:cells.length,near:cells.filter(c=>c.near).length}),
  dispose(){for(const c of cells)c.mesh.dispose();for(const [base,g] of memo)if(base!==g)g.dispose();}
 };
}
