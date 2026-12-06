import * as THREE from 'three';

import { MOON_DIRECTION, MOON_POSITION } from './scenic-composition.js';
import { shadowRegionCorners, shadowMapDimensions } from './shadow-fit-v25.js';
export { MOON_POSITION };
const moonDirection = MOON_DIRECTION.map(x=>x*62);

// Shared artistic exposure presets. These are relative scene units, not a lux survey.
export const LIGHTING = Object.freeze({
  sunset: Object.freeze({
    background: '#c7d2d5', fog: '#c7d2d5', fogNear: 110, fogFar: 650,
    skyColor: '#d7e5f2', groundColor: '#77765e', hemisphere: .25,
    keyColor: '#ffdaa9', keyIntensity: 3.15, keyPosition: Object.freeze([-47, 23, 21]),
    fillColor: '#c9dce8', fillIntensity: .08, fillPosition: Object.freeze([8, 6, -12]),
    environment: .48, exposure: 1.02, lampIntensity: 0, lanternEmission: .12,
  }),
  moonlight: Object.freeze({
    background: '#1e303b', fog: '#293e46', fogNear: 110, fogFar: 650,
    skyColor: '#bed6e6', groundColor: '#34443b', hemisphere: .18,
    keyColor: '#c2d9ed', keyIntensity: .38, keyPosition: Object.freeze(moonDirection),
    fillColor: '#8eafc2', fillIntensity: .065, fillPosition: Object.freeze([8, 6, -12]),
    environment: .68, exposure: 1.15, lampIntensity: 8, lanternEmission: 2.3,
  }),
});

export function lightingPreset(theme = 'sunset') {
  if (!LIGHTING[theme]) throw new Error(`Unknown lighting theme: ${theme}`);
  return LIGHTING[theme];
}

// Cover the pavilion, bridge and moon gate in both sun directions. The old
// symmetric frustum ended before the gate, so its contact shadows disappeared.
export function fitPavilionShadows(sun,extraShadowPoints=[]) {
  sun.updateMatrixWorld(true);sun.target.updateMatrixWorld(true);sun.shadow.updateMatrices(sun);
  const camera=sun.shadow.camera, bounds=new THREE.Box3();
  for(const corner of [...shadowRegionCorners(),...extraShadowPoints])bounds.expandByPoint(new THREE.Vector3(...corner).applyMatrix4(camera.matrixWorldInverse));
  Object.assign(camera,{left:bounds.min.x-.5,right:bounds.max.x+.5,bottom:bounds.min.y-.5,top:bounds.max.y+.5,near:Math.max(.1,-bounds.max.z-.5),far:-bounds.min.z+.5});
  camera.updateProjectionMatrix();sun.shadow.updateMatrices(sun);sun.shadow.needsUpdate=true;
}

// Keep softness expressed in world metres rather than a fixed texel count.
// The same sun should not turn into a different-sized light after a quality change.
export function tuneShadowSampling(sun) {
  const c=sun.shadow.camera;
  const metresPerTexel=Math.max((c.right-c.left)/sun.shadow.mapSize.x,(c.top-c.bottom)/sun.shadow.mapSize.y);
  sun.shadow.radius=THREE.MathUtils.clamp(.042/Math.max(.0001,metresPerTexel),.9,3.6);
  sun.shadow.normalBias=THREE.MathUtils.clamp(metresPerTexel*.30,.003,.014);
  // A depth bias expressed in metres, independent of day/night depth range.
  sun.shadow.bias=-.0012/Math.max(.1,c.far-c.near);
}

export function configureShadowResolution(sun,side,maxTextureSize){
  const {camera,mapSize}=sun.shadow;
  const [w,h]=shadowMapDimensions(side,camera.right-camera.left,camera.top-camera.bottom,maxTextureSize);
  if(mapSize.x!==w||mapSize.y!==h){sun.shadow.map?.dispose();sun.shadow.map=null;mapSize.set(w,h);sun.shadow.needsUpdate=true;}
  tuneShadowSampling(sun);
}

export function applyLighting(theme, { sun, fill, hemisphere, lamps = [], lanternMaterial, scene, renderer, extraShadowPoints=[] }) {
  const preset = lightingPreset(theme);
  sun.color.set(preset.keyColor); sun.intensity = preset.keyIntensity; sun.position.set(...preset.keyPosition);
  if(sun.castShadow) {fitPavilionShadows(sun,extraShadowPoints);tuneShadowSampling(sun);}
  fill.color.set(preset.fillColor); fill.intensity = preset.fillIntensity; fill.position.set(...preset.fillPosition);
  if (hemisphere) {
    hemisphere.color.set(preset.skyColor); hemisphere.groundColor.set(preset.groundColor); hemisphere.intensity = preset.hemisphere;
  }
  lamps.forEach(light => { light.intensity = preset.lampIntensity; });
  if (lanternMaterial) lanternMaterial.emissiveIntensity = preset.lanternEmission;
  if (scene) {
    if(scene.background?.isColor)scene.background.set(preset.background);
    // Keep the foreground clear at every permitted orbit distance. Localized
    // mountain mist is integrated by the landscape and sky, not scene.fog.
    if (!scene.fog?.isFog) scene.fog = new THREE.Fog(preset.fog,preset.fogNear,preset.fogFar);
    else { scene.fog.color.set(preset.fog); scene.fog.near=preset.fogNear; scene.fog.far=preset.fogFar; }
    scene.environmentIntensity = preset.environment;
  }
  if (renderer) renderer.toneMappingExposure = preset.exposure;
  return preset;
}
