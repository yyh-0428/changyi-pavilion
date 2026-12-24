// Differential of the travelling body wave. Fin roots have zero membrane
// weight. The extra zy derivative rolls the tail without detaching its base.
export const fishNormalGLSL=/* glsl */`
vec3 fishDeformFrame(vec3 p,vec3 n,out vec3 resultNormal){
  float raw=(.43-(p.x-.132))/1.19,t=clamp(raw,0.,1.);
  float dt=(raw>0.&&raw<1.)?-1./1.19:0.;
  float a=fishMotion.x-t*5.8,sa=sin(a),ca=cos(a),t2=t*t;
  float amp=.054+clamp(fishMotion.y/.48,0.,1.)*.091,turn=fishMotion.z;
  float envelope=t2*.935+.021;
  float lateral=sa*envelope*amp+turn*t2*.055;
  float zx=dt*(amp*(1.87*t*sa-5.8*envelope*ca)+turn*.11*t);
  float yx=0.,yy=1.,yz=0.,zz=1.,zy=0.;
  if(fishPart>=2.&&fishPart<=5.){
    float side=mod(fishPart,2.)<.5?-1.:1.;
    float dz=abs(p.z)>.064?sign(p.z)*uv.y:0.;
    float spread=max(0.,abs(p.z)-.064)*uv.y;
    float f=fishMotion.x+side*.62-.93*uv.y;
    float fy=sin(f)*.247-.048,fz=side*(cos(f)*.145+side*turn*.103);
    p.y+=fy*spread;lateral+=fz*spread;yz=fy*dz;zz+=fz*dz;
  }
  if(fishPart==1.){
    float q=.063*uv.y,sb=sin(a+.6),cb=cos(a+.6),ay=abs(p.y);
    zy=cos(a+.5)*.23*uv.y;
    zx+=5.8*dt*sin(a+.5)*p.y*.23*uv.y;
    lateral+=zy*p.y;
    yx=-5.8*dt*cb*ay*q;yy+=sb*sign(p.y)*q;p.y+=sb*ay*q;
  }
  resultNormal=normalize(vec3((yy*zz-yz*zy)*n.x+(yz*zx-zz*yx)*n.y+(yx*zy-zx*yy)*n.z,
    zz*n.y-zy*n.z,yy*n.z-yz*n.y));
  p.z+=lateral;return p;
}
`;
export function fishAnalyticNormal(p,n,part,phase,speed,turn,w){
  const raw=(.43-(p[0]-.132))/1.19,t=Math.max(0,Math.min(1,raw)),dt=raw>0&&raw<1?-1/1.19:0;
  const a=phase-t*5.8,amp=.054+Math.max(0,Math.min(1,speed/.48))*.091;
  let zx=dt*(amp*(1.87*t*Math.sin(a)-5.8*(t*t*.935+.021)*Math.cos(a))+turn*.11*t);
  let yx=0,yy=1,yz=0,zz=1,zy=0;
  if(part>=2&&part<=5){
    const side=part%2===0?-1:1,dz=Math.abs(p[2])>.064?Math.sign(p[2])*w:0;
    const f=phase+side*.62-.93*w;
    yz=(Math.sin(f)*.247-.048)*dz;zz+=side*(Math.cos(f)*.145+side*turn*.103)*dz;
  }
  if(part===1){
    const q=.063*w;yx=-5.8*dt*Math.cos(a+.6)*Math.abs(p[1])*q;yy+=Math.sin(a+.6)*Math.sign(p[1])*q;
    zy=Math.cos(a+.5)*.23*w;zx+=5.8*dt*Math.sin(a+.5)*p[1]*.23*w;
  }
  const v=[(yy*zz-yz*zy)*n[0]+(yz*zx-zz*yx)*n[1]+(yx*zy-zx*yy)*n[2],zz*n[1]-zy*n[2],yy*n[2]-yz*n[1]];
  return v.map(x=>x/Math.hypot(...v));
}
