import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// Preserve indexed vertices, material boundaries, culling regions and animated pivots.
export function batchModel(root) {
  root.updateMatrixWorld(true);
  const batches = new Map(), sources = [], sourceGeometries = new Set();
  const inverse = new THREE.Matrix4();
  root.traverse(object => {
    if (!object.isMesh || object.isInstancedMesh || object.userData.deforming) return;
    let parent = object.parent;
    while (parent.parent && parent.parent !== root && !parent.userData.dynamic && !parent.userData.batchRegion) parent = parent.parent;
    const key = `${parent.uuid}:${object.material.uuid}:${object.castShadow}:${object.receiveShadow}`;
    if (!batches.has(key)) batches.set(key, { parent, material: object.material, geometries: [], castShadow: object.castShadow, receiveShadow: object.receiveShadow });
    let geometry = object.geometry.clone();
    for (const name of Object.keys(geometry.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(name)) geometry.deleteAttribute(name);
    if (object.material.vertexColors && !geometry.attributes.color) geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count * 3).fill(1), 3));
    if (!object.material.vertexColors) geometry.deleteAttribute('color');
    if (!geometry.attributes.uv) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geometry.attributes.position.count * 2), 2));
    if (!geometry.index) {
      const indexed = mergeVertices(geometry, 1e-5); geometry.dispose(); geometry = indexed;
    }
    inverse.copy(parent.matrixWorld).invert();
    geometry.applyMatrix4(inverse.multiply(object.matrixWorld));
    batches.get(key).geometries.push(geometry);
    sources.push(object); sourceGeometries.add(object.geometry);
  });
  for (const object of sources) object.removeFromParent();
  for (const geometry of sourceGeometries) geometry.dispose();
  for (const { parent, material, geometries, castShadow, receiveShadow } of batches.values()) {
    const merged = mergeGeometries(geometries);
    if (!merged) throw new Error(`Cannot batch ${parent.name}: incompatible geometry attributes`);
    const batch = new THREE.Mesh(merged, material);
    batch.name = `${parent.name || '木构'}·${material.name || material.type}`;
    batch.castShadow = castShadow; batch.receiveShadow = receiveShadow;
    merged.computeBoundingBox(); merged.computeBoundingSphere(); parent.add(batch);
    for (const geometry of geometries) geometry.dispose();
  }
  root.traverse(object => {
    if (object.isInstancedMesh) {
      object.computeBoundingBox(); object.computeBoundingSphere();
      if (object.userData.deformingGeometry) {
        object.boundingBox.expandByScalar(.08); object.boundingSphere.radius += .08;
      }
    }
    object.updateMatrix();
    if (!object.userData.dynamic) object.matrixAutoUpdate = false;
  });
  const packed = new Set(), requirements = new Map();
  root.traverse(object => {
    if (!object.isMesh) return;
    const uses = requirements.get(object.geometry) ?? { uv: false, color: false };
    uses.uv ||= Object.entries(object.material).some(([name,value]) => name !== 'envMap' && value?.isTexture);
    uses.color ||= object.material.vertexColors;
    requirements.set(object.geometry,uses);
  });
  root.traverse(object => {
    if (!object.isMesh || packed.has(object.geometry)) return;
    packed.add(object.geometry);
    const geometry = object.geometry, uses = requirements.get(geometry);
    if (!uses.uv) geometry.deleteAttribute('uv');
    if (!uses.color) geometry.deleteAttribute('color');
    const { normal, uv, color } = geometry.attributes;
    if (normal) {
      // For matte wood, garden stone and foliage an 8-bit signed normal has at most
      // 0.4 degree of angular error. Keep fine specular edges at 16 bits.
      const matte=['桃树·一年生枝','wood','darkWood','tile','tileLight','bark','stone','stoneDark','bankRock','tileDark','月洞门·手作青砖','园趣·花瓣与细叶','山石·青灰石灰岩','园趣·细叶脉络'].includes(object.material.name);
      const attribute = matte ? new THREE.Int8BufferAttribute(new Int8Array(normal.count*3),3,true)
        : new THREE.Int16BufferAttribute(new Int16Array(normal.count * 3), 3, true);
      attribute.setUsage(normal.usage);
      for (let i = 0; i < normal.count; i++) attribute.setXYZ(i, normal.getX(i), normal.getY(i), normal.getZ(i));
      geometry.setAttribute('normal', attribute);
    }
    if (uv) {
      const unitRange = uv.array.every(value => value >= 0 && value <= 1);
      const attribute = unitRange ? new THREE.Uint16BufferAttribute(new Uint16Array(uv.count * 2),2,true) : new THREE.Float16BufferAttribute(new Uint16Array(uv.count * 2), 2);
      for (let i = 0; i < uv.count; i++) attribute.setXY(i, uv.getX(i), uv.getY(i));
      geometry.setAttribute('uv', attribute);
    }
    if (color && !(color.array instanceof Uint8Array) && color.array.every(value => value >= 0 && value <= 1)) {
      const attribute = new THREE.Uint8BufferAttribute(new Uint8Array(color.count * 3),3,true);
      for (let i = 0; i < color.count; i++) attribute.setXYZ(i,color.getX(i),color.getY(i),color.getZ(i));
      geometry.setAttribute('color',attribute);
    }
  });
}

export function modelMetrics(root) {
  const geometries = new Set(), materials = new Set(), textures = new Set();
  let meshes = 0, instances = 0, triangles = 0, geometryBytes = 0;
  root.traverse(object => {
    if (!object.isMesh) return;
    meshes++;
    const geometry = object.geometry, count = object.isInstancedMesh ? object.count : 1;
    triangles += (geometry.index?.count ?? geometry.attributes.position.count) / 3 * count;
    if (object.isInstancedMesh) {
      instances += count; geometryBytes += object.instanceMatrix.array.byteLength + (object.instanceColor?.array.byteLength ?? 0);
    }
    if (!geometries.has(geometry)) {
      geometries.add(geometry);
      for (const attribute of Object.values(geometry.attributes)) geometryBytes += attribute.array.byteLength;
      geometryBytes += geometry.index?.array.byteLength ?? 0;
    }
    materials.add(object.material);
    for (const value of Object.values(object.material)) if (value?.isTexture) textures.add(value);
  });
  // Uncompressed RGBA8 model textures only; render targets, environment and water
  // are accounted separately by the renderer. Include every generated mip level.
  let textureBytes = 0, textureBytesWithMipmaps = 0;
  for (const texture of textures) {
    let width = texture.image?.width ?? 0, height = texture.image?.height ?? 0;
    textureBytes += width * height * 4;
    while (width && height) {
      textureBytesWithMipmaps += width * height * 4;
      if (!texture.generateMipmaps || (width === 1 && height === 1)) break;
      width = Math.max(1, Math.floor(width / 2)); height = Math.max(1, Math.floor(height / 2));
    }
  }
  return { triangles, geometryBytes, meshes, instances, geometries: geometries.size, materials: materials.size, textures: textures.size, textureBytes, textureBytesWithMipmaps };
}
