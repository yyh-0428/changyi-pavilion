import {turnedSurface} from './tea-surfaces.js';
import * as THREE from 'three';
import { chamferedBoxData } from './solid-box-v20.js';

// Six original planes, twelve edge chamfers and eight corner cuts. All vertices
// stay inside the original box, so existing joints and clearances cannot grow.
export function beveledBoxGeometry(width, height, depth, radius = .003) {
  const data=chamferedBoxData(width,height,depth,radius),geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(data.position,3));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(data.normal,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(data.uv,2));geometry.setIndex(data.index);return geometry;
}

export function hexRingGeometry(radius, width, height) {
  const outer = radius + width / (2 * Math.cos(Math.PI / 6)), inner = radius - width / (2 * Math.cos(Math.PI / 6));
  const shape = new THREE.Shape(), hole = new THREE.Path();
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    if (!i) { shape.moveTo(Math.cos(a) * outer, Math.sin(a) * outer); hole.moveTo(Math.cos(-a) * inner, Math.sin(-a) * inner); }
    else { shape.lineTo(Math.cos(a) * outer, Math.sin(a) * outer); hole.lineTo(Math.cos(-a) * inner, Math.sin(-a) * inner); }
  }
  shape.closePath(); hole.closePath(); shape.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, steps: 1 });
  geometry.rotateX(-Math.PI / 2); geometry.translate(0, -height / 2, 0);
  const { position: p, normal: n, uv } = geometry.attributes;
  // Assign each face to its own mitred beam, with longitudinal grain.
  const step = Math.PI / 3;
  for (let i = 0; i < p.count; i += 3) {
    const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
    const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    const a = (Math.floor((Math.atan2(cz, cx) + Math.PI * 2) / step) + .5) * step;
    for (let j = i; j < i + 3; j++) {
      const along = -Math.sin(a) * p.getX(j) + Math.cos(a) * p.getZ(j);
      const across = Math.abs(n.getY(j)) > .5 ? Math.cos(a) * p.getX(j) + Math.sin(a) * p.getZ(j) : p.getY(j);
      uv.setXY(j, across / .22, along / 2);
    }
  }
  return geometry;
}

export function joinedLatticeGeometry(width, height, bar = .033, depth = .033) {
  // Extrude the union outline as one solid. Cutting three separate bars left
  // daylight through the crossing, even though their front faces looked joined.
  const length = Math.hypot(width, height), w = width / 2, h = height / 2;
  const nx = height / length * bar / 2, ny = width / length * bar / 2;
  const ix = bar * length / (2 * height), iy = bar * length / (2 * width);
  const points = [[w+nx,h-ny],[w-nx,h+ny],[0,iy],[-w+nx,h+ny],[-w-nx,h-ny],[-ix,0],
    [-w-nx,-h+ny],[-w+nx,-h-ny],[0,-iy],[w-nx,-h-ny],[w+nx,-h+ny],[ix,0]];
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(p => new THREE.Vector2(...p))), { depth, bevelEnabled: false, steps: 1 });
  geometry.translate(0, 0, -depth / 2); return geometry;
}

// Local X faces outward and Z follows a hexagonal bay. Both ends share the
// radial mitre plane with their neighbours, including offset seat planks.
export function miterHexBeam(geometry, length, offset = 0) {
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * (1 + 2 * (p.getX(i) + offset) * Math.tan(Math.PI / 6) / length));
  geometry.computeVertexNormals(); return geometry;
}

// Neighbouring slabs share a curve cross-section, with an explicit narrow joint.
export function pathSlabGeometry(curve, start, end, left, right, thickness, startFrame) {
  const positions = [], indices = [], uvs = [];
  for (let layer = 0; layer < 2; layer++) for (let i = 0; i <= 2; i++) {
    const t = THREE.MathUtils.lerp(start, end, i / 2), p = curve.getPointAt(t), direction = curve.getTangentAt(t);
    const across = new THREE.Vector3(direction.z, 0, -direction.x).normalize();
    if (i === 0 && startFrame) { p.copy(startFrame.point); across.copy(startFrame.across); }
    for (const offset of [left, right]) {
      const point = p.clone().addScaledVector(across, offset); positions.push(point.x, point.y + (layer ? -.5 : .5) * thickness, point.z); uvs.push(point.x, point.z);
    }
  }
  for (let i = 0; i < 2; i++) {
    const a = i * 2; indices.push(a,a+2,a+1,a+1,a+2,a+3, a+6,a+7,a+8,a+7,a+9,a+8);
  }
  const boundary = [0,1,3,5,4,2];
  for (let i = 0; i < boundary.length; i++) {
    const a = boundary[i], b = boundary[(i + 1) % boundary.length], offset = positions.length / 3;
    const edgeLength = new THREE.Vector3(...positions.slice(a*3,a*3+3)).distanceTo(new THREE.Vector3(...positions.slice(b*3,b*3+3)));
    for (const vertex of [a,b,a+6,b+6]) positions.push(...positions.slice(vertex*3,vertex*3+3));
    uvs.push(0,thickness,edgeLength,thickness,0,0,edgeLength,0);
    indices.push(offset,offset+1,offset+2,offset+1,offset+3,offset+2);
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions,3)); geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2)); geometry.setIndex(indices); geometry.computeVertexNormals(); return geometry;
}

// The perimeter stays inside the original cut; both top and side faces catch
// light along a real narrow chamfer instead of a painted outline.
export function dressedSlabGeometry(top, thickness, bevel = .004, topTriangles) {
  const r = Math.min(bevel, thickness / 4);
  const contour = top.map(p => new THREE.Vector2(p.x, p.z));
  const ccw = THREE.ShapeUtils.area(contour) > 0;
  const inner = top.map((p, i) => {
    const prev = contour[(i + top.length - 1) % top.length], curr = contour[i], next = contour[(i + 1) % top.length];
    const a = curr.clone().sub(prev).normalize(), b = next.clone().sub(curr).normalize();
    const na = new THREE.Vector2(-a.y, a.x).multiplyScalar(ccw ? 1 : -1);
    const nb = new THREE.Vector2(-b.y, b.x).multiplyScalar(ccw ? 1 : -1);
    const shift = na.clone().add(nb).multiplyScalar(r / Math.max(.15, 1 + na.dot(nb)));
    if (shift.length() > r * 2.5) shift.setLength(r * 2.5);
    return p.clone().add(new THREE.Vector3(shift.x, 0, shift.y));
  });
  const rings = [inner, top.map(p => p.clone().add(new THREE.Vector3(0, -r, 0))), top.map(p => p.clone().add(new THREE.Vector3(0, r - thickness, 0))), inner.map(p => p.clone().add(new THREE.Vector3(0, -thickness, 0)))];
  const positions = [], uvs = [], indices = [];
  const center = top.reduce((sum, p) => sum.add(p), new THREE.Vector3()).multiplyScalar(1 / top.length);
  function face(vertices, expected) {
    if (vertices[1].clone().sub(vertices[0]).cross(vertices[2].clone().sub(vertices[0])).dot(expected) < 0) vertices.reverse();
    const start = positions.length / 3;
    const horizontal = Math.abs(expected.y) > .9;
    for (const p of vertices) { positions.push(p.x, p.y, p.z); uvs.push(horizontal ? p.x * 1.3 : (Math.abs(expected.x) > Math.abs(expected.z) ? p.z : p.x) * 1.3, horizontal ? p.z * 1.3 : p.y * 1.3); }
    for (let i = 1; i < vertices.length - 1; i++) indices.push(start, start + i, start + i + 1);
  }
  const triangles = topTriangles || THREE.ShapeUtils.triangulateShape(inner.map(p => new THREE.Vector2(p.x, p.z)), []);
  for (const triangle of triangles) {
    face(triangle.map(i => rings[0][i]), new THREE.Vector3(0, 1, 0));
    face(triangle.map(i => rings[3][i]), new THREE.Vector3(0, -1, 0));
  }
  for (let level = 0; level < 3; level++) for (let i = 0; i < top.length; i++) {
    const j = (i + 1) % top.length, out = top[i].clone().add(top[j]).multiplyScalar(.5).sub(center); out.y = 0;
    face([rings[level][i], rings[level][j], rings[level + 1][j], rings[level + 1][i]], out);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals(); return geometry;
}

export function dressedPathSlabGeometry(curve, start, end, left, right, thickness, startFrame) {
  const source = pathSlabGeometry(curve, start, end, left, right, thickness, startFrame);
  const top = [0, 1, 3, 5, 4, 2].map(i => new THREE.Vector3().fromBufferAttribute(source.attributes.position, i));
  const geometry = dressedSlabGeometry(top, thickness, Math.min(.005, (right - left) * .06), [[0, 1, 5], [1, 2, 5], [5, 2, 4], [2, 3, 4]]);
  source.dispose(); return geometry;
}

// Clip a paving rectangle to the six faces of a point-on-X regular hexagon.
export function clipToHexagon(points, radius) {
  const apothem = radius * Math.cos(Math.PI / 6);
  let polygon = points.map(point => point.clone());
  for (let side = 0; side < 6 && polygon.length; side++) {
    const angle = Math.PI / 6 + side * Math.PI / 3;
    const nx = Math.cos(angle), nz = Math.sin(angle), output = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i], b = polygon[(i + 1) % polygon.length];
      const da = a.x * nx + a.y * nz - apothem, db = b.x * nx + b.y * nz - apothem;
      if (da <= 1e-9) output.push(a);
      if ((da < -1e-9 && db > 1e-9) || (da > 1e-9 && db < -1e-9)) output.push(a.clone().lerp(b, da / (da - db)));
    }
    polygon = output;
  }
  return polygon.filter((p, i) => p.distanceToSquared(polygon[(i + 1) % polygon.length]) > 1e-12);
}

export function pavingStoneGeometry(points) {
  // Tiny cut boundary fragments use a proportionally smaller chamfer.
  const shortest = Math.min(...points.map((p, i) => p.distanceTo(points[(i + 1) % points.length])));
  const geometry = dressedSlabGeometry(points.map(p => new THREE.Vector3(p.x, .012, p.y)), .012, Math.min(.0025, shortest * .08));
  // A consistent world scale for stone grain, including cut boundary stones.
  const { position, normal, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    if (Math.abs(normal.getY(i)) > .5) uv.setXY(i, position.getX(i) * 1.3, position.getZ(i) * 1.3);
    else uv.setXY(i, (Math.abs(normal.getX(i)) > .5 ? position.getZ(i) : position.getX(i)) * 1.3, position.getY(i) * 1.3);
  }
  return geometry;
}

export const PAVING_TOP=.683;
// Turned plinth in a single closed section. The petal ribs emerge from the
// shoulder, fade before the bearing and meet the same vertices as the fillet.
export function columnBaseGeometry() {
  const profile=[[0,0],[.258,0],[.272,.005],[.28,.015],[.282,.027],
    [.28,.035],[.274,.039],[.273,.045],[.278,.051],[.28,.062],
    [.279,.081],[.269,.098],[.252,.110],[.233,.121],[.216,.138],
    [.207,.154],[.204,.169],[.203,.186],[.205,.200],[.21,.209],
    [.213,.215],[.213,.222],[.207,.228],[.204,.230],[.204,.235],
    [.214,.239],[.217,.245],[.217,.257],[.213,.264],[.202,.272],
    [.198,.279],[.194,.285],[.188,.287],[0,.287]];
  const g=turnedSurface(profile,48),{position:p,uv}=g.attributes,n=profile.length;
  for(let i=0;i<p.count;i++){
    const t=uv.getX(i),y=p.getY(i),x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);
    const a=t*Math.PI*2,foot=i%n;
    const band=[0,.14,.52,.86,1,.72,.4,.12,0][foot-9]??0;
    const wear=(.00063*Math.sin(7*a+y*35)+.00048*Math.cos(17*a-y*20))*(foot<2||foot>=31?0:1);
    const scale=1+(wear+band*(.0048+.0048*Math.cos(12*a)))/Math.max(.1,r);
    p.setXYZ(i,x*scale,y,z*scale);
    if(foot<2||foot>=32)uv.setXY(i,x*1.3,z*1.3);
    else uv.setXY(i,t*2,y*1.3);
  }
  g.computeVertexNormals();
  const normal=g.attributes.normal;
  for(let k=0;k<n;k++){
    const j=n*48+k;
    const sum=new THREE.Vector3().fromBufferAttribute(normal,k).add(new THREE.Vector3().fromBufferAttribute(normal,j));
    if(k===0||k===n-1){
      for(let ix=k;ix<p.count;ix+=n)normal.setXYZ(ix,0,k===0?-1:1,0);
    }else{
      sum.normalize();normal.setXYZ(k,sum.x,sum.y,sum.z);normal.setXYZ(j,sum.x,sum.y,sum.z);
    }
  }
  return g;
}

export function timberColumnGeometry() {
  const geometry=turnedSurface([
    [0,0],[.169,0],[.174,.021],[.176,.186],[.177,.30],[.176,.62],
    [.171,1.2],[.157,2.35],[.142,3.19],[.14,3.35],[0,3.35]
  ],40);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, uv.getX(i) * 3, position.getY(i) / 2.45);
  return geometry;
}

export function collarGeometry(radius,h){
  const a=radius,b=h/2;
  return turnedSurface([[a-.012,-b],[a-.003,-b],[a,-b+.002],[a,-b+.005],
    [a-.002,-b+.008],[a-.001,-b+.011],[a-.001,b-.011],[a-.002,b-.008],
    [a,b-.005],[a,b-.002],[a-.003,b],[a-.012,b],[a-.012,-b]],40);
}

export function bracketArmGeometry(length) {
  const half = length / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-half, .052); shape.lineTo(half, .052);
  shape.lineTo(half, -.003);
  shape.quadraticCurveTo(half - .07, -.003, half - .12, -.07);
  shape.lineTo(-half + .12, -.07);
  shape.quadraticCurveTo(-half + .07, -.003, -half, -.003);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: .145, bevelEnabled: false, curveSegments: 3, steps: 1 });
  geometry.translate(0, 0, -.0725); return geometry;
}

export function bridgeHeight(t) { return -.03 + Math.sin(t * Math.PI) * .46; }

export function archStoneGeometry(start, end) {
  // The joint follows the curve's normal, so adjacent voussoirs meet without box overlap.
  const point = (t, side) => {
    const slope = Math.cos(t * Math.PI) * .46 * Math.PI / 6.5;
    const length = Math.hypot(1, slope);
    const z = 5 + t * 6.5 - side * .16 * slope / length;
    const y = bridgeHeight(t) - .24 + side * .16 / length;
    return new THREE.Vector2(-z, y);
  };
  const points = [];
  for (let i = 0; i <= 2; i++) points.push(point(THREE.MathUtils.lerp(start, end, i / 2), 1));
  for (let i = 2; i >= 0; i--) points.push(point(THREE.MathUtils.lerp(start, end, i / 2), -1));
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(points), { depth: .21, bevelEnabled: false, steps: 1 });
  geometry.rotateY(Math.PI / 2); geometry.translate(-.105, 0, 0); return geometry;
}
