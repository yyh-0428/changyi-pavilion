import {installLandscapeAir as installReferenceAir} from './landscape-air-v39.js';
import {valleyFlowGLSL,flowUniforms} from './valley-flow-v41.js';
// The stored COLOR_0 reference remains compatible with V39 static export.
// In the live shader, recover the existing surface colour, but reduce broad
// haze optical depth to 36%, then integrate the actual localized fog medium.
export const BACKGROUND_DEPTH_SCALE=.36;
export const BACKGROUND_NIGHT_DEPTH_SCALE=.58;
export function installLandscapeAirV41(material,night,sprigs=false){
 installReferenceAir(material,night,sprigs);
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,...rest){
  previous.call(this,shader,...rest);
  Object.assign(shader.uniforms,flowUniforms);
  const anchor='vLandscapeAir=landscapeAir(landscapeWorld.xyz,cameraPosition,uLandscapeNight);';
  if(!shader.vertexShader.includes(anchor))throw Error('Landscape air hook changed');
  shader.vertexShader='varying vec3 vMistWorld;\n'+shader.vertexShader.replace(anchor,`${anchor}
    float oldT=vLandscapeAir.a;
    float newT=pow(oldT,mix(${BACKGROUND_DEPTH_SCALE.toFixed(2)},${BACKGROUND_NIGHT_DEPTH_SCALE.toFixed(2)},uLandscapeNight));
    vLandscapeAir=vec4(vLandscapeAir.rgb*(1.-newT)/max(1.-oldT,1e-6),newT);
    vMistWorld=landscapeWorld.xyz;`);
  const end='#include <opaque_fragment>';
  shader.fragmentShader='uniform float uLandscapeNight; varying vec3 vMistWorld;\n'+valleyFlowGLSL+shader.fragmentShader.replace(end,`
    // Fog stops at the first visible surface. Never alter the submerged bed.
    vec3 mistRay=vMistWorld-cameraPosition;
    float mistDistance=length(mistRay);
    if(vMistWorld.y>-.15 && mistDistance>1e-5 && length(vMistWorld.xz)>102.)
      outgoingLight=valleyMist(outgoingLight,cameraPosition,mistRay/mistDistance,mistDistance,uLandscapeNight);
    ${end}`);
 };
 material.customProgramCacheKey=()=>key+'|advected-valley-mist-v41';return material;
}
