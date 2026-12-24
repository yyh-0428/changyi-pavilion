// A matte blade needs the two directional lights, sky bounce and lamp
// irradiance. Avoid clearcoat, GGX and environment lookup on this surface.
export function thinLeaves(roots){
 const set=new Set();
 for(const root of roots)root.traverse(m=>{
  const mat=m.material;
  if(!m.isMesh||set.has(mat)||!['林下·草叶与花序','映山红·细脉','西园·松针与箬叶','草地·细叶与枯梢'].includes(mat.name))return;
  set.add(mat);
  const before=mat.onBeforeCompile,key=mat.customProgramCacheKey();
  mat.onBeforeCompile=function(s,...args){
   before.call(this,s,...args);
   s.fragmentShader=s.fragmentShader.replaceAll('getShadowMask()', 'leafShade')
   .replace(/#include <lights_physical_fragment>[\s\S]*?#include <lights_fragment_end>/,`
     float leafShade=getShadowMask();
     vec3 incident=vec3(.035,.045,.048);
     #if NUM_HEMI_LIGHTS > 0
       incident+=getHemisphereLightIrradiance(hemisphereLights[0],normal)*.43;
     #endif
     #if NUM_DIR_LIGHTS > 0
       incident+=directionalLights[0].color*max(.0,dot(normal,directionalLights[0].direction))*.31831*leafShade;
     #endif
     #if NUM_DIR_LIGHTS > 1
       incident+=directionalLights[1].color*(.10+.285*max(.0,dot(normal,directionalLights[1].direction)));
     #endif
     #if NUM_POINT_LIGHTS > 0
       for(int i=0;i<NUM_POINT_LIGHTS;i++){
         vec3 delta=pointLights[i].position+vViewPosition;
         float d2=dot(delta,delta);
         float range2=pointLights[i].distance*pointLights[i].distance;
         float atten=max(0.,1.-d2/max(range2,.01));
         incident+=pointLights[i].color*(atten*atten*.26/max(.035,d2))*(.16+.84*max(0.,dot(normal,normalize(delta))));
       }
     #endif
     reflectedLight.directDiffuse=diffuseColor.rgb*incident;
   `);
  };
  mat.customProgramCacheKey=()=>key+'|leaf-diffuse';
 });
 return set.size;
}

// Mobile starts at the normal low preset. Prolonged GPU pressure gets a
// smaller render buffer, then recovers with hysteresis. CSS and text are
// untouched. Save-image renders independently at full capture resolution.
export function adaptiveMobile(){
 let slow=0,fast=0,step=0;
 const levels=[1,.86,.74,.64];
 return {get scale(){return levels[step];},
  reset(){step=slow=fast=0;},
  sample(ms,moving=false){
   if(!Number.isFinite(ms)||ms<=0||ms>240)return false;
   slow=ms>(moving?29:37)?slow+ms:Math.max(0,slow-ms*.64);
   fast=ms<24?fast+ms:Math.max(0,fast-ms*2);
   const old=step;
   if(slow>1650&&step<levels.length-1)step++;
   else if(fast>6800&&step>0)step--;
   if(old===step)return false;
   slow=fast=0;return true;
  }
 };
}
