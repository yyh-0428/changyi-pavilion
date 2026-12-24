import {koiShade} from './koi-shadow.js';
import {lakeVisibility} from './lake-visibility.js';
import {limitWaterTarget} from './water-work.js';
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { Refractor } from 'three/addons/objects/Refractor.js';
import { createBedGrid, planBedStones, createStonePatches, createBedOcclusion } from './pond-bed.js';
import { extendBedGrid } from './bed-continuation-v32.js';
import { RENDER_LAYERS } from './render-pipeline.js';
import {capillaryField} from './ripple-field.js';
import { createSurface } from './surface-materials.js';
import { LAKE_OPTICS, WATER_LEVEL, pondGridCoordinate } from './water-optics.js';
import { createWakeField, WAKE_SLOPE } from './fish-wake.js';
import { createPassCache, pixelRatio, targetSize } from './render-quality.js';

const vertexShader = /* glsl */`
  #include <common>
  #include <fog_pars_vertex>
  uniform float time;
  uniform mat4 reflectionMatrix;
  uniform mat4 refractionMatrix;
  varying vec4 reflectionCoord;
  varying vec4 refractionCoord;
  varying vec3 worldSurface;
  varying vec3 largeNormal;
  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vec2 p = worldPosition.xz;
    float a = dot(p, vec2(0.83, 0.37)) - time * 0.77;
    float b = dot(p, vec2(-0.49, 1.17)) - time * 0.95;
    float wave = sin(a) * 0.014 + sin(b) * 0.008;
    worldPosition.y += wave;
    // Both projective matrices are already world-space. Remove the per-vertex
    // inverse of the object's fixed transform, including on large water grids.
    // Transport the *view ray* to the resting plane, not a displaced
    // vertex to the mirror camera. At grazing angles projecting the crest
    // through the mirror used to put UVs outside its texture and smear edges.
    vec3 toSurface=worldPosition.xyz-cameraPosition;
    float ratio=(modelMatrix[3].y-cameraPosition.y)/min(-.00001,toSurface.y);
    vec4 datum=vec4(cameraPosition+ratio*toSurface,1.);
    reflectionCoord = (reflectionMatrix*datum)/max(ratio,.00001);
    refractionCoord = refractionMatrix * worldPosition;
    vec2 slope = cos(a) * vec2(0.83, 0.37) * 0.014 + cos(b) * vec2(-0.49, 1.17) * 0.008;
    largeNormal = normalize(vec3(-slope.x, 1.0, -slope.y));
    worldSurface = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */`
  #include <common>
  #include <fog_pars_fragment>
  #include <packing>
  uniform sampler2D reflectionMap;
  uniform sampler2D refractionMap;
  uniform sampler2D depthMap;
  uniform sampler2D normalMap0;
  uniform float inspect;
  uniform sampler2D fishShade;
  uniform sampler2D fishWakeMap;
  uniform float fishWakeHalf;
  uniform float fishWakeSlope;
  uniform float fishWakeReady;
  uniform mat4 inverseRefractionViewProjection;
  uniform mat4 refractionViewProjection;
  uniform mat4 waterShadowMatrix;
  uniform sampler2D waterShadowMap;
  uniform vec2 waterShadowTexel;
  uniform float waterShadowReady;
  uniform float waterShadowBias;
  uniform float waterShadowNormalBias;
  uniform float waterShadowRadius;
  uniform vec3 sunDirection;
  uniform vec3 sunColor;
  uniform vec3 scatterColor;
  uniform float illumination;
  uniform vec3 absorption;
  uniform float waterIor;
  uniform float waterLevel;
  uniform float causticStrength;
  uniform vec2 reflectionTexel;
  uniform int reflectionTaps;
  uniform float time;
  varying vec4 reflectionCoord;
  varying vec4 refractionCoord;
  varying vec3 worldSurface;
  varying vec3 largeNormal;

  // Depth 1 is background, not a point on a fictitious distant lake floor.
  bool floorPosition(vec2 uv, out vec3 floorPoint) {
    float depth = texture2D(depthMap, uv).r;
    if (depth > 0.999999) { floorPoint = vec3(0.0); return false; }
    // The inverse of the actual oblique refraction VP is prepared once per
    // pass. A single homogeneous transform replaces two per depth sample.
    vec4 worldPoint = inverseRefractionViewProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    if(abs(worldPoint.w) < 0.000001) { floorPoint = vec3(0.0); return false; }
    floorPoint = worldPoint.xyz / worldPoint.w;
    return floorPoint.y <= waterLevel + 0.025;
  }
  float edgeRoom(vec2 uv) {
    vec2 edge = min(uv, 1.0 - uv);
    return smoothstep(0.0, 0.045, min(edge.x, edge.y));
  }
  float dielectricFresnel(float c) {
    c = clamp(c, 0.0, 1.0);
    float ct = sqrt(max(0.0, 1.0 - (1.0-c*c)/(waterIor*waterIor)));
    float rs = (c-waterIor*ct)/(c+waterIor*ct);
    float rp = (waterIor*c-ct)/(waterIor*c+ct);
    return 0.5*(rs*rs+rp*rp);
  }
  vec2 slopeFromMap(vec3 n) { return n.xy / max(0.35, n.z); }
  // r180 PCF shadow target contains RGBA-packed depth. Reuse the existing
  // directional light shadow; no extra shadow pass and no light shader variant.
  float pondSunVisibility(vec3 point) {
    if(waterShadowReady < 0.5) return 1.0;
    vec4 projected=waterShadowMatrix*vec4(point+vec3(0.0,waterShadowNormalBias,0.0),1.0);
    vec3 q=projected.xyz/projected.w;
    if(any(lessThan(q,vec3(0.0)))||any(greaterThan(q,vec3(1.0)))) return 1.0;
    vec2 delta=waterShadowTexel*waterShadowRadius;
    float result=0.0;
    for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
      vec2 uv=clamp(q.xy+vec2(float(i),float(j))*delta,waterShadowTexel*.5,1.0-waterShadowTexel*.5);
      float depth=unpackRGBAToDepth(texture2D(waterShadowMap,uv));
      result+=step(q.z+waterShadowBias,depth);
    }
    float fade=smoothstep(0.0,0.025,min(min(q.x,q.y),min(1.0-q.x,1.0-q.y)));
    return mix(1.0,result/9.0,fade);
  }
  vec2 projectUnderwater(vec3 point, vec2 fallback) {
    vec4 clip=refractionViewProjection*vec4(point,1.0);
    return clip.w>0.0001 ? clip.xy/clip.w*0.5+0.5 : fallback;
  }

  // Bounded small-slope ray-focusing estimate. The three independent wave
  // curvatures modify the Jacobian of the transmitted light footprint. This
  // is a micro-wave approximation, not another light or an emissive overlay.
  float pondCausticFocus(vec2 q,float depth) {
    float path=min(2.4,max(0.0,depth))*(1.0-1.0/waterIor);
    vec3 h=-vec3(.0045*10.5*10.5,.0065*8.1*8.1,.0075*5.55*5.55)*cos(vec3(
      10.5*dot(q,vec2(.932,.362))-time*2.5,
      8.1*dot(q,vec2(-.479,.878))-time*2.0,
      5.55*dot(q,vec2(.267,.964))-time*1.5))*path;
    float xx=1.0+dot(h,vec3(.932*.932,.479*.479,.267*.267));
    float zz=1.0+dot(h,vec3(.362*.362,.878*.878,.964*.964));
    float xz=dot(h,vec3(.932*.362,-.479*.878,.267*.964));
    return clamp(1.0/max(.52,xx*zz-xz*xz),.66,1.8);
  }
  void main() {
    vec3 toEye = normalize(cameraPosition - worldSurface);
    vec2 p = worldSurface.xz;
    // Distinct directions and wavelengths; detail is filtered by projected
    // footprint so distant ripples do not turn into shimmering white noise.
    // Compute derivatives before the conditional fetches. Texture gradients
    // remain defined even when neighbouring fragments choose different LODs.
    vec2 px=dFdx(p),pz=dFdy(p);
    float footprint = max(length(px), length(pz));
    float detailFade = 1.0 - smoothstep(0.10, 0.55, footprint);
    float mediumFade = 1.0 - smoothstep(0.45, 2.5, footprint);
    vec2 wind=vec2(.802,.597);
    vec2 crossWind=vec2(-wind.y,wind.x);
    float gust=.61+.19*sin(dot(p,wind)*.79-time*.63)+.16*cos(dot(p,crossWind)*1.65+time*.36);
    vec2 drift=wind*time;
    // Shallow coves and lee sides are calmer. A short wave band rides on
    // longer ripples with the deep-water dispersion relation, omega² = g*k.
    float coast=length(p/vec2(1.,.89))-6.22;
    float openWater=smoothstep(.28,3.3,coast);
    float windSkin=(.65+.44*openWater)*(.34+.97*gust);
    vec2 q0=p*.129-drift*.066;
    vec2 slopes=slopeFromMap(texture2D(normalMap0,q0).xyz*2.-1.)*.094;
    mat2 yaw=mat2(.819,-.574,.574,.819);
    vec2 q1=yaw*p*.382-drift*.116+vec2(.431,.061);
    vec2 q2=vec2(-p.y,p.x)*.87-crossWind*.184*time;
    vec2 cap=slopeFromMap(textureGrad(normalMap0,q1,yaw*px*.382,yaw*pz*.382).xyz*2.-1.);
    slopes+=(cap*yaw)*.068*mediumFade;
    vec2 micro=slopeFromMap(texture2D(normalMap0,q2).xyz*2.-1.);
    slopes+=vec2(micro.y,-micro.x)*.043*detailFade;
    float train=dot(p,wind)*11.45+.93*sin(dot(p,crossWind)*2.43-time*1.3)-time*10.6;
    float band=1.-smoothstep(.61,2.97,fwidth(train));
    slopes+=wind*cos(train)*.014*band;
    float ripple=dot(p,crossWind)*33.7+1.37*sin(dot(p,wind)*5.31+time*.51)-time*18.13;
    float resolve=1.-smoothstep(.73,2.89,fwidth(ripple));
    slopes+=crossWind*(.011+.013*gust)*cos(ripple)*resolve*openWater;
    vec2 serpentine=vec2(dot(p,wind),dot(p,crossWind));
    float riffle=serpentine.x*24.1+cos(serpentine.y*11.3-time*1.18)*1.1+sin(serpentine.x*12.9-time*2.19)-time*4.8;
    slopes+=wind*.016*cos(riffle)*resolve*gust;
    slopes*=windSkin*(1.-.08*inspect);
    // A few independent rings where falling petals reach the east cove.
    for(int i=0;i<3;i++){
      float j=float(i);
      vec2 origin=vec2(7.67+2.68*j,2.56-2.13*j);
      vec2 off=p-origin;
      float r=length(off),age=mod(time+1.26+2.13*j,6.3);
      float front=r-.51*age;
      float packet=exp(-front*front*23.)*smoothstep(.0,.31,age)*(1.-smoothstep(.71,2.57,age));
      slopes+=.043*off/max(.025,r)*sin(57.*front+2.9*age)*packet*(1.-smoothstep(.021,.072,footprint));
    }
    // A single filtered sample of the local CPU wake field, independent of fish count.
    vec2 wakeUV=p/(2.0*fishWakeHalf)+0.5;
    if(fishWakeReady>0.5 && footprint<0.6 && all(greaterThan(wakeUV,vec2(0.0))) && all(lessThan(wakeUV,vec2(1.0)))){
      vec2 wake=(textureLod(fishWakeMap,wakeUV,0.0).rg*255.0-128.0)*(fishWakeSlope/127.0);
      float rim=smoothstep(0.0,0.04,min(min(wakeUV.x,wakeUV.y),min(1.0-wakeUV.x,1.0-wakeUV.y)));
      slopes+=wake*1.69*rim*(1.0-smoothstep(0.12,0.6,footprint));
    }
    vec3 normal = normalize(largeNormal + .94*vec3(slopes.x, 0.0, slopes.y));
    float ndv = max(0.001, dot(normal, toEye));
    vec2 refractUV = clamp(refractionCoord.xy / refractionCoord.w, 0.002, 0.998);
    vec3 bed;
    bool hasBed = floorPosition(refractUV, bed);
    float verticalDepth = hasBed ? max(0.0, worldSurface.y - bed.y) : 45.0;
    vec2 screenSlope = (viewMatrix * vec4(normal - vec3(0.0,1.0,0.0), 0.0)).xy;
    // Distortion is perspective-scaled and vanishes at the exact waterline;
    // reject foreground silhouettes and discontinuities in the depth buffer.
    float viewDistance = max(1.0, distance(cameraPosition, worldSurface));
    vec2 distortion = screenSlope * (0.092 + 0.095 / viewDistance);
    // Vertical changes in slope dominate a grazing view of reflecting water.
    // Project the horizontal slope in view space even near the horizon.
    distortion.y += dot(normal.xz,normalize(toEye.xz+vec2(1e-7))) * .149 * (1.-ndv);

    distortion=clamp(distortion,vec2(-.042),vec2(.042));
    // Screen-space refraction with a physical direction. Estimate the hit on
    // the local depth plane, then reject depth discontinuities (fish silhouettes,
    // bridge legs and banks). A bounded footprint avoids off-screen smearing.
    vec3 transmittedRay=refract(-toEye,normal,1.0/waterIor);
    float verticalCos=max(0.12,-transmittedRay.y);
    // Use a continuous reference sheet for screen displacement, then
    // reconstruct depth from that same UV. Using a different parallax offset
    // for fish and bed tore the contours at the depth discontinuities.
    float sheet=.37*min(1.,viewDistance*.28);
    vec2 hitUV=projectUnderwater(worldSurface+transmittedRay*(sheet/verticalCos),refractUV);
    vec2 offset=hitUV-refractUV;
    offset*=min(1.,.014/max(.0001,length(offset)));
    float immersion=smoothstep(.014,.22,verticalDepth);
    // Let the resolved wave facets bend the whole submerged scene. This is
    // continuous across a swimming silhouette, including the fin membrane.
    vec2 waviness=screenSlope*vec2(.065,.083)*(.52+.48*ndv)*(1.-.62*smoothstep(5.,18.,viewDistance));
    vec2 candidate=refractUV+clamp(offset+waviness,vec2(-.025),vec2(.025))*edgeRoom(refractUV)*immersion;
    vec3 refractedHit;
    if(hasBed && floorPosition(candidate,refractedHit)){
      refractUV=candidate;bed=refractedHit;verticalDepth=max(0.,worldSurface.y-bed.y);
    }
    float travel=hasBed?clamp(verticalDepth/verticalCos,0.0,45.0):45.0;
    // The oblique capture uses the real eye. Its path along the view ray
    // diverges from the refracted path near the horizon. Hide submerged
    // silhouettes on the far side of the critical-angle band.
    float angleFade=1.-smoothstep(.095,.45,toEye.y);
    travel=min(45.,travel*(1.+.47*angleFade));
    float directVisibility=pondSunVisibility(worldSurface);
    vec3 transmission = exp(-absorption * travel);
    vec3 bottomLight=hasBed?textureLod(refractionMap,refractUV,0.).rgb:vec3(0.);
    // The refraction target was shaded in air. Approximate the missing incoming light path (sun/sky mixture)
    // without treating the entire shaded refraction target as direct light
    // or applying another absorption pass to reflected radiance.
    if(hasBed && sunDirection.y>0.0){
      float incomingCos=sqrt(max(.01,1.0-(1.0-sunDirection.y*sunDirection.y)/(waterIor*waterIor)));
      float incomingShare=.20+clamp(max(sunColor.r,max(sunColor.g,sunColor.b))*.10,0.0,.32);
      vec3 incoming=exp(-absorption*min(45.0,verticalDepth/incomingCos));
      bottomLight*=mix(vec3(1.0),incoming,incomingShare);
    }
    // Subtle moving caustic bands on shallow surfaces, faded with depth,
    // night lighting and pixel footprint. This is an artistic approximation.
    if(hasBed && causticStrength>0.0 && footprint<.20 && sunDirection.y>0.0) {
      // The light does not enter at the camera's surface intersection.
      // Trace the solar ray back to its own entry point; use that shadow
      // instead of attaching the camera-side shadow to the moving bottom.
      float depth=max(0.0,waterLevel-bed.y);
      vec3 transmittedSun=refract(-sunDirection,vec3(0.0,1.0,0.0),1.0/waterIor);
      vec2 q=bed.xz-transmittedSun.xz*(depth/max(.1,-transmittedSun.y));
      float resolved=1.0-smoothstep(.06,.20,footprint);
      float entryVisibility=pondSunVisibility(vec3(q.x,waterLevel,q.y));
      if(entryVisibility>0.0){
        float focus=pondCausticFocus(q,depth);
        bottomLight*=mix(1.0,focus,causticStrength*exp(-depth*.85)*detailFade*resolved*entryVisibility);
      }
    }
    if(hasBed&&verticalDepth>.29&&abs(bed.x)<18.&&abs(bed.z)<18.){
      vec3 lightPath=refract(-sunDirection,vec3(0.,1.,0.),1./waterIor);
      vec2 entry=bed.xz-lightPath.xz*max(0.,waterLevel-bed.y)/max(.1,-lightPath.y);
      vec2 occ=texture2D(fishShade,entry/36.+.5).rg;
      float gap=verticalDepth-occ.g*4.25;
      bottomLight*=1.-.57*occ.r*smoothstep(.19,.47,gap)*exp(-.73*max(0.,gap))*(.45+.55*directVisibility);
    }
    float openness=mix(.52,1.,directVisibility);
    float particulate=.86+.11*sin(dot(p,vec2(.64,.78))-.33*time)+.06*sin(p.x*2.01+p.y*1.23+.42*time);
    vec3 diffuseWater=scatterColor*(1.-transmission)*illumination*openness*particulate;
    vec3 body=bottomLight*transmission+diffuseWater;
    float veil=1.-exp(-travel*.235);
    vec3 skyTint=mix(vec3(.017,.061,.074),vec3(.089,.197,.174),illumination);
    body=mix(body,skyTint*(.57+.43*openness),veil*.39);
    // Fine interference from two capillary wave trains. These bands are
    // projected in pond coordinates, including over a passing koi's back.
    if(hasBed && causticStrength>0.0 && sunDirection.y>0.0){
      vec2 w=bed.xz*vec2(8.8,9.6)+bed.y*vec2(.77,-1.45);
      vec2 flow=w+1.26*sin(w.yx*.847+vec2(.63,-.43)*time)+.58*sin(w.yx*1.46-.27*time);
      float phase=sin(flow.x+.37*time)+sin(flow.y-.44*time)+.54*sin(dot(flow,vec2(.76,.94))+.28*time);
      float ridge=exp(-phase*phase*12.);
      float falloff=exp(-.41*verticalDepth)*smoothstep(.095,.41,verticalDepth)*detailFade;
      body*=1.+(ridge-.17)*.78*falloff*(.39+.61*directVisibility);
    }
    float fresnel = dielectricFresnel(ndv);
    vec2 reflectUV = clamp(reflectionCoord.xy / reflectionCoord.w, 0.002, 0.998);
    reflectUV = clamp(reflectUV + vec2(-distortion.x, distortion.y)*.92*edgeRoom(reflectUV), 0.002, 0.998);
    // A compact footprint filter for reflection detail; the normal field still
    // provides the actual spatial distortion, not a uniform blur overlay.
    vec2 blur = reflectionTexel * (0.65 + 1.3 * (1.0-detailFade));
    vec3 reflected = texture2D(reflectionMap, reflectUV).rgb;
    if(reflectionTaps==3){
      reflected=reflected*.60+texture2D(reflectionMap,clamp(reflectUV+blur*.7,.002,.998)).rgb*.20+texture2D(reflectionMap,clamp(reflectUV-blur*.7,.002,.998)).rgb*.20;
    }else if(reflectionTaps==5){
      reflected*=.56;
      reflected+=texture2D(reflectionMap,clamp(reflectUV+vec2(blur.x,0.0),.002,.998)).rgb*.11;
      reflected+=texture2D(reflectionMap,clamp(reflectUV-vec2(blur.x,0.0),.002,.998)).rgb*.11;
      reflected+=texture2D(reflectionMap,clamp(reflectUV+vec2(0.0,blur.y),.002,.998)).rgb*.11;
      reflected+=texture2D(reflectionMap,clamp(reflectUV-vec2(0.0,blur.y),.002,.998)).rgb*.11;
    }
    // The suspended jade tint is strongest over open water. The reeds
    // and fish remain visible in the shallow shelf.
    float lakeDepth=1.-exp(-max(verticalDepth,0.)*.71);
    body*=mix(vec3(.965,1.,1.),vec3(.63,1.10,1.16),lakeDepth);
    // A grazing eye sees a path several metres longer than a top-down eye.
    float longPath=1.-smoothstep(.04,.49,ndv);
    body*=mix(vec3(1.),vec3(.45,.68,.77),longPath);
    // The unresolved normal distribution softens the reflectance shoulder
    // but preserves the zero-angle Fresnel limit and readable fish.
    float glancing=smoothstep(.02,.76,1.-ndv);
    float sheetLight=.023+.082*glancing+.027*inspect;
    float film=clamp(fresnel+sheetLight*(1.-fresnel),0.,1.);
    // Recovery at the horizon is smooth even when a local wave normal
    // tilts toward the viewer while the real eye is almost level.
    film=mix(film,1.,1.-smoothstep(.004,.105,toEye.y));
    vec3 radiance=mix(body,reflected,film);
    vec3 reflectionPeak=max(vec3(0.),reflected-.64);
    radiance+=reflectionPeak*(.098*glancing+.027*inspect);

    // Dielectric GGX with Smith masking, using V·H rather than view Fresnel
    // for direct specular. Derivatives widen unresolved glints at distance.
    vec3 halfDirection = normalize(sunDirection + toEye);
    float ndh = max(dot(normal, halfDirection), 0.0);
    float ndl = max(dot(normal, sunDirection), 0.0);
    float vdh = max(dot(toEye, halfDirection), 0.0);
    float alpha=clamp(.011+.013*windSkin+.18*length(fwidth(normal)),.013,.097);
    float a2 = alpha*alpha;
    float denom = ndh*ndh*(a2-1.0)+1.0;
    float distribution = a2/(PI*denom*denom);
    float gv = 2.0*ndv/(ndv+sqrt(a2+(1.0-a2)*ndv*ndv));
    float gl = 2.0*ndl/(ndl+sqrt(a2+(1.0-a2)*ndl*ndl));
    float specular = distribution*gv*gl*dielectricFresnel(vdh)/(4.0*ndv);
    // The sky probe already carries the finite disk. Preserve fine golden
    // glints on the water without clipping a broad white strip at sundown.
    float gleam=specular/(1.+specular*mix(.28,.19,smoothstep(.48,.8,illumination)));
    float skinShadow=smoothstep(.006,.29,verticalDepth);
    // The unresolved facets preserve a soft rim surrounding the small
    // specular peaks. Shade both lobes with the actual bridge and foliage.
    float width=.051+.032*gust;
    float soft=width*width/max(.000047,pow(max(0.,1.+(width*width-1.)*ndh*ndh),2.));
    float halo=.064*soft*dielectricFresnel(vdh)/(ndv+.18);
    radiance+=sunColor*(.19*halo)*directVisibility*skinShadow;
    radiance += sunColor * gleam*.33*directVisibility*skinShadow;
    // No screen-depth fog tint: the reflection target already integrates
    // the world-space valley medium on its own reflected optical path.
    // Keep the near water transmission and Fresnel balance unchanged.
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export async function createLake({ renderer, mobile, reducedMotion, sun }) {
  const rippleMap=capillaryField();
  rippleMap.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  const geometry = new THREE.PlaneGeometry(240, 240, 192, 192);
  const grid=geometry.attributes.position;
  for(let i=0;i<grid.count;i++)grid.setXY(i,pondGridCoordinate(grid.getX(i)/120),pondGridCoordinate(grid.getY(i)/120,-8));
  geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const reflector = new Reflector(geometry, { textureWidth: 1, textureHeight: 1, multisample: 0, clipBias: 0 });
  const refractor = new Refractor(geometry, { textureWidth: 1, textureHeight: 1, multisample: 0, clipBias: 0 });
  reflector.matrixAutoUpdate = refractor.matrixAutoUpdate = false;
  const reflectionTarget = reflector.getRenderTarget(), refractionTarget = refractor.getRenderTarget();
  refractionTarget.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
  const wakeField=createWakeField(),shade=koiShade(mobile?384:512);
  const wakeTexture=new THREE.DataTexture(wakeField.data,wakeField.size,wakeField.size,THREE.RGBAFormat,THREE.UnsignedByteType);
  wakeTexture.minFilter=wakeTexture.magFilter=THREE.LinearFilter;wakeTexture.generateMipmaps=false;wakeTexture.needsUpdate=true;
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
    time: { value: 0 },
    fishWakeHalf:{value:wakeField.half},fishWakeSlope:{value:WAKE_SLOPE},fishWakeReady:{value:0},
    reflectionMatrix: { value: new THREE.Matrix4() },
    refractionMatrix: { value: new THREE.Matrix4() },
    inverseRefractionViewProjection: { value: new THREE.Matrix4() },
    refractionViewProjection: {value:new THREE.Matrix4()},
    waterShadowMatrix: {value:new THREE.Matrix4()}, waterShadowMap: {value:null},
    waterShadowTexel: {value:new THREE.Vector2(1,1)}, waterShadowReady: {value:0},
    waterShadowBias: {value:0}, waterShadowNormalBias: {value:.008}, waterShadowRadius: {value:1},
    sunDirection: { value: sun.position.clone().normalize() },
    sunColor: { value: new THREE.Color('#ffe5bd') },
    scatterColor: { value: new THREE.Color().setRGB(...LAKE_OPTICS.scatterDay) },
    absorption: { value: new THREE.Vector3(...LAKE_OPTICS.absorption) },
    waterIor: { value: LAKE_OPTICS.ior }, waterLevel: { value: WATER_LEVEL },
    reflectionTexel: { value: new THREE.Vector2(1,1) }, reflectionTaps: {value:3}, causticStrength: { value: .42 },
    illumination: { value: 1 },
  }]);
  Object.assign(uniforms, {
    fishShade:{value:shade.tex},fishWakeMap:{value:wakeTexture},
    reflectionMap: { value: reflectionTarget.texture }, refractionMap: { value: refractionTarget.texture },
    depthMap: { value: refractionTarget.depthTexture }, normalMap0: { value: rippleMap }, inspect: {value:0},
  });
  const material = new THREE.ShaderMaterial({ name: 'Depth-Aware Lake', uniforms, vertexShader, fragmentShader, fog: true });
  const water = new THREE.Mesh(geometry, material); water.rotation.x = -Math.PI / 2; water.position.y = WATER_LEVEL; water.name = '清波·深度透射水面';
  // All cameras share shoreline-crossing and moving objects. Entirely above /
  // below-water objects are omitted only from the pass that already clips them.
  const submergedLayer=RENDER_LAYERS.fish;
  reflector.camera.layers.enable(RENDER_LAYERS.aboveWater);
  refractor.camera.layers.enable(submergedLayer);
  refractor.camera.layers.enable(RENDER_LAYERS.belowWater);
  refractor.camera.layers.enable(RENDER_LAYERS.pondFloor);
  let submergedObjects=[];
  const visibility=lakeVisibility(renderer.getContext?.());
  // Draw after opaque architecture, before the far sky triangle. The query
  // counts passing samples and is resolved only by a subsequent frame.
  water.renderOrder=9000;
  water.onAfterRender=()=>visibility.end();
  const reflectionSourceCamera = new THREE.PerspectiveCamera();
  const inverseWaterWorld = new THREE.Matrix4();
  const cameraKey = new Float64Array(32);
  const reflectionCache=createPassCache(),refractionCache=createPassCache();
  let profile=null,clockTime=0,reflectionPasses=0,refractionPasses=0,lastPasses=0;
  let fishSurfaceSource=null,wakeAt=-Infinity;
  const invalidate=()=>{visibility.invalidate();reflectionCache.invalidate();refractionCache.invalidate();wakeAt=-Infinity;};
  let renderMirror=draw=>draw(),renderRefracted=draw=>draw(),reflectionFraction=1,refractionFraction=1;
  water.onBeforeRender = (activeRenderer, scene, camera) => {
    cameraKey.set(camera.matrixWorld.elements,0);cameraKey.set(camera.projectionMatrix.elements,16);
    const key=cameraKey;
    const occluded=visibility.hidden(key);
    if(occluded){lastPasses=0;visibility.begin();return;}
    const reflectDue=!profile||reflectionCache.shouldRender(key,clockTime,reducedMotion?0:profile.reflectionHz);
    const refractDue=!profile||refractionCache.shouldRender(key,clockTime,reducedMotion?0:profile.refractionHz);
    lastPasses=0;
    // A cache hit must not copy the perspective camera, invert matrices, or
    // rebind render targets. Direct-shadow uniforms still refresh below.
    if(reflectDue||refractDue){
      const previousTarget=activeRenderer.getRenderTarget(),previousShadowUpdate=activeRenderer.shadowMap.autoUpdate,previousXr=activeRenderer.xr.enabled;
      const previousBackground=scene.background;
      water.visible=false;
      try {
        inverseWaterWorld.copy(water.matrixWorld).invert();
        if(reflectDue){
          reflector.matrixWorld.copy(water.matrixWorld);
          // Mirror the off-axis X offset, but only when the mirror is rendered.
          reflectionSourceCamera.copy(camera,false);
          // Reserve a border for wave distortion. Scale the off-axis
          // principal point by the same factor as the focal lengths.
          const e=reflectionSourceCamera.projectionMatrix.elements;
          e[8]*=-1;
          for(const i of [0,5,8,9])e[i]*=.91;
          reflectionSourceCamera.projectionMatrixInverse.copy(reflectionSourceCamera.projectionMatrix).invert();
          reflectionFraction=limitWaterTarget(reflectionTarget,reflectionSourceCamera,.048);
          renderMirror(()=>reflector.onBeforeRender(activeRenderer,scene,reflectionSourceCamera));
          uniforms.reflectionMatrix.value.copy(reflector.material.uniforms.textureMatrix.value).multiply(inverseWaterWorld);
          reflectionCache.commit(key,clockTime);reflectionPasses++;lastPasses++;
        }
        if(refractDue){
          refractor.matrixWorld.copy(water.matrixWorld);
          scene.background=null;
          if(fishSurfaceSource){
            const pose=fishSurfaceSource(camera);
            if(pose)shade.update(pose,uniforms.sunDirection.value);
            if(!reducedMotion&&pose&&clockTime-wakeAt>=1/(profile?.wakeHz??20)-1e-8){
              wakeField.update(pose);wakeTexture.needsUpdate=true;wakeAt=clockTime;
              uniforms.fishWakeReady.value=wakeField.stats().sources>0?1:0;
            }
          }
          refractionFraction=limitWaterTarget(refractionTarget,camera,.025);
          renderRefracted(()=>refractor.onBeforeRender(activeRenderer,scene,camera));
          uniforms.refractionMatrix.value.copy(refractor.material.uniforms.textureMatrix.value).multiply(inverseWaterWorld);
          uniforms.refractionViewProjection.value.multiplyMatrices(refractor.camera.projectionMatrix,refractor.camera.matrixWorldInverse);
          uniforms.inverseRefractionViewProjection.value.copy(uniforms.refractionViewProjection.value).invert();
          refractionCache.commit(key,clockTime);refractionPasses++;lastPasses++;
        }
      } finally {
        water.visible=true;scene.background=previousBackground;
        activeRenderer.setRenderTarget(previousTarget);activeRenderer.shadowMap.autoUpdate=previousShadowUpdate;activeRenderer.xr.enabled=previousXr;
      }
    }
    visibility.begin();
    // Main renderer has already completed the shadow pass. A theme/quality
    // switch replaces the target; never retain its disposed texture.
    const shadow=sun.shadow,map=shadow?.map;
    const mode=activeRenderer.shadowMap.type;
    const packedDepth=mode===THREE.PCFShadowMap||mode===THREE.PCFSoftShadowMap;
    const shadowAvailable=Boolean(activeRenderer.shadowMap.enabled&&packedDepth&&sun.castShadow&&map?.texture);
    uniforms.waterShadowReady.value=shadowAvailable?1:0;
    uniforms.waterShadowMap.value=shadowAvailable?map.texture:null;
    if(shadowAvailable){
      uniforms.waterShadowMatrix.value.copy(shadow.matrix);
      uniforms.waterShadowTexel.value.set(1/map.width,1/map.height);
      uniforms.waterShadowBias.value=shadow.bias;
      uniforms.waterShadowNormalBias.value=shadow.normalBias;
      uniforms.waterShadowRadius.value=Math.max(1,shadow.radius*.75);
    }
  };
  let inspectingKoi=false;
  function resize(width, height, isMobile, captureRatio) {
    const maxSide = isMobile ? 1024 : 2048, ratio = Math.min(devicePixelRatio, 1.5, maxSide / Math.max(width, height));
    const rp=captureRatio??(profile?pixelRatio(width,height,devicePixelRatio,profile):ratio);
    const [rw,rh]=targetSize(width,height,rp,profile?.reflection??1,profile?.waterMax??maxSide);
    // Spend texels on submerged fish only in the dedicated inspection view.
    const tx=profile?.refraction??1;
    const [tw,th]=targetSize(width,height,rp,inspectingKoi?1:tx,profile?.waterMax??maxSide);
    const changed=reflectionTarget.width!==rw||reflectionTarget.height!==rh||refractionTarget.width!==tw||refractionTarget.height!==th;
    if(reflectionTarget.width!==rw||reflectionTarget.height!==rh)reflectionTarget.setSize(rw,rh);
    if(refractionTarget.width!==tw||refractionTarget.height!==th)refractionTarget.setSize(tw,th);
    uniforms.reflectionTexel.value.set(1/rw,1/rh);if(changed)invalidate();
  }
  resize(innerWidth, innerHeight, mobile);
  return {
    water, resize, invalidate,
    inspectKoi(active){
      if(active===inspectingKoi)return;
      inspectingKoi=active;uniforms.inspect.value=active?1:0;resize(innerWidth,innerHeight,mobile);
    },
    setRefractionDetail(detail){renderRefracted=detail;invalidate();},
    setMirrorDetail(detail){renderMirror=detail;invalidate();},
    setFishSurfaceSource(source){fishSurfaceSource=source;uniforms.fishWakeReady.value=0;invalidate();},
    setQuality(next){profile=next;uniforms.reflectionTaps.value=next.reflectionTaps;resize(innerWidth,innerHeight,mobile);},
    dispose(){visibility.dispose();water.removeFromParent();reflector.dispose();refractor.dispose();material.dispose();geometry.dispose();rippleMap.dispose();wakeTexture.dispose();shade.tex.dispose();},
    async prepare(renderer,scene) {
      if(typeof renderer.compileAsync!=='function')return;
      const previousTarget=renderer.getRenderTarget();
      try {
        // Both water targets use the same HDR shader variants and shared lights.
        // Three.compileAsync visits all materials, so one HDR warmup covers both
        // passes, including fish and above-water objects on their separate layers.
        renderer.setRenderTarget(refractionTarget);await renderer.compileAsync(scene,refractor.camera);
      } finally {renderer.setRenderTarget(previousTarget);}
    },
    setSubmergedObjects(objects) {
      submergedObjects.forEach(({object,mask})=>{object.layers.mask=mask;});
      submergedObjects=[];
      objects.forEach(root=>root.traverse(object=>{
        submergedObjects.push({object,mask:object.layers.mask});object.layers.set(submergedLayer);
      }));
    },
    update(time) { clockTime=time;uniforms.time.value = reducedMotion ? 0 : time; },
    setTheme(night) {
      invalidate();
      uniforms.sunDirection.value.copy(sun.position).normalize();
      uniforms.sunColor.value.copy(sun.color).multiplyScalar(sun.intensity);
      uniforms.scatterColor.value.setRGB(...(night ? LAKE_OPTICS.scatterNight : LAKE_OPTICS.scatterDay));
      uniforms.illumination.value = night ? .32 : 1;
      uniforms.causticStrength.value = night ? 0 : .63;
    },
    stats: () => ({...visibility.stats(),reflectionFraction,refractionFraction,time: uniforms.time.value, reflectionSize: [reflectionTarget.width, reflectionTarget.height], refractionSize:[refractionTarget.width,refractionTarget.height], reflectionPasses,refractionPasses,lastPasses,depthTexture: Boolean(refractionTarget.depthTexture), waveLayers: 5, fishWake:wakeField.stats(),wakeTextureBytes:wakeField.data.byteLength, directShadow: Boolean(uniforms.waterShadowReady.value), absorption: [...LAKE_OPTICS.absorption] }),
  };
}

// The live pond is opaque and the camera stays above its wave envelope. The
// floor is submitted only to the refraction camera, not again behind the water.
// Offline/GLB builds keep ordinary layers and the full geometry.
export function createLakebed({detail=false, surfaces, refractionOnly=false, grid:providedGrid}={}) {
  const grid=providedGrid??createBedGrid(), {stones,rejected,clusterCount}=planBedStones(grid), patches=createStonePatches(stones);
  const material=new THREE.MeshStandardMaterial({name:'湖底·冲积泥沙',vertexColors:true,roughness:1,...(detail?(surfaces?.sediment??createSurface('sediment')):{}),normalScale:new THREE.Vector2(.60,.60)});
  const rockMaterial=new THREE.MeshStandardMaterial({name:'湖底·天然水磨石',vertexColors:true,roughness:.96,...(detail?(surfaces?.stone??createSurface('stone')):{}),normalScale:new THREE.Vector2(.52,.52)});
  function geometry(data){
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(data.position,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(data.uv,2));
    // Pack normalized colours; both PBR and glTF support them. Keep the exact
    // float positions because the fish clearance test uses those vertices.
    g.setAttribute('color',new THREE.Uint8BufferAttribute(Uint8Array.from(data.color,v=>Math.round(Math.max(0,Math.min(1,v))*255)),3,true));
    g.setIndex(new THREE.Uint16BufferAttribute(data.index,1));g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();return g;
  }
  const continuousBed=extendBedGrid(grid);
  const bed=new THREE.Mesh(geometry(continuousBed),material);bed.name='浅滩与沉积湖底';bed.receiveShadow=true;bed.castShadow=false;
  // A single small static contact map removes the floating-pebble look. It
  // modulates only indirect lighting, and can be carried into standard GLB.
  let occlusionBytes=0;
  if(detail){
    const ao=createBedOcclusion(stones),canvas=document.createElement('canvas');canvas.width=canvas.height=ao.size;
    const ctx=canvas.getContext('2d'),image=ctx.createImageData(ao.size,ao.size);
    for(let i=0;i<ao.data.length;i++){const v=ao.data[i];image.data.set([v,v,v,255],i*4);}ctx.putImageData(image,0,0);
    const texture=new THREE.CanvasTexture(canvas);texture.name='湖底·石体接触遮蔽';texture.colorSpace=THREE.NoColorSpace;texture.flipY=false;texture.channel=1;texture.anisotropy=4;
    const uv=new THREE.Uint16BufferAttribute(new Uint16Array(continuousBed.position.length/3*2),2,true);
    for(let i=0;i<uv.count;i++)uv.setXY(i,THREE.MathUtils.clamp((continuousBed.position[i*3]-ao.x0)/ao.width,0,1),THREE.MathUtils.clamp((continuousBed.position[i*3+2]-ao.z0)/ao.depth,0,1));
    bed.geometry.setAttribute('uv1',uv);material.aoMap=texture;material.aoMapIntensity=.9;occlusionBytes=ao.size*ao.size*4;
  }
  let triangles=continuousBed.index.length/3;
  for(const [key,data] of patches){const mesh=new THREE.Mesh(geometry(data),rockMaterial);mesh.name=`湖底·砂砾和卵石 ${key}`;mesh.receiveShadow=true;mesh.castShadow=false;bed.add(mesh);triangles+=data.index.length/3;}
  bed.userData.pondBed={stones:stones.length,patches:patches.size,rejected,clusterCount,triangles,refractionOnly,occlusionBytes};
  if(refractionOnly)bed.traverse(o=>o.layers.set(RENDER_LAYERS.pondFloor));
  return bed;
}
