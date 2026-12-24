import * as THREE from 'three';
import { lightingPreset } from './lighting.js';
import { cloudVertex,cloudFragment,skyWind } from './cloud-volume.js';
import { nightSkyVertex,nightSkyFragment,prepareMoonRadiance,MOON_RADIANCE_SCALE } from './night-sky-v28.js';
import { MOON_ATLAS_SIZE,MOON_ATLAS_BASE64,MOON_ATLAS_SOURCE } from './moon-atlas-v28.js';
import { MOON_DIRECTION,MOON_ANGULAR_RADIUS } from './scenic-composition.js';
import {mistNightSky,mistDaySkyFragment,flowUniforms} from './valley-flow-v41.js';
import { RENDER_LAYERS } from './render-pipeline.js';

// Integrate the cloud volume once per lighting and quality preset.
// RGB stores atmosphere radiance and alpha stores cloud transmission. PMREM
// consumes the RGB environment; the direct key light remains the lunar source.
// Visible celestial detail is independent of cube resolution, with the same
// shader used by the main and mirrored cameras. No live cloud ray march.
export function skyBudget(mobile,fine){
  return mobile?{size:256,steps:fine?24:22}:fine?{size:512,steps:40}:{size:384,steps:32};
}

export function createAtmosphere(renderer,scene,{mobile=false}={}) {
  // A periodic, linearly filtered noise lattice shared by all weather probes.
  const bytes=new Uint8Array(64**3);
  let state=74831;
  for(let i=0;i<bytes.length;i++){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    bytes[i]=state>>>24;
  }
  const weather=new THREE.Data3DTexture(bytes,64,64,64);
  weather.format=THREE.RedFormat;
  weather.minFilter=weather.magFilter=THREE.LinearFilter;
  weather.wrapS=weather.wrapT=weather.wrapR=THREE.RepeatWrapping;
  weather.needsUpdate=true;
  const skySeconds={value:0};
  let active=skyBudget(mobile,false);
  const pmrem=new THREE.PMREMGenerator(renderer);
  const probes=new Map(),failures=new Map();
  const hdr=renderer.extensions.has('EXT_color_buffer_float');
  let nightSky=null,daySky=null,moonAtlas=null;
  function createNightSky(){
    const bytes=prepareMoonRadiance(MOON_ATLAS_BASE64);
    moonAtlas=new THREE.DataTexture(bytes,MOON_ATLAS_SIZE,MOON_ATLAS_SIZE,THREE.RedFormat,THREE.UnsignedByteType);
    moonAtlas.colorSpace=THREE.NoColorSpace;moonAtlas.generateMipmaps=true;
    moonAtlas.minFilter=THREE.LinearMipmapLinearFilter;moonAtlas.magFilter=THREE.LinearFilter;moonAtlas.needsUpdate=true;
    const direction=new THREE.Vector3(...MOON_DIRECTION),right=new THREE.Vector3().crossVectors(direction,new THREE.Vector3(0,1,0)).normalize(),up=new THREE.Vector3().crossVectors(right,direction);
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
    const material=new THREE.ShaderMaterial({name:'月夜·逐像素天象',uniforms:{...flowUniforms,skySeconds,skyProbe:{value:null},moonAtlas:{value:moonAtlas},moonDirection:{value:direction},moonRight:{value:right},moonUp:{value:up},moonRadius:{value:MOON_ANGULAR_RADIUS},moonRadianceScale:{value:MOON_RADIANCE_SCALE}},vertexShader:nightSkyVertex,fragmentShader:skyWind+mistNightSky(nightSkyFragment),depthWrite:false,depthTest:true,depthFunc:THREE.LessEqualDepth,fog:false,toneMapped:true});
    const mesh=new THREE.Mesh(geometry,material);mesh.name='月夜·无穷远天幕';mesh.frustumCulled=false;mesh.renderOrder=100000;mesh.visible=false;mesh.layers.set(RENDER_LAYERS.aboveWater);
    scene.add(mesh);return mesh;
  }
  function createDaySky(){
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
    const material=new THREE.ShaderMaterial({name:'夕照·山岚天幕',uniforms:{...flowUniforms,skySeconds,skyProbe:{value:null}},vertexShader:nightSkyVertex,fragmentShader:skyWind+mistDaySkyFragment,depthWrite:false,depthTest:true,depthFunc:THREE.LessEqualDepth,fog:false,toneMapped:true});
    const mesh=new THREE.Mesh(geometry,material);mesh.name='夕照·远天与山岚';mesh.frustumCulled=false;mesh.renderOrder=100000;mesh.visible=false;mesh.layers.set(RENDER_LAYERS.aboveWater);scene.add(mesh);return mesh;
  }
  const bake=(theme,{size,steps})=>{
    const target=new THREE.WebGLCubeRenderTarget(size,{type:hdr?THREE.HalfFloatType:THREE.UnsignedByteType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,depthBuffer:false});
    const world=new THREE.Scene(),geometry=new THREE.SphereGeometry(100,32,24);
    const material=new THREE.ShaderMaterial({name:'体积云·HDR环境预积分',side:THREE.BackSide,depthWrite:false,depthTest:false,toneMapped:false,
      uniforms:{weather:{value:weather},lightDir:{value:new THREE.Vector3(...lightingPreset(theme).keyPosition).normalize()},night:{value:theme==='moonlight'?1:0},steps:{value:steps}},
      vertexShader:cloudVertex,fragmentShader:cloudFragment});
    world.add(new THREE.Mesh(geometry,material));
    const camera=new THREE.CubeCamera(.1,200,target);let env;
    const previousTarget=renderer.getRenderTarget(),previousXr=renderer.xr.enabled;
    try{camera.update(renderer,world);env=pmrem.fromCubemap(target.texture);return {target,env,size,steps};}
    catch(error){target.dispose();env?.dispose();throw error;}
    finally{renderer.setRenderTarget(previousTarget);renderer.xr.enabled=previousXr;geometry.dispose();material.dispose();}
  };
  return {
    update(seconds){skySeconds.value=seconds;},
    skyTexture:theme=>probes.get(theme)?.target.texture,
    prefilter:texture=>pmrem.fromCubemap(texture),
    setTheme(theme,fine=false){
      const budget=skyBudget(mobile,fine),cached=probes.get(theme);
      if(nightSky)nightSky.visible=false;
      if(daySky)daySky.visible=false;
      if((!cached||cached.steps<budget.steps)&&!failures.has(theme)){
        try{
          if(theme==='moonlight'&&!nightSky)nightSky=createNightSky();
          if(theme==='sunset'&&!daySky)daySky=createDaySky();
          const next=bake(theme,budget);
          probes.set(theme,next);
          // Upgrade at most once per preset. Never discard a valid probe on
          // allocation failure and never keep two sky resolutions resident.
          cached?.target.dispose();cached?.env.dispose();
        }catch(error){failures.set(theme,String(error));console.warn('Sky probe fallback:',error);}
      }
      if(probes.has(theme)){
        active=probes.get(theme);const {target,env}=active;scene.environment=env.texture;
        if(theme==='moonlight'){
          nightSky.material.uniforms.skyProbe.value=target.texture;nightSky.visible=true;scene.background=null;
        }else{daySky.material.uniforms.skyProbe.value=target.texture;daySky.visible=true;scene.background=null;}
      }else{scene.background=new THREE.Color(lightingPreset(theme).background);scene.environment=null;}
      return probes.has(theme);
    },
    stats:()=>({type:'3D cumulus / self-shadowed HDR volume with wind',weatherTime:skySeconds.value,size:active.size,steps:active.steps,cachedThemes:probes.size,hdr,failures:Object.fromEntries(failures),liveRaymarch:false,nightCelestial:nightSky?.visible?'screen-resolution HDR composite':'inactive',moonAtlasSource:MOON_ATLAS_SOURCE,moonAtlasBytes:MOON_ATLAS_SIZE**2}),
    dispose(){weather.dispose();scene.background=null;scene.environment=null;if(nightSky){nightSky.removeFromParent();nightSky.geometry.dispose();nightSky.material.dispose();}if(daySky){daySky.removeFromParent();daySky.geometry.dispose();daySky.material.dispose();}moonAtlas?.dispose();for(const {target,env} of probes.values()){target.dispose();env.dispose();}pmrem.dispose();probes.clear();active=skyBudget(mobile,false);},
  };
}
