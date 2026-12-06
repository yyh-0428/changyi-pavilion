// The visible surface point and the sun's entry point are different in deep
// water or at low solar elevations. Return the latter for caustic visibility.
export function solarEntry(bedX,bedZ,depth,sun,ior=1.333){
  const length=Math.hypot(...sun);
  if(!(length>0)||!(ior>1)||sun[1]<=0)return null;
  const x=sun[0]/length/ior,z=sun[2]/length/ior,cos=Math.sqrt(Math.max(.01,1-x*x-z*z));
  const d=Math.max(0,depth);
  return [bedX+x*d/cos,bedZ+z*d/cos];
}
// Smoothly reduce unresolved caustics without executing the focus/shadow
// calculation when the final contribution is exactly zero.
export function resolvedCausticWeight(depth,footprint,strength){
  const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
  return Math.max(0,strength)*Math.exp(-Math.max(0,depth)*.85)*(1-smooth(.10,.55,footprint))*(1-smooth(.06,.20,footprint));
}
