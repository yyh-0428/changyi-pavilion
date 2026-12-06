// Analytic cofactor of the exact V36 swimming deformation. UV is a material
// coordinate held fixed, matching the legacy finite-difference normal.
// No change to body pose, fin insertion or the simulation collision envelope.
export const fishNormalGLSL=/* glsl */`
// Position and inverse-transpose normal in one pass, sharing the gait phase.
vec3 fishDeformFrame(vec3 p,vec3 n,out vec3 resultNormal){
  float raw=(.43-(p.x-.132))/1.04,t=clamp(raw,0.,1.);
  float dt=(raw>0.&&raw<1.)?-1./1.04:0.;
  float a=fishMotion.x-t*5.4,sa=sin(a),ca=cos(a),t2=t*t;
  float amp=.013+clamp(fishMotion.y/.48,0.,1.)*.027,turn=fishMotion.z;
  float envelope=t2*.78+.02;
  float lateral=sa*envelope*amp+turn*t2*.029;
  float zx=dt*(amp*(1.56*t*sa-5.4*envelope*ca)+turn*.058*t);
  float yx=0.,yy=1.,yz=0.,zz=1.;
  if(fishPart>=2.&&fishPart<=5.){
    float side=mod(fishPart,2.)<.5?-1.:1.;
    float dz=abs(p.z)>.064?sign(p.z)*uv.y:0.;
    float spread=max(0.,abs(p.z)-.064)*uv.y;
    float fy=sin(fishMotion.x*.56+side*.8)*.17,fz=side*sin(fishMotion.x*.56)*.055;
    p.y+=fy*spread;lateral+=fz*spread;yz=fy*dz;zz+=fz*dz;
  }
  if(fishPart==1.){
    float q=.035*uv.y,sb=sin(a+.6),cb=cos(a+.6),ay=abs(p.y);
    yx=-5.4*dt*cb*ay*q;yy+=sb*sign(p.y)*q;p.y+=sb*ay*q;
  }
  resultNormal=normalize(vec3(yy*zz*n.x+(yz*zx-zz*yx)*n.y-zx*yy*n.z,zz*n.y,yy*n.z-yz*n.y));
  p.z+=lateral;return p;
}
`;
export function fishAnalyticNormal(p,n,part,phase,speed,turn,w){
  const raw=(.43-(p[0]-.132))/1.04,t=Math.max(0,Math.min(1,raw)),dt=raw>0&&raw<1?-1/1.04:0,a=phase-t*5.4,amp=.013+Math.max(0,Math.min(1,speed/.48))*.027;
  const zx=dt*(amp*(1.56*t*Math.sin(a)-5.4*(t*t*.78+.02)*Math.cos(a))+turn*.058*t);
  let yx=0,yy=1,yz=0,zz=1;
  if(part>=2&&part<=5){const side=part%2===0?-1:1,dz=Math.abs(p[2])>.064?Math.sign(p[2])*w:0;yz=Math.sin(phase*.56+side*.8)*.17*dz;zz+=side*Math.sin(phase*.56)*.055*dz;}
  if(part===1){const q=.035*w;yx=-5.4*dt*Math.cos(a+.6)*Math.abs(p[1])*q;yy+=Math.sin(a+.6)*Math.sign(p[1])*q;}
  const v=[yy*zz*n[0]+(yz*zx-zz*yx)*n[1]-zx*yy*n[2],zz*n[1],yy*n[2]-yz*n[1]];return v.map(x=>x/Math.hypot(...v));
}
