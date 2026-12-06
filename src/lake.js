import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { Refractor } from 'three/addons/objects/Refractor.js';
import { createBedGrid, planBedStones, createStonePatches, createBedOcclusion } from './pond-bed.js';
import { extendBedGrid } from './bed-continuation-v32.js';
import { RENDER_LAYERS } from './render-pipeline.js';
import { optionalAsset } from './material-assets.js';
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
    reflectionCoord = reflectionMatrix * worldPosition;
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
  uniform sampler2D normalMap1;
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
    vec3 n0 = texture2D(normalMap0, p * 0.19 + vec2(time * 0.008, time * 0.003)).xyz * 2.0 - 1.0;
    vec2 slopes = slopeFromMap(n0) * 0.105;
    // Skip a texture fetch only when its original contribution is exactly zero.
    if(mediumFade>0.0){
      mat2 rotation=mat2(0.8,-0.6,0.6,0.8);
      vec3 n1=textureGrad(normalMap1,rotation*p*.53+vec2(-time*.006,time*.004),rotation*px*.53,rotation*pz*.53).xyz*2.0-1.0;
      slopes+=mat2(.8,.6,-.6,.8)*slopeFromMap(n1)*.075*mediumFade;
    }
    if(detailFade>0.0){
      vec3 micro=textureGrad(normalMap0,p*1.91+vec2(time*.013,-time*.008),px*1.91,pz*1.91).xyz*2.0-1.0;
      slopes+=slopeFromMap(micro)*.025*detailFade;
    }
    // A single filtered sample of the local CPU wake field, independent of fish count.
    vec2 wakeUV=p/(2.0*fishWakeHalf)+0.5;
    if(fishWakeReady>0.5 && footprint<0.6 && all(greaterThan(wakeUV,vec2(0.0))) && all(lessThan(wakeUV,vec2(1.0)))){
      vec2 wake=(textureLod(fishWakeMap,wakeUV,0.0).rg*255.0-128.0)*(fishWakeSlope/127.0);
      float rim=smoothstep(0.0,0.04,min(min(wakeUV.x,wakeUV.y),min(1.0-wakeUV.x,1.0-wakeUV.y)));
      slopes+=wake*rim*(1.0-smoothstep(0.12,0.6,footprint));
    }
    vec3 normal = normalize(largeNormal + vec3(slopes.x, 0.0, slopes.y));
    float ndv = max(0.001, dot(normal, toEye));
    vec2 refractUV = clamp(refractionCoord.xy / refractionCoord.w, 0.002, 0.998);
    vec3 bed;
    bool hasBed = floorPosition(refractUV, bed);
    float verticalDepth = hasBed ? max(0.0, worldSurface.y - bed.y) : 45.0;
    vec2 screenSlope = (viewMatrix * vec4(normal - vec3(0.0,1.0,0.0), 0.0)).xy;
    // Distortion is perspective-scaled and vanishes at the exact waterline;
    // reject foreground silhouettes and discontinuities in the depth buffer.
    float viewDistance = max(1.0, distance(cameraPosition, worldSurface));
    vec2 distortion = screenSlope * (0.045 + 0.10 / viewDistance);
    // Screen-space refraction with a physical direction. Estimate the hit on
    // the local depth plane, then reject depth discontinuities (fish silhouettes,
    // bridge legs and banks). A bounded footprint avoids off-screen smearing.
    vec2 distortedUV=refractUV;
    float refractionConfidence=0.0;
    vec3 transmittedRay=refract(-toEye,normal,1.0/waterIor);
    float verticalCos=max(0.12,-transmittedRay.y);
    if(hasBed && transmittedRay.y < -0.12){
      vec3 hit=worldSurface+transmittedRay*min(12.0,verticalDepth/verticalCos);
      vec2 projected=projectUnderwater(hit,refractUV);
      vec2 offset=projected-refractUV;
      offset*=min(1.0,0.065/max(0.0001,length(offset)));
      vec2 candidate=refractUV+offset*edgeRoom(refractUV)*smoothstep(0.0,0.12,verticalDepth);
      vec3 distortedBed;
      if(all(greaterThan(candidate,vec2(0.002)))&&all(lessThan(candidate,vec2(0.998)))){
        bool validDistorted=floorPosition(candidate,distortedBed);
        if(validDistorted){
          float tolerance=max(0.14,verticalDepth*0.23);
          refractionConfidence=1.0-smoothstep(tolerance*.38,tolerance,abs(distortedBed.y-bed.y));
          distortedUV=candidate;
          bed=mix(bed,distortedBed,refractionConfidence);
          verticalDepth=max(0.0,worldSurface.y-bed.y);
        }
      }
    }
    float travel=hasBed?clamp(verticalDepth/verticalCos,0.0,45.0):45.0;
    float directVisibility=pondSunVisibility(worldSurface);
    vec3 transmission = exp(-absorption * travel);
    vec3 bottomLight=vec3(0.0);
    if(hasBed){
      // Smoothly blend radiance only in the confidence transition. A hard
      // accept/reject switch creates a visible line across sloping bottoms.
      if(refractionConfidence<=0.001)bottomLight=textureLod(refractionMap,refractUV,0.0).rgb;
      else if(refractionConfidence>=0.999)bottomLight=textureLod(refractionMap,distortedUV,0.0).rgb;
      else bottomLight=mix(textureLod(refractionMap,refractUV,0.0).rgb,textureLod(refractionMap,distortedUV,0.0).rgb,refractionConfidence);
    }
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
    vec3 body = bottomLight * transmission + scatterColor * (1.0 - transmission) * illumination * mix(0.72,1.0,directVisibility);
    float fresnel = dielectricFresnel(ndv);
    vec2 reflectUV = clamp(reflectionCoord.xy / reflectionCoord.w, 0.002, 0.998);
    reflectUV = clamp(reflectUV + vec2(-distortion.x, distortion.y)*edgeRoom(reflectUV), 0.002, 0.998);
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
    vec3 radiance = mix(body, reflected, fresnel);

    // Dielectric GGX with Smith masking, using V·H rather than view Fresnel
    // for direct specular. Derivatives widen unresolved glints at distance.
    vec3 halfDirection = normalize(sunDirection + toEye);
    float ndh = max(dot(normal, halfDirection), 0.0);
    float ndl = max(dot(normal, sunDirection), 0.0);
    float vdh = max(dot(toEye, halfDirection), 0.0);
    float alpha = clamp(0.065 + 0.38*length(fwidth(normal)), 0.065, 0.22);
    float a2 = alpha*alpha;
    float denom = ndh*ndh*(a2-1.0)+1.0;
    float distribution = a2/(PI*denom*denom);
    float gv = 2.0*ndv/(ndv+sqrt(a2+(1.0-a2)*ndv*ndv));
    float gl = 2.0*ndl/(ndl+sqrt(a2+(1.0-a2)*ndl*ndl));
    float specular = distribution*gv*gl*dielectricFresnel(vdh)/(4.0*ndv);
    radiance += sunColor * min(specular,3.0)*0.32*directVisibility;
    // No screen-depth fog tint: the reflection target already integrates
    // the world-space valley medium on its own reflected optical path.
    // Keep the near water transmission and Fresnel balance unchanged.
    gl_FragColor = vec4(radiance, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export async function createLake({ renderer, mobile, reducedMotion, sun }) {
  const loader = new THREE.TextureLoader();
  const normalMaps = await Promise.all(['textures/water-normal-1.jpg', 'textures/water-normal-2.jpg'].map(path => optionalAsset(
    () => loader.loadAsync(`${import.meta.env?.BASE_URL??'/'}${path}`),
    () => { const texture = new THREE.DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1); texture.needsUpdate = true; return texture; },
  )));
  normalMaps.forEach(texture => { texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.anisotropy = Math.min(4,renderer.capabilities.getMaxAnisotropy()); });
  const geometry = new THREE.PlaneGeometry(240, 240, 192, 192);
  const grid=geometry.attributes.position;
  for(let i=0;i<grid.count;i++)grid.setXY(i,pondGridCoordinate(grid.getX(i)/120),pondGridCoordinate(grid.getY(i)/120,-8));
  geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const reflector = new Reflector(geometry, { textureWidth: 1, textureHeight: 1, multisample: 0, clipBias: 0 });
  const refractor = new Refractor(geometry, { textureWidth: 1, textureHeight: 1, multisample: 0, clipBias: 0 });
  reflector.matrixAutoUpdate = refractor.matrixAutoUpdate = false;
  const reflectionTarget = reflector.getRenderTarget(), refractionTarget = refractor.getRenderTarget();
  refractionTarget.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType);
  const wakeField=createWakeField();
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
    fishWakeMap:{value:wakeTexture},
    reflectionMap: { value: reflectionTarget.texture }, refractionMap: { value: refractionTarget.texture },
    depthMap: { value: refractionTarget.depthTexture }, normalMap0: { value: normalMaps[0] }, normalMap1: { value: normalMaps[1] },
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
  const reflectionSourceCamera = new THREE.PerspectiveCamera();
  const inverseWaterWorld = new THREE.Matrix4();
  const cameraKey = new Float64Array(32);
  const reflectionCache=createPassCache(),refractionCache=createPassCache();
  let profile=null,clockTime=0,reflectionPasses=0,refractionPasses=0,lastPasses=0;
  let fishSurfaceSource=null,wakeAt=-Infinity;
  const invalidate=()=>{reflectionCache.invalidate();refractionCache.invalidate();wakeAt=-Infinity;};
  water.onBeforeRender = (activeRenderer, scene, camera) => {
    cameraKey.set(camera.matrixWorld.elements,0);cameraKey.set(camera.projectionMatrix.elements,16);
    const key=cameraKey;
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
          reflectionSourceCamera.projectionMatrix.elements[8]*=-1;
          reflectionSourceCamera.projectionMatrixInverse.copy(reflectionSourceCamera.projectionMatrix).invert();
          reflector.onBeforeRender(activeRenderer,scene,reflectionSourceCamera);
          uniforms.reflectionMatrix.value.copy(reflector.material.uniforms.textureMatrix.value).multiply(inverseWaterWorld);
          reflectionCache.commit(key,clockTime);reflectionPasses++;lastPasses++;
        }
        if(refractDue){
          refractor.matrixWorld.copy(water.matrixWorld);
          scene.background=null;
          if(fishSurfaceSource){
            const pose=fishSurfaceSource(camera);
            if(!reducedMotion&&pose&&clockTime-wakeAt>=1/(profile?.wakeHz??20)-1e-8){
              wakeField.update(pose);wakeTexture.needsUpdate=true;wakeAt=clockTime;
              uniforms.fishWakeReady.value=wakeField.stats().sources>0?1:0;
            }
          }
          refractor.onBeforeRender(activeRenderer,scene,camera);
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
    // Main renderer has already completed the shadow pass. A theme/quality
    // switch replaces the target; never retain its disposed texture.
    const shadow=sun.shadow,map=shadow?.map;
    const shadowAvailable=Boolean(activeRenderer.shadowMap.enabled&&activeRenderer.shadowMap.type===THREE.PCFShadowMap&&sun.castShadow&&map?.texture);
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
  function resize(width, height, isMobile) {
    const maxSide = isMobile ? 1024 : 2048, ratio = Math.min(devicePixelRatio, 1.5, maxSide / Math.max(width, height));
    const rp=profile?pixelRatio(width,height,devicePixelRatio,profile):ratio;
    const [rw,rh]=targetSize(width,height,rp,profile?.reflection??1,profile?.waterMax??maxSide);
    const [tw,th]=targetSize(width,height,rp,profile?.refraction??1,profile?.waterMax??maxSide);
    const changed=reflectionTarget.width!==rw||reflectionTarget.height!==rh||refractionTarget.width!==tw||refractionTarget.height!==th;
    if(reflectionTarget.width!==rw||reflectionTarget.height!==rh)reflectionTarget.setSize(rw,rh);
    if(refractionTarget.width!==tw||refractionTarget.height!==th)refractionTarget.setSize(tw,th);
    uniforms.reflectionTexel.value.set(1/rw,1/rh);if(changed)invalidate();
  }
  resize(innerWidth, innerHeight, mobile);
  return {
    water, resize, invalidate,
    setFishSurfaceSource(source){fishSurfaceSource=source;uniforms.fishWakeReady.value=0;invalidate();},
    setQuality(next){profile=next;uniforms.reflectionTaps.value=next.reflectionTaps;resize(innerWidth,innerHeight,mobile);},
    dispose(){water.removeFromParent();reflector.dispose();refractor.dispose();material.dispose();geometry.dispose();normalMaps.forEach(texture=>texture.dispose());wakeTexture.dispose();},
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
      uniforms.causticStrength.value = night ? 0 : .42;
    },
    stats: () => ({ time: uniforms.time.value, reflectionSize: [reflectionTarget.width, reflectionTarget.height], refractionSize:[refractionTarget.width,refractionTarget.height], reflectionPasses,refractionPasses,lastPasses,depthTexture: Boolean(refractionTarget.depthTexture), waveLayers: 5, fishWake:wakeField.stats(),wakeTextureBytes:wakeField.data.byteLength, directShadow: Boolean(uniforms.waterShadowReady.value), absorption: [...LAKE_OPTICS.absorption] }),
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
