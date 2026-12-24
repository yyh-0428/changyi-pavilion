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
export function columnContactVisibility(x,y,z){
  const ax=Math.abs(x),az=Math.abs(z);
  const d=Math.min(Math.hypot(ax-3.14,az),Math.hypot(ax-1.57,az-2.71932));
  const floor=smooth(.63,.68,y)*(1-smooth(.70,.82,y));
  return 1-.18*(1-smooth(.24,.49,d))*floor;
}
// A soft boundary absorbs the irregular edge of both banks. Interior
// flags at the same elevation as the lake should stay dry.
export function shoreExposure(x,z){
  const island=Math.hypot(x,z/.89)-6.22;
  const court=(Math.hypot((x-2)/13,(z-23)/12.5)-1)*12.5;
  return smooth(-1.24,-.38,Math.min(island,court));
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
    const timber=material.name==='wood'||material.name==='darkWood';
    const stone=material.name==='stone'||material.name==='stoneDark';
    material.onBeforeCompile=function(shader,renderer){
      oldCompile?.call(this,shader,renderer);
      const varying='varying vec3 vPavilionShadeWorld;\n'+(stone?'varying float vShoreExposure;\n':'');
      shader.vertexShader=varying+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 pavilionShadePoint=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          pavilionShadePoint=instanceMatrix*pavilionShadePoint;
        #endif
        vPavilionShadeWorld=(modelMatrix*pavilionShadePoint).xyz;
        ${stone?`
        vec2 shoreP=vPavilionShadeWorld.xz;
        float islandD=length(shoreP/vec2(1.,.89))-6.22;
        float courtD=(length((shoreP-vec2(2.,23.))/vec2(13.,12.5))-1.)*12.5;
        vShoreExposure=smoothstep(-1.24,-.38,min(islandD,courtD));`:''}
        #include <project_vertex>`);
      shader.fragmentShader=varying+shading+shader.fragmentShader;
      if(timber)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        vec3 pWood=vPavilionShadeWorld;
        vec2 offsetWood=pWood.xz+vec2(.65,.70);
        float tableTop=(1.-smoothstep(.64,.66,length(offsetWood)))*(1.-smoothstep(.001,.009,abs(pWood.y-1.435)));
        float railing=smoothstep(1.5,2.8,length(pWood.xz))*(1.-smoothstep(.12,.39,abs(pWood.y-1.48)));
        float moisture=.5;
        #ifdef USE_MAP
          moisture=smoothstep(.54,.85,texture2D(map,vMapUv*vec2(.25,.77)).g);
        #endif
        float dryFoot=(1.-smoothstep(.82,1.44,pWood.y))*(.30+.70*moisture);
        roughnessFactor=clamp(roughnessFactor-.16*tableTop-.072*railing+.047*dryFoot,.27,.90);
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.17,1.11,1.04),tableTop);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.71,.75,.73),dryFoot);`);
      if(stone)shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        float pavilionWet=vShoreExposure*pavilionStoneWetness(vPavilionShadeWorld);
        // Damp mineral pores darken before lighting; do not tint the reflection
        // or bake any light into albedo. Keep this subtle because the original
        // vertex colour already contains broad moisture variation.
        // Mineral staining and soft moss in porous spots just above the lake.
        vec3 rock=vPavilionShadeWorld;
        float seam=.5+.25*sin(rock.x*5.3+rock.z*4.5)+.25*sin(rock.z*11.-rock.x*9.4);
        #ifdef USE_MAP
          float pit=texture2D(map,vMapUv*vec2(1.84,1.22)+.37).g;
          seam=mix(seam,smoothstep(.31,.84,pit),.62);
          pavilionWet*=.89+.11*seam;
          float tread=smoothstep(.60,.94,abs(inverseTransformDirection(normalize(vNormal),viewMatrix).y));
          float aged=smoothstep(.34,.75,pit);
          roughnessFactor=clamp(roughnessFactor+.035*(1.-tread)-.038*aged,.48,.97);
          diffuseColor.rgb*=mix(vec3(.946,.945,.938),vec3(1.031,1.037,1.049),aged);
        #endif
        float moss=vShoreExposure*(1.-smoothstep(.09,.41,rock.y+.18*(.5-seam)))*smoothstep(-.22,-.04,rock.y);
        float pore=smoothstep(.62,.97,roughnessFactor);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.58,.76,.43),moss*(.27+.68*seam)*pore);
        diffuseColor.rgb*=mix(vec3(1.0),vec3(.67,.76,.74),pavilionWet);
        roughnessFactor=mix(roughnessFactor,max(.24,roughnessFactor*.52),pavilionWet*.78);`);
      shader.fragmentShader=shader.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
        float pavilionSky=pavilionSkyVisibility(vPavilionShadeWorld);
        ${stone?'pavilionSky*=pavilionColumnContact(vPavilionShadeWorld);':''}
        #if NUM_DIR_LIGHTS > 0
          // Diffuse return from the sunlit apron below the eaves. Open
          // railings receive more than the sheltered centre. No light pass.
          vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
          float trim=smoothstep(.5,1.8,vPavilionShadeWorld.y)*(1.-smoothstep(4.32,4.8,vPavilionShadeWorld.y));
          float sunPatch=trim*(.42+.58*smoothstep(.95,3.15,length(vPavilionShadeWorld.xz)));
          float groundIrradiance=.098*sunPatch*clamp(.38-.62*nWorld.y,0.,1.);
          reflectedLight.indirectDiffuse+=groundIrradiance*diffuseColor.rgb*directionalLights[0].color;
        #endif
        reflectedLight.indirectDiffuse*=pavilionSky;
        reflectedLight.indirectSpecular*=mix(1.0,pavilionSky,.42);`);
    };
    material.customProgramCacheKey=function(){return `${oldKey?.call(this)??''}|pavilion-v47-${stone?'wet-stone':timber?'rubbed-wood':'shelter'}`;};
    material.userData.pavilionShadingV16=true;
    material.needsUpdate=true;
  }
  return materials.size;
}
