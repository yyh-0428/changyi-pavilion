import {SUN_DIRECTION,SUN_GLSL} from './scenic-composition.js';
// World-space valley fog. The compact ellipsoids are placed in surveyed
// depressions of this procedural terrain, NOT in camera or screen coordinates.
// Density = extinction * max(0, 1 - |localPosition|^2)^2. The exact clipped
// ray integral avoids temporal noise, layer cards and ray-march banding.
// Each row: x,z, valley floor, centre height above floor, horizontal radii
// along/across valley, vertical radius, horizontal yaw (deg), extinction/m.
// Adjacent lobes form irregular shallow fog banks, rather than a uniform ring.
const placements=[
 // Outer valleys retain deep, quiet pockets. The additional inner cells lie
 // at real saddles visible from the established orbit, not on a uniform ring.
 [157,-8,5.75,4.0,25,17,7.4,0,.038], [152,65,3.81,4.0,25,14,7.0,23,.034],
 [159,159,1.78,4.0,32,18,6.4,45,.032], [0,169,7.56,4.5,28,19,8.0,90,.042],
 [-95,186,8.54,4.0,32,18,7.7,117,.034], [-154,69,19.92,3.0,22,13,6.2,156,.027],
 [-232,-24,5.82,4.4,35,17,7.5,186,.039], [-140,-71,4.68,4.0,29,17,7.2,207,.039],
 [-92,-92,7.39,4.5,19,17,8.0,225,.047], [-80,-139,3.55,4.5,30,21,8.2,240,.050],
 [-28,-179,8.08,4.5,39,21,8.2,261,.040], [-16,-156,4.26,3.6,25,13,5.8,264,.026],
 [25,-159,7.63,4.0,30,17,7.6,279,.034], [57,-129,9.53,4.0,21,15,7.5,295,.037],
 [93,-84,11.42,3.0,18,14,6.0,318,.028], [198,-53,24.55,2.5,25,13,5.5,345,.025],
];
export const MIST_CELLS=Object.freeze(placements.map(([x,z,floor,lift,rx,rz,ry,yaw,sigma])=>Object.freeze({x,y:Math.max(ry+.35,floor+lift),z,floor,rx,ry,rz,cos:Math.cos(yaw*Math.PI/180),sin:Math.sin(yaw*Math.PI/180),sigma})));
export const MIST_NIGHT_SCALE=1.22;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const primitive=u=>u*(1+u*u*(-2/3+u*u/5));
function local(c,p){return [(c.cos*p[0]+c.sin*p[2])/c.rx,p[1]/c.ry,(-c.sin*p[0]+c.cos*p[2])/c.rz];}
// Ray direction must be unit length. t0/t1 are distances in world metres.
export function mistCellIntegral(cell,origin,direction,t0,t1){
 const p=local(cell,[origin[0]-cell.x,origin[1]-cell.y,origin[2]-cell.z]),v=local(cell,direction);
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),a=dot(v,v),mid=-dot(p,v)/a;
 const near=p.map((x,i)=>x+mid*v[i]),m=1-dot(near,near);if(m<=0)return 0;
 const half=Math.sqrt(m/a),lo=Math.max(t0,mid-half),hi=Math.min(t1,mid+half);if(hi<=lo)return 0;
 return Math.max(0,cell.sigma*m*m*half*(primitive(clamp((hi-mid)/half,-1,1))-primitive(clamp((lo-mid)/half,-1,1))));
}
export function mistDensity(point,cell){const q=local(cell,[point[0]-cell.x,point[1]-cell.y,point[2]-cell.z]),s=Math.max(0,1-q.reduce((a,b)=>a+b*b,0));return cell.sigma*s*s;}
export function mistOpticalDepth(origin,point,night=false,cells=MIST_CELLS){const delta=point.map((x,i)=>x-origin[i]),len=Math.hypot(...delta);if(len<1e-8)return 0;const dir=delta.map(x=>x/len);return cells.reduce((s,c)=>s+mistCellIntegral(c,origin,dir,0,len),0)*(night?MIST_NIGHT_SCALE:1);}
export function mistSource(dir,night=false){
 const l=night?[-.445,.199,-.873]:SUN_DIRECTION;const phase=Math.pow(Math.max(0,dir.reduce((s,x,i)=>s+x*l[i],0)),4);
 const base=night?[.023,.039,.055]:[.255,.305,.330],warm=night?[.008,.014,.020]:[.100,.060,.020];return base.map((x,i)=>x+warm[i]*phase);
}
const fl=x=>Number(x).toFixed(7);
const calls=MIST_CELLS.map(c=>`tau+=mistEllipsoid(eye,dir,limit,vec3(${fl(c.x)},${fl(c.y)},${fl(c.z)}),vec3(${fl(1/c.rx)},${fl(1/c.ry)},${fl(1/c.rz)}),vec2(${fl(c.cos)},${fl(c.sin)}),${fl(c.sigma)});`).join('\n');
export const valleyMistGLSL=/* glsl */`
float mistPrimitive(float u){float s=u*u;return u*(1.+s*(-.6666666667+s*.2));}
float mistEllipsoid(vec3 eye,vec3 dir,float limit,vec3 center,vec3 invR,vec2 rot,float sigma){
  // A fast enclosing-sphere test rejects most valleys before the full integral.
  vec3 delta=center-eye;float along=dot(delta,dir),r=1./min(min(invR.x,invR.y),invR.z);
  if(along < -r || along > limit+r || dot(delta-dir*along,delta-dir*along)>=r*r)return 0.;
  vec3 p=-delta;
  p=vec3(dot(p.xz,rot),p.y,dot(p.xz,vec2(-rot.y,rot.x)))*invR;
  vec3 v=vec3(dot(dir.xz,rot),dir.y,dot(dir.xz,vec2(-rot.y,rot.x)))*invR;
  float a=dot(v,v),mid=-dot(p,v)/a;vec3 q=p+v*mid;float m=1.-dot(q,q);
  if(m<=0.)return 0.;
  float halfSpan=sqrt(m/a),lo=max(0.,mid-halfSpan),hi=min(limit,mid+halfSpan);
  if(hi<=lo)return 0.;
  float u=clamp((lo-mid)/halfSpan,-1.,1.),w=clamp((hi-mid)/halfSpan,-1.,1.);
  return max(0.,sigma*m*m*halfSpan*(mistPrimitive(w)-mistPrimitive(u)));
}
float valleyOpticalDepth(vec3 eye,vec3 dir,float limit,float night){
  float tau=0.;
  ${calls}
  return tau*mix(1.,${fl(MIST_NIGHT_SCALE)},night);
}
vec3 valleyMist(vec3 surface,vec3 eye,vec3 dir,float limit,float night){
  float tau=valleyOpticalDepth(eye,dir,limit,night);
  vec3 l=mix(${SUN_GLSL},vec3(-.445,.199,-.873),night);
  float phase=pow(max(0.,dot(dir,l)),4.);
  vec3 source=mix(vec3(.255,.305,.330),vec3(.023,.039,.055),night)+mix(vec3(.100,.060,.020),vec3(.008,.014,.020),night)*phase;
  return mix(source,surface,exp(-tau));
}
`;
// Atmosphere must participate on sky rays as well as terrain rays, otherwise a
// fog bank would be artificially clipped at the outline of a distant ridge.
export function mistNightSky(fragment){const anchor='gl_FragColor=vec4(atmosphere.rgb+celestial*atmosphere.a,1.0);';if(!fragment.includes(anchor))throw Error('Night sky composite changed');return valleyMistGLSL+fragment.replace(anchor,'gl_FragColor=vec4(valleyMist(atmosphere.rgb+celestial*atmosphere.a,cameraPosition,d,1200.,1.),1.0);');}
export const mistDaySkyFragment=valleyMistGLSL+/* glsl */`
  varying vec3 skyRay;
  uniform samplerCube skyProbe;
  void main(){vec3 d=normalize(skyRay);vec3 sky=textureCube(skyProbe,d).rgb;
    gl_FragColor=vec4(valleyMist(sky,cameraPosition,d,1200.,0.),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
