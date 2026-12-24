// Metres, shared by masonry, bed preparation, planting and clearance checks.
export const gateYaw=.57;
export function fromGate(u,v) {
  return [4.7+u*Math.cos(gateYaw)+v*Math.sin(gateYaw),
          16.3-u*Math.sin(gateYaw)+v*Math.cos(gateYaw)];
}
export const wings=[
  {side:-1,end:[-5.39,-1.63],height:1.935},
  {side:1,end:[4.82,1.13],height:1.68}
].map(w=>{
  const start=[2.29*w.side,0],dx=w.end[0]-start[0],dz=w.end[1];
  const mid=[(w.end[0]+start[0])/2,dz/2];
  // Orient +X from left to right so the same outward faces work on both wings.
  return {...w,start,mid,yaw:-Math.atan2(dz*w.side,dx*w.side),length:Math.hypot(dx,dz)};
});
export const lampSites=[[-1.48,11.8],[1.51,11.8]];
export const willow={x:-7.93,z:18.26};
export const landing={x:8.38,z:30.32,angle:Math.atan2(1.08,5.92),half:1.52,depth:1.96};
export const corner=(x,z,w,h,a)=>[x+w*Math.cos(a)+h*Math.sin(a),z+h*Math.cos(a)-w*Math.sin(a)];
export const atLanding=(u,v)=>corner(landing.x,landing.z,u,v,landing.angle);
export const shrubs=[
  // Low flowering shrubs tucked against walls and the lee of the crags.
  [-1.15,17.89,.84,.87],[-.42,17.75,.62,.55],[.46,17.27,.56,.45],
  [2.77,18.77,.59,.63],[3.38,18.77,.45,.42],
  [9.77,14.92,.50,.68],[9.49,15.42,.66,.59],[8.95,15.47,.47,.44],
  [9.86,18.74,.71,.56],[10.37,18.25,.60,.66],[9.65,19.27,.46,.38],
  [-7.28,17.87,.61,.68],[-6.85,18.29,.54,.53],[-7.51,18.73,.49,.42],
  [1.61,28.50,.77,.78],[2.36,28.75,.59,.55],[.93,28.06,.48,.45],
  [6.21,31.16,.62,.53],[5.77,30.85,.72,.74],[5.32,30.34,.63,.62],
  [10.38,30.33,.47,.49],[10.42,29.77,.61,.52],
];
export function stampCourt(field){
  for(const w of wings){
    const [x,z]=fromGate(...w.mid);
    field.stamp(x,z,w.length*.57,.29,gateYaw+w.yaw,.31,1,.6);
    for(const [u,v] of [w.start,w.end])field.stamp(...fromGate(u,v),.32,.33,0,.245,1,.61);
  }
  for(const side of [-1,1])field.stamp(...fromGate(side*1.64,0),.86,.30,gateYaw,.29,1,.55);
  for(const [x,z] of lampSites)field.stamp(x,z,.35,.35,0,.22,1,.56);
  for(let i=0;i<=6;i++){
    const [x,z]=atLanding(0,.12+i*.286);
    field.stamp(x,z,1.46,.43,landing.angle,.26,1,.50);
  }
  field.stamp(willow.x,willow.z,.54,.51,.65,.61,1,.57);
  for(const [x,z,r] of shrubs)field.stamp(x,z,r*.66,r*.61,0,.44,.83,.43);
}
