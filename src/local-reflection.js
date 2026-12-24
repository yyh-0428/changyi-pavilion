import {CUP_SCALE,POT_SCALE} from './tea-craft.js';
import * as THREE from 'three';
import { installGlaze,infuseTea } from './tea-surfaces.js';

// Capture the actual interior once per lighting preset. Use shared static
// geometry and unlit radiance proxies: no water recursion, shadow updates,
// duplicate HDR sky, or dependence on the user's current camera.
const architecture=/^(wood|darkWood|stone|stoneDark|tileDark|lantern|木端面|悬灯·烟褐竹骨)$/;
export function reflectionScene(root,sky,night){
  root.updateWorldMatrix(true,true);
  const scene=new THREE.Scene();
  scene.background=sky;
  root.getObjectByName('六角重檐亭').traverse(o=>{
    if(!o.isMesh||o.isInstancedMesh||!architecture.test(o.material.name))return;
    const m=o.material,lamp=m.name==='lantern';
    const color=lamp&&night?m.emissive.clone().multiplyScalar(m.emissiveIntensity):
      m.color.clone().multiplyScalar(night?.094:.67);
    const proxy=new THREE.Mesh(o.geometry,new THREE.MeshBasicMaterial({
      color,vertexColors:!!o.geometry.attributes.color,map:m.map,side:THREE.DoubleSide,toneMapped:false
    }));
    proxy.matrixAutoUpdate=false;proxy.matrix.copy(o.matrixWorld);scene.add(proxy);
  });
  return scene;
}

export function createLocalReflection(renderer,root,atmosphere,mobile){
  const size=mobile?64:128;
  const users=new Set(),cache=new Map(),failures={};
  root.getObjectByName('六角重檐亭').traverse(o=>{
    if(o.isMesh&&/^(青瓷茶器|青瓷·桃枝釉下彩|茶汤·琥珀清润)$/.test(o.material.name))users.add(o.material);
  });
  for(const m of users)if(m.name.startsWith('青瓷'))installGlaze(m,CUP_SCALE,POT_SCALE);
  else infuseTea(m,CUP_SCALE);
  function capture(theme,sky){
    const world=reflectionScene(root,sky,theme==='moonlight');
    const target=new THREE.WebGLCubeRenderTarget(size,{
      type:renderer.extensions.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType,
      generateMipmaps:false,depthBuffer:true
    });
    const eye=new THREE.CubeCamera(.78,12,target);
    eye.position.set(-.65,1.59,-.70);
    const previous=renderer.getRenderTarget(),xr=renderer.xr.enabled,shadows=renderer.shadowMap;
    const update=shadows.needsUpdate,auto=shadows.autoUpdate;
    try{
      shadows.needsUpdate=false;shadows.autoUpdate=false;
      eye.update(renderer,world);
      return atmosphere.prefilter(target.texture);
    }finally{
      renderer.setRenderTarget(previous);renderer.xr.enabled=xr;
      shadows.needsUpdate=update;shadows.autoUpdate=auto;
      for(const o of world.children)o.material.dispose();
      target.dispose();
    }
  }
  return {
    setTheme(theme){
      const sky=atmosphere.skyTexture(theme);
      if(sky&&!cache.has(theme)&&!failures[theme]){
        try{cache.set(theme,capture(theme,sky));}
        catch(error){failures[theme]=String(error);console.warn('Local probe fallback',error);}
      }
      const texture=cache.get(theme)?.texture??null;
      for(const m of users){
        m.needsUpdate=!!m.envMap!==!!texture;
        m.envMap=texture;
        m.envMapIntensity=theme==='moonlight'?1.56:1.32;
      }
    },
    stats:()=>({size,materials:users.size,cachedThemes:cache.size,failures}),
    dispose(){for(const m of users)m.envMap=null;for(const target of cache.values())target.dispose();cache.clear();}
  };
}
