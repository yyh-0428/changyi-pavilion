import {addGraniteRanges} from './granite-ranges.js';
import {crownShade} from './crown-shadow.js';
import * as THREE from 'three';
import { createLakebed } from './lake.js';
import { sceneLamp, applyLighting, lightingPreset } from './lighting.js';
import { surfaceWave, LAKE_OPTICS, pondGridCoordinate } from './water-optics.js';
import { overviewComposition, MOON_POSITION, MOON_DISTANCE, MOON_ANGULAR_RADIUS } from './scenic-composition.js';
import { makeDistantLandscape, forestSites, landscapeColors, makeForestGeometry, combineLandscapeAndForest, shorelineIndexCount, landscapeBatches, landscapeDetailWeights, landscapeGroundCover, compactLandscapeIndices } from './distant-landscape.js';
import { RENDER_LAYERS } from './render-pipeline.js';
import { installLandscapeSurfaceV40 as installLandscapeDetail } from './landscape-surface-v40.js';
import {landscapeCell,packLandscapeColor,packTerrainMask,packForestMask} from './landscape-packing-v37.js';
import {createForestDetail} from './forest-detail-runtime-v37.js';
import {makeForestAtlas} from './forest-atlas-v37.js';
import {installLandscapeAirV41 as installLandscapeAir} from './landscape-air-v41.js';
import {refineTerrainRelief,reprojectForestSites} from './mountain-relief-v41.js';
import {createFlowTexture} from './valley-flow-v41.js';
import {makeGroundCanopy} from './ground-canopy-v39.js';
import {makeForestUnderstory,appendForestUnderstory} from './forest-understory-v39.js';
import {bakeUnderstoryContact} from './forest-contact-v40.js';

export function createDistantMountains(theme='sunset') {
  const original=makeDistantLandscape(),data=refineTerrainRelief(original),geometry=new THREE.BufferGeometry();
  const flow=createFlowTexture(THREE,data);
  geometry.setAttribute('position',new THREE.BufferAttribute(data.position,3));
  geometry.setIndex(new THREE.BufferAttribute(data.index,1));geometry.computeVertexNormals();
  const colors={sunset:landscapeColors(data,geometry.attributes.normal.array,'sunset'),moonlight:landscapeColors(data,geometry.attributes.normal.array,'moonlight')};
  const understory=makeForestUnderstory(data);
  const forest=appendForestUnderstory(makeForestGeometry(data,reprojectForestSites(forestSites(original),data),{withSprigs:true}),understory),combined=combineLandscapeAndForest(data,colors,forest);
  const canopyContact=bakeUnderstoryContact(combined,data,understory);
  const detailWeights=landscapeDetailWeights(data,geometry.attributes.normal.array,combined),groundCover=landscapeGroundCover(data,geometry.attributes.normal.array,combined);
  // Store direct surface radiance. The static exporter owns the reference-eye bake.
  const night={value:theme==='moonlight'?1:0};
  // Split only draw indices, not the height field or colours. The shared edge
  // has identical coordinates and radiance; near shore crosses the water plane.
  const split=shorelineIndexCount(),nearIndices=combined.index.slice(0,split),batches=landscapeBatches(combined,split,landscapeCell,true);
  const baseIndices=combined.index.slice(data.index.length,combined.terrainIndexCount);
  const atlases=[false,true].map(pine=>{const d=makeForestAtlas(pine),texture=new THREE.DataTexture(d.bytes,d.size,d.size,THREE.RGBAFormat,THREE.UnsignedByteType);texture.name=pine?'松针·叶簇覆盖图':'阔叶·叶簇覆盖图';texture.colorSpace=THREE.NoColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.generateMipmaps=true;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter;texture.needsUpdate=true;return texture;});
  const groundData=makeGroundCanopy(),groundTexture=new THREE.DataTexture(groundData.bytes,groundData.size,groundData.size,THREE.RGBAFormat,THREE.UnsignedByteType);
  groundTexture.name='远山·地被与林冠微起伏';groundTexture.colorSpace=THREE.NoColorSpace;groundTexture.wrapS=groundTexture.wrapT=THREE.RepeatWrapping;groundTexture.generateMipmaps=true;groundTexture.minFilter=THREE.LinearMipmapLinearFilter;groundTexture.magFilter=THREE.LinearFilter;groundTexture.needsUpdate=true;
  const ground={texture:groundTexture,night,shade:crownShade(data,forest.sites)};
  const material=installLandscapeAir(installLandscapeDetail(new THREE.MeshBasicMaterial({vertexColors:true,fog:false}),null,ground),night);
  const foliageMaterial=installLandscapeAir(installLandscapeDetail(new THREE.MeshBasicMaterial({vertexColors:true,fog:false,alphaTest:.5}),atlases,ground),night);
  const group=new THREE.Group();group.name='湖岸与远山·连续实体地形';
  const parts=[];
  for(const [name,indices,layer] of [['湖岸·连续湿土与低丘',nearIndices,RENDER_LAYERS.shared],['山体·封闭水下基底',baseIndices,RENDER_LAYERS.belowWater],...batches.map(({key,index})=>[`远山·空间块 ${key}`,index,RENDER_LAYERS.aboveWater])]){
    // Compact each part so the GLB and refraction pass do not duplicate forest vertices.
    const {ids,index}=compactLandscapeIndices(indices);
    const subset=source=>{const out=new Float32Array(ids.length*3);ids.forEach((id,i)=>out.set(source.subarray(id*3,id*3+3),i*3));return out;};
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(subset(combined.position),3));g.setIndex(new THREE.BufferAttribute(index,1));
    let palettes={sunset:packLandscapeColor(subset(combined.colors.sunset)),moonlight:packLandscapeColor(subset(combined.colors.moonlight))};
    // Both themes must share the same GPU attribute type.
    if(palettes.sunset.constructor!==palettes.moonlight.constructor)palettes={sunset:subset(combined.colors.sunset),moonlight:subset(combined.colors.moonlight)};
    g.setAttribute('color',new THREE.BufferAttribute(palettes[theme].slice(),3,palettes[theme] instanceof Uint16Array));
    g.setAttribute('terrainDetail',new THREE.BufferAttribute(packTerrainMask(Float32Array.from(ids,id=>detailWeights[id])),1,true));
    g.setAttribute('forestDetail',new THREE.BufferAttribute(packForestMask(Float32Array.from(ids,id=>combined.forestDetail[id])),1,true));
    g.setAttribute('groundCover',new THREE.BufferAttribute(Uint8Array.from(ids,id=>Math.round(groundCover[id]*255)),1,true));g.computeBoundingBox();g.computeBoundingSphere();
    const mesh=new THREE.Mesh(g,ids.some(id=>combined.forestDetail[id]>.03)?foliageMaterial:material);mesh.name=name;mesh.layers.set(layer);group.add(mesh);parts.push({g,palettes});
  }
  const foliage=createForestDetail(forest.sprigs,theme);
  const foliageMaterials=new Set();foliage.group.traverse(o=>{if(o.isMesh)foliageMaterials.add(o.material);});
  for(const m of foliageMaterials)installLandscapeAir(m,night);
  group.add(foliage.group);const releaseRidges=addGraniteRanges(group,night);
  geometry.dispose();group.userData.scenicLandscape=true;group.userData.treeCount=forest.sites.length;group.userData.spatialBatches=batches.length;group.userData.understorySites=forest.understorySites;group.userData.understoryTriangles=forest.understoryTriangles;
  let currentTheme=theme;
  return {mesh:group,twigs:foliage.group,update(camera,height,time=0){const changed=foliage.update(camera,height);flow.update(time);return changed;},dispose(){releaseRidges();flow.dispose();ground.shade.dispose();groundTexture.dispose();atlases.forEach(t=>t.dispose());},stats:()=>({...foliage.stats(),understory:group.userData.understorySites,understoryTriangles:group.userData.understoryTriangles,canopyContact,relief:data.reliefMetrics,weather:"terrain-constrained advected moisture"}),setTheme(value){if(value===currentTheme)return;currentTheme=value;night.value=value==='moonlight'?1:0;foliage.setTheme(value);for(const {g,palettes} of parts){g.attributes.color.array.set(palettes[value]);g.attributes.color.needsUpdate=true;}}};
}

// The realtime sky owns the moon in normal rendering. This compact geometry
// is only used for a sky-bake failure or a static glTF snapshot.
export function createMoonSnapshot(){
  const radius=MOON_DISTANCE*MOON_ANGULAR_RADIUS;
  const vertices=[0,0,0],indices=[],colors=[];const segments=64,rings=16;
  const smooth=(a,b,v)=>THREE.MathUtils.smoothstep(v,a,b);
  const color=(x,y)=>{
    const r=Math.hypot(x,y),sea1=1-smooth(.28,.52,Math.hypot(x+.32,(y-.20)*1.4)),sea2=1-smooth(.20,.38,Math.hypot((x-.24)*1.1,y-.35)),sea3=1-smooth(.14,.31,Math.hypot((x-.14)*.8,(y+.27)*1.3));
    const texture=.035*Math.sin(x*47+y*19)*Math.cos(y*37-x*21)+.025*Math.sin(x*17-y*11);
    const v=THREE.MathUtils.clamp((.88-.22*Math.max(sea1,sea2,sea3)+texture)*(.83+.17*Math.sqrt(Math.max(0,1-r*r))),0,1);
    colors.push(v*.94,v*.97,v);
  };color(0,0);
  for(let j=1;j<=rings;j++)for(let i=0;i<segments;i++){
    const a=i/segments*Math.PI*2,x=Math.cos(a)*j/rings,y=Math.sin(a)*j/rings;
    vertices.push(x*radius,y*radius,0);color(x,y);
    const q=1+(j-1)*segments+i,n=1+(j-1)*segments+(i+1)%segments;
    if(j===1)indices.push(0,q,n);else indices.push(q-segments,q,n,q-segments,n,n-segments);
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geometry.setIndex(indices);geometry.computeVertexNormals();
  const moon=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({vertexColors:true,fog:false}));moon.name='明月·静态天象近似';moon.position.set(...MOON_POSITION);moon.lookAt(0,0,0);return moon;
}

export function createWaterSnapshot(time = 0, night = false, normalMap) {
  const geometry = new THREE.PlaneGeometry(240, 240, 192, 192); geometry.rotateX(-Math.PI / 2);
  const { position, normal, uv } = geometry.attributes;
  const n = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    const x = pondGridCoordinate(position.getX(i)/120), z = pondGridCoordinate(position.getZ(i)/120,8);
    const wave=surfaceWave(x,z,time);
    position.setXYZ(i,x,wave.height,z);
    n.set(-wave.dx,1,-wave.dz).normalize();
    normal.setXYZ(i, n.x, n.y, n.z);
    uv.setXY(i, x * .16 + time * .008, z * .16 + time * .003);
  }
  const material = new THREE.MeshPhysicalMaterial({ name: '清波·静态水面近似', transparent:true,depthWrite:false,opacity:night?.50:.34, color: night ? '#254744' : '#54827b', roughness: .18, metalness: 0, ior: LAKE_OPTICS.ior, normalMap: normalMap ?? null, normalScale: new THREE.Vector2(.115, .115) });
  const water = new THREE.Mesh(geometry, material); water.name = '清波·导出快照';
  water.userData.approximation = 'Static PBR surface; realtime reflection, refraction and depth absorption require the website renderer.';
  return water;
}

// The command-line export starts at the same overview and evening lighting as the website.
export function createExportContext(model, { time = 0, theme = 'sunset', normalMap, pondGrid } = {}) {
  const preset = lightingPreset(theme);
  const camera = new THREE.PerspectiveCamera(39, 16 / 9, .1, 800);
  const view=overviewComposition(theme);camera.position.set(...view.position); camera.lookAt(...view.target);
  const sun = new THREE.DirectionalLight(); sun.name = '主光';
  const fill = new THREE.DirectionalLight(); fill.name = '补光';
  const lamps = model.lightPositions.map((position, i) => {
    const light = sceneLamp(position,model.islandLight);
    light.name = `灯光·${i + 1}`; return light;
  });
  applyLighting(theme, { sun, fill, lamps, silkLamp:model.silkLamp, lanternMaterial: model.lanternMaterial });
  const hallLamp=model.outerRoot?.getObjectByName('疏影廊·纱灯');
  if(hallLamp)hallLamp.material.emissiveIntensity=theme==='moonlight'?3.45:1.72;
  return { camera, modelObjects:[model.boatRoot,model.outerRoot].filter(Boolean), objects: [model.terrain, createDistantMountains(theme).mesh, ...(theme==='moonlight'?[createMoonSnapshot()]:[]), createLakebed({detail:true,surfaces:model.pondSurfaces,grid:pondGrid}), sun, fill, ...lamps].filter(Boolean), time, waterTime: time, theme, normalMap, exposure: preset.exposure };
}
