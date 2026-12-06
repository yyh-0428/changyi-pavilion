// Small-slope geometric optics approximation for three unresolved capillary /
// gravity waves. Jacobian of surface-to-bed refracted rays; bounded to avoid
// singular point caustics and averaged out in distant or deep water.
const waves=Object.freeze([[.932,.362,10.5,.0045,2.5],[-.479,.878,8.1,.0065,2.0],[.267,.964,5.55,.0075,1.5]]);
export function causticFocus(x,z,time,depth,ior=1.333){
  const path=Math.min(2.4,Math.max(0,depth))*(1-1/ior);let xx=1,zz=1,xz=0;
  for(const [dx,dz,k,a,omega] of waves){const h=-a*k*k*Math.cos(k*(dx*x+dz*z)-time*omega)*path;xx+=h*dx*dx;zz+=h*dz*dz;xz+=h*dx*dz;}
  const determinant=xx*zz-xz*xz;
  return Math.max(.66,Math.min(1.8,1/Math.max(.52,determinant)));
}
export function causticGain(x,z,time,depth,weight,ior=1.333){
  const w=Math.max(0,Math.min(1,weight))*Math.exp(-Math.max(0,depth)*.85);
  return 1+(causticFocus(x,z,time,depth,ior)-1)*w;
}
