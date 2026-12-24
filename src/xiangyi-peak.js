// 相依峰 · local x follows the bank, z faces the viewer across the water.
// Volumes are in metres. The three shoulders share a bed below the grasses.
// Separate erosion channels are cut through both front and back faces.
import * as THREE from 'three';
import { stoneNet } from './limestone.js';
export const peakPose=Object.freeze({x:4.96,z:1.29,yaw:1.055});
const sin=Math.sin,cos=Math.cos,abs=Math.abs,sqrt=Math.sqrt;
const smooth=THREE.MathUtils.smoothstep;
export function toIsland(u,v){
  const {x,z,yaw}=peakPose;
  return [x+u*cos(yaw)+v*sin(yaw),z-u*sin(yaw)+v*cos(yaw)];
}
const merge=(a,b,k)=>Math.min(a,b)-Math.max(0,k-abs(a-b))**2/(4*k);
const bore=(a,b,k)=>-merge(-a,b,k);
function rockField(X,Y,Z) {
  // Domain warp bends the flutes across the strata. Deep cracks follow
  // two sets of joints, while surface pits only erode exposed ridges.
  const x=X+.036*sin(6.8*Y-4*Z)+.021*sin(15*Z+9*X-2*Y)+.015*cos(11*Y+3*X);
  const y=Y-.18*smooth(Y,1.91,2.60)+.038*sin(6*X+3*Z)+.025*cos(13*Z+10*X+Y)+.017*sin(12*Y-4*Z);
  const z=Z+.038*sin(4*Y+8*X)+.022*sin(10*Y-5*X)+.026*cos(11*X+9*Z);
  function wing(cx,cy,cz,rx,ry,rz,lean=0,tilt=0){
    const a=abs((x-cx-lean*(y-cy))/rx),b=abs((y-cy)/ry),c=abs((z-cz-tilt*(y-cy))/rz);
    // Intermediate between a fractured prism and an eroded ellipsoid.
    return (.61*sqrt(a*a+b*b+c*c)+.39*Math.max(a,b,c)-1)*Math.min(rx,ry,rz);
  }
  let d=wing(.02,.08,-.02,1.41,.34,.52,.08);
  d=merge(d,wing(.34,.48,-.06,.55,.79,.44,-.26),.09);
  d=merge(d,wing(.16,1.22,-.06,.46,.83,.33,.13,-.14),.08);
  d=merge(d,wing(-.24,1.69,.005,.52,.52,.38,-.52,.14),.08);
  d=merge(d,wing(-.16,2.115,-.025,.34,.55,.32,.24),.06);
  d=merge(d,wing(-.48,2.165,.04,.21,.39,.27,.22,-.14),.06);
  d=merge(d,wing(.28,1.99,-.105,.245,.39,.24,-.25,.21),.062);
  d=merge(d,wing(.56,1.49,-.04,.297,.54,.31,.27,-.20),.055);
  d=merge(d,wing(-.58,1.12,.06,.205,.63,.27,.06,-.11),.072);
  d=merge(d,wing(-.82,.50,-.09,.43,.48,.39,-.15),.06);
  d=merge(d,wing(-1.003,.74,-.06,.303,.65,.31,.22,-.14),.065);
  d=merge(d,wing(-1.30,.45,.03,.168,.42,.258,.23,-.23),.06);
  d=merge(d,wing(-.48,.49,.139,.57,.35,.34,.43),.09);
  d=merge(d,wing(.95,.55,.115,.35,.55,.26,-.44),.065);
  d=merge(d,wing(1.26,.20,.05,.24,.29,.32,-.11),.045);
  d=merge(d,wing(.71,.98,.17,.207,.45,.18,.26),.045);
  function channel(cx,cy,rx,ry,a,b,lean){
    const v=y-cy-b*z,u=x-cx-a*z-lean*v;
    return (sqrt((u/rx)**2+(v/ry)**2)-1)*Math.min(rx,ry);
  }
  d=bore(d,channel(-.253,1.119,.181,.364,.23,.075,.36),.053);
  d=bore(d,channel(.124,1.785,.107,.217,-.19,.02,-.52),.051);
  d=bore(d,channel(-.237,2.298,.201,.165,.54,-.16,.26),.038);
  d=bore(d,wing(.38,1.16,.31,.174,.345,.21,.57),.043);
  d=bore(d,channel(-.875,.637,.125,.143,.13,-.17,-.21),.038);
  d=bore(d,wing(.685,.594,.334,.205,.204,.178,.61),.045);
  d=bore(d,wing(-.245,.433,.412,.233,.129,.18,.26),.04);
  d=bore(d,wing(-.31,1.74,.381,.16,.28,.22,.44),.052);
  d=bore(d,wing(.063,.79,.395,.195,.26,.17,-.3),.043);
  d=bore(d,wing(-.48,.79,-.29,.33,.4,.16,.52),.047);
  const joint=sin(13*x-4.1*y+sin(z*7)+.64*cos(5*y+2*x));
  const rill=sin(29*x-5.5*y+1.28*cos(9*z+y*5)+.42*sin(11*y));
  const flake=sin(23*z+11*x+2.8*y+.48*sin(y*8));
  const scar=sin(11*y+4.5*x-3*z+.66*sin(8*x+3*z));
  return d+.065*Math.max(0,joint)**4+.018*rill+.018*flake+.038*Math.max(0,scar)**8
      +.014*sin(x*49+y*19-z*37)*cos(y*32-18*z)+.01*sin(53*z+13*y)*sin(39*x-7*y);
}
export function peakGeometry(resolution=65){
  const sx=1.25,sy=1.225,sz=.65,cy=1.135;
  const sample=(x,y,z)=>rockField(x*sx,y*sy+cy,z*sz);
  const g=stoneNet(resolution,sample,0,true);
  g.scale(sx,sy,sz);g.translate(0,cy,0);g.computeVertexNormals();
  const {position:p,normal:n}=g.attributes,uv=[],rgb=[];
  const deep=new THREE.Color('#313f45'),lime=new THREE.Color('#c6cdc8'),moss=new THREE.Color('#758451');
  const color=new THREE.Color();
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n.getX(i),ny=n.getY(i),nz=n.getZ(i);
    let cavity=0;
    for(const h of [.07,.156,.32]){
      const d=rockField(x+h*nx,y+h*ny,z+h*nz);
      cavity+=smooth(1-d/h,.19,1.06);
    }
    cavity/=3;
    const layer=sin(11.11*y+3.5*x-3*z+.7*sin(8*x));
    const streak=sin(20*x+6*z-5*y+cos(13*z+4*y));
    const salt=.47*sin(45*x-12*z+13*y)+.36*sin(26*z+22*y-14*x)+.17*cos(66*y+53*x);
    const lichen=smooth(.45-.50*y+.42*ny+.20*streak+.18*salt+.17*layer+.17*cavity,-.04,.42);
    const v=.61+.108*layer+.091*streak+.11*salt+.216*ny-.42*cavity;
    color.copy(deep).lerp(lime,smooth(v,-.3,1.18)).lerp(moss,.84*lichen)
      .multiplyScalar((1-.64*cavity)*(.52+.48*smooth(y,-.045,.39)));
    rgb.push(color.r,color.g,color.b);
    uv.push(1.18*x-.73*z+.12*y,y*1.39+.40*z+.12*x);
  }
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));
  return g;
}
