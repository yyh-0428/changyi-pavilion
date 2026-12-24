import {SUN_GLSL} from './scenic-composition.js';
import {valleyFlowGLSL,flowUniforms} from './valley-flow-v41.js';

export const BACKGROUND_DEPTH_SCALE=.89;
export const BACKGROUND_NIGHT_DEPTH_SCALE=.94;

// The live palette contains surface radiance. Integrate once from the actual
// eye. exp(-a/H) and exp(-b/H) are shared between the direct and reflected
// path formulae. The limiting mean at equal heights avoids cancellation.
const air=/* glsl */`
uniform float uLandscapeNight;
varying vec4 vLandscapeAir;
varying vec3 vMistWorld;
vec4 viewAir(vec3 p){
  vec3 ray=p-cameraPosition;
  float d=length(ray);
  float a=max(0.,p.y+.15),b=abs(cameraPosition.y+.15);
  float delta=a-b,ga=exp(-a/26.),gb=exp(-b/26.);
  float mean=abs(delta)<.026 ? .5*(ga+gb) : (gb-ga)*26./delta;
  if(cameraPosition.y<-.15&&a>0.)mean=26.*(2.-ga-gb)/max(a+b,1e-5);
  float density=mix(.00135+.00155*mean,.0014+.00145*mean,uLandscapeNight);
  float tau=max(0.,d-48.)*smoothstep(0.,2.4,a)*density;
  float t=exp(-tau*mix(${BACKGROUND_DEPTH_SCALE},${BACKGROUND_NIGHT_DEPTH_SCALE},uLandscapeNight));
  vec3 light=mix(${SUN_GLSL},vec3(-.445,.199,-.873),uLandscapeNight);
  float mu=clamp(dot(ray,light)/max(d,.00001),0.,1.);
  float m3=mu*mu*mu;
  vec3 tint=mix(vec3(.075,.156,.204)+vec3(.31,.133,.044)*m3*m3*mu,
                 vec3(.020,.034,.052)+vec3(.010,.015,.022)*m3*m3,uLandscapeNight);
  return vec4(tint*(1.-t),t);
}
`;

export function installLandscapeAirV41(material,night){
  const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,...rest){
    previous.call(this,shader,...rest);
    shader.uniforms.uLandscapeNight=night;
    Object.assign(shader.uniforms,flowUniforms);
    const anchor='#include <project_vertex>',end='#include <opaque_fragment>';
    if(!shader.vertexShader.includes(anchor)||!shader.fragmentShader.includes(end))throw Error('Landscape air hook changed');
    shader.vertexShader=air+shader.vertexShader.replace(anchor,`
      vec4 landscapeWorld=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        landscapeWorld=instanceMatrix*landscapeWorld;
      #endif
      vMistWorld=(modelMatrix*landscapeWorld).xyz;
      vLandscapeAir=viewAir(vMistWorld);
      ${anchor}`);
    shader.fragmentShader='uniform float uLandscapeNight; varying vec4 vLandscapeAir; varying vec3 vMistWorld;\n'+valleyFlowGLSL+
      shader.fragmentShader.replace(end,`
        outgoingLight=outgoingLight*vLandscapeAir.a*vec3(.57,.77,.86)+vLandscapeAir.rgb;
        vec3 mistRay=vMistWorld-cameraPosition;
        float mistDistance=length(mistRay);
        if(vMistWorld.y>-.15 && mistDistance>1e-5 && dot(vMistWorld.xz,vMistWorld.xz)>10404.)
          outgoingLight=valleyMist(outgoingLight,cameraPosition,mistRay/mistDistance,mistDistance,uLandscapeNight);
        // Warm light skims the far waterline. Keep decay in world space
        // for the reflected eye and require distance from the island.
        float nearBank=smoothstep(57.,135.,length(vMistWorld.xz));
        // Subdue tiny isolated silhouettes and cool the mass of the far
        // ridge. The same optical separation is present in the reflection.
        float layer=smoothstep(135.,420.,mistDistance);
        vec3 blueHaze=mix(vec3(.151,.266,.33),vec3(.034,.055,.088),uLandscapeNight);
        float sheet=exp(-abs(vMistWorld.y-10.)*.055);
        outgoingLight=mix(outgoingLight,blueHaze,layer*(.13+.21*sheet));
        float skirt=exp(-abs(vMistWorld.y-1.32)*.24);
        float sunsetLobe=pow(max(0.,dot(normalize(mistRay),${SUN_GLSL})),8.);
        vec3 veil=mix(vec3(.21,.291,.31)+sunsetLobe*vec3(.53,.25,.073),vec3(.045,.083,.124),uLandscapeNight);
        outgoingLight=mix(outgoingLight,veil,nearBank*(.048+.392*skirt));
        // Moisture collects in the valleys, leaving the upper ridges cool.
        float vapour=exp(-abs(vMistWorld.y-8.-3.*sin(.056*vMistWorld.z+.012*vMistWorld.x))*.078);
        float bankFade=smoothstep(59.,182.,mistDistance)*vapour;
        outgoingLight=mix(outgoingLight,mix(vec3(.39,.31,.235),vec3(.052,.115,.19),uLandscapeNight),.46*bankFade);
        outgoingLight*=mix(vec3(1.),vec3(.57,.693,.796),smoothstep(14.,45.,vMistWorld.y)*.88);
        ${end}`);
  };
  material.customProgramCacheKey=()=>key+'|single-air-v44';return material;
}
