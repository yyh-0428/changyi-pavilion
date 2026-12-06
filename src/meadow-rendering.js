import * as THREE from 'three';

// A single shared ground-colour map keeps grass roots attached to the lawn
// visually. At distance unresolved blades converge to the terrain's colour.
// The geometry, CPU wind and GLB's baked vertex colours remain unchanged.
export function createMeadowMaterial({meadowMap}={}) {
  const fallback=meadowMap?null:new THREE.DataTexture(new Uint8Array([70,86,43,255]),1,1);
  if(fallback){fallback.colorSpace=THREE.SRGBColorSpace;fallback.needsUpdate=true;}
  const material=new THREE.MeshStandardMaterial({name:'草地·地表融合',color:'#ffffff',vertexColors:true,roughness:.92,side:THREE.DoubleSide});
  material.onBeforeCompile=shader=>{
    shader.uniforms.meadowGround={value:meadowMap??fallback};
    shader.vertexShader='varying vec3 vMeadowWorld; varying float vMeadowBlade;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      vec4 meadowPoint=vec4(transformed,1.0);
      #ifdef USE_INSTANCING
      meadowPoint=instanceMatrix*meadowPoint;
      #endif
      vMeadowWorld=(modelMatrix*meadowPoint).xyz;
      vMeadowBlade=position.y;`);
    shader.fragmentShader='uniform sampler2D meadowGround; varying vec3 vMeadowWorld; varying float vMeadowBlade;\n'+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 meadowUV=vec2(vMeadowWorld.x,-vMeadowWorld.z)/64.0+0.5;
      vec3 groundColour=texture2D(meadowGround,meadowUV).rgb;
      float rootBlend=1.0-smoothstep(0.015,0.12,vMeadowBlade);
      float meadowFootprint=max(length(dFdx(vMeadowWorld.xz)),length(dFdy(vMeadowWorld.xz)));
      float distantBlend=smoothstep(0.035,0.16,meadowFootprint);
      diffuseColor.rgb=mix(diffuseColor.rgb,groundColour,max(rootBlend*.83,distantBlend*.83));`);
  };
  material.customProgramCacheKey=()=> 'meadow-ground-blend-v14';
  if(fallback)material.addEventListener('dispose',()=>fallback.dispose());
  return {material};
}
