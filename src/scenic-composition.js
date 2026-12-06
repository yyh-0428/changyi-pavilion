// Art-directed fixed sky direction, not an astronomical date prediction.
// Keep the same direction for moon disk, illumination and water reflection.
// V30: selected after three same-camera shader renders; diameter +11.54%.
// Apparent radius only: the independent direct-light intensity is unchanged.
export const MOON_ANGULAR_RADIUS=.0145;
export const MOON_DIRECTION=Object.freeze((()=>{const a=-27*Math.PI/180,h=11.5*Math.PI/180;return [Math.sin(a)*Math.cos(h),Math.sin(h),-Math.cos(a)*Math.cos(h)];})());
export const MOON_DISTANCE=520;
export const MOON_POSITION=Object.freeze(MOON_DIRECTION.map(x=>x*MOON_DISTANCE));

export function overviewComposition(theme='sunset',mobile=false){
  // Preserve the right-hand pavilion / left-hand poem balance. Only lower the
  // overview slightly; close-up views keep their original framing.
  const night=theme==='moonlight';
  if(mobile)return {position:[23,night?9.0:12.0,45],target:[1,night?6.3:4.1,5.8]};
  return {position:[19,night?8.2:10.5,34],target:[.2,night?6.0:4.1,5.4]};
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
