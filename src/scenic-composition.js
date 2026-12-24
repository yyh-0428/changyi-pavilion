// Art-directed fixed sky direction, not an astronomical date prediction.
// Keep the same direction for moon disk, illumination and water reflection.
// V30: selected after three same-camera shader renders; diameter +11.54%.
// Apparent radius only: the independent direct-light intensity is unchanged.
// The finite sun, sky integration, terrain shading, lake and shadow camera
// share a single world-space direction (56.5 degrees west of north).
export const SUN_DIRECTION=Object.freeze((()=>{
 const a=-56.5*Math.PI/180,h=10*Math.PI/180;
 return [Math.sin(a)*Math.cos(h),Math.sin(h),-Math.cos(a)*Math.cos(h)];
})());
export const SUN_GLSL='vec3('+SUN_DIRECTION.map(v=>v.toFixed(7)).join(',')+')';
export const MOON_ANGULAR_RADIUS=.0145;
export const MOON_DIRECTION=Object.freeze((()=>{const a=-27*Math.PI/180,h=11.5*Math.PI/180;return [Math.sin(a)*Math.cos(h),Math.sin(h),-Math.cos(a)*Math.cos(h)];})());
export const MOON_DISTANCE=520;
export const MOON_POSITION=Object.freeze(MOON_DIRECTION.map(x=>x*MOON_DISTANCE));

export function overviewComposition(theme='sunset',mobile=false){
  // Use a low, shore-level view for the evening. Keep the poem in the
  // open sky west of the roof without adding a screen-space veil.
  const night=theme==='moonlight';
  if(mobile)return night?{position:[23,9,45],target:[1,6.3,5.8]}:{position:[29.9,5.2,22.65],target:[.57,3.1,-.37]};
  return night?{position:[15.8,6.6,17.05],target:[4.5,5.0,0]}:{position:[16.41,3.12,17.27],target:[.12,1.53,0]};
}
// The fourth poem has its own roof-and-sky composition; the normal roof
// inspection camera remains unchanged.
export function starlightComposition(mobile=false){
  return mobile?{position:[21,7.8,44],target:[0,5.0,0]}:{position:[13,6.6,17],target:[0,5.4,0]};
}
// Pure projection matching Three PerspectiveCamera.setViewOffset. Also used by
// the numerical composition tests; a celestial object is a direction, not a
// nearby point that moves when the camera moves.
const norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l);};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export function cameraBasis(position,target){const forward=norm(target.map((x,i)=>x-position[i]));const right=norm(cross(forward,[0,1,0]));return {forward,right,up:cross(right,forward)};}
export function projectDirection(direction,position,target,aspect,mobile=false){
  const {forward,right,up}=cameraBasis(position,target),d=dot(direction,forward),t=Math.tan(39*Math.PI/360);
  return [dot(direction,right)/(d*t*aspect)+(mobile?0:.2),dot(direction,up)/(d*t)-(mobile?.09:0),d];
}
