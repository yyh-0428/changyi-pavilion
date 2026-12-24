import test from 'node:test';
import assert from 'node:assert/strict';
import { groundPlan } from '../src/garden-sites.js';
import { createHash } from 'node:crypto';
import * as THREE from 'three';
import { buildPavilion } from '../src/model.js';
import { clayTileGeometry, peachLeafGeometry, peachBlossomGeometry, taperedBranchGeometry } from '../src/detail-geometry.js';
import { clipToHexagon } from '../src/architecture-geometry.js';
import { modelMetrics } from '../src/model-optimization.js';
import { PEACH_SITES,EAVE_PLANE,createPeachPlan,plantCurve,pavilionClearance } from '../src/plant-layout.js';
import { CLOTH_TIE_Y, clothWave, clothProfile } from '../src/cloth.js';
import { installCanvas, loadPlaqueMap, loadMaterialImages } from '../scripts/node-canvas.mjs';

installCanvas();
const surfaceImages = await loadMaterialImages();
const model = buildPavilion({ plaqueMap: await loadPlaqueMap(), surfaceImages });
// V41 browser startup metrics, before any near-detail LOD changes.
// V38 deliberately increased peach-tree detail; retain a bounded 5% regression
// allowance on the actual current model, not the obsolete V7 model.
const baseline = { triangles: 4284046, geometryBytes: 31513295, meshes: 169, textureBytesWithMipmaps: 32505804 };

function fingerprint(root) {
  const hash = createHash('sha256');
  root.traverse(object => {
    if (!object.isMesh) return;
    for (const attribute of Object.values(object.geometry.attributes)) hash.update(Buffer.from(attribute.array.buffer));
    if (object.geometry.index) hash.update(Buffer.from(object.geometry.index.array.buffer));
    if (object.instanceMatrix) hash.update(Buffer.from(object.instanceMatrix.array.buffer));
    if (object.instanceColor) hash.update(Buffer.from(object.instanceColor.array.buffer));
    hash.update(JSON.stringify(object.matrix.toArray()));
  });
  return hash.digest('hex');
}

test('all geometry, normals, indices and transforms are finite and in range', () => {
  model.root.traverse(object => {
    if (!object.isMesh) return;
    const { geometry } = object;
    for (const attribute of Object.values(geometry.attributes)) {
      assert.ok(attribute.count === geometry.attributes.position.count);
      for (const value of attribute.array) assert.ok(Number.isFinite(value), object.name);
    }
    for (const index of geometry.index?.array ?? []) assert.ok(index < geometry.attributes.position.count, object.name);
    const transforms = object.isInstancedMesh ? object.instanceMatrix.array : object.matrix.elements;
    for (const value of transforms) assert.ok(Number.isFinite(value), object.name);
  });
});

test('new tile shells are closed, correctly wound and have nonzero surface area', () => {
  for (const pan of [false, true]) {
    const geometry = clayTileGeometry(pan), edges = new Map();
    const p = geometry.attributes.position, id = index => [p.getX(index), p.getY(index), p.getZ(index)].map(x => x.toFixed(6)).join(',');
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    let signedVolume = 0;
    for (let i = 0; i < geometry.index.count; i += 3) {
      const triangle = [0, 1, 2].map(j => geometry.index.getX(i + j));
      a.fromBufferAttribute(p, triangle[0]); b.fromBufferAttribute(p, triangle[1]); c.fromBufferAttribute(p, triangle[2]);
      assert.ok(b.clone().sub(a).cross(c.clone().sub(a)).lengthSq() > 1e-14);
      signedVolume += a.dot(b.clone().cross(c)) / 6;
      for (let j = 0; j < 3; j++) {
        const from = id(triangle[j]), to = id(triangle[(j + 1) % 3]), key = [from, to].sort().join('|');
        const edge = edges.get(key) || { count: 0, direction: 0 };
        edge.count++; edge.direction += from < to ? 1 : -1; edges.set(key, edge);
      }
    }
    for (const edge of edges.values()) assert.deepEqual(edge, { count: 2, direction: 0 });
    assert.ok(signedVolume > .07 && signedVolume < .10);
  }
});

test('pointed leaves and cupped petals do not contain collapsed triangles', () => {
  for (const geometry of [peachLeafGeometry(), peachBlossomGeometry()]) {
    const p = geometry.attributes.position;
    for (let i = 0; i < geometry.index.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map(j => new THREE.Vector3().fromBufferAttribute(p, geometry.index.getX(i + j)));
      assert.ok(b.sub(a).cross(c.sub(a)).lengthSq() > 1e-16);
    }
  }
});

test('branch UV seam has matching positions and normals at every radius tier', () => {
  for (const [radius, sides] of [[.245, 10], [.026, 8], [.008, 5]]) {
    const geometry = taperedBranchGeometry([new THREE.Vector3(), new THREE.Vector3(.2, .8, .1), new THREE.Vector3(.4, 1.5, 0)], radius, .0015, 12);
    for (let ring = 0; ring <= 12; ring++) for (const attribute of ['position', 'normal']) {
      const values = geometry.attributes[attribute];
      const a = new THREE.Vector3().fromBufferAttribute(values, ring * (sides + 1));
      const b = new THREE.Vector3().fromBufferAttribute(values, ring * (sides + 1) + sides);
      assert.ok(a.distanceTo(b) < 1e-6);
    }
  }
});

test('paving clips to six straight faces, including exact boundary contacts', () => {
  const radius = 3.74, apothem = radius * Math.cos(Math.PI / 6);
  for (let row = -6; row <= 5; row++) for (let column = -4; column <= 4; column++) {
    const x = column * 1.04, z = row * .62;
    const polygon = clipToHexagon([[x,z],[x+1.04,z],[x+1.04,z+.62],[x,z+.62]].map(p => new THREE.Vector2(...p)), radius);
    for (const p of polygon) for (let side = 0; side < 6; side++) {
      const angle = Math.PI / 6 + side * Math.PI / 3;
      assert.ok(p.x * Math.cos(angle) + p.y * Math.sin(angle) <= apothem + 1e-7);
    }
  }
  assert.equal(clipToHexagon([[4,4],[5,4],[5,5],[4,5]].map(p => new THREE.Vector2(...p)), radius).length, 0);
});

test('roof deck is visible from above and has a soffit at the specified depth', () => {
  model.root.updateMatrixWorld(true);
  const theta = Math.PI / 6, r = 3.0, x = Math.cos(theta) * r, z = Math.sin(theta) * r;
  const backing = [], soffits = [];
  model.root.traverse(object => {
    if (object.isMesh && !object.isInstancedMesh && object.parent.name === '六角重檐亭') {
      if (object.material.name === 'tileDark') backing.push(object);
      if (object.material.name === 'darkWood') soffits.push(object);
    }
  });
  const top = new THREE.Raycaster(new THREE.Vector3(x, 10, z), new THREE.Vector3(0,-1,0)).intersectObjects(backing)[0];
  assert.ok(top && top.face.normal.y > 0);
  const underside = new THREE.Raycaster(new THREE.Vector3(x, top.point.y - .1, z), new THREE.Vector3(0,1,0)).intersectObjects(soffits)[0];
  assert.ok(underside && underside.face.normal.y < 0);
  assert.ok(Math.abs(top.point.y - underside.point.y - .055) < 1e-5);
});

test('craft details stay within a bounded budget without removing tiles or garden instances', () => {
  const metrics = modelMetrics(model.root);
  // These are startup model budgets, not total rendered frame geometry.
  for (const key of Object.keys(baseline)) assert.ok(metrics[key] <= Math.ceil(baseline[key] * 1.05), `${key}: ${metrics[key]} exceeds V41 baseline + 5%`);
  const counts = model.root.userData.detailCounts;
  assert.equal(counts.roofTiles,9526);
  const plans=PEACH_SITES.filter(s=>s.id!=='east').map(createPeachPlan);
  assert.ok(counts.springTree.flowers>19000&&counts.springTree.twigs>1200);
  assert.equal(counts.branches,plans.reduce((sum,p)=>sum+p.branches.length,0));
  assert.equal(counts.leaves,plans.reduce((sum,p)=>sum+p.leaves.filter(o=>o.slot<3).length,0));
  assert.equal(counts.blossoms,plans.reduce((sum,p)=>sum+p.flowers.filter(o=>o.slot<2).length,0));
  for(const r of counts.treeAudit.filter(r=>r.id!=='arrival'))assert.ok(r.minimumEaveMargin>=0);
  assert.ok(counts.grass.island>5000 && counts.grass.arrival>45000);
  assert.equal(counts.grass.blades,(counts.grass.island+counts.grass.arrival)*6);
  const size = new THREE.Box3().setFromObject(model.root).getSize(new THREE.Vector3());
  // V51 bears singles and pairs on the eastern peach. Keep its outline
  // and the original horizontal width of the bank deterministic.
  assert.ok(Math.abs(size.x-27.85598373413086)<1e-5&&Math.abs(size.z-43.25480050450176)<1e-5,size.toArray().join(","));
  assert.ok(size.y>=9.490000247955322-1e-5&&size.y<14);
  model.root.traverse(object => {
    if (!object.userData.roofSpec) return;
    // Bright green multipliers must not wrap past 255 into magenta tiles.
    for (const channel of object.geometry.attributes.color.array) assert.ok(channel > 145);
  });
});

test('rebuilding in one session gives identical geometry and placement', async () => {
  const rebuilt = buildPavilion({ plaqueMap: await loadPlaqueMap(), surfaceImages });
  assert.equal(fingerprint(model.root), fingerprint(rebuilt.root));
});

test('moon gate clears the path and curb tops and keeps a solid lintel', () => {
  const gate = model.root.getObjectByName('月洞门·桥头入园');
  const walls = [], color = new THREE.Color('#d6d6c8');
  model.root.traverse(object => { if (object.isMesh && object.material.color.equals(color)) walls.push(object); });
  assert.equal(walls.length,1);
  const masonry = [];
  model.root.traverse(object => { if (object.isMesh && object.material.name.startsWith('月洞门·')) masonry.push(object); });
  for (const [x,y,blocked] of [[-.90,.08,false],[.90,.08,false],[0,.04,false],[0,2.8,true],[0,3.0,true]]) {
    const origin = new THREE.Vector3(x,y,-1).applyMatrix4(gate.matrixWorld);
    const direction = new THREE.Vector3(0,0,1).transformDirection(gate.matrixWorld);
    const hits = new THREE.Raycaster(origin,direction,0,2).intersectObjects(masonry);
    assert.equal(hits.length > 0,blocked,`gate opening at ${x}, ${y}`);
  }
});

test('cloth uniforms advance without uploading vertices; lantern light follows its pivot', () => {
  const cloths = [];
  model.root.traverse(object => { if (object.userData.deforming) cloths.push(object); });
  const versions = cloths.map(cloth => cloth.geometry.attributes.position.version);
  const shader = { uniforms: {}, vertexShader: THREE.ShaderLib.physical.vertexShader };
  cloths[0].material.onBeforeCompile(shader);
  assert.ok(shader.vertexShader.includes('objectNormal.y -= objectNormal.z * clothWave(position.y).y;'));
  model.update(2.3);
  assert.equal(shader.uniforms.uClothTime.value, 2.3);
  assert.deepEqual(cloths.map(cloth => cloth.geometry.attributes.position.version), versions);
  const lamps = [];
  model.root.traverse(object => { if (object.name === '悬灯') lamps.push(object); });
  lamps.forEach((lamp, i) => {
    const center = new THREE.Vector3(0, -.53, 0).applyMatrix4(lamp.matrixWorld);
    assert.ok(center.distanceTo(model.lightPositions[i]) < 1e-8);
  });
});

test('gathered curtains fit their elliptical ties and keep the same wind phase', () => {
  const ties = [];
  model.root.traverse(object => { if (object.userData.clothTiePhase !== undefined) ties.push(object); });
  assert.equal(ties.length,6);
  for (let i = 0; i <= 40; i++) {
    const point = clothProfile(-.38 + i / 40 * .76,CLOTH_TIE_Y), center = clothProfile(0,CLOTH_TIE_Y).z;
    assert.ok((point.x / .085) ** 2 + ((point.z - center) / .0306) ** 2 < 1);
  }
  for (const time of [0,2.3,9.8]) {
    model.update(time);
    for (const tie of ties) {
      const expected = clothProfile(0,CLOTH_TIE_Y).z + clothWave(CLOTH_TIE_Y,time,tie.userData.clothTiePhase).offset;
      assert.ok(Math.abs(tie.position.z - expected) < 1e-8);
    }
  }
});

test('all five railing bays enter their columns at both rail and cap heights', () => {
  model.root.updateMatrixWorld(true);
  const timber=[];model.root.traverse(o=>{if(o.isMesh && ['wood','darkWood'].includes(o.material.name))timber.push(o);});
  const corners=Array.from({length:6},(_,i)=>new THREE.Vector3(Math.cos(i*Math.PI/3)*3.14,0,Math.sin(i*Math.PI/3)*3.14));
  for(let i=0;i<6;i++)if(i!==1) {
    const p=corners[i],q=corners[(i+1)%6],along=q.clone().sub(p).normalize(),out=new THREE.Vector3(along.z,0,-along.x);
    for(const start of [true,false])for(const d of [.18,.195,.212])for(const y of [1.02,1.57,1.626]) {
      const point=(start?p:q).clone().addScaledVector(along,start?d:-d);point.y=y;
      const ray=new THREE.Raycaster(point.addScaledVector(out,.5),out.clone().negate(),.40,.60);
      assert.ok(ray.intersectObjects(timber).length,`daylight at bay ${i}, end ${start}, distance ${d}, height ${y}`);
    }
  }
});

test('connected seat corners cover the complete radial mitre including the outer wedge', () => {
  const seats=[];model.root.traverse(o=>{if(o.isMesh && o.material.name==='darkWood')seats.push(o);});
  for(const i of [0,3,4,5])for(const offset of [-.10,0,.10,.16]) {
    const angle=i*Math.PI/3,r=3.14*.86+offset;
    const ray=new THREE.Raycaster(new THREE.Vector3(Math.cos(angle)*r,1.30,Math.sin(angle)*r),new THREE.Vector3(0,-1,0),0,.10);
    assert.ok(ray.intersectObjects(seats).length,`open corner ${i} at radial offset ${offset}`);
  }
});

test('grass roots follow real top surfaces and interior lawns have no large empty cells', () => {
  const soils=[],points=[],matrix=new THREE.Matrix4();
  model.root.traverse(o=>{
    if(o.isMesh && o.material.name==='soil')soils.push(o);
    if(o.isInstancedMesh && o.name.startsWith('草坪·'))for(let i=0;i<o.count;i++){
      o.getMatrixAt(i,matrix);points.push(new THREE.Vector3().setFromMatrixPosition(matrix).applyMatrix4(o.matrixWorld));
    }
  });
  for(let i=0;i<points.length;i+=67) {
    const p=points[i],hit=new THREE.Raycaster(p.clone().add(new THREE.Vector3(0,.5,0)),new THREE.Vector3(0,-1,0),0,.55).intersectObjects(soils)[0];
    assert.ok(hit && Math.abs(hit.point.y-p.y)<.002,`root ${i} is floating or off the flat soil`);
  }
  const bins=new Map(),cell=.15;
  for(const p of points){const key=`${Math.floor(p.x/cell)},${Math.floor(p.z/cell)}`;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(p);}
  const distance=(x,z)=>{
    let best=Infinity;const ix=Math.floor(x/cell),iz=Math.floor(z/cell);
    for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(const p of bins.get(`${ix+dx},${iz+dz}`)??[])best=Math.min(best,Math.hypot(x-p.x,z-p.z));
    return best;
  };
  // Retain every previous sample and extend west of the new planted bed.
  // The meadow sampler excludes scores above .91. Check both the open
  // lawn and the exclusion instead of asking for grass inside limestone.
  const cover=groundPlan([]);let openIsland=0,bed=0;
  for(const [x0,x1,z0,z1] of [[-7,-3,19,26],[10,12,20,25],[4.3,5.4,-.8,.6],[4.3,5.4,-1.65,-.8]]) {
    for(let x=x0;x<x1;x+=.073)for(let z=z0;z<z1;z+=.073){
      if(z<8&&cover.sample(x,z)>.91){bed++;continue;}
      if(z<8)openIsland++;
      assert.ok(distance(x,z)<.12,`bare lawn at ${x}, ${z}`);
    }
  }
  assert.ok(openIsland>=320&&bed>0);
  for(const {x,z} of points)if(x>4.3&&x<5.4&&z>-.8&&z<.6)
    assert.ok(cover.sample(x,z)<.91001,'no turf planted inside the rock bed');
  for(let i=0;i<120;i++){
    const a=i/120*Math.PI*2;
    if(a>4.2 && a<4.9)continue; // bridge landing
    const irregular=1+Math.sin(a*5+.4)*.025+Math.sin(a*11)*.018;
    const x=2+Math.cos(a)*(13*irregular-.19),z=23+Math.sin(a)*(12.5*irregular-.19);
    assert.ok(distance(x,z)<.18,`unplanted shoreline lobe at ${a}`);
  }
});

// Verify the actual full building mesh against the same support planes used
// by the tree planner. The tree adapter independently audits its own vertices.
test('actual pavilion vertices remain within the planting support planes',()=>{
  const pavilion=model.root.getObjectByName('六角重檐亭'),point=new THREE.Vector3(),matrix=new THREE.Matrix4(),world=new THREE.Matrix4();
  const sites=PEACH_SITES.filter(s=>s.island),maxima=sites.map(()=>-Infinity);
  pavilion.updateWorldMatrix(true,true);
  pavilion.traverse(o=>{if(!o.isMesh)return;
    const count=o.isInstancedMesh?o.count:1,p=o.geometry.attributes.position;
    for(let i=0;i<count;i++){
      if(o.isInstancedMesh){o.getMatrixAt(i,matrix);world.multiplyMatrices(o.matrixWorld,matrix);}else world.copy(o.matrixWorld);
      for(let j=0;j<p.count;j++){
        point.fromBufferAttribute(p,j).applyMatrix4(world);
        assert.ok(pavilionClearance(point.x,point.y,point.z)<=0,`Pavilion vertex outside finite guard: ${o.name}`);
        sites.forEach((site,k)=>{maxima[k]=Math.max(maxima[k],point.x*Math.cos(site.angle)+point.z*Math.sin(site.angle));});
      }
    }
  });
  maxima.forEach((m,i)=>assert.ok(m<EAVE_PLANE,`${sites[i].id}: building projects ${m} beyond guard`));
});
test('branch skin normals point outward and its ends form closed caps',()=>{
  const g=taperedBranchGeometry([new THREE.Vector3(0,0,0),new THREE.Vector3(0,1,0)],.1,.04,8),p=g.attributes.position,n=g.attributes.normal;
  for(let i=0;i<9*11;i++){const radial=new THREE.Vector3(p.getX(i),0,p.getZ(i));assert.ok(radial.dot(new THREE.Vector3().fromBufferAttribute(n,i))>0);}
  const edges=new Map(),key=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(x=>x.toFixed(6)).join(',');
  for(let i=0;i<g.index.count;i+=3)for(let j=0;j<3;j++){const a=key(g.index.getX(i+j)),b=key(g.index.getX(i+(j+1)%3)),k=[a,b].sort().join('|');edges.set(k,(edges.get(k)||0)+1);}
  for(const count of edges.values())assert.equal(count,2);
});
test('planner arc-length lookup agrees with the real Three.js branch centreline',()=>{
  for(const site of PEACH_SITES)for(const b of createPeachPlan(site).branches){const a=plantCurve(b.points),c=new THREE.CatmullRomCurve3(b.points.map(p=>new THREE.Vector3(...p)));for(const u of [0,.13,.37,.61,.89,1])assert.ok(new THREE.Vector3(...a.at(u)).distanceTo(c.getPointAt(u))<1e-6);}
});

test('V20 timber cut integration uses shared standard PBR materials and retains compact bounded UVs',()=>{
  const stats=model.root.userData.detailCounts.timberCuts;
  assert.ok(stats.components>0&&stats.triangles>0&&stats.materials<=2);
  const materials=new Set();let triangles=0;
  model.root.traverse(o=>{if(o.isMesh&&['wood·木端面','darkWood·木端面'].includes(o.material.name)){
    materials.add(o.material);triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
    assert.ok(o.material.isMeshStandardMaterial&&o.material.map&&o.material.normalMap&&o.material.roughnessMap);
    const uv=o.geometry.attributes.uv;for(let i=0;i<uv.count;i++){assert.ok(uv.getX(i)>=0&&uv.getX(i)<=1);assert.ok(uv.getY(i)>=0&&uv.getY(i)<=1);}
  }});
  assert.equal(triangles,stats.triangles);assert.equal(materials.size,stats.materials);
});

test('both court shrub clusters and the weeping willow export bounded pigments',()=>{
  const counts=model.root.userData.detailCounts;
  assert.equal(counts.court.screens,2);
  assert.equal(counts.court.treads,4);
  assert.equal(counts.courtPlants.tresses,216);
  assert.ok(counts.courtPlants.lowest>.45);
  let meshes=0,instances=0;
  model.root.traverse(o=>{
    if(!o.isInstancedMesh||o.material.name!=='庭院·透光叶簇')return;
    meshes++;instances+=o.count;
    const a=o.geometry.attributes.color;
    for(let i=0;i<a.count;i++)for(const channel of [a.getX(i),a.getY(i),a.getZ(i)])
      assert.ok(channel>=0&&channel<=1,o.name);
  });
  assert.equal(meshes,6);
  assert.equal(instances,counts.courtPlants.tresses+counts.courtPlants.shrubSprays);
});

test('finished stair treads and seating stone bear on the walk without missing a riser',()=>{
  const stones=[];
  model.root.updateMatrixWorld(true);
  model.root.traverse(o=>{if(o.isMesh&&['stone','stoneDark'].includes(o.material.name))stones.push(o);});
  const hit=(x,z)=>new THREE.Raycaster(new THREE.Vector3(x,.85,z),new THREE.Vector3(0,-1,0)).intersectObjects(stones,false)[0].point.y;
  for(let i=0;i<4;i++)for(const x of [-.75,0,.75])
    assert.ok(Math.abs(hit(x,3.535+i*.416)-(.677-i*.15425))<.0001);
  assert.ok(Math.abs(hit(0,4.997)-.060)<.0001);
  const {x,z}=new THREE.Vector3(8.38,0,30.32).add(new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),Math.atan2(1.08,5.92)));
  assert.ok(Math.abs(hit(x,z)-.075)<.0001);
});
