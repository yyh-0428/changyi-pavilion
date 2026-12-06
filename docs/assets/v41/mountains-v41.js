import { overviewComposition, MOON_POSITION, MOON_DISTANCE, MOON_ANGULAR_RADIUS } from './scenic-composition.js';
import { makeDistantLandscape, forestSites, landscapeColors, makeForestGeometry, combineLandscapeAndForest, shorelineIndexCount, landscapeBatches, landscapeDetailWeights, landscapeGroundCover, compactLandscapeIndices } from './distant-landscape.js';
import { installLandscapeSurfaceV40 as installLandscapeDetail } from './landscape-surface-v40.js';
import {landscapeCell,packLandscapeColor,packTerrainMask,packForestMask} from './landscape-packing-v37.js';
import {makeForestAtlas} from './forest-atlas-v37.js';
import {bakeLandscapeReference} from './landscape-air-v39.js';
import {installLandscapeAirV41 as installLandscapeAir} from './landscape-air-v41.js';
import {refineTerrainRelief,reprojectForestSites} from './mountain-relief-v41.js';
import {createFlowTexture} from './valley-flow-v41.js';
import {makeGroundCanopy} from './ground-canopy-v39.js';
import {makeForestUnderstory,appendForestUnderstory} from './forest-understory-v39.js';
import {bakeUnderstoryContact} from './forest-contact-v40.js';
export function createDistantMountainsV41(THREE,RENDER_LAYERS,createForestDetail,theme='sunset') {
  const original=makeDistantLandscape(),data=refineTerrainRelief(original),geometry=new THREE.BufferGeometry();
  const flow=createFlowTexture(THREE,data);
  geometry.setAttribute('position',new THREE.BufferAttribute(data.position,3));
  geometry.setIndex(new THREE.BufferAttribute(data.index,1));geometry.computeVertexNormals();
  const colors={sunset:landscapeColors(data,geometry.attributes.normal.array,'sunset'),moonlight:landscapeColors(data,geometry.attributes.normal.array,'moonlight')};
  const understory=makeForestUnderstory(data);
  const forest=appendForestUnderstory(makeForestGeometry(data,reprojectForestSites(forestSites(original),data),{withSprigs:true}),understory),combined=combineLandscapeAndForest(data,colors,forest);
  const canopyContact=bakeUnderstoryContact(combined,data,understory);
  const detailWeights=landscapeDetailWeights(data,geometry.attributes.normal.array,combined),groundCover=landscapeGroundCover(data,geometry.attributes.normal.array,combined);
  bakeLandscapeReference(combined,forest.sprigs);
  const night={value:theme==='moonlight'?1:0};
  // Split only draw indices, not the height field or colours. The shared edge
  // has identical coordinates and radiance; near shore crosses the water plane.
  const split=shorelineIndexCount(),nearIndices=combined.index.slice(0,split),batches=landscapeBatches(combined,split,landscapeCell,true);
  const baseIndices=combined.index.slice(data.index.length,combined.terrainIndexCount);
  const atlases=[false,true].map(pine=>{const d=makeForestAtlas(pine),texture=new THREE.DataTexture(d.bytes,d.size,d.size,THREE.RGBAFormat,THREE.UnsignedByteType);texture.name=pine?'松针·叶簇覆盖图':'阔叶·叶簇覆盖图';texture.colorSpace=THREE.NoColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.generateMipmaps=true;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter;texture.needsUpdate=true;return texture;});
  const groundData=makeGroundCanopy(),groundTexture=new THREE.DataTexture(groundData.bytes,groundData.size,groundData.size,THREE.RGBAFormat,THREE.UnsignedByteType);
  groundTexture.name='远山·地被与林冠微起伏';groundTexture.colorSpace=THREE.NoColorSpace;groundTexture.wrapS=groundTexture.wrapT=THREE.RepeatWrapping;groundTexture.generateMipmaps=true;groundTexture.minFilter=THREE.LinearMipmapLinearFilter;groundTexture.magFilter=THREE.LinearFilter;groundTexture.needsUpdate=true;
  const ground={texture:groundTexture,night};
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
    const mesh=new THREE.Mesh(g,ids.some(id=>combined.forestDetail[id]>=.80)?foliageMaterial:material);mesh.name=name;mesh.layers.set(layer);group.add(mesh);parts.push({g,palettes});
  }
  const foliage=createForestDetail(forest.sprigs,theme);
  const foliageMaterials=new Set();foliage.group.traverse(o=>{if(o.isMesh)foliageMaterials.add(o.material);});
  for(const m of foliageMaterials)installLandscapeAir(m,night,true);
  group.add(foliage.group);
  geometry.dispose();group.userData.scenicLandscape=true;group.userData.treeCount=forest.sites.length;group.userData.spatialBatches=batches.length;group.userData.understorySites=forest.understorySites;group.userData.understoryTriangles=forest.understoryTriangles;
  let currentTheme=theme;
  return {mesh:group,update(camera,height,time=0){const changed=foliage.update(camera,height);flow.update(time);return changed;},dispose:flow.dispose,stats:()=>({...foliage.stats(),understory:group.userData.understorySites,understoryTriangles:group.userData.understoryTriangles,canopyContact,relief:data.reliefMetrics,weather:"terrain-constrained advected moisture"}),setTheme(value){if(value===currentTheme)return;currentTheme=value;night.value=value==='moonlight'?1:0;foliage.setTheme(value);for(const {g,palettes} of parts){g.attributes.color.array.set(palettes[value]);g.attributes.color.needsUpdate=true;}}};
}

