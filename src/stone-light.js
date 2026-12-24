// Blend three metric projections on folded stone. Resolve the slope of
// each projection in world space, then remove the normal component.
// UV maps remain on the mesh as the portable glTF fallback.
const stoneColor=/* glsl */`
  vec3 sPos=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
  vec3 sNormal=inverseTransformDirection(normalize(vNormal),viewMatrix);
  vec3 w=abs(sNormal);
  w*=w; w*=w; w/=max(dot(w,vec3(1.)),.0001);
  vec3 pRock=sPos*vec3(.77,.91,.77);
  vec2 uvX=pRock.zy+vec2(.142,.27);
  vec2 uvY=pRock.xz+vec2(.36,.21);
  vec2 uvZ=pRock.xy+vec2(.62,.89);
  vec3 mineral=texture2D(map,uvX).rgb*w.x+texture2D(map,uvY).rgb*w.y+texture2D(map,uvZ).rgb*w.z;
  vec2 geology=vec2(dot(sPos,vec3(.73,-.11,.437)),dot(sPos,vec3(-.16,1.31,.28)));
  float cloud=texture2D(map,geology*.48).g;
  float grains=texture2D(map,geology*3.65).r;
  float vug=smoothstep(.20,.45,grains*.66+mineral.g*.34);
  float lichen=smoothstep(.48,.75,.6*cloud+.4*grains+.094*sNormal.y);
  float waterMark=1.-smoothstep(-.147,.078,sPos.y+.113*(grains-.5)+.092*(cloud-.49));
  float nearSoil=1.-smoothstep(.03,.57,sPos.y+.23*(cloud-.5));
  float moss=nearSoil*smoothstep(-.17,-.035,sPos.y)*lichen;
  vec3 weathered=mineral*(.81+.32*grains+.075*cloud);
  vec2 fractureUV=geology*vec2(2.37,4.15)+vec2(.07,.046)*cloud;
  float fracture=texture2D(map,fractureUV).g;
  float trace=smoothstep(.65,.88,fracture);
  weathered*=.91+.18*fracture+.092*trace;
  weathered*=mix(vec3(1.),vec3(.54,.67,.66),waterMark);
  weathered*=mix(vec3(1.),vec3(.34,.71,.22),moss*.93);
  diffuseColor.rgb*=weathered*mix(.79,1.,vug);
`;
const stoneRoughness=/* glsl */`
  float mineralFinish=texture2D(roughnessMap,uvX).g*w.x+texture2D(roughnessMap,uvY).g*w.y+texture2D(roughnessMap,uvZ).g*w.z;
  float roughnessFactor=clamp(mix(roughness*mineralFinish,.29+.23*grains,waterMark)+.052*moss,.29,.99);
`;
const stoneNormal=/* glsl */`
  vec2 slopeX=texture2D(normalMap,uvX).rg*2.-1.;
  vec2 slopeY=texture2D(normalMap,uvY).rg*2.-1.;
  vec2 slopeZ=texture2D(normalMap,uvZ).rg*2.-1.;
  vec3 slope=w.x*vec3(0.,slopeX.y,slopeX.x)+w.y*vec3(slopeY.x,0.,slopeY.y)+w.z*vec3(slopeZ.xy,0.);
  vec2 fineSlope=texture2D(normalMap,fractureUV).rg*2.-1.;
  slope+=.41*(vec3(.73,-.11,.437)*fineSlope.x+vec3(-.16,1.31,.28)*fineSlope.y);
  slope-=dot(sNormal,slope)*sNormal;
  normal=normalize(normal+(viewMatrix*vec4(slope,0.)).xyz*normalScale.x*(1.-.40*waterMark));
`;
export function stoneLight(shader){
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <map_fragment>',stoneColor)
    .replace('#include <roughnessmap_fragment>',stoneRoughness)
    .replace('#include <normal_fragment_maps>',stoneNormal);
}
