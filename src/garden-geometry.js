import * as THREE from 'three';

// A hollow, tapered ceramic spout. Inner and outer walls share the same curve;
// the mouth rim lies perpendicular to its actual tangent, including in exports.
export function hollowSpoutGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(.078,.070,0), new THREE.Vector3(.123,.093,0), new THREE.Vector3(.172,.170,0),
  ]);
  const rows = 18, sides = 24, thickness = .004;
  const positions = [], normals = [], uvs = [], indices = [];
  const zAxis = new THREE.Vector3(0,0,1);
  const radius = t => THREE.MathUtils.lerp(.030,.020,t);
  const vertex = (point, normal, u, v) => {
    const index = positions.length / 3;
    positions.push(...point); normals.push(...normal); uvs.push(u,v); return index;
  };
  const frame = t => {
    const tangent = curve.getTangent(t).normalize();
    return { point: curve.getPoint(t), tangent, normal: zAxis.clone().cross(tangent).normalize() };
  };
  for (const inner of [false,true]) {
    const base = positions.length / 3;
    for (let row = 0; row <= rows; row++) {
      const t = row / rows, f = frame(t), rad = radius(t) - (inner ? thickness : 0);
      for (let side = 0; side <= sides; side++) {
        const a = (side % sides) / sides * Math.PI * 2;
        const outward = f.normal.clone().multiplyScalar(Math.cos(a)).addScaledVector(zAxis,Math.sin(a));
        const normal = outward.clone().addScaledVector(f.tangent,.01 / curve.getLength()).normalize().multiplyScalar(inner?-1:1);
        vertex(f.point.clone().addScaledVector(outward,rad),normal,side/sides,t);
      }
    }
    for (let row = 0; row < rows; row++) for (let side = 0; side < sides; side++) {
      const a = base + row*(sides+1)+side, b = a+1, c = a+sides+1, d = c+1;
      if (inner) indices.push(a,c,b,b,c,d); else indices.push(a,b,c,b,d,c);
    }
  }
  for (const end of [0,1]) {
    const f = frame(end), normal = f.tangent.clone().multiplyScalar(end?1:-1), base = positions.length / 3;
    for (const inner of [false,true]) for (let side = 0; side <= sides; side++) {
      const a = (side%sides)/sides*Math.PI*2, rad=radius(end)-(inner?thickness:0);
      const p = f.point.clone().addScaledVector(f.normal,Math.cos(a)*rad).addScaledVector(zAxis,Math.sin(a)*rad);
      vertex(p,normal,Math.cos(a)*rad/.06+.5,Math.sin(a)*rad/.06+.5);
    }
    for (let side=0;side<sides;side++) {
      const a=base+side,b=a+1,c=a+sides+1,d=c+1;
      if(end) indices.push(a,b,c,b,d,c); else indices.push(a,c,b,b,c,d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2)); geometry.setIndex(indices);
  geometry.userData.mouth = { point: curve.getPoint(1).toArray(), tangent: curve.getTangent(1).toArray(), outerRadius: radius(1), innerRadius: radius(1)-thickness };
  return geometry;
}

// Three arching standards and three falling sepals form each iris, with a
// folded throat and a lightly rippled margin instead of flattened spheres.
// The three outer falls open out and then droop, the three inner
// standards cup inward. The yellow signal follows the fluted midrib.
export function irisPetalGeometry(upright=false,phase=0) {
  const positions=[],colors=[],uvs=[],indices=[],rows=13,columns=8;
  for(let row=0;row<=rows;row++){
    const t=row/rows,env=Math.sin(Math.PI*t),fan=Math.sqrt(Math.max(0,1-(2*t-1)**2));
    const width=.0029+(upright?.040:.063)*fan*(.48+.67*t);
    for(let c=0;c<=columns;c++){
      const s=c/columns*2-1,u=Math.sign(s)*Math.abs(s)**1.37,edge=Math.abs(u);
      const rib=(1-u*u)*env,ruffle=env*edge**3*Math.sin(19*t+phase+2*u);
      const x=u*width+.0037*Math.sin(phase+4*t)*env;
      const y=upright?.145*t+.009*rib-.008*u*u*t*t:
        .053*Math.sin(Math.PI*t)-.078*t*t+.013*u*u*env+.003*Math.exp(-44*u*u)*env;
      const z=upright?.091*Math.sin(2.28*t)-.024*rib:
        .188*t-.05*t**4-.007*u*u*t;
      positions.push(x+.004*ruffle,y+.007*ruffle,z+.006*ruffle);
      const c0=new THREE.Color(upright?'#bba6dc':'#7b57a3');
      const veins=(.5+.5*Math.cos(19*u+3*t+phase))**3*(1-t);
      c0.lerp(new THREE.Color('#f3e6fa'),(.09+.41*edge**3+.29*(1-t)**2));
      c0.multiplyScalar(.81+.19*t-.23*veins);
      if(!upright)c0.lerp(new THREE.Color('#ffcf55'),Math.exp(-52*u*u)*Math.exp(-((t-.31)**4)/.0019));
      colors.push(c0.r,c0.g,c0.b);uvs.push((u+1)/2,t);
      if(row<rows&&c<columns){
        const a=row*(columns+1)+c,b=a+1,d=a+columns+1;
        indices.push(a,d,b,b,d,d+1);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  for(const [key,array,size] of [['color',colors,3],['position',positions,3],['uv',uvs,2]])
    g.setAttribute(key,new THREE.Float32BufferAttribute(array,size));
  g.setIndex(indices);g.computeVertexNormals();return g;
}

export function createGardenLeafSurface() {
  const width=128,height=256,canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(width,height),heights=new Float32Array(width*height);
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const u=x/(width-1),v=y/(height-1),distance=Math.abs(u-.5);
    const midrib=Math.exp(-distance*150), sideVein=Math.exp(-Math.abs(Math.sin((v-distance*.39)*Math.PI*15))*24)*(1-midrib);
    const fibre=(Math.sin(x*1.37+y*.79)+Math.sin(x*.71-y*1.57))*.5;
    const tone=.83+v*.07-distance*.12+midrib*.12+sideVein*.035+fibre*.008;
    const at=(y*width+x)*4;
    image.data.set([Math.min(255,tone*255),Math.min(255,(tone+.018)*255),Math.min(255,(tone-.055)*255),255],at);
    heights[y*width+x]=.5+midrib*.10+sideVein*.04+fibre*.004;
  }
  ctx.putImageData(image,0,0);
  const map=new THREE.CanvasTexture(canvas);map.name='园趣·细叶脉络';map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  const nc=document.createElement('canvas');nc.width=width;nc.height=height;
  const nctx=nc.getContext('2d'),pixels=nctx.createImageData(width,height);
  const sample=(x,y)=>heights[Math.min(height-1,Math.max(0,y))*width+Math.min(width-1,Math.max(0,x))];
  for(let y=0;y<height;y++) for(let x=0;x<width;x++) {
    const normal=new THREE.Vector3((sample(x-1,y)-sample(x+1,y))*2,(sample(x,y+1)-sample(x,y-1))*2,1).normalize();
    pixels.data.set([Math.round((normal.x*.5+.5)*255),Math.round((normal.y*.5+.5)*255),Math.round((normal.z*.5+.5)*255),255],(y*width+x)*4);
  }
  nctx.putImageData(pixels,0,0);const normalMap=new THREE.CanvasTexture(nc);normalMap.name='园趣·叶脉微表面';normalMap.anisotropy=4;
  return {map,normalMap};
}
