// V16 runtime-only refinements. The GLB keeps standard PBR materials and
// existing vertex colours; no scene lighting is painted into export albedo.
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
// The lower hexagonal roof is approximately 4.66 m circumradius at y=4.48 m.
// Approximate its local sky solid-angle occlusion; the open sides still receive
// bounced light. It is not a screen-space AO pass and does not affect direct sun.
export function shelterVisibility(x,y,z){
  const r=Math.max(Math.abs(z),Math.abs(.8660254*x+.5*z),Math.abs(.8660254*x-.5*z));
  const depth=Math.max(0,4.48-y),rim=Math.max(0,4.035-r);
  const cover=rim*rim/(rim*rim+depth*depth+.08);
  return 1-.42*cover*(1-smooth(4.22,4.53,y))*smooth(.35,.65,y);
}
// Wetness only exists at the actual waterline, not across the dry paving.
export function columnContactVisibility(x,y,z){
  const ax=Math.abs(x),az=Math.abs(z);
  const d=Math.min(Math.hypot(ax-3.14,az),Math.hypot(ax-1.57,az-2.71932));
  const floor=smooth(.63,.68,y)*(1-smooth(.70,.82,y));
  return 1-.18*(1-smooth(.24,.49,d))*floor;
}
export function stoneWetness(y,x=0,z=0){
  const line=-.15+.024*Math.sin(x*2.3+z*1.7)+.016*Math.sin(x*5.1-z*3.2);
  return 1-smooth(line-.10,line+.24,y);
}
const shading=`
float pavilionSkyVisibility(vec3 p){
  float r=max(abs(p.z),max(abs(.8660254*p.x+.5*p.z),abs(.8660254*p.x-.5*p.z)));
  float depth=max(0.0,4.48-p.y),rim=max(0.0,4.035-r);
  float cover=rim*rim/(rim*rim+depth*depth+.08);
  return 1.0-.42*cover*(1.0-smoothstep(4.22,4.53,p.y))*smoothstep(.35,.65,p.y);
}
float pavilionColumnContact(vec3 p){
  vec2 a=abs(p.xz);
  float d=min(length(a-vec2(3.14,0.0)),length(a-vec2(1.57,2.71932)));
  float floorWeight=smoothstep(.63,.68,p.y)*(1.0-smoothstep(.70,.82,p.y));
  return 1.0-.18*(1.0-smoothstep(.24,.49,d))*floorWeight;
}
float pavilionStoneWetness(vec3 p){
  float line=-.15+.024*sin(p.x*2.3+p.z*1.7)+.016*sin(p.x*5.1-p.z*3.2);
  return 1.0-smoothstep(line-.10,line+.24,p.y);
}
`;
const names=new Set(['wood','darkWood','木端面','wood·木端面','darkWood·木端面','stone','stoneDark','tileDark']);
export function installArchitecturalShading(root){
  const materials=new Set();
  root.traverse(o=>{if(o.isMesh){for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m?.isMeshStandardMaterial&&names.has(m.name))materials.add(m);}});
  for(const material of materials){
    if(material.userData.pavilionShadingV16)continue;
    const oldCompile=material.onBeforeCompile, oldKey=material.customProgramCacheKey;
    const stone=material.name==='stone'||material.name==='stoneDark';
    material.onBeforeCompile=function(shader,renderer){
      oldCompile?.call(this,shader,renderer);
      shader.vertexShader='varying vec3 vPavilionShadeWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 pavilionShadePoint=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          pavilionShadePoint=instanceMatrix*pavilionShadePoint;
        #endif
        vPavilionShadeWorld=(modelMatrix*pavilionShadePoint).xyz;
        #include <project_vertex>`);
      shader.fragmentShader='varying vec3 vPavilionShadeWorld;\n'+shading+shader.fragmentShader;
      if(stone)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        float pavilionWet=pavilionStoneWetness(vPavilionShadeWorld);
        // Damp mineral pores darken before lighting; do not tint the reflection
        // or bake any light into albedo. Keep this subtle because the original
        // vertex colour already contains broad moisture variation.
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.86,.91,.94),pavilionWet);
        roughnessFactor=mix(roughnessFactor,max(.24,roughnessFactor*.52),pavilionWet*.78);`);
      shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
        float pavilionSky=pavilionSkyVisibility(vPavilionShadeWorld);
        ${stone?'pavilionSky*=pavilionColumnContact(vPavilionShadeWorld);':''}
        reflectedLight.indirectDiffuse*=pavilionSky;
        reflectedLight.indirectSpecular*=mix(1.0,pavilionSky,.42);`);
    };
    material.customProgramCacheKey=function(){return `${oldKey?.call(this)??''}|pavilion-v19-${stone?'wet-stone':'shelter'}`;};
    material.userData.pavilionShadingV16=true;
    material.needsUpdate=true;
  }
  return materials.size;
}
