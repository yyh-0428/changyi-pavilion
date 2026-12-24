import {landscapeRange} from './landscape-range.js';
import * as THREE from 'three';

// Frustum planes from the actual pass (including the oblique water clip
// and any off-axis lens shift). Intersecting the plane with the positive
// vertex of an AABB is conservative. A long flat patch can be entirely off
// screen even when its Three.js bounding sphere intersects the view.
export function passFrustum(camera,target,out=new THREE.Frustum(),vp=new THREE.Matrix4()){
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  if(target?.scissorTest&&target.scissor.y===0){
    // Scissor covers NDC [-1, 2*f-1]. A one-pixel expansion covers rounding.
    const f=Math.min(1,(target.scissor.w+1)/target.height);
    if(f>0&&f<1){
      const a=vp.elements;
      for(let i=1;i<16;i+=4)a[i]=(a[i]+(1-f)*a[i+2])/f;
    }
  }
  return out.setFromProjectionMatrix(vp);
}

export function installPassCulling(scene,roots){
  const items=[],matrix=new THREE.Matrix4(),frustum=new THREE.Frustum(),world=new THREE.Box3();
  const seen=new Set(),ranges=[];
  let skipped=0;
  // Narrow the submitted index interval only at the actual colour draw.
  // Shadows see the complete mesh. A water camera may have a different
  // projection or a dedicated submerged index, which must never be replaced.
  function installRange(m,linear){
    const g=m.geometry,select=landscapeRange(g,linear);
    if(!select)return;
    const pre=m.onBeforeRender,post=m.onAfterRender;
    const entry={m,g,pre,post,active:false};
    ranges.push(entry);
    m.onBeforeRender=function(renderer,active,camera,geometry,material,group){
      pre.call(this,renderer,active,camera,geometry,material,group);
      if(geometry!==g||g.drawRange.start||g.drawRange.count!==Infinity)return;
      passFrustum(camera,renderer.getRenderTarget(),frustum,matrix);
      entry.active=true;
      skipped+=(g.index.count-select(frustum,this.matrixWorld))/3;
    };
    m.onAfterRender=function(renderer,active,camera,geometry,material,group){
      if(entry.active){g.setDrawRange(0,Infinity);entry.active=false;}
      post.call(this,renderer,active,camera,geometry,material,group);
    };
  }
  for(const root of roots)root.traverse(m=>{
    if(!m.isMesh||!m.frustumCulled||seen.has(m)||m.isSkinnedMesh||m.userData.deforming||(m.userData.deformingGeometry&&!m.userData.renderMotionMargin))return;
    if(m.geometry.morphAttributes.position||m.material.displacementMap)return;
    if(!m.isInstancedMesh&&!m.geometry.boundingBox)m.geometry.computeBoundingBox();
    const box=m.isInstancedMesh?m.boundingBox:m.geometry.boundingBox;
    if(!box)return;
    // Allow the folded, wind-bent tips beyond the immutable rest mesh.
    const bounds=m.userData.meadowDetail?box.clone().expandByScalar(.38):box;
    seen.add(m);items.push({m,box:bounds});
    if(m.isInstancedMesh||m.userData.deformingGeometry||Array.isArray(m.material)||m.material.transparent)return;
    if(m.parent?.userData.scenicLandscape&&m.name.startsWith('远山·空间块'))installRange(m,false);
    else if(m.parent?.name==='临水桃花庭'&&m.name.startsWith('临水桃花庭·'))installRange(m,true);
  });
  const before=scene.onBeforeRender,after=scene.onAfterRender;
  let depth=0,hidden=0,checks=0;
  const stack=[];
  function restore(){
    if(depth===0)return;
    const state=stack[--depth];
    for(let i=0;i<items.length;i++)items[i].m.layers.mask=state[i];
  }
  scene.onBeforeRender=function(renderer,active,camera,target){
    before.call(this,renderer,active,camera,target);
    passFrustum(camera,target,frustum,matrix);
    if(!depth){hidden=0;checks=0;skipped=0;}
    const state=stack[depth]??=new Uint32Array(items.length);
    // A nested mirror must start from the *original* layers, not the
    // subset selected by the main camera. No writes to authored visibility.
    const original=stack[0];
    const casting=renderer.shadowMap.enabled&&(renderer.shadowMap.autoUpdate||renderer.shadowMap.needsUpdate);
    for(let i=0;i<items.length;i++){
      const {m,box}=items[i];
      state[i]=m.layers.mask;
      m.layers.mask=original[i];
      if(!m.visible||!m.layers.test(camera.layers)||(m.castShadow&&casting))continue;
      checks++;
      world.copy(box).applyMatrix4(m.matrixWorld).expandByScalar(.012);
      if(!frustum.intersectsBox(world)){m.layers.mask=0;hidden++;}
    }
    depth++;
  };
  scene.onAfterRender=function(...args){restore();after.apply(this,args);};
  return {
    restore(){
      while(depth)restore();
      for(const e of ranges)if(e.active){e.g.setDrawRange(0,Infinity);e.active=false;}
    },
    stats:()=>({checks,hidden,rangeTrianglesSkipped:skipped}),
    dispose(){
      this.restore();scene.onBeforeRender=before;scene.onAfterRender=after;
      for(const e of ranges){e.m.onBeforeRender=e.pre;e.m.onAfterRender=e.post;}
    }
  };
}
