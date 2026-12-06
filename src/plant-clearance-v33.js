import {add,sub,mul,dot,woodRadius} from './plant-tube-v33.js';
const clamp=x=>Math.max(0,Math.min(1,x));
// Closest points on two finite segments, including endpoint clamps.
export function segmentSeparation(p0,p1,q0,q1){
  const u=sub(p1,p0),v=sub(q1,q0),w=sub(p0,q0),a=dot(u,u),b=dot(u,v),c=dot(v,v),d=dot(u,w),e=dot(v,w),den=a*c-b*b;
  let s=den>1e-16?clamp((b*e-c*d)/den):0,t=clamp((b*s+e)/Math.max(c,1e-16));
  s=clamp((b*t-d)/Math.max(a,1e-16));t=clamp((b*s+e)/Math.max(c,1e-16));
  return {s,t,distance:Math.hypot(...sub(add(p0,mul(u,s)),add(q0,mul(v,t))))};
}
export function sampledBranch(branch,curve){
  const n=branch.segments,points=Array.from({length:n+1},(_,i)=>curve.at(i/n)),radii=points.map((_,i)=>woodRadius(branch,i/n,curve.length)),pad=Math.max(...radii)+.008;
  return {branch,points,radii,length:curve.length,lo:[0,1,2].map(k=>Math.min(...points.map(p=>p[k]))-pad),hi:[0,1,2].map(k=>Math.max(...points.map(p=>p[k]))+pad)};
}
export function unexpectedWoodContact(a,b){
  if(a.lo.some((v,k)=>v>b.hi[k]||a.hi[k]<b.lo[k]))return false;
  // All main scaffold limbs and roots are one implicit solid. They do not
  // have separate visible skins at their joins.
  if(a.branch.parent<=0&&b.branch.parent<=0)return false;
  const parent=a.branch.parent===b.branch.id,reverse=b.branch.parent===a.branch.id;
  for(let i=0;i<a.points.length-1;i++)for(let j=0;j<b.points.length-1;j++){
    const ar=Math.max(a.radii[i],a.radii[i+1]),br=Math.max(b.radii[j],b.radii[j+1]),r=ar+br;
    if(a.points[i].some((p,k)=>Math.min(a.points[i][k],a.points[i+1][k])>Math.max(b.points[j][k],b.points[j+1][k])+r||Math.max(a.points[i][k],a.points[i+1][k])<Math.min(b.points[j][k],b.points[j+1][k])-r))continue;
    const {s,t,distance}=segmentSeparation(a.points[i],a.points[i+1],b.points[j],b.points[j+1]);
    if(distance>r*1.04)continue;
    if(parent&&(i+s)/(a.points.length-1)*a.length<3.1*r)continue;
    if(reverse&&(j+t)/(b.points.length-1)*b.length<3.1*r)continue;
    // Two daughter shoots may share a narrow internal junction on their
    // common parent. Their exposed shafts should not meet again.
    if(a.branch.parent===b.branch.parent&&(i+s)/(a.points.length-1)*a.length<2.2*r&&(j+t)/(b.points.length-1)*b.length<2.2*r)continue;
    return true;
  }
  return false;
}
