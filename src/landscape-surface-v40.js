import {installLandscapeDetail as originalDetail} from './landscape-detail-v25.js';
// Independently refine the terrain before any atmosphere is applied. Sample
// the same ground atlas on a rotated second wavelength: small canopy clusters,
// broad inter-crown gaps, and coherent mineral striations on exposed slopes.
// A filtered, bounded diffuse modulation; no specular sheen or added lamps.
export function installLandscapeSurfaceV40(material,atlases=null,ground=null){
 originalDetail(material,atlases,ground);
 if(!ground)return material;
 const prev=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.onBeforeCompile=function(shader,...rest){
  prev.call(this,shader,...rest);
  if(ground.shade){
    shader.uniforms.crownShadow={value:ground.shade};
    shader.fragmentShader='uniform sampler2D crownShadow;\n'+shader.fragmentShader;
  }
  const a='return mix(vec3(1.),shade*pigment,mask);';
  if(!shader.fragmentShader.includes(a))throw Error('Ground shader changed');
  shader.fragmentShader=shader.fragmentShader.replace(a,`
    // Fine structure is smaller and rotated relative to the large crowns;
    // explicit gradients select the correct mip in both water reflections
    // and the main view. Reuse the same resident atlas.
    mat2 rotation=mat2(.819,.574,-.574,.819);
    vec2 fine=rotation*q*2.37+vec2(.37,.68);
    vec4 small=textureGrad(groundCanopyAtlas,fine,rotation*dx*2.37,rotation*dy*2.37);
    float fineResolved=1.-smoothstep(.22,.85,max(length(dx),length(dy))*2.37);
    float crevice=clamp((small.b-.70)*.50+(small.a-.50)*.20,-.26,.22);
    float fineShade=1.+fineResolved*crevice;
    float contact=clamp(.88+.18*cell.b,.82,1.06);
    // A modest shift towards yellow-green on sunlit canopy tips, blue-green
    // in sheltered foliage. Preserve the existing linear colour space.
    vec3 finePigment=mix(vec3(.95,1.,1.055),vec3(1.045,1.025,.94),small.a);
    ${ground.shade?`
    vec2 treeShade=textureLod(crownShadow,p.xz/320.+.5,0.).rg;
    float cover=mix(.40*treeShade.r,.24*treeShade.g,groundNight);
    shade*=1.-cover*smoothstep(.1,1.2,p.y)*(1.-smoothstep(136.,159.,r));
    `:''}
    return mix(vec3(1.),shade*pigment*fineShade*contact*mix(vec3(1.),finePigment,fineResolved),mask);
  `);
 };
 material.customProgramCacheKey=()=>key+'|terrain-relief-v43-'+Boolean(ground.shade);return material;
}
