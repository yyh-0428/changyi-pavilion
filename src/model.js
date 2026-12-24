import {beamInlay} from './vermilion.js';
import {gateCarving} from './threshold.js';
import {buildWalk} from './paved-walk.js';
import {dressGround} from './bank-litter.js';
import {plantWaterfront} from './willow-bank.js';
import {carveBay,bridgeRails} from './carved-rails.js';
import {addDrift} from './peach-drift.js';
import {addMetalwork,packFittings} from './metalwork.js';
import {addSpringTree} from './spring-peach.js';
import {addWestGarden} from './west-garden.js';
import {addPeakLamp} from './peak-lamp.js';
import {addCourtPlanting} from './court-planting.js';
import {sculptCourt} from './garden-relief.js';
import {plantGrass} from './grass-patches.js';
import {addFootings} from './court-stone.js';
import {lampSites,landing} from './court-layout.js';
import {dressLantern,shadeGauze} from './silk.js';
import {blossomLamp} from './spring-pattern.js';
import {inscription} from './gilding.js';
import {eaveEnds} from './eaves.js';
import * as THREE from 'three';
import { shoreRock, setShoreCluster, bankShelter, dressOuterBank } from './shore-rock.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { clayTileGeometry, meadowTexture } from './detail-geometry.js';
import { collarGeometry, PAVING_TOP, clipToHexagon, pavingStoneGeometry, columnBaseGeometry, timberColumnGeometry, bracketArmGeometry, bridgeHeight, archStoneGeometry, hexRingGeometry, dressedPathSlabGeometry as pathSlabGeometry, beveledBoxGeometry, miterHexBeam } from './architecture-geometry.js';
import { roofPoint, roofTileSectors, tileElevation, hipTileBeddingGeometry, ROOF_COLOR_SCALE } from './roof-geometry.js';
import { CLOTH_HEIGHT, CLOTH_TIE_Y, clothProfile, clothWave, clothShader } from './cloth.js';
import { standardizeSurfaceMaterials } from './materials.js';
import { createArchitecturalSurfaces, createSurface } from './surface-materials.js';
import { splitBankFaces, bankFoundation } from './bank-soil.js';
import { createBedGrid, gridBounds } from './pond-bed.js';
import { finishSurfaces, timberUV } from './surface-finishing.js';
import { installTimberCuts } from './timber-rendering-v20.js';
import { joineryBevel } from './solid-box-v20.js';
import {addSpandrels} from './eave-joinery.js';
import { addPavilionCraft } from './pavilion-craft.js';
import { batchModel, modelMetrics } from './model-optimization.js';
import { refineMoonGate } from './moon-gate.js';
import { addGardenDetails } from './garden-details.js';
import { createMeadowLayout } from './meadow-layout.js';
import { addPeachGarden } from './peach-tree.js';
import { PEACH_SITES } from './plant-layout.js';
import {addLotus} from './lotus-garden.js';
import {addGardenStones} from './garden-stones.js';
import { groundPlan } from './garden-sites.js';
import { createMeadowMaterial, blendBank } from './meadow-rendering.js';
import { addBridgeVault, paperShellGeometry, createLanternEmission } from './craft-rendering-v19.js';
import { lanternPoint } from './craft-detail-v19.js';
import { addGiftBoat } from './boat-v30.js';

const TAU = Math.PI * 2;
let seed = 48;
const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const v = (x, y, z) => new THREE.Vector3(x, y, z);

function plaqueTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 320;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#233d35'; ctx.fillRect(0, 0, 1024, 320);
  ctx.strokeStyle = '#c4a86a'; ctx.lineWidth = 4; ctx.strokeRect(17, 17, 990, 286);
  ctx.strokeStyle = '#7f7953'; ctx.lineWidth = 2; ctx.strokeRect(29, 29, 966, 262);
  ctx.font = '192px "Songti SC", "STSong", serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#e4cf99';
  ctx.fillText('长衣亭', 512, 174);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function rockGeometry(radius,cluster) {
  // The outer bank establishes the original model's bounding box. For
  // the near shore retain its random draw so the planting plan stays put.
  if(cluster!==undefined){ random();return shoreRock(radius,cluster); }
  const geometry = new THREE.IcosahedronGeometry(radius, 2);
  const positions = geometry.attributes.position;
  const phase = random() * 10;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i) / radius, y = positions.getY(i) / radius, z = positions.getZ(i) / radius;
    const ridge = 1 + Math.sin(x * 5.8 + z * 3.2 + phase) * .12 + Math.cos(y * 7.2 - x * 2.1) * .085;
    positions.setXYZ(i, x * radius * ridge, Math.max(-.6, y * ridge) * radius, z * radius * ridge);
  }
  geometry.deleteAttribute('normal');
  const smooth = mergeVertices(geometry, .0001); smooth.computeVertexNormals(); geometry.dispose(); return smooth;
}

export function buildPavilion({ plaqueMap, surfaceImages, pondGrid } = {}) {
  // Seed 48 after the legacy three 512² texture fields. Texture changes now leave
  // every established tile, tree, blossom and grass placement untouched.
  seed = 1622933552;
  const root = new THREE.Group(); root.name = '长衣亭 · 予张依婷';
  const pavilion = new THREE.Group(); pavilion.name = '六角重檐亭'; root.add(pavilion);
  const garden = new THREE.Group(); garden.name = '临水桃花庭'; root.add(garden);
  const surfaces = createArchitecturalSurfaces(surfaceImages);
  const path = new THREE.CatmullRomCurve3([v(0, .012, 11.05), v(0,.015,11.53), v(.20,.022,12.385), v(1.04,.028,13.35), v(2.7, .03, 14.8), v(4.7, .03, 16.3), v(6.4, .03, 19.6), v(7.3, .03, 24.4), v(landing.x,.03,landing.z)]);
  const pathPoints=path.getSpacedPoints(200), cover=groundPlan(pathPoints);
  const meadowMap = meadowTexture(cover);
  const pondSurfaces={sediment:createSurface('sediment'),stone:surfaces.stone};
  const mats = {
    wood: new THREE.MeshPhysicalMaterial({ clearcoat:.21,clearcoatRoughness:.38,color: '#ac5033', ...surfaces.wood, normalScale: new THREE.Vector2(.84, .84), roughness: .83 }),
    darkWood: new THREE.MeshPhysicalMaterial({ clearcoat:.27,clearcoatRoughness:.31,color: '#633f30', ...surfaces.wood, normalScale: new THREE.Vector2(.69, .69), roughness: .75 }),
    stone: new THREE.MeshStandardMaterial({ color: '#e0daca', ...surfaces.stone, normalScale: new THREE.Vector2(.53,.53), roughness: .96 }),
    stoneDark: new THREE.MeshStandardMaterial({ color: '#96988e', ...surfaces.stone, normalScale: new THREE.Vector2(.69,.69), roughness: 1 }),
    bankRock: new THREE.MeshStandardMaterial({color:'#a2a499',...(surfaces.crag??surfaces.stone),normalScale:new THREE.Vector2(.87,.87),roughness:1}),
    tile: new THREE.MeshStandardMaterial({ color: '#5a6d73', ...surfaces.tile, normalScale: new THREE.Vector2(.43,.43), roughness: .85 }),
    tileLight: new THREE.MeshStandardMaterial({ color: '#788587', ...surfaces.tile, normalScale: new THREE.Vector2(.45,.45), roughness: .82 }),
    tileDark: new THREE.MeshStandardMaterial({ color: '#353b37', roughness: .8 }),
    brass: new THREE.MeshStandardMaterial({ color: '#d7ad6c', ...surfaces.patina, roughness: .54, metalness: .84 }),
    soil: new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, roughness: 1, map: meadowMap, normalMap: pondSurfaces.sediment.normalMap, normalScale: new THREE.Vector2(.46,.46) }),
    bark: new THREE.MeshStandardMaterial({ color: '#907f6d', ...surfaces.bark, normalScale: new THREE.Vector2(.82, .82), roughness: 1 }),
    leaf: new THREE.MeshStandardMaterial({ color: '#71886b', roughness: .85, side: THREE.DoubleSide }),
    lantern: new THREE.MeshStandardMaterial({ color: '#eedcaf', ...surfaces.paper, roughness: .92, emissive: '#ffbf70', emissiveMap: createLanternEmission(), emissiveIntensity: .25 }),
  };
  for (const [name, material] of Object.entries(mats)) material.name = name;
  const endgrain = new THREE.MeshStandardMaterial({ name: '木端面', color: '#956f51', ...surfaces.endgrain, normalScale: new THREE.Vector2(.40, .40), roughness: 1 });
  const bambooRib = new THREE.MeshStandardMaterial({name:'悬灯·烟褐竹骨',color:'#8b563b',roughness:.77,vertexColors:true});
  const eavePlacements=[];
  const lanterns = [], lightPositions = [], curtainTies = [], clothTime = { value: 0 };
  const detailCounts = { roofTiles: 0, ridgeCaps: 0, branches: 0, leaves: 0, blossoms: 0, pavingStones: 0 };

  function mesh(geometry, material, pos, parent = pavilion) {
    const m = new THREE.Mesh(geometry, material);
    if (pos) m.position.copy(pos);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  }
  function box(w, h, d, x, y, z, material = mats.wood, parent = pavilion) {
    const stone = material === mats.stone || material === mats.stoneDark;
    const timber = material === mats.wood || material === mats.darkWood;
    const bevel = joineryBevel(w,h,d,stone?'stone':timber?'wood':'other');
    const geometry = bevel ? beveledBoxGeometry(w, h, d, bevel) : new THREE.BoxGeometry(w, h, d);
    if (timber) timberUV(geometry, h >= w && h >= d ? 'y' : d >= w ? 'z' : 'x');
    if (stone) {
      const { position, normal, uv } = geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        const nx = Math.abs(normal.getX(i)), ny = Math.abs(normal.getY(i)), nz = Math.abs(normal.getZ(i));
        if (ny >= nx && ny >= nz) uv.setXY(i, (position.getX(i) + x) * 1.3, (position.getZ(i) + z) * 1.3);
        else uv.setXY(i, (nx > nz ? position.getZ(i) + z : position.getX(i) + x) * 1.3, (position.getY(i) + y) * 1.3);
      }
    }
    return mesh(geometry, material, v(x, y, z), parent);
  }
  function cylinder(rt, rb, h, x, y, z, material, segments = 24, parent = pavilion) {
    const geometry = new THREE.CylinderGeometry(rt, rb, h, segments);
    if (material === mats.wood || material === mats.darkWood) {
      geometry.userData.timberAxis=1;
      const { position, normal, uv } = geometry.attributes;
      const repeats = Math.max(1, Math.round((rt + rb) * Math.PI / .22));
      for (let i = 0; i < position.count; i++) {
        if (Math.abs(normal.getY(i)) > .9) uv.setXY(i, position.getX(i) / .22, position.getZ(i) / 2);
        else uv.setXY(i, uv.getX(i) * repeats, position.getY(i) / 2);
      }
    }
    if (material === mats.stone || material === mats.stoneDark) {
      const { position, normal, uv } = geometry.attributes, repeats = Math.max(1, Math.round((rt + rb) / 2 * TAU * 1.3));
      for (let i = 0; i < position.count; i++) {
        if (Math.abs(normal.getY(i)) > .9) uv.setXY(i, (position.getX(i) + x) * 1.3, (position.getZ(i) + z) * 1.3);
        else uv.setXY(i, uv.getX(i) * repeats, (position.getY(i) + y) * 1.3);
      }
    }
    return mesh(geometry, material, v(x, y, z), parent);
  }
  function beam(a, b, width, height, material = mats.wood, parent = pavilion) {
    const m = box(width, height, a.distanceTo(b), ...a.clone().add(b).multiplyScalar(.5).toArray(), material, parent);
    if (material === mats.wood || material === mats.darkWood) {
      m.geometry.userData.timberAxis=2;
      const { position, normal, uv } = m.geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        const nx = Math.abs(normal.getX(i)), ny = Math.abs(normal.getY(i)), nz = Math.abs(normal.getZ(i));
        // Keep a physical grain scale; end faces need a 2D UV frame as well.
        if (nz >= nx && nz >= ny) uv.setXY(i, position.getX(i) / .22 + .5, position.getY(i) / .22 + .5);
        else uv.setXY(i, (nx > ny ? position.getY(i) : position.getX(i)) / .22 + .5, position.getZ(i) / 2 + .5);
      }
    }
    m.quaternion.setFromUnitVectors(v(0, 0, 1), b.clone().sub(a).normalize());
    return m;
  }
  function tube(points, radius, material, parent = pavilion, tubularSegments = 24, radialSegments = 6) {
    const curve = new THREE.CatmullRomCurve3(points);
    const geometry=new THREE.TubeGeometry(curve,tubularSegments,radius,radialSegments,false);
    if(material===mats.wood||material===mats.darkWood||material===mats.stone){
      const uv=geometry.attributes.uv,wood=material!==mats.stone;
      const turns=Math.max(1,Math.round(TAU*radius/(wood?.48:.78)));
      const length=curve.getLength()/(wood?1.97:.78);
      for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getY(k)*turns,uv.getX(k)*length);
    }
    return mesh(geometry,material,null,parent);
  }
  function meadowUV(geometry) {
    const { position, uv } = geometry.attributes;
    geometry.computeBoundingBox();
    const top=geometry.boundingBox.max.y,colors=[];
    for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / 64 + .5, -position.getZ(i) / 64 + .75);
    for (let i=0;i<position.count;i++) {
      // Submerged bank faces are damp earth, not a green turf skin. The flat
      // lawn keeps its original map and colour, with grass rooted above it.
      const damp=THREE.MathUtils.smoothstep(top-position.getY(i),.035,.22);
      colors.push(1-damp*.08,1-damp*.50,1-damp*.52);
    }
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    return geometry;
  }

  for (const [radius, height, y, mat] of [[4.18, .26, .03, mats.stoneDark], [4.02, .34, .32, mats.stone], [3.91, .12, .55, mats.stone], [3.87, .06, .64, mats.stoneDark]]) {
    cylinder(radius, radius + .025, height, 0, y, 0, mat, 6).rotation.y = Math.PI / 6;
  }
  // The podium stair is fitted below, together with the bridge and its landings.
  pavilion.children.at(-1).userData.priorSurfaceCount=3;

  // Running-bond slabs stop exactly at the hexagonal margin; joints expose the bed.
  for (let row = -6; row <= 5; row++) for (let column = -4; column <= 4; column++) {
    const x = column * 1.04 + (Math.abs(row) % 2) * .52, z = row * .62;
    const points = clipToHexagon([
      new THREE.Vector2(x + .006, z + .006), new THREE.Vector2(x + 1.034, z + .006),
      new THREE.Vector2(x + 1.034, z + .614), new THREE.Vector2(x + .006, z + .614),
    ], 3.74);
    if (points.length < 3 || Math.abs(THREE.ShapeUtils.area(points)) < .001) continue;
    mesh(pavingStoneGeometry(points), mats.stone, v(0, PAVING_TOP-.012, 0)).name = '六角裁边·错缝铺石';
    detailCounts.pavingStones++;
  }

  const corners = Array.from({ length: 6 }, (_, i) => v(Math.cos(i * TAU / 6) * 3.14, 0, Math.sin(i * TAU / 6) * 3.14));
  const baseGeometry = columnBaseGeometry(), columnGeometry = timberColumnGeometry();
  const bracketGeometries = Array.from({ length: 3 }, (_, tier) => bracketArmGeometry(.56 + tier * .22));
  mesh(hexRingGeometry(3.14, .23, .29), mats.wood, v(0, 4.27, 0)).name = '抹角环梁';
  mesh(hexRingGeometry(3.14 * .82, .20, .21), mats.darkWood, v(0, 4.44, 0)).name = '内环梁';
  mesh(hexRingGeometry(3.14, .095, .105), mats.darkWood, v(0, 3.96, 0)).name = '额枋';
  for (let i = 0; i < 6; i++) {
    const p = corners[i], q = corners[(i + 1) % 6];
    mesh(baseGeometry, mats.stone, v(p.x, PAVING_TOP, p.z)).name = '柱础·鼓墩与收分';
    mesh(columnGeometry, mats.wood, v(p.x, .95, p.z)).name = '木柱·微鼓收分';
    mesh(collarGeometry(.181,.052),mats.brass,v(p.x,1.029,p.z)).name='箍脚·卷边铜箍';
    mesh(collarGeometry(.149,.071),mats.brass,v(p.x,4.12,p.z)).name='箍头·卷边铜箍';
    for (const [start, end] of [[p, q], [q, p]]) {
      const direction = end.clone().sub(start).normalize();
      beam(v(start.x, 3.5, start.z), v(start.x + direction.x * .64, 4.21, start.z + direction.z * .64), .105, .13);
      const bracketShape = new THREE.Shape();
      bracketShape.moveTo(0, 0); bracketShape.lineTo(.65, 0);
      bracketShape.lineTo(.65,-.098);
      bracketShape.bezierCurveTo(.61,-.162,.543,-.069,.492,-.151);
      bracketShape.bezierCurveTo(.421,-.267,.292,-.154,.254,-.323);
      bracketShape.bezierCurveTo(.23,-.435,.157,-.339,.128,-.455);
      bracketShape.lineTo(0, -.455); bracketShape.closePath();
      const bracket = mesh(timberUV(new THREE.ExtrudeGeometry(bracketShape, { depth: .10, bevelEnabled: true, bevelThickness: .006, bevelSize: .006, bevelSegments: 2, curveSegments: 5, steps: 1 }).translate(0,0,-.05),'x'), mats.wood, v(start.x + direction.x * .06, 4.05, start.z + direction.z * .06));
      bracket.rotation.y = -Math.atan2(direction.z, direction.x);bracket.name='梁柱·曲线雀替';
    }
    const angle = i * TAU / 6;
    for (let tier = 0; tier < 3; tier++) {
      const length = .56 + tier * .22;
      const armY = 4.34 + tier * .18;
      const arm = mesh(timberUV(bracketGeometries[tier], 'x'), mats.wood, v(p.x, armY, p.z));
      arm.rotation.y = -angle;
      const cross = box(.14, .07, length * .75, p.x, armY + .087, p.z);
      cross.rotation.y = -angle;
      for (const sign of [-1, 1]) {
        const tip = v(p.x + Math.cos(angle) * sign * (length * .5 - .065), armY + .081, p.z + Math.sin(angle) * sign * (length * .5 - .065));
        box(.12, .058, .15, ...tip.toArray(), mats.darkWood).rotation.y = -angle;
      }
    }
    box(.26, .09, .26, p.x, 4.285, p.z, mats.darkWood).rotation.y = -angle;
    if (i !== 1) {
      const insetP = p.clone().lerp(q, .07), insetQ = p.clone().lerp(q, .93);
      const railP = p.clone().lerp(q, .044), railQ = p.clone().lerp(q, .956);
      for (const y of [1.02, 1.57]) beam(v(railP.x, y, railP.z), v(railQ.x, y, railQ.z), .105, .09).name = '栏杆·入柱横枋';
      for (let j = 0; j <= 6; j++) {
        const r = insetP.clone().lerp(insetQ, j / 6);
        const post = box(.066, .490, .066, r.x, 1.295, r.z);
        post.rotation.y = -Math.atan2(q.z-p.z, q.x-p.x); post.name = '栏杆·入榫立棂';
      }
      carveBay({p:insetP,q:insetQ,beam,mesh,mats});
      const bp = p.clone().multiplyScalar(.86), bq = q.clone().multiplyScalar(.86);
      const seat = beam(v(bp.x, 1.16, bp.z), v(bq.x, 1.16, bq.z), .38, .1, mats.darkWood);
      miterHexBeam(seat.geometry, bp.distanceTo(bq)); seat.name = '坐凳·转角合榫座板';
    }
    beam(v(p.x, 4.38, p.z), v(0, 5.42, 0), .14, .16, mats.darkWood);
  }
  cylinder(.16, .16, 1.34, 0, 5.27, 0, mats.darkWood);
  for (let level = 0; level < 3; level++) {
    const r = 2.4 - level * .58, y = 4.46 + level * .34;
    mesh(hexRingGeometry(r, .13, .16), mats.darkWood, v(0, y, 0)).name = '藻井抹角环梁';
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6, b = (i + 1) * TAU / 6;
      if (level < 2) beam(v(Math.cos(a) * r, y, Math.sin(a) * r), v(Math.cos(a) * (r - .58), y + .34, Math.sin(a) * (r - .58)), .075, .12, mats.wood);
    }
  }

  function buildRoof(inner, outer, base, height, ridgeCount) {
    const position = (s, t, u) => roofPoint(s, t, u, inner, outer, base, height);
    const rows = outer > 3 ? 21 : 14;
    const capColors = [], panColors = [];
    const averages = { cap: Array.from({ length: 6 }, () => new THREE.Vector3()), pan: Array.from({ length: 6 }, () => new THREE.Vector3()) };
    const createTile = (sector, row, u, pan) => {
      const shade = .73 + random() * .34;
      const color = new THREE.Color().setRGB(shade, shade * (.97 + random() * .05), shade * .95);
      averages[pan ? 'pan' : 'cap'][sector].add(v(color.r, color.g, color.b));
      if (sector === 0) (pan ? panColors : capColors).push(color);
    };
    for (let sector = 0; sector < 6; sector++) {
      const vertices = [], uv = [], indices = [];
      const rings = 22, columns = 24;
      for (let y = 0; y <= rings; y++) {
        for (let x = 0; x <= columns; x++) {
          vertices.push(...position(sector, y / rings, x / columns).toArray());
          const radial = inner + (outer - inner) * y / rings;
          uv.push(x / columns * radial / .22, y / rings * (outer - inner) / 2);
          if (y < rings && x < columns) {
            const a = y * (columns + 1) + x, b = a + columns + 1;
            indices.push(a, b, a + 1, b, b + 1, a + 1);
          }
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      // Original winding faces the interior. Give the deck a top, soffit and fascia.
      const soffit = geo.clone();
      soffit.setIndex(indices); soffit.translate(0, -.055, 0); soffit.computeVertexNormals();
      mesh(soffit, mats.darkWood).name = '屋面望板·檐下';
      const topIndices = indices.slice();
      for (let i = 0; i < topIndices.length; i += 3) [topIndices[i + 1], topIndices[i + 2]] = [topIndices[i + 2], topIndices[i + 1]];
      geo.setIndex(topIndices); geo.computeVertexNormals(); mesh(geo, mats.tileDark).name = '屋面基层';
      const boundary = [];
      for (let x = 0; x <= columns; x++) boundary.push(x);
      // Only inner and outer rims need closing: sector sides are shared surfaces.
      for (let x = columns; x >= 0; x--) boundary.push(rings * (columns + 1) + x);
      const edgeVertices = [], edgeUV = [], edgeIndices = [];
      for (let i = 0; i < boundary.length; i++) {
        if (i === columns || i === boundary.length - 1) continue;
        const a = new THREE.Vector3().fromArray(vertices, boundary[i] * 3);
        const b = new THREE.Vector3().fromArray(vertices, boundary[(i + 1) % boundary.length] * 3);
        const offset = edgeVertices.length / 3;
        edgeVertices.push(...a.toArray(), ...b.toArray(), a.x, a.y - .055, a.z, b.x, b.y - .055, b.z);
        edgeUV.push(0, 1, a.distanceTo(b), 1, 0, 0, a.distanceTo(b), 0);
        edgeIndices.push(offset, offset + 2, offset + 1, offset + 1, offset + 2, offset + 3);
      }
      const fascia = new THREE.BufferGeometry();
      fascia.setAttribute('position', new THREE.Float32BufferAttribute(edgeVertices, 3));
      fascia.setAttribute('uv', new THREE.Float32BufferAttribute(edgeUV, 2));
      fascia.setIndex(edgeIndices); fascia.computeVertexNormals(); mesh(fascia, mats.darkWood).name = '望板封边';
      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < ridgeCount; column++) {
          createTile(sector, row, (column + .5) / ridgeCount, true);
          if (column > 0) createTile(sector, row, column / ridgeCount, false);
        }
      }
      for (let column = 1; column < ridgeCount; column++) {
        const end = position(sector, 1, column / ridgeCount);
        const facing = end.clone().sub(position(sector, .995, column / ridgeCount)).normalize();
        const radius = outer / ridgeCount * .29;
        end.y += tileElevation(.5, 1, false, outer / ridgeCount) - radius;
        eavePlacements.push({end,facing,radius});
      }
      const edge = Array.from({ length: 25 }, (_, j) => position(sector, 1, j / 24).add(v(0, -.11, 0)));
      // Reserve the original surface-variation sequence after instancing.
      tube(edge, .052, mats.darkWood, pavilion, 30, 8).userData.priorSurfaceCount=ridgeCount-1;
      tube(edge.map(p => p.clone().add(v(0, -.078, 0))), .025, mats.darkWood, pavilion, 30, 6);
      const hipPieces = outer > 3 ? 22 : 16;
      for (let j = 0; j < hipPieces; j++) {
        const a = position(sector, j / hipPieces, 0).add(v(0, .065, 0));
        const b = position(sector, (j + 1) / hipPieces, 0).add(v(0, .065, 0));
        const along = b.clone().sub(a).normalize(), across = v(along.z, 0, -along.x).normalize(), up = along.clone().cross(across).normalize();
        const cap = mesh(clayTileGeometry(false), mats.tileLight, a.clone().lerp(b, .5));
        cap.scale.set(.14, .13, a.distanceTo(b) * 1.035);
        cap.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(across, up, along));
        cap.name = '垂脊·分节搭接陶瓦'; detailCounts.ridgeCaps++;
        cap.updateMatrix();
        mesh(hipTileBeddingGeometry(cap.geometry, cap.matrix, sector, { inner, outer, base, height }), mats.tileDark).name = '垂脊·随形承托';
      }
      const tip = position(sector, 1, 0), radial = v(Math.cos(sector * TAU / 6), 0, Math.sin(sector * TAU / 6));
      tube([tip.clone().add(v(0, .04, 0)), tip.clone().addScaledVector(radial, .065).add(v(0, .065, 0)), tip.clone().addScaledVector(radial, .105).add(v(0, .13, 0))], .058, mats.tileLight, pavilion, 12, 8);
      for (const t of [.20, .40, .63, .83]) {
        tube(Array.from({ length: 9 }, (_, j) => position(sector, t, j / 8).add(v(0, -.21, 0))), .065, mats.darkWood, pavilion, 12, 8);
      }
      for (let j = 1; j < 17; j++) {
        const rafter = Array.from({ length: 10 }, (_, k) => position(sector, .05 + k / 9 * .92, j / 17).add(v(0, -.12, 0)));
        tube(rafter, .035, mats.wood, pavilion, 18, 6);
        const end = rafter.at(-1), direction = end.clone().sub(rafter.at(-2)).normalize();
        const cut = mesh(new THREE.CircleGeometry(.0345, 12), endgrain, end.clone().addScaledVector(direction, .0007));
        cut.quaternion.setFromUnitVectors(v(0, 0, 1), direction); cut.name = '椽头·木材年轮端面';
      }
      // Fine joints between radial soffit boards stop inside the fascia.
      for (let j = 1; j < 13; j++) {
        tube(Array.from({ length: 8 }, (_, k) => position(sector, .045 + k / 7 * .94, j / 13).add(v(0, -.0565, 0))), .0015, mats.darkWood, pavilion, 9, 3).name = '檐下·望板拼缝';
      }
    }
    for (const pan of [false, true]) {
      const average = averages[pan ? 'pan' : 'cap'];
      const tint = average.map(sum => new THREE.Color().setRGB(sum.x / average[0].x, sum.y / average[0].y, sum.z / average[0].z));
      const material = (pan ? mats.tile : mats.tileLight).clone(); material.vertexColors = true; material.color.multiplyScalar(ROOF_COLOR_SCALE);
      const tiles = roofTileSectors({ inner, outer, base, height, rows, lanes: ridgeCount }, pan, pan ? panColors : capColors, tint, material);
      tiles.name = `${outer > 3 ? '下檐' : '上檐'}·${pan ? '曲面板瓦' : '曲面筒瓦'}`;
      pavilion.add(tiles); detailCounts.roofTiles += tiles.userData.tileCount;
    }
  }
  buildRoof(1.0, 4.66, 4.48, 1.94, 27);
  cylinder(1.21, 1.36, .48, 0, 6.22, 0, mats.wood, 6).rotation.y = Math.PI / 6;
  buildRoof(.20, 2.49, 6.12, 1.81, 17);
  cylinder(.235,.244,.10,0,7.95,0,mats.tileLight).userData.priorSurfaceCount=4;
  pavilion.add(eaveEnds(eavePlacements,mats.tileLight));
  detailCounts.eaveEnds=eavePlacements.length;
  const plaque = box(1.62, .53, .08, 0, 3.95, 2.81, mats.darkWood);
  plaque.name = '长衣亭匾额';
  const plaqueFace = mesh(new THREE.PlaneGeometry(1.55, .48), new THREE.MeshStandardMaterial({ name: '匾额', map: plaqueMap || plaqueTexture(), roughness: .48 }), v(0, 3.95, 2.855));
  plaqueFace.name = '长衣亭题字';
  const strokes=inscription(plaqueFace.material.map);
  if(strokes){
    const gold=new THREE.MeshStandardMaterial({name:'匾额·贴金浮字',color:'#f5d58c',metalness:.48,roughness:.31});
    mesh(strokes,gold,v(0,3.95,2.855)).name='长衣亭·贴金行笔';
  }
  for (const x of [-.62, .62]) box(.025, .15, .035, x, 4.25, 2.8, mats.brass);
  detailCounts.spandrels=addSpandrels({mesh,mats,corners});
  detailCounts.craft = addPavilionCraft({ mesh, box, beam, cylinder, tube, mats, endgrain, corners });

  const clothMaterial = new THREE.MeshPhysicalMaterial({ name: '轻纱', color: '#f4e8d3', ...surfaces.linen, normalScale: new THREE.Vector2(.26,.26), side: THREE.DoubleSide, transparent: true, opacity: .58, roughness: .88, sheen: .52, sheenColor: new THREE.Color('#fff4e4'), depthWrite: false });
  clothMaterial.forceSinglePass = true;
  clothMaterial.onBeforeCompile = shader => {
    shadeGauze(shader);
    shader.uniforms.uClothTime = clothTime;
    shader.vertexShader = clothShader + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      objectNormal.y -= objectNormal.z * clothWave(position.y).y;
      objectNormal = normalize(objectNormal);`);
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed.z += clothWave(position.y).x;`);
  };
  clothMaterial.customProgramCacheKey = () => 'pavilion-cloth-v50';
  for (const index of [0, 2, 3]) {
    const p = corners[index], q = corners[(index + 1) % 6];
    const center = p.clone().lerp(q, .5).multiplyScalar(.89);
    for (const sign of [-1, 1]) {
      const group = new THREE.Group(); group.userData.dynamic = true;
      // The drape and brass tie displace only along local Z under yaw.
      group.userData.verticalSweep=0;
      group.position.set(center.x, 0, center.z);
      group.rotation.y = -Math.atan2(q.z - p.z, q.x - p.x);
      pavilion.add(group);
      const geo = new THREE.PlaneGeometry(.76, CLOTH_HEIGHT, 38, 34);
      const pos = geo.attributes.position;
      for (let j = 0; j < pos.count; j++) {
        const y=pos.getY(j),x=pos.getX(j),point=clothProfile(x,y,sign,index);
        const drape=(1+Math.cos(32*x+index*.34))*.015+.017*(1-(x/.38)**2);
        const hemY=y-drape*Math.pow(Math.max(0,-y/1.295),5);
        pos.setXYZ(j,point.x,hemY,point.z);
      }
      geo.computeVertexNormals();
      geo.setAttribute('clothPhase', new THREE.Float32BufferAttribute(new Float32Array(pos.count).fill(index + sign), 1));
      geo.computeBoundingBox(); geo.boundingBox.expandByVector(v(0, 0, .119));
      geo.boundingSphere = geo.boundingBox.getBoundingSphere(new THREE.Sphere());
      const cloth = mesh(geo, clothMaterial, v(sign * .93, 2.77, 0), group);
      cloth.castShadow = false;
      cloth.userData.deforming = true;cloth.userData.verticalSweep=0;
      const tie = new THREE.Group(); tie.name = `束帘系环·${index}·${sign}`;
      tie.userData.dynamic = true;tie.userData.verticalSweep=0; tie.userData.clothTiePhase = index + sign;
      tie.position.set(sign * .93,2.77 + CLOTH_TIE_Y,clothProfile(0,CLOTH_TIE_Y).z + clothWave(CLOTH_TIE_Y,0,index + sign).offset);
      group.add(tie); curtainTies.push(tie);
      const ring = new THREE.TorusGeometry(.09,.005,4,20); ring.rotateX(Math.PI / 2); ring.scale(1,1,.36);
      mesh(ring,mats.brass,null,tie);
      mesh(new THREE.SphereGeometry(.012,8,6),mats.brass,v(.015,0,.035),tie);
      for(const k of [-1,1]){
        const x=.019*k;
        tube([v(.015,0,.035),v(x,-.039,.044),v(.013*k,-.097,.039)],.0021,mats.brass,tie,7,4);
        const drop=mesh(new THREE.SphereGeometry(.008,8,6),mats.brass,v(.013*k,-.107,.039),tie);
        drop.scale.y=1.85;
      }
    }
  }

  const silkLamp=blossomLamp(mats.lantern);
  for (const index of [0, 1, 2, 4]) {
    const a = corners[index].clone().lerp(corners[(index + 1) % 6], .5).multiplyScalar(1.04);
    if (index === 1) a.x = -1.02;
    const group = new THREE.Group(); group.name = '悬灯'; group.position.set(a.x, 4.12, a.z); group.userData.dynamic = true; pavilion.add(group);
    // Entire shade and tassels are within 1.1 m of a ±.018 rad pivot.
    group.userData.verticalSweep=.050;
    cylinder(.015, .015, .30, 0, -.132, 0, mats.brass, 8, group).name = '悬灯·接梁吊杆';
    const lamp = mesh(paperShellGeometry(), silkLamp, null, group); lamp.name='悬灯·双面薄纸罩';
    for (let j = 0; j < 8; j++) {
      const pts = Array.from({ length: 17 }, (_, k) => {
        const [x,y,z]=lanternPoint(k/16,j/8), a=j*TAU/8;
        return v(x+.003*Math.cos(a),y,z+.003*Math.sin(a));
      });
      tube(pts, .0045, bambooRib, group, 20, 6).name='悬灯·贴合纸罩竹骨';
    }
    dressLantern({mesh,tube,group,brass:mats.brass,bamboo:bambooRib});
    lanterns.push(group); lightPositions.push(v(a.x, 3.59, a.z));
  }

  const islandGeo = new THREE.CylinderGeometry(6.22, 6.8, .55, 64);
  const ip = islandGeo.attributes.position;
  for (let i = 0; i < ip.count; i++) {
    const x = ip.getX(i), z = ip.getZ(i), a = Math.atan2(z, x);
    const noise = 1 + Math.sin(a * 7) * .025 + Math.sin(a * 13 + .7) * .012;
    ip.setX(i, x * noise); ip.setZ(i, z * noise * .89);
  }
  islandGeo.computeVertexNormals(); const islandGround=mesh(meadowUV(islandGeo), mats.soil, v(0, -.32, 0), garden);

  for (let i = 0; i < 47; i++) {
    const a = i / 47 * TAU;
    if (a > .99 && a < 2.13) continue;
    const r = 6.1 + random() * .28;
    const rock = mesh(rockGeometry(.34 + random() * .24,i), mats.bankRock, v(Math.cos(a) * r, -.13 + random() * .1, Math.sin(a) * r * .88), garden);
    rock.scale.set(1.35, .6 + random() * .5, .9); rock.rotation.set(random(), random() * 4, random());
    setShoreCluster(rock,i,a,mesh,mats.bankRock);
    // Flatten long strata in the foreground and drop selected crowns into the lake.
    const low=.54+.49*(.5+.5*Math.sin(3.71*i+1.4));
    rock.scale.y*=low;rock.scale.x*=.96+.23*Math.sin(2.7*i+.6);
    rock.position.y-=.045+.085*(1-low);rock.rotation.x-=.113;
  }

  const bridgeCurve = new THREE.CatmullRomCurve3(Array.from({ length: 65 }, (_, i) => v(0, bridgeHeight(i / 64), 5 + i / 64 * 6.5)));
  for (let i = 0; i < 24; i++) mesh(pathSlabGeometry(bridgeCurve, (i + .01) / 24, (i + .99) / 24, -.915, .915, .18), mats.stone, null, garden).name = '石桥曲面桥板';
  for (const sign of [-1, 1]) {
    const rail=new THREE.Group();rail.name='白石桥·'+(sign<0?'西栏':'东栏');
    rail.userData.batchRegion=true;garden.add(rail);
    bridgeRails({garden:rail,box,beam,mesh,mats},sign);
    for (let i = 0; i < 32; i++) {
      mesh(archStoneGeometry((i + .008) / 32, (i + .992) / 32), mats.stone, v(sign * .79, 0, 0), garden).name = '石桥·顺拱楔形券石';
    }
    for (const z of [5.05, 11.45]) box(.43, .73, .7, sign * .75, -.35, z, mats.stoneDark, garden);
  }

  const vaultCounts=addBridgeVault({mesh,mats,garden});
  Object.assign(detailCounts,vaultCounts);
  for(const z of [5.05,11.45]) {
    const a=box(1.07,.73,.7,0,-.35,z,mats.stoneDark,garden);
    a.name='石桥·通宽桥台承托';a.userData.surfaceSeed=191000+Math.round(z*100);
  }

  // The bridge lands on a continuous bank, with a curved path through a moon gate.
  const shoreCenter = v(2, -.03, 23), shoreRX = 13, shoreRZ = 12.5;
  function shoreEdge(a, scale = 1) {
    const irregular = 1 + Math.sin(a * 5 + .4) * .025 + Math.sin(a * 11) * .018;
    return v(shoreCenter.x + Math.cos(a) * shoreRX * scale * irregular, shoreCenter.y, shoreCenter.z + Math.sin(a) * shoreRZ * scale * irregular);
  }
  const shoreShape = new THREE.Shape();
  for (let i = 0; i <= 120; i++) {
    const p = shoreEdge(i / 120 * TAU);
    if (i === 0) shoreShape.moveTo(p.x, -p.z); else shoreShape.lineTo(p.x, -p.z);
  }
  const shoreGeo = new THREE.ExtrudeGeometry(shoreShape, { depth: .65, bevelEnabled: true, bevelThickness: .17, bevelSize: .3, bevelSegments: 2, steps: 1 });
  shoreGeo.rotateX(-Math.PI / 2); const shoreGround=mesh(meadowUV(shoreGeo), mats.soil, v(0, -.89, 0), garden);
  const court=sculptCourt(shoreGround.geometry,shoreGround.position.y);
  shoreGround.geometry.dispose();shoreGround.geometry=court.geometry;
  detailCounts.relief=court.metrics;
  const groundAt=(z,x)=>z<8?-.045:stageHeight(x,z);
  function stageHeight(x,z){return court.height(x,z)??-.07;}
  let landingLow = 0, landingHigh = 1;
  for (let i = 0; i < 30; i++) {
    const t = (landingLow + landingHigh) / 2;
    if (path.getPointAt(t).z < 11.505) landingLow = t; else landingHigh = t;
  }
  detailCounts.court=addFootings({garden,mats,box,mesh,path,start:landingHigh});
  // Retain the original seed stream of the 63 replaced courses.
  for(let i=0;i<189;i++)random();
  const outer=[];
  for (let i = 0; i < 93; i++) {
    const a = i / 93 * TAU, p = shoreEdge(a);
    if (p.z < 12 && Math.abs(p.x) < 1.35) continue;
    const radius=.28+random()*.28;
    const rock = mesh(rockGeometry(radius,p.z<18?i+100:undefined), mats.bankRock, p.add(v(0, -.13, 0)), garden);
    rock.scale.set(1.5, .55 + random() * .55, .8); rock.rotation.set(random(), random() * TAU, random());
    rock.name="临水·外岸";
    if(p.z<18)setShoreCluster(rock,i+100,Math.atan2(p.z-23,p.x-2),mesh,mats.bankRock);
    else outer.push({i,rock,radius,a});
  }
  detailCounts.court.bank=dressOuterBank(outer,shoreEdge);
  const gate = new THREE.Group(); gate.name = '月洞门·桥头入园'; gate.position.set(4.7, .01, 16.3); gate.rotation.y = .57; garden.add(gate);
  // The fitted moon arch is built by refineMoonGate. Avoid constructing
  // and discarding an extra plaster wall, trims and two rings on start-up.
  for (const sign of [-1, 1]) {
    const cap = box(5.06, .09, .42, 0, 3.37, sign * .25, mats.tileDark, gate); cap.rotation.x = sign * .23; cap.userData.gateCoping = true;
    for (let i = 0; i < 38; i++) {
      const tile = mesh(clayTileGeometry(false), mats.tileLight, v((i - 18.5) * .13, 3.43, sign * .25), gate);
      tile.scale.set(.124, .13, .42); tile.rotation.set(sign * .23, sign < 0 ? Math.PI : 0, 0); detailCounts.roofTiles++;
      tile.userData.gateCoping = true;
      if(i===0&&sign<0)tile.userData.priorSurfaceCount=11;
    }
  }
  tube([v(-2.51, 3.48, 0), v(0, 3.5, 0), v(2.51, 3.48, 0)], .065, mats.tileLight, gate, 20, 8).userData.gateCoping = true;
  for (const [x, z] of lampSites) {
    box(.42, .15, .42, x, .1, z, mats.stoneDark, garden);
    box(.24, .52, .24, x, .4, z, mats.stone, garden);
    box(.34, .06, .34, x, .69, z, mats.stoneDark, garden);
    // Four thin paper panels enclose the lantern, rather than a solid glowing cube.
    for(const sign of [-1,1])for(const axis of ['x','z']) {
      const pane=box(axis==='x'?.003:.220,.22,axis==='z'?.003:.220,x+(axis==='x'?sign*.11:0),.81,z+(axis==='z'?sign*.11:0),mats.lantern,garden);
      const uv=pane.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.028+uv.getX(i)*.068,.06+uv.getY(i)*.88);
      pane.name='石灯·独立薄纸窗';
    }
    const collar=box(.28,.028,.28,x,.927,z,mats.stoneDark,garden);collar.name='石灯·承檐顶框';collar.userData.surfaceSeed=192000+Math.round(x*100);
    for (const dx of [-.13, .13]) for (const dz of [-.13, .13]) box(.04, .24, .04, x + dx, .82, z + dz, mats.stone, garden);
    garden.children.at(-1).userData.priorSurfaceCount=1;
    lightPositions.push(v(x, .83, z));
  }

  // Two places at a tea table give the otherwise empty pavilion a human scale.
  const porcelain = new THREE.MeshPhysicalMaterial({ name:'青瓷茶器', color:'#a1cbb9', roughness:.23, ior:1.49,
    clearcoat:.64, clearcoatRoughness:.105, vertexColors:true });

  detailCounts.treeAudit = addPeachGarden(garden, mats.bark, detailCounts);
  // Root flares are now in the terrain albedo itself. No coplanar
  // earth disks are needed, so there is no z-fighting at grazing angles.
  const {material:grassMaterial,windTime}=createMeadowMaterial({meadowMap});
  const islandOutline = Array.from({ length: 64 }, (_, i) => {
    const a = Math.PI / 2 - i * TAU / 64;
    const noise = 1 + Math.sin(a * 7) * .025 + Math.sin(a * 13 + .7) * .012;
    return { x: Math.cos(a) * 6.22 * noise, z: Math.sin(a) * 6.22 * noise * .89 };
  });
  const shoreOutline = Array.from({ length: 120 }, (_, i) => shoreEdge(i / 120 * TAU));
  islandGround.updateWorldMatrix(true,false);shoreGround.updateWorldMatrix(true,false);
  const edgeRay=new THREE.Raycaster(v(0,1,0),v(0,-1,0),0,1.13);
  const surfaceHeight=(x,z,island)=>{
    edgeRay.ray.origin.set(x,1,z);
    return edgeRay.intersectObject(island?islandGround:shoreGround)[0]?.point.y;
  };
  const shelter=bankShelter(garden);
  const { placements, counts: grassCounts } = createMeadowLayout({ islandOutline, shoreOutline, pathPoints, surfaceHeight, cover, shelter,groundAt });
  detailCounts.court.mergedMargins=plantGrass(garden,placements,grassMaterial);
  detailCounts.grass = grassCounts;
  root.userData.detailCounts = detailCounts;

  // Retain the original ground geometry until every grass root is planted.
  // Split only the bank surface, not its outline or its physical positions.
  const bankEarth=new THREE.MeshStandardMaterial({name:'岸基·湿润土壤',vertexColors:true,roughness:1,...pondSurfaces.sediment,normalScale:new THREE.Vector2(.65,.65)});
  blendBank(mats.soil,bankEarth,meadowMap,pondSurfaces.sediment);
  const basinGrid=pondGrid??createBedGrid();
  for(const ground of [islandGround,shoreGround]){
    const original=ground.geometry,a=original.attributes;
    const {turf,earth}=splitBankFaces({position:a.position.array,normal:a.normal.array,uv:a.uv.array,color:a.color.array,index:original.index?.array},ground.position.y);
    function make(data){const g=new THREE.BufferGeometry();for(const [name,size] of [['position',3],['normal',3],['uv',2],['color',3]])g.setAttribute(name,new THREE.Float32BufferAttribute(data[name],size));return g;}
    ground.geometry=make(turf);
    const lower=mesh(make(earth),bankEarth,ground.position.clone(),garden);lower.name='完整岸基·泥土剖面';
    const [cx,cz]=ground===islandGround?[0,0]:[2,23];
    const foundation=bankFoundation(a.position.array,ground.position.y,cx,cz,(x,z,r)=>gridBounds(basinGrid.height,x,z,r));
    const foot=mesh(make(foundation),bankEarth,null,garden);foot.name='岸基·连续埋入湖底';foot.castShadow=false;
    original.dispose();
  }
  const breeze=[];
  detailCounts.courtPlants=addCourtPlanting({garden,mats,groundAt,shelter,breeze});
  finishSurfaces(root);
  detailCounts.moonGate = refineMoonGate({ gate, mats });
  Object.assign(detailCounts.court,gate.userData.wings);
  detailCounts.gardenCraft = addGardenDetails({ garden, pavilion, gate, mats, porcelain, surfaces, shelter, cover,groundAt });
  detailCounts.timberCuts=installTimberCuts(root,endgrain);
  detailCounts.gardenStones=addGardenStones(root,surfaces,shelter,pathPoints,groundAt);
  detailCounts.lotus=addLotus(root,basinGrid,pondSurfaces.sediment);
  const islandLight=addPeakLamp({mesh,box,garden,mats});
  standardizeSurfaceMaterials(root);
  batchModel(root);
  const drift=addDrift(root);detailCounts.peachDrift=drift.count;
  detailCounts.jewels=addMetalwork(root,surfaces.patina);
  packFittings(root);
  detailCounts.springTree=addSpringTree(root,mats.bark);
  // Pack the largest matte branch mesh after the generation-time normal
  // audit. The export path expands these attributes to full floats again.
  const limbMesh=root.getObjectByName('东汀·临波桃枝');
  const limb=limbMesh.geometry,{normal:limbN,uv:limbUV}=limb.attributes;
  const norm=new THREE.Int8BufferAttribute(new Int8Array(3*limbN.count),3,true);
  const barkUV=new THREE.Float16BufferAttribute(new Uint16Array(2*limbUV.count),2);
  for(let k=0;k<limbN.count;k++){
    norm.setXYZ(k,limbN.getX(k),limbN.getY(k),limbN.getZ(k));
    barkUV.setXY(k,limbUV.getX(k),limbUV.getY(k));
  }
  limb.setAttribute('normal',norm);limb.setAttribute('uv',barkUV);
  const outerRoot=new THREE.Group();outerRoot.name='疏影西廊与竹庭';
  const terrain=new THREE.Group();terrain.name='庭岸·四时草木';
  detailCounts.westGarden=addWestGarden(outerRoot,{mats,surfaces,groundAt,pondGrid:basinGrid,grassMaterial,understory:terrain,placements,shelter,pathPoints,windTime});
  beamInlay(terrain,surfaces);
  detailCounts.gateCarving=gateCarving(terrain,surfaces);
  detailCounts.walk=buildWalk(terrain,path,landingHigh,surfaces);
  const planting=plantWaterfront(terrain,{mats,shoreEdge,groundAt});
  detailCounts.waterfront=planting.counts;
  detailCounts.groundLitter=dressGround(terrain,placements,groundAt);
  outerRoot.updateMatrixWorld(true);outerRoot.userData.geometryMetrics=modelMetrics(outerRoot);
  // Append only after the original pavilion's finishing and batching; its
  // material assignments, geometry and deterministic garden seed stay intact.
  const boatRoot=new THREE.Group();boatRoot.name='依汀画舫及泊碇';
  const giftBoat=addGiftBoat(boatRoot,{mats,surfaces,porcelain,pondGrid:basinGrid,lightPositions});
  lightPositions.push(islandLight);
  boatRoot.userData.geometryMetrics=modelMetrics(boatRoot);
  boatRoot.userData.design=giftBoat.stats;
  root.userData.geometryMetrics = modelMetrics(root);
  root.userData.design = { type: 'original-artistic-pavilion', units: 'metres', roofDeckThickness: .055, pavingRadius: 3.74, revision: 56 };

  return {
    root, outerRoot, terrain, boatRoot, silkLamp, boatStats:giftBoat.stats, lanternMaterial: mats.lantern, lightPositions, islandLight, pondSurfaces,
    update(time) {
      drift.update(time);planting.update(time);windTime.value=time;
      for(const move of breeze)move(time);
      clothTime.value = time;
      giftBoat.update(time);
      for (const tie of curtainTies) {
        tie.position.z = clothProfile(0,CLOTH_TIE_Y).z + clothWave(CLOTH_TIE_Y,time,tie.userData.clothTiePhase).offset;
        tie.updateMatrixWorld(true);
      }
      lanterns.forEach((lamp, i) => {
        lamp.rotation.z = Math.sin(time * .63 + i) * .018;
        lamp.updateMatrixWorld(true);
        lightPositions[i].set(0, -.53, 0).applyMatrix4(lamp.matrixWorld);
      });
    },
  };
}
