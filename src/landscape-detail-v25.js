import {SUN_GLSL} from './scenic-composition.js';
// Low-cost, world-fixed mineral relief. The rock weight is zero on forest,
// submerged terrain and the near shore; far airlight attenuates the detail.
// Analytic value noise, no texture asset or additional render pass.
export const landscapeDetailGLSL=/* glsl */`
float mountainHash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float mountainNoise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mountainHash(i),mountainHash(i+vec2(1,0)),f.x),
    mix(mountainHash(i+vec2(0,1)),mountainHash(i+vec2(1,1)),f.x),f.y);
}
float mountainDetail(vec3 p,float mask){
  // Derivatives are evaluated before divergent control flow, so the detail
  // disappears smoothly before its projected wavelength is under a pixel.
  vec2 strata=vec2((p.x+.39*p.z)*.24,p.y*.61+p.z*.067);
  vec2 grain=p.xz*.67+p.y*vec2(.19,.24);
  vec2 layersUV=strata*vec2(.56,1.8)+vec2(7.1,3.7);
  float s=1.0-smoothstep(.28,.83,max(length(dFdx(strata)),length(dFdy(strata))));
  float l=1.0-smoothstep(.28,.83,max(length(dFdx(layersUV)),length(dFdy(layersUV))));
  float g=1.0-smoothstep(.25,.76,max(length(dFdx(grain)),length(dFdy(grain))));
  if(mask<.001 || s+l+g<.001)return 1.0;
  float relief=0.0;
  if(s>.001)relief+=s*.34*(mountainNoise(strata)-.5);
  if(l>.001)relief+=l*.18*(mountainNoise(layersUV)-.5);
  if(g>.001)relief+=g*.20*(mountainNoise(grain)-.5);
  return clamp(1.0+mask*relief,.80,1.18);
}
// Stable bark and foliage relief, filtered at the projected pixel footprint.
// This modulates existing baked linear radiance, not an extra light source.
float landscapeCanopyPatch(vec3 p,float mask){
  // Metre-scale variation visible in a wide view. A filter based on the
  // projected footprint prevents shimmer and returns unity when unresolved.
  vec2 q=p.xz*.58+p.y*vec2(.15,-.19);
  float f=1.-smoothstep(.35,1.10,max(length(dFdx(q)),length(dFdy(q))));
  if(mask<=.001||f<.001)return 1.;
  float a=mountainNoise(q),b=mountainNoise(q*.43+vec2(17.3,7.1));
  return 1.+f*(.45*(a-.5)+.25*(b-.5));
}
float forestSurfaceDetail(vec3 p,float mask){
  vec2 cluster=(p.xz+p.y*vec2(.42,-.57))*4.4;
  vec2 leaves=(p.xz+p.y*vec2(-.61,.38))*13.7;
  vec2 bark=vec2((p.x+p.z*.43)*12.1,p.y*1.6+p.z*.29);
  float ca=1.-smoothstep(.26,.83,max(length(dFdx(cluster)),length(dFdy(cluster))));
  float la=1.-smoothstep(.26,.83,max(length(dFdx(leaves)),length(dFdy(leaves))));
  float ba=1.-smoothstep(.26,.83,max(length(dFdx(bark)),length(dFdy(bark))));
  if(abs(mask)<.001)return 1.;
  if(mask<0.)return clamp(1.+(-mask)*ba*.34*(mountainNoise(bark)-.5),.79,1.16);
  float shade=0.;
  if(ca>.001)shade+=ca*.49*(mountainNoise(cluster)-.5);
  if(la>.001){
    float leaf=mountainNoise(leaves);
    // Small contrasted leaf clusters, not a smooth painted noise gradient.
    shade+=la*(.30*(smoothstep(.34,.68,leaf)-.5)+.10*(leaf-.5));
  }
  return clamp(1.+mask*shade,.73,1.22);
}


`;

// Cutouts only when a real leaf is resolved. A distant or low-resolution
// reflection pass keeps the intact silhouette; no temporal stochastic mask.
export const foliageAtlasGLSL=/* glsl */`
uniform sampler2D forestBroadAtlas;
uniform sampler2D forestPineAtlas;
vec4 foliageAtlasSample(sampler2D atlas,vec3 p,vec3 dx,vec3 dy,vec3 weights){
  return textureGrad(atlas,p.yz,dx.yz,dy.yz)*weights.x
        +textureGrad(atlas,p.xz,dx.xz,dy.xz)*weights.y
        +textureGrad(atlas,p.xy,dx.xy,dy.xy)*weights.z;
}
vec3 forestFoliageAtlas(vec3 p,float mask){
  vec3 dx=dFdx(p),dy=dFdy(p);float pixel=max(length(dx),length(dy));
  float resolve=1.-smoothstep(.12,.43,pixel);
  if(mask<.03||resolve<.001)return vec3(1.,1.,0.);
  if(mask<.80){
    vec2 q=(p.xz+p.y*vec2(.73,-.49))*1.58;
    float density=.64*mountainNoise(q)+.36*mountainNoise(2.1*q+3.13);
    float gaps=smoothstep(.26,.53,density);
    return vec3(mix(1.,.54+.91*density,resolve),mix(1.,gaps,resolve),resolve);
  }
  vec3 normal=abs(cross(dx,dy));vec3 w=normal/max(max(normal.x,normal.y),max(normal.z,1e-12));
  w=pow(w,vec3(8.));w/=max(dot(w,vec3(1.)),1e-8);
  vec4 texel;
  if(mask>.94)texel=foliageAtlasSample(forestPineAtlas,p/1.6,dx/1.6,dy/1.6,w);
  else texel=foliageAtlasSample(forestBroadAtlas,p/1.6,dx/1.6,dy/1.6,w);
  float shade=.34+1.07*texel.r;
  float cluster=mountainNoise((p.xz+p.y*vec2(.52,-.71))*3.2);
  float coverage=smoothstep(.41,.82,texel.a+.77*(cluster-.52));
  shade*=.55+.94*cluster;
  return vec3(mix(vec2(1.),vec2(shade,coverage),resolve),resolve);
}
`;

// Relief proxy for ground vegetation (not a specular bump). A filtered atlas
// keeps the wide view from becoming a smooth green painted hill.
export const groundCanopyGLSL=/* glsl */`
uniform sampler2D groundCanopyAtlas;
uniform float groundNight;
varying float vGroundCover;
vec3 groundCanopy(vec3 p,float mask){
  float r=length(p.xz);
  // Smaller shrubs and meadow texture by the shore, broader unresolved canopy
  // on distant slopes. The coordinates depend only on world position.
  float scale=mix(7.0,22.0,smoothstep(93.,185.,r));
  vec2 q=(p.xz+p.y*vec2(.16,-.11))/scale;
  vec2 dx=dFdx(q),dy=dFdy(q);
  if(mask<.001)return vec3(1.);
  vec4 cell=textureGrad(groundCanopyAtlas,q,dx,dy);
  float gx=cell.r*2.-1.,gz=cell.g*2.-1.;
  vec2 light=mix(${SUN_GLSL}.xz,vec2(-.445,-.873),groundNight);
  float shade=clamp(.71+.49*cell.b-.67*dot(vec2(gx,gz),light)+.38*(cell.a-.5),.41,1.49);
  vec3 pigment=mix(vec3(.89,1.015,1.08),vec3(1.13,1.025,.85),cell.a);
  return mix(vec3(1.),shade*pigment,mask);
}
`;
export function installLandscapeDetail(material,atlases=null,ground=null){
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float terrainDetail; attribute float forestDetail; varying vec3 vMountainPoint; varying float vMountainDetail; varying float vForestDetail;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vMountainPoint=position; vMountainDetail=terrainDetail; vForestDetail=forestDetail;`);
    if(ground){shader.uniforms??={};shader.uniforms.groundCanopyAtlas={value:ground.texture};shader.uniforms.groundNight=ground.night;shader.vertexShader='attribute float groundCover; varying float vGroundCover;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vGroundCover=groundCover;');}
    if(atlases){shader.uniforms??={};shader.uniforms.forestBroadAtlas={value:atlases[0]};shader.uniforms.forestPineAtlas={value:atlases[1]};}
    shader.fragmentShader='varying vec3 vMountainPoint; varying float vMountainDetail; varying float vForestDetail;\n'+landscapeDetailGLSL+(atlases?foliageAtlasGLSL:'')+(ground?groundCanopyGLSL:'')+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb*=mountainDetail(vMountainPoint,vMountainDetail);
      ${atlases?'vec3 foliageCoverage=forestFoliageAtlas(vMountainPoint,vForestDetail);':''}
      // The leaf atlas fully replaces analytic leaves when resolved. Pass
      // a zero weight so that derivative setup stays in uniform control flow.
      float forestBaseDetail=forestSurfaceDetail(vMountainPoint,${atlases?'foliageCoverage.z>=.999?0.:':''}vForestDetail);
      diffuseColor.rgb*=landscapeCanopyPatch(vMountainPoint,vForestDetail);
      ${ground?'diffuseColor.rgb*=groundCanopy(vMountainPoint,vGroundCover);':''}
      ${atlases?'diffuseColor.rgb*=mix(forestBaseDetail,1.,foliageCoverage.z)*foliageCoverage.x; diffuseColor.a*=foliageCoverage.y;':'diffuseColor.rgb*=forestBaseDetail;'}`);
  };
  material.customProgramCacheKey=()=> (atlases?'mountain-world-detail-v39-atlas':'mountain-world-detail-v39')+(ground?'|ground-canopy':'');
  return material;
}
