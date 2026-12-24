import {SUN_DIRECTION,SUN_GLSL} from './scenic-composition.js';
// Artistic atmospheric transport in linear scene radiance. The near-ground
// aerosol layer decays with height; the uniform term represents higher air.
// These are calibrated scene parameters, not measured atmospheric properties.
// Keep underwater surfaces unmodified. The water shader owns water absorption.
const WATER_Y=-.15;
const REFERENCE=[0,8,0];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export const AIR_PRESETS=Object.freeze({
  sunset:Object.freeze({base:.00135,ground:.00155,height:26,air:[.270,.350,.405],warm:[.105,.051,.010],light:SUN_DIRECTION}),
  moonlight:Object.freeze({base:.0014,ground:.00145,height:26,air:[.020,.034,.052],warm:[.010,.015,.022],light:[-.445,.199,-.873]}),
});
function meanDensity(a,b,scale){
  const lo=Math.min(a,b),d=Math.abs(b-a)/scale;
  return Math.exp(-lo/scale)*(d<.001?1-d*.5+d*d/6:-Math.expm1(-d)/d);
}
export function landscapeAir(x,y,z,ex,ey,ez,theme){
  const p=AIR_PRESETS[theme],dx=x-ex,dy=y-ey,dz=z-ez,d=Math.hypot(dx,dy,dz);
  const h0=ey-WATER_Y,h1=y-WATER_Y;
  // A virtual reflection camera is below the lake, but its optical path is
  // the reflected ABOVE-water ray. Split the integral at the water plane.
  const a=Math.max(0,h1),b=Math.abs(h0);
  const mean=h0<0&&h1>0?(b*meanDensity(b,0,p.height)+a*meanDensity(0,a,p.height))/Math.max(a+b,1e-6):meanDensity(b,a,p.height);
  const opticalLength=Math.max(0,d-48);
  const t=Math.exp(-opticalLength*(p.base+p.ground*mean)*smooth(h1/2.4));
  const mu=Math.max(0,d>1e-8?dot([dx,dy,dz],p.light)/d:0),warm=Math.pow(clamp(mu),6);
  return [t,(p.air[0]+p.warm[0]*warm)*(1-t),(p.air[1]+p.warm[1]*warm)*(1-t),(p.air[2]+p.warm[2]*warm)*(1-t)];
}
export function encodeLandscapeColor(rgb,point,theme){
  const [t,...a]=landscapeAir(...point,...REFERENCE,theme);
  return rgb.map((c,i)=>c*t+a[i]);
}
// Keep a baked, view-independent approximation in COLOR_0 for static GLB.
// The live shader recovers local surface radiance before applying fine detail
// and then applies transport for the actual main or mirrored camera.
export function bakeLandscapeReference(combined,sprigs){
  for(const theme of ['sunset','moonlight']){
    const color=combined.colors[theme],pos=combined.position;
    for(let i=0;i<color.length;i+=3){
      const [t,r,g,b]=landscapeAir(pos[i],pos[i+1],pos[i+2],...REFERENCE,theme);
      color[i]=color[i]*t+r;color[i+1]=color[i+1]*t+g;color[i+2]=color[i+2]*t+b;
    }
    for(const s of sprigs)s[theme]=encodeLandscapeColor(s[theme],s.root,theme);
  }
}
// Shader matches the JS reference bake. Evaluated per vertex, not per pixel.
// The final transport is applied to outgoingLight AFTER all surface detail.
export const landscapeAirGLSL=/* glsl */`
float landscapeMeanDensity(float a,float b,float h){
  float d=abs(a-b)/h;
  return exp(-min(a,b)/h)*(d<.001?1.-d*.5+d*d/6.:(1.-exp(-d))/d);
}
vec4 landscapeAir(vec3 point,vec3 eye,float night){
  vec3 ray=point-eye;float d=length(ray),h0=eye.y+.15,h1=point.y+.15;
  float a=max(0.,h1),b=abs(h0),mean;
  if(h0<0.&&h1>0.)mean=(b*landscapeMeanDensity(b,0.,26.)+a*landscapeMeanDensity(0.,a,26.))/max(a+b,1e-6);
  else mean=landscapeMeanDensity(b,a,26.);
  float t=exp(-max(0.,d-48.)*(mix(.00135,.0014,night)+mix(.00155,.00145,night)*mean)*smoothstep(0.,2.4,h1));
  vec3 light=mix(${SUN_GLSL},vec3(-.445,.199,-.873),night);
  float mu=clamp(dot(ray,light)/max(d,1e-6),0.,1.);
  vec3 air=mix(vec3(.270,.350,.405),vec3(.020,.034,.052),night)+mix(vec3(.105,.051,.010),vec3(.010,.015,.022),night)*pow(mu,6.);
  return vec4(air*(1.-t),t);
}
`;
export function installLandscapeAir(material,night,sprigs=false){
  const previous=material.onBeforeCompile,previousKey=material.customProgramCacheKey?.()??'';
  material.onBeforeCompile=function(shader,...rest){
    previous?.call(this,shader,...rest);
    shader.uniforms??={};shader.uniforms.uLandscapeNight=night;
    const marker='#include <project_vertex>',outMarker='#include <opaque_fragment>';
    if(!shader.vertexShader.includes(marker)||!shader.fragmentShader.includes(outMarker))throw Error('Landscape shader chunks changed');
    shader.vertexShader='uniform float uLandscapeNight; varying vec4 vLandscapeAir;\n'+landscapeAirGLSL+shader.vertexShader.replace(marker,`
      vec4 landscapeWorld=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        landscapeWorld=instanceMatrix*landscapeWorld;
      #endif
      landscapeWorld=modelMatrix*landscapeWorld;
      vLandscapeAir=landscapeAir(landscapeWorld.xyz,cameraPosition,uLandscapeNight);
      ${sprigs?`#if defined(USE_INSTANCING_COLOR) && defined(USE_COLOR)
        vec3 landscapeAnchor=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
        vec4 referenceAir=landscapeAir(landscapeAnchor,vec3(0.,8.,0.),uLandscapeNight);
        vColor.rgb=color.rgb*max(vec3(0.),(instanceColor-referenceAir.rgb)/max(referenceAir.a,.0001));
      #endif`:`#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
        vec4 referenceAir=landscapeAir(landscapeWorld.xyz,vec3(0.,8.,0.),uLandscapeNight);
        vColor.rgb=max(vec3(0.),(vColor.rgb-referenceAir.rgb)/max(referenceAir.a,.0001));
      #endif`}
      ${marker}`);
    shader.fragmentShader='varying vec4 vLandscapeAir;\n'+shader.fragmentShader.replace(outMarker,`outgoingLight=outgoingLight*vLandscapeAir.a+vLandscapeAir.rgb;\n${outMarker}`);
  };
  material.customProgramCacheKey=()=>previousKey+'|landscape-air-v39-'+(sprigs?'sprigs':'solid');
  return material;
}
