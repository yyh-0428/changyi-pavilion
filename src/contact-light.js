import * as THREE from 'three';
import {NOTE,CUP_SCALE,POT_SCALE} from './tea-craft.js';

// Small local volumes are transient CPU data. Voxelise the actual triangles,
// including the backs of overhangs, then sample a cone in front of each vertex.
// Store one byte of sky visibility. Most of the attenuation affects indirect light;
// a smaller diffuse contact term grounds ceramics, railings and seats.
function volume(bounds,step){
  const [x0,y0,z0,x1,y1,z1]=bounds;
  const w=Math.ceil((x1-x0)/step),h=Math.ceil((y1-y0)/step),d=Math.ceil((z1-z0)/step);
  const voxels=new Uint8Array(w*h*d),s=1/step;
  function fill(a,b,c){
    const x=(a.x-x0)*s,y=(a.y-y0)*s,z=(a.z-z0)*s;
    const bx=(b.x-a.x)*s,by=(b.y-a.y)*s,bz=(b.z-a.z)*s;
    const cx=(c.x-a.x)*s,cy=(c.y-a.y)*s,cz=(c.z-a.z)*s;
    const n=Math.ceil(1.3*Math.max(Math.abs(bx),Math.abs(by),Math.abs(bz),Math.abs(cx),Math.abs(cy),Math.abs(cz)))||1;
    for(let i=0;i<=n;i++){
      const q=i/n,xx=x+q*bx,yy=y+q*by,zz=z+q*bz;
      for(let j=0;j<=n-i;j++){
        const t=j/n,X=Math.floor(xx+t*cx),Y=Math.floor(yy+t*cy),Z=Math.floor(zz+t*cz);
        if(X>=0&&X<w&&Y>=0&&Y<h&&Z>=0&&Z<d)voxels[(Z*h+Y)*w+X]=1;
      }
    }
  }
  function sample(x,y,z){
    const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
    if(i<0||j<0||k<0||i>=w-1||j>=h-1||k>=d-1)return 0;
    x-=i;y-=j;z-=k;
    const a=(k*h+j)*w+i,b=a+w*h,f=voxels;
    return (1-z)*((1-y)*((1-x)*f[a]+x*f[a+1])+y*((1-x)*f[a+w]+x*f[a+w+1]))
           +z*((1-y)*((1-x)*f[b]+x*f[b+1])+y*((1-x)*f[b+w]+x*f[b+w+1]));
  }
  function visibility(p,n){
    const x=(p.x-x0)*s-.5,y=(p.y-y0)*s-.5,z=(p.z-z0)*s-.5;
    let hit=0;
    for(let i=0;i<2;i++){
      const reach=i?3.4:1.85,spread=i?2.4:1.25;
      const u=x+n.x*reach,v=y+n.y*reach,w=z+n.z*reach;
      // A normal-aligned cone: remove the normal projection of each axis.
      const a=1-n.x*n.x,b=1-n.y*n.y,c=1-n.z*n.z;
      const xy=spread*n.x*n.y,xz=spread*n.x*n.z,yz=spread*n.y*n.z;
      hit+=(i?.34:.66)*(
        a*(sample(u+a*spread,v-xy,w-xz)+sample(u-a*spread,v+xy,w+xz))+
        b*(sample(u-xy,v+b*spread,w-yz)+sample(u+xy,v-b*spread,w+yz))+
        c*(sample(u-xz,v-yz,w+c*spread)+sample(u+xz,v+yz,w-c*spread)))*.25;
    }
    return Math.max(.36,1-hit*.91);
  }
  return {fill,visibility,bytes:voxels.byteLength};
}

function bakeGroup(group,meshes,bounds,step) {
  group.updateWorldMatrix(true,true);
  const inv=group.matrixWorld.clone().invert(),matrix=new THREE.Matrix4(),normalMatrix=new THREE.Matrix3();
  const grid=volume(bounds,step),a=new THREE.Vector3(),b=a.clone(),c=a.clone();
  let vertices=0,sum=0;
  for(const mesh of meshes){
    const g=mesh.geometry,p=g.attributes.position,ix=g.index;
    matrix.multiplyMatrices(inv,mesh.matrixWorld);
    for(let i=0;i<(ix?.count??p.count);i+=3){
      a.fromBufferAttribute(p,ix?ix.getX(i):i).applyMatrix4(matrix);
      b.fromBufferAttribute(p,ix?ix.getX(i+1):i+1).applyMatrix4(matrix);
      c.fromBufferAttribute(p,ix?ix.getX(i+2):i+2).applyMatrix4(matrix);
      grid.fill(a,b,c);
    }
  }
  for(const mesh of meshes){
    const g=mesh.geometry,{position,normal}=g.attributes,vis=new Uint8Array(position.count);
    matrix.multiplyMatrices(inv,mesh.matrixWorld);normalMatrix.getNormalMatrix(matrix);
    for(let i=0;i<position.count;i++){
      a.fromBufferAttribute(position,i).applyMatrix4(matrix);
      b.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix);
      vis[i]=Math.round(grid.visibility(a,b)*255);sum+=vis[i];
    }
    g.setAttribute('localSky',new THREE.Uint8BufferAttribute(vis,1,true));
    vertices+=vis.length;
  }
  return {vertices,bytes:grid.bytes,mean:vertices?sum/vertices/255:1};
}

// Analytic supplement on broad planar surfaces. The spacing of nearby cup
// feet and the tray is smaller than a whole-building voxel or shadow texel.
const contacts=/*glsl*/`
float contactBox(vec2 p,vec2 halfSize,float penumbra){
  return 1.-smoothstep(0.,penumbra,length(max(abs(p)-halfSize,0.)));
}
float teaShadow(vec3 p){
  float occlusion=0.;
  vec2 q=p.xz+vec2(.65,.70);
  if(abs(p.y-1.435)<.002 && dot(q,q)<.435){
    float plate=length(vec2(q.x,abs(q.y+.005)-.315))/${CUP_SCALE};
    occlusion+=.68*(1.-smoothstep(.065,.136,plate));
    occlusion+=.76*contactBox(q-vec2(.05,0.),vec2(.222,.164),.046);
    occlusion+=.73*(1.-smoothstep(.034,.091,length(q-vec2(-.34,.21))));
    occlusion+=.67*(1.-smoothstep(.048,.091,length(q-vec2(-.30,-.08))));
    vec2 r=p.xz-vec2(${NOTE.x},${NOTE.z});
    r=mat2(${Math.cos(NOTE.angle)},${Math.sin(NOTE.angle)},-${Math.sin(NOTE.angle)},${Math.cos(NOTE.angle)})*r;
    occlusion+=.46*contactBox(r,vec2(${NOTE.width/2},${NOTE.height/2}),.012);
  }
  if(abs(p.y-1.459)<.005)occlusion+=.79*(1.-smoothstep(.064,.129,length(q-vec2(.05,0.))/${POT_SCALE}));
  if(abs(p.y-.683)<.009){
    occlusion+=.67*(1.-smoothstep(.18,.40,length(q)));
    vec2 legs=abs(q)-vec2(.16,.95);
    occlusion+=.59*contactBox(legs,vec2(.03,.073),.085);
    occlusion+=.28*(1.-smoothstep(.25,.82,length(q)));
    float rail=max(abs(p.z),.8660254*abs(p.x)+.5*abs(p.z));
    occlusion+=.22*(1.-smoothstep(.09,.42,abs(rail-2.34)))*smoothstep(1.3,1.5,abs(p.x)+max(0.,2.-p.z));
  }
  return max(.18,1.-occlusion);
}`;

// Fraction of a rough specular lobe intercepted by the closest piece of
// ceramic. The ray is reflected in the polished plane, not the screen.
// A tangent sphere gets a soft footprint that broadens with ray length.
const lacquer=/* glsl */`
float potteryBlock(vec3 p,vec3 d,vec3 center,float radius,float spread){
  vec3 s=center-p;
  float t=max(dot(d,s),0.);
  float dist=length(s-t*d);
  float w=.002+spread*t;
  return (1.-smoothstep(radius-w,radius+w,dist))*radius/(radius+w);
}
float occupiedRay(vec3 p,vec3 d,float spread){
  float b=potteryBlock(p,d,vec3(-.95,1.498,-.78),.06,spread);
  b=max(b,potteryBlock(p,d,vec3(-.99,1.508,-.49),.052,spread));
  b=max(b,potteryBlock(p,d,vec3(-.99,1.583,-.49),.025,spread));
  b=max(b,potteryBlock(p,d,vec3(-.65,1.477,-.39),.045,spread));
  return max(b,potteryBlock(p,d,vec3(-.65,1.477,-1.02),.045,spread));
}
`;
const reflectedCeramics=/* glsl */`
  if(abs(vPavilionShadeWorld.y-1.435)<.0014 &&
     length(vPavilionShadeWorld.xz+vec2(.65,.70))<.649){
    vec3 pos=vPavilionShadeWorld;
    vec3 ray=normalize(pos-cameraPosition);
    ray.y=abs(ray.y);
    float cover=occupiedRay(pos,ray,roughnessFactor*.51);
    float floorSky=teaShadow(pos);
    reflectedLight.indirectSpecular=reflectedLight.indirectSpecular*(1.-cover)
        +vec3(.011,.018,.015)*cover*floorSky;
    reflectedLight.directSpecular*=floorSky;
    #if NUM_DIR_LIGHTS > 0
      vec3 sunDir=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
      float under=occupiedRay(pos,sunDir,.033);
      reflectedLight.directSpecular*=1.-.92*under;
      reflectedLight.directDiffuse*=1.-.42*under;
    #endif
  }
`;

function hook(material){
  const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
  const polished=material.name==='darkWood';
  const table=['darkWood','wood','stone','stoneDark'].includes(material.name);
  material.onBeforeCompile=function(shader,...args){
    previous.call(this,shader,...args);
    shader.vertexShader='attribute float localSky;varying float vLocalSky;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n vLocalSky=localSky;');
    shader.fragmentShader='varying float vLocalSky;\n'+(table?contacts:'')+(polished?lacquer:'')+shader.fragmentShader
      .replace('#include <aomap_fragment>',`#include <aomap_fragment>
        float nearbySky=vLocalSky${table?'*teaShadow(vPavilionShadeWorld)':''};
        reflectedLight.indirectDiffuse*=nearbySky;
        reflectedLight.indirectSpecular*=mix(1.,nearbySky,.67);
        ${table?'reflectedLight.directDiffuse*=mix(1.,nearbySky,.40);':''}
        ${polished?reflectedCeramics:''}`);
  };
  material.customProgramCacheKey=()=>key+'|local-contact-'+Number(table)+'-'+Number(polished);
  material.needsUpdate=true;
}

export function installContactLight(model){
  const pavilion=model.root.getObjectByName('六角重檐亭'),garden=model.root.getObjectByName('临水桃花庭');
  const boat=model.boatRoot.children[0],materials=new Set(),report=[];
  const eligible=m=>m.isMesh&&!m.isInstancedMesh&&!m.userData.dynamic&&
    !/^(bark|lantern|tile|园趣|盆土|岸基|soil|悬灯|桃树)/.test(m.material.name);
  function region(root,bounds,step){
    const meshes=root.children.filter(eligible);
    report.push(bakeGroup(root,meshes,bounds,step));
    for(const m of meshes)materials.add(m.material);
  }
  region(pavilion,[-5,-.35,-5,5,8.6,5],.064);
  region(garden,[-13,-1,-8,17,4,37],.108);
  region(boat,[-7.5,-.8,-2.3,7.5,3.6,2.3],.056);
  // A material may also be shared with a moving tie or lantern. Missing
  // vertex attributes would otherwise read as black in a native GL context.
  for(const root of [model.root,model.boatRoot])root.traverse(m=>{
    if(m.isMesh&&materials.has(m.material)&&!m.geometry.attributes.localSky)
      m.geometry.setAttribute('localSky',new THREE.Uint8BufferAttribute(new Uint8Array(m.geometry.attributes.position.count).fill(255),1,true));
  });
  for(const m of materials)hook(m);
  return report;
}
