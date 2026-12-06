// Shared physical parameters, metres and linear RGB. These describe a calm
// ornamental freshwater pond, not an ocean or a measured water sample.
export const WATER_LEVEL = -.15;
export const LAKE_OPTICS = Object.freeze({
  ior: 1.333,
  absorption: Object.freeze([.43,.20,.13]),
  scatterDay: Object.freeze([.036,.078,.067]),
  scatterNight: Object.freeze([.015,.029,.030]),
  maxPath: 45,
});
export function waterFresnel(cosine,ior=LAKE_OPTICS.ior) {
  const c=Math.max(0,Math.min(1,cosine));
  const t=Math.sqrt(Math.max(0,1-(1-c*c)/(ior*ior)));
  const rs=(c-ior*t)/(c+ior*t),rp=(ior*c-t)/(ior*c+t);
  return (rs*rs+rp*rp)*.5;
}
export function waterPath(verticalDepth,cosine,ior=LAKE_OPTICS.ior) {
  const c=Math.max(0,Math.min(1,cosine));
  return Math.min(LAKE_OPTICS.maxPath,Math.max(0,verticalDepth)/Math.sqrt(1-(1-c*c)/(ior*ior)));
}
export function waterTransmission(path) {
  return LAKE_OPTICS.absorption.map(a=>Math.exp(-a*Math.max(0,path)));
}
export function surfaceWave(x,z,time) {
  const a=x*.83+z*.37-time*.77,b=x*-.49+z*1.17-time*.95;
  return {height:WATER_LEVEL+Math.sin(a)*.014+Math.sin(b)*.008,
    dx:Math.cos(a)*.83*.014-Math.cos(b)*.49*.008,
    dz:Math.cos(a)*.37*.014+Math.cos(b)*1.17*.008};
}

// Redistribute the existing grid toward the pavilion/bridge, keeping its
// outer extent and triangle count. This resolves near-field waves without
// spending more vertices on the horizon. Input u is in [-1, 1].
export function pondGridCoordinate(u,focus=0,halfExtent=120){
  const t=Math.min(1,Math.abs(u)),f=.23*t+.77*t*t;
  return focus+(u<0?-1:1)*f*(u<0?halfExtent+focus:halfExtent-focus);
}
