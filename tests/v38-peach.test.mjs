import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { peachFlowerMesh, peachLeafMesh, LEAF_LENGTHS } from '../src/plant-organ-v34.js';
import {
  createPlantLOD, plantTierAt, registerPlantMesh, selectPlantTiers, PLANT_DETAIL_BUDGET,
} from '../src/plant-lod-v33.js';

test('medium leaves retain every serration and the midrib at full-detail positions', () => {
  function bladeVertex(mesh, row, column, stride) {
    const first = mesh.index[mesh.parts.blade[0][0]];
    return new THREE.Vector3().fromArray(mesh.position, 3 * (first + row * stride + column));
  }
  for (let variant = 0; variant < 3; variant++) {
    const high = peachLeafMesh(variant, true), medium = peachLeafMesh(variant, 'medium');
    for (let row = 0; row <= 40; row++) {
      const section = [0, 1, 2].map(i => bladeVertex(medium, row, i, 3));
      for (let col = 0; col <= 6; col++) {
        const actual = bladeVertex(high, row, col, 7);
        if (col % 3 === 0) assert.deepEqual(actual, section[col / 3]);
        else {
          const side = Math.floor(col / 3);
          const interpolated = section[side].clone().lerp(section[side + 1], col % 3 / 3);
          // Largest nominal medium-tier image is 32 pixels along the blade.
          assert.ok(actual.distanceTo(interpolated) * 32 / LEAF_LENGTHS[variant] < .5);
        }
      }
    }
    assert.ok(medium.index.length < high.index.length / 2);
  }
});

test('the outer surface of each closed flower bud faces away from its axis at every tier', () => {
  for (const detail of [false, 'medium', true]) {
    const { parts, position, index } = peachFlowerMesh(detail, 2);
    for (const [start, end] of parts.petal) {
      for (let i = start; i < end; i += 3) {
        const [a, b, c] = index.slice(i, i + 3).map(id => new THREE.Vector3().fromArray(position, 3 * id));
        const radial = a.clone().add(b).add(c);
        radial.y = 0;
        assert.ok(b.sub(a).cross(c.sub(a)).dot(radial) > 0, `bud triangle ${i/3} at tier ${detail}`);
      }
    }
  }
});

test('regional LOD agrees with full priority allocation across budget and hysteresis boundaries', () => {
  const tree = new THREE.Group();
  tree.name = '桃树·试样';
  tree.position.set(2, 1, 0);
  const geometries = [false, 'medium', true].map(detail => {
    const data = peachFlowerMesh(detail, 0);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(data.position, 3));
    return g.setIndex(data.index);
  });
  const diameter = .0348;
  const costs = geometries.map(g => (g.index.count - geometries[0].index.count) / 3 * 720);
  const regions = [-1, 0, 1].map((x, id) => {
    const mesh = new THREE.InstancedMesh(geometries[0], new THREE.MeshBasicMaterial(), 720);
    const placement = new THREE.Matrix4().makeTranslation(x, 0, 0);
    for (let i = 0; i < mesh.count; i++) mesh.setMatrixAt(i, placement);
    mesh.computeBoundingBox();
    tree.add(mesh);
    registerPlantMesh(mesh, geometries[0], geometries[2], geometries[1], diameter);
    return { id, mesh, costs, tier: 0 };
  });
  const lod = createPlantLOD(tree);
  let sawLimited = false, sawUnrestricted = false;
  for (const [height, fov, x, z] of [
    [720, 39, 0, 18], [900, 39, 0, 4], [1440, 39, -1, .8], [1440, 39, 1, .8],
    [900, 39, 1, 1.6], [900, 39, 0, 4], [720, 55, 0, 4], [720, 39, 0, 18],
  ]) {
    const local = new THREE.Vector3(x, 0, z);
    const camera = { position: tree.position.clone().add(local), fov };
    for (const r of regions) {
      const distance = Math.max(.2, r.mesh.boundingBox.distanceToPoint(local));
      r.priority = diameter / distance;
      r.wanted = plantTierAt(distance, height, fov, diameter, r.tier);
    }
    const { result, used } = selectPlantTiers(regions);
    const limited = regions.reduce((sum, r) => sum + costs[r.wanted], 0) > PLANT_DETAIL_BUDGET;
    sawLimited ||= limited;
    sawUnrestricted ||= !limited && used > 0;
    const changed = regions.some(r => result.get(r.id) !== r.tier);
    assert.equal(lod.update(camera, height), changed);
    assert.equal(lod.stats().extraTriangles, used);
    for (const r of regions) {
      r.tier = result.get(r.id);
      assert.equal(r.mesh.geometry, geometries[r.tier]);
    }
  }
  assert.ok(sawLimited && sawUnrestricted);
});
