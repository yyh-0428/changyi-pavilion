// Explicit world-oriented foliage, not camera-facing cards. Each reusable
// sprig has a tapered twig, leaves rooted on it, and a curved midrib. Pines
// use paired needles in fascicles; broadleaves are generic mixed-forest leaves.
const TAU=2*Math.PI;
const add=(a,b)=>a.map((v,k)=>v+b[k]),sub=(a,b)=>a.map((v,k)=>v-b[k]),mul=(a,s)=>a.map(v=>v*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
export function forestSprig(pine){
  const position=[],color=[],index=[],attachments=[];
  const vert=(p,c)=>{let i=position.length/3;position.push(...p);color.push(...c);return i;};
  const stem=t=>[.024*Math.sin(t*2.8),.022*t*t,.21*t];
  // One continuous tapered stem; lower part is embedded in the canopy.
  const rings=5,sides=5,start=position.length/3;
  for(let j=0;j<=rings;j++){const t=j/rings,c=stem(t),r=.0045*(1-.78*t);for(let k=0;k<sides;k++){const a=k/sides*TAU;vert(add(c,[r*Math.cos(a),r*Math.sin(a),0]),[.79,.35,.22]);}}
  for(let j=0;j<rings;j++)for(let k=0;k<sides;k++){const a=start+j*sides+k,b=start+j*sides+(k+1)%sides,c=a+sides,d=b+sides;index.push(a,b,c,b,d,c);}
  for(let k=1;k<sides-1;k++){index.push(start,start+k+1,start+k);const e=start+rings*sides;index.push(e,e+k,e+k+1);}
  function leaf(base,direction,length,width,roll,needle){
    const d=unit(direction),side=unit(cross(d,Math.abs(d[1])>.92?[1,0,0]:[0,1,0])),up=unit(cross(side,d)),u=add(mul(side,Math.cos(roll)),mul(up,Math.sin(roll))),v=cross(u,d);
    const root=vert(base,[.72,.79,.67]);attachments.push({root,base});
    let previous=[root,root,root];const steps=needle?3:4;
    for(let i=1;i<steps;i++){
      const t=i/steps,center=add(base,add(mul(d,length*t),mul(v,-length*(needle?.13:.11)*t*t))),half=width*Math.pow(Math.sin(Math.PI*t),needle?.65:.85)/2;
      const tint=.80+.20*Math.sin(t*Math.PI*.78),c=[tint*.96,tint,tint*.91],a=vert(add(center,mul(u,-half)),c),b=vert(add(center,mul(v,half*(needle?.10:.29))),[c[0]*.94,c[1]*.94,c[2]*.94]),e=vert(add(center,mul(u,half)),c);
      if(i===1)index.push(root,a,b,root,b,e);else index.push(previous[0],a,previous[1],a,b,previous[1],previous[1],b,previous[2],b,e,previous[2]);previous=[a,b,e];
    }
    const tip=vert(add(base,add(mul(d,length),mul(v,-length*(needle?.13:.11)))),[.95,1,.91]);index.push(previous[0],tip,previous[1],previous[1],tip,previous[2]);
  }
  if(pine){
    // Two needles share one fascicle attachment. Needles have a slightly
    // exaggerated width for distant antialiasing, but botanical length.
    for(let j=0;j<7;j++){const t=.25+.11*j,base=stem(t),a=j*2.399;for(const s of [-1,1])leaf(base,[Math.cos(a+s*.19)*.76,Math.sin(a+s*.19)*.76,.80],.128+.014*(j%3),.011,a*.3,true);}
  }else{
    for(let j=0;j<5;j++){const t=.25+.16*j,base=stem(t),a=j*2.399;leaf(base,[Math.cos(a)*.88,Math.sin(a)*.62,.68],.108+.014*(j%3),.048+.005*(j%2),a*.4,false);}
    leaf(stem(.95),[.08,.14,1],.105,.042,.5,false);
  }
  return {position:Float32Array.from(position),color:Float32Array.from(color),index:Uint16Array.from(index),attachments,stem};
}
// Sprig local +Z follows the crown's true surface outward direction. Local
// rotation is seeded and fixed in world space; matrix is column-major.
export function sprigMatrix(anchor){
  const z=unit(anchor.out),x0=unit(cross(Math.abs(z[1])>.92?[1,0,0]:[0,1,0],z)),y0=cross(z,x0),a=anchor.roll,c=Math.cos(a),s=Math.sin(a),x=add(mul(x0,c),mul(y0,s)),y=add(mul(x0,-s),mul(y0,c)),k=anchor.scale;
  return [...mul(x,k),0,...mul(y,k),0,...mul(z,k),0,...anchor.root,1];
}
export function transformSprigPoint(matrix,p){return [0,1,2].map(i=>matrix[i]*p[0]+matrix[4+i]*p[1]+matrix[8+i]*p[2]+matrix[12+i]);}
export const FOREST_EXTRA_BUDGET=145000;
export function selectSprigTiles(tiles,bufferHeight,fov,camera,previous=new Set(),budget=FOREST_EXTRA_BUDGET){
  const scale=bufferHeight/(2*Math.tan(fov*Math.PI/360)),choices=[];
  for(const tile of tiles){const dx=tile.center[0]-camera[0],dy=tile.center[1]-camera[1],dz=tile.center[2]-camera[2],mirrored=tile.center[1]+camera[1]+.30;
    const distance=Math.max(.4,Math.min(Math.hypot(dx,dy,dz),Math.hypot(dx,mirrored,dz))-tile.radius),footprint=.20*scale/distance;
    if(footprint>(previous.has(tile.id)?3.0:4.2))choices.push({tile,footprint});}
  choices.sort((a,b)=>b.footprint-a.footprint||a.tile.id-b.tile.id);const chosen=new Set();let used=0;
  for(const {tile} of choices){if(used+tile.triangles>budget)continue;chosen.add(tile.id);used+=tile.triangles;}
  return {chosen,used};
}
