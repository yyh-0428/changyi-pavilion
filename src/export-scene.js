import {grassRibbons} from './grass-lod.js';
import {grassClumpGeometry} from './detail-geometry.js';
import {frozenKoi,pondSnapshot} from './koi-snapshot.js';
import {fullTwigGeometry} from './twig-lod.js';
import { landscapeAir } from './landscape-air-v39.js';
import * as THREE from 'three';
import { fullRoofGeometry } from './projection-detail.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { createWaterSnapshot } from './scene-context.js';
import { modelMetrics } from './model-optimization.js';
import { clothWave } from './cloth.js';
import { lightingPreset } from './lighting.js';
import {plantExportGeometry} from './plant-lod-v33.js';

function floatAttribute(source) {
  const values = new Float32Array(source.count * source.itemSize);
  for (let i = 0; i < source.count; i++) for (let j = 0; j < source.itemSize; j++) values[i * source.itemSize + j] = source[['getX', 'getY', 'getZ', 'getW'][j]](i);
  return new THREE.BufferAttribute(values, source.itemSize);
}

export function snapshotGeometry(source, time = 0, needsUV = true) {
  const geometry = new THREE.BufferGeometry();
  // Read via accessors: Float16 UV bit patterns are not glTF UNSIGNED_SHORT UVs.
  for (const name of ['position', 'normal', 'uv', 'uv1', 'color']) {
    if ((name === 'uv'||name === 'uv1') && !needsUV) continue;
    const attribute = source.attributes[name];
    if (attribute) geometry.setAttribute(name, name === 'color' ? attribute.clone() : floatAttribute(attribute));
  }
  if(source.attributes.normal?.array instanceof Int8Array)geometry.normalizeNormals();
  const uv = geometry.attributes.uv;
  if (uv && uv.array.every(value => value >= 0 && value <= 1)) {
    const packed = new THREE.Uint16BufferAttribute(new Uint16Array(uv.count * 2), 2, true);
    for (let i = 0; i < uv.count; i++) packed.setXY(i, uv.getX(i), uv.getY(i));
    geometry.setAttribute('uv', packed);
  }
  geometry.setIndex(source.index?.clone() ?? null);
  source.groups.forEach(group => geometry.addGroup(group.start, group.count, group.materialIndex));
  const phase = source.attributes.clothPhase;
  if (phase) {
    const { position, normal } = geometry.attributes, n = new THREE.Vector3();
    for (let i = 0; i < position.count; i++) {
      const wave = clothWave(position.getY(i),time,phase.getX(i));
      position.setZ(i, position.getZ(i) + wave.offset);
      n.fromBufferAttribute(normal, i); n.y -= n.z * wave.slope; n.normalize();
      normal.setXYZ(i, n.x, n.y, n.z);
    }
  }
  geometry.computeBoundingBox(); geometry.computeBoundingSphere();
  return geometry;
}

// Synchronous capture owns all mutable data before export yields to animation/UI.
// Apply reference air once to the snapshot's own colors. Each static terrain
// batch has local coordinates in world metres. Sprigs use their instance root.
export function bakeSnapshotAir(root,theme){
  root.updateMatrixWorld(true);
  const point=new THREE.Vector3(),matrix=new THREE.Matrix4(),baked=new Set();
  root.traverse(m=>{
    if(!m.isMesh)return;
    const color=m.isInstancedMesh?m.instanceColor:m.geometry.attributes.color;
    if(!color||baked.has(color))return;
    baked.add(color);
    for(let i=0;i<color.count;i++){
      if(m.isInstancedMesh){m.getMatrixAt(i,matrix);point.setFromMatrixPosition(matrix);}
      else point.fromBufferAttribute(m.geometry.attributes.position,i);
      point.applyMatrix4(m.matrixWorld);
      const [t,r,g,b]=landscapeAir(point.x,point.y,point.z,0,8,0,theme);
      color.setXYZ(i,color.getX(i)*t+r,color.getY(i)*t+g,color.getZ(i)*t+b);
    }
  });
}

export function captureScene(root, context = {}) {
  const { time = 0, theme = 'sunset', waterTime = time, camera, objects = [], modelObjects = [], normalMap, includeContext = true, exposure = lightingPreset(theme).exposure } = context;
  root.updateMatrixWorld(true);
  const scene = new THREE.Scene(); scene.name = '长衣亭·当前场景';
  const materialCache = new Map(), geometryCache = new Map();
  const grassVariants=new Map();
  function exportGrass(variant){
    if(!grassVariants.has(variant))grassVariants.set(variant,grassRibbons(grassClumpGeometry(true,variant)));
    return grassVariants.get(variant);
  }
  function copy(object) {
    if (!object.visible && !object.userData.meadow) return null;
    const target = object.clone(false);
    // The exported scene owns ordinary render layers; live pass masks are not content.
    target.layers.set(0);
    if(target.instanceColor?.normalized){
      const floats=floatAttribute(target.instanceColor);
      if(object.userData.instanceTintScale)for(let j=0;j<floats.array.length;j++)floats.array[j]*=object.userData.instanceTintScale;
      target.instanceColor=new THREE.InstancedBufferAttribute(floats.array,3);
    }
    if (object.userData.meadow) target.visible = true;
    if (object.isDirectionalLight || object.isSpotLight) {
      object.updateMatrixWorld(true); object.target.updateMatrixWorld(true);
      target.lookAt(object.target.getWorldPosition(new THREE.Vector3()));
      target.target = new THREE.Object3D(); target.target.position.set(0, 0, -1); target.add(target.target);
    }
    // clone() copies userData, transforms and instance buffers, but shares geometry/material.
    if (object.isMesh || object.isPoints) {
      const needsUV = Object.entries(object.material).some(([name,value]) => name!=='envMap' && value?.isTexture && !value.isCubeTexture);
      const sourceGeometry=object.userData.meadowDetail?exportGrass(object.userData.variant):fullRoofGeometry(object)??fullTwigGeometry(object)??plantExportGeometry(object);
      const key = `${sourceGeometry.uuid}:${needsUV}`;
      if (!geometryCache.has(key)) geometryCache.set(key, snapshotGeometry(sourceGeometry, time, needsUV));
      target.geometry = geometryCache.get(key);
      if (!materialCache.has(object.material)) {
        const material = object.material.clone();
        if(material.envMap?.isRenderTargetTexture)material.envMap=null;
        // Our roughness textures already pack G with white B. Materials with scalar metalness
        // can reuse that image in glTF, avoiding a duplicate image per material.
        // Leave the live material unchanged: it does not need another sampler.
        if (material.roughnessMap?.userData.gltfMetallicRoughness && !material.metalnessMap) material.metalnessMap = material.roughnessMap;
        materialCache.set(object.material, material);
      }
      target.material = materialCache.get(object.material);
    }
    for (const child of object.children) { const cloned = copy(child); if (cloned) target.add(cloned); }
    if (object!==root && target.isGroup && !target.children.length) return null;
    return target;
  }
  const model = copy(root); scene.add(model);
  const grass=model.userData.detailCounts?.grass;
  if(grass){
    grass.blades=(grass.arrival+grass.island)*21;
    grass.bladesPerClump=21;
    if(model.userData.detailCounts.westGarden)model.userData.detailCounts.westGarden.shore.bladesPerClump=21;
  }
  model.userData.geometryMetrics = modelMetrics(model);
  model.updateMatrixWorld(true);
  for(const object of modelObjects){object.updateMatrixWorld(true);const cloned=copy(object);if(cloned){if(cloned.userData.geometryMetrics)cloned.userData.geometryMetrics=modelMetrics(cloned);scene.add(cloned);}}
  if (includeContext) {
    const environment = new THREE.Group(); environment.name = '场景环境'; scene.add(environment);
    for (const object of objects) {
      // Hemisphere/ambient lighting, Sky shaders and render targets have no core glTF equivalent.
      if (object.isHemisphereLight || object.isAmbientLight || object.material?.isShaderMaterial) continue;
      const cloned = copy(object);
      if(cloned&&object.userData.scenicLandscape)bakeSnapshotAir(cloned,theme);
      if(cloned)environment.add(cloned);
    }
    if(context.fishState||root.userData.design?.type==='original-artistic-pavilion'){
      environment.add(frozenKoi(context.fishState??pondSnapshot(time)));
    }
    environment.add(createWaterSnapshot(waterTime, theme === 'moonlight', normalMap));
  }
  if (camera) {
    const view = camera.clone(); view.name = '当前视角'; view.clearViewOffset();
    view.userData.websiteViewOffset = camera.view ? { ...camera.view } : null;
    scene.add(view);
  }
  scene.userData = {
    generator: 'Changyi Pavilion 56', time, theme, units: 'metres', exposure,
    modelBounds: new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()).toArray(),
    detailCounts: structuredClone(root.userData.detailCounts),
    displayNotes: 'Choose the embedded camera. Water is a static PBR approximation. Procedural sky, fog, hemisphere/IBL lighting, ACES exposure and camera view offset depend on the viewer and are recorded as metadata, not baked into materials.',
    background: lightingPreset(theme).background,
    lighting: structuredClone(lightingPreset(theme)),
  };
  scene.updateMatrixWorld(true);
  return scene;
}

function compatibleMaterial(source, cache) {
  if (!cache.has(source)) {
    const material = source.clone(); material.color.setRGB(1, 1, 1); material.vertexColors = true;
    cache.set(source, material);
  }
  return cache.get(source);
}

// Expand in bounded chunks; core glTF COLOR_0 preserves colours in non-instancing viewers.
export async function expandInstances(scene, { yieldControl = () => Promise.resolve() } = {}) {
  const objects = [], materials = new Map();
  scene.traverse(object => { if (object.isInstancedMesh) objects.push(object); });
  const matrix = new THREE.Matrix4(), normalMatrix = new THREE.Matrix3(), p = new THREE.Vector3(), n = new THREE.Vector3(), tint = new THREE.Color();
  for (const object of objects) {
    const source = object.geometry, attrs = source.attributes, count = attrs.position.count;
    const indices = source.index?.array ?? Uint32Array.from({ length: count }, (_, i) => i);
    const batchSize = Math.max(1, Math.floor(60000 / count));
    const group = new THREE.Group(); group.name = object.name; group.userData = { ...object.userData, expandedInstances: object.count };
    group.position.copy(object.position); group.quaternion.copy(object.quaternion); group.scale.copy(object.scale); group.updateMatrix();
    for (let start = 0; start < object.count; start += batchSize) {
      const total = Math.min(batchSize, object.count - start), vertices = count * total;
      const positions = new Float32Array(vertices * 3), normals = new Float32Array(vertices * 3), colors = new Uint8Array(vertices * 3);
      const packedUV = attrs.uv?.normalized && attrs.uv.array instanceof Uint16Array;
      const uv = attrs.uv ? (packedUV ? new Uint16Array(vertices * 2) : new Float32Array(vertices * 2)) : null;
      const outputIndices = vertices <= 65535 ? new Uint16Array(indices.length * total) : new Uint32Array(indices.length * total);
      for (let instance = 0; instance < total; instance++) {
        object.getMatrixAt(start + instance, matrix); normalMatrix.getNormalMatrix(matrix);
        tint.setRGB(1, 1, 1); if (object.instanceColor) object.getColorAt(start + instance, tint); tint.multiply(object.material.color);
        for (let i = 0; i < count; i++) {
          const at = instance * count + i;
          p.fromBufferAttribute(attrs.position, i).applyMatrix4(matrix); p.toArray(positions, at * 3);
          n.fromBufferAttribute(attrs.normal, i).applyNormalMatrix(normalMatrix); n.toArray(normals, at * 3);
          colors[at * 3] = Math.round(THREE.MathUtils.clamp(tint.r * (attrs.color?.getX(i) ?? 1), 0, 1) * 255);
          colors[at * 3 + 1] = Math.round(THREE.MathUtils.clamp(tint.g * (attrs.color?.getY(i) ?? 1), 0, 1) * 255);
          colors[at * 3 + 2] = Math.round(THREE.MathUtils.clamp(tint.b * (attrs.color?.getZ(i) ?? 1), 0, 1) * 255);
          if (uv) {
            uv[at * 2] = packedUV ? attrs.uv.array[i * 2] : attrs.uv.getX(i);
            uv[at * 2 + 1] = packedUV ? attrs.uv.array[i * 2 + 1] : attrs.uv.getY(i);
          }
        }
        for (let i = 0; i < indices.length; i++) outputIndices[instance * indices.length + i] = indices[i] + instance * count;
      }
      const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3)); geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3, true)); if (uv) geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2, packedUV));
      geometry.setIndex(new THREE.BufferAttribute(outputIndices, 1));
      const mesh = new THREE.Mesh(geometry, compatibleMaterial(object.material, materials)); mesh.name = `${object.name}·${start}`;
      mesh.castShadow = object.castShadow; mesh.receiveShadow = object.receiveShadow; group.add(mesh);
      await yieldControl();
    }
    object.parent.add(group); object.removeFromParent();
  }
  scene.updateMatrixWorld(true); return scene;
}

export async function exportScene(snapshot, { profile = 'compact', yieldControl } = {}) {
  if (!['compact', 'compatible'].includes(profile)) throw new Error(`Unknown export profile: ${profile}`);
  if (profile === 'compatible') await expandInstances(snapshot, { yieldControl });
  // Only export carries explicit tangent frames; no extra live GPU buffers are needed.
  const prepared = new Set(), meshes = [], n = new THREE.Vector3(), t = new THREE.Vector3();
  snapshot.traverse(object => { if (object.isMesh && object.material.normalMap) meshes.push(object); });
  for (const object of meshes) {
    if (prepared.has(object.geometry)) continue;
    const geometry = object.geometry; prepared.add(geometry); geometry.computeTangents();
    const tangent = geometry.attributes.tangent, normal = geometry.attributes.normal;
    for (let i = 0; i < tangent.count; i++) {
      n.fromBufferAttribute(normal,i).normalize(); t.fromBufferAttribute(tangent,i);
      if (t.lengthSq() < 1e-12) {
        t.set(...(Math.abs(n.y) < .9 ? [0,1,0] : [1,0,0])); t.addScaledVector(n,-t.dot(n)).normalize();
      } else t.addScaledVector(n,-t.dot(n)).normalize();
      tangent.setXYZW(i,t.x,t.y,t.z,tangent.getW(i) < 0 ? -1 : 1);
    }
    await yieldControl?.();
  }
  if(profile==='compact'){
    // Only convert direction vectors in the cloned snapshot. Positions,
    // instance matrices and UVs stay untouched. GLTFExporter declares
    // KHR_mesh_quantization automatically for these two attribute types.
    const seen=new Set(), axis=new THREE.Vector3();
    snapshot.traverse(obj=>{
      const g=obj.geometry;
      if(!obj.isMesh||seen.has(g))return;
      seen.add(g);
      for(const name of ['normal','tangent']){
        const a=g.attributes[name];
        if(!a||a.count<64)continue;
        const out=new THREE.Int16BufferAttribute(new Int16Array(a.count*a.itemSize),a.itemSize,true);
        for(let i=0;i<a.count;i++){
          axis.fromBufferAttribute(a,i);
          if(axis.lengthSq()<1e-12)axis.set(0,1,0);
          axis.normalize();
          out.setXYZ(i,axis.x,axis.y,axis.z);
          if(a.itemSize===4)out.setW(i,a.getW(i)<0?-1:1);
        }
        g.setAttribute(name,out);
      }
    });
  }
  snapshot.userData.exportProfile = profile;
  snapshot.userData.exportMetrics = modelMetrics(snapshot);
  return new GLTFExporter().parseAsync(snapshot, { binary: true, onlyVisible: true, maxTextureSize: 1024 });
}
