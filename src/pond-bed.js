// V18: a deterministic sediment basin, embedded stone bodies and material fields.
// All quantities are metres. Pure data shared by the scene, export and experiments.
import { WATER_LEVEL } from './water-optics.js';
export const BED_GRID=Object.freeze({x0:-47,z0:-40,width:94,depth:104,nx:220,nz:240});
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
const TAU=Math.PI*2;
function hash(x,z,seed=0){let n=Math.imul(x,374761393)^Math.imul(z,668265263)^Math.imul(seed+31,1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;}
function noise(x,z,seed=0){const i=Math.floor(x),j=Math.floor(z),u=smooth(0,1,x-i),v=smooth(0,1,z-j);return mix(mix(hash(i,j,seed),hash(i+1,j,seed),u),mix(hash(i,j+1,seed),hash(i+1,j+1,seed),u),v);}
function oldNoise(x,z){const i=Math.floor(x),j=Math.floor(z),u=smooth(0,1,x-i),v=smooth(0,1,z-j);const h=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q);};return mix(mix(h(i,j),h(i+1,j),u),mix(h(i,j+1),h(i+1,j+1),u),v);}
export function bankDistance(x,z){return Math.max(0,Math.min(Math.hypot(x,z/.89)-6.25,(Math.hypot((x-2)/13,(z-23)/12.5)-1)*12.5));}
// Each branch of the habitat ceiling is concave (negative power of a
// convex ellipse distance), or constant. The ceiling is their maximum.
function habitatBranches(x,z){return [-.30-.86*Math.max(0,Math.hypot(x,z/.89)-6.25)**1.18,-.30-.86*Math.max(0,(Math.hypot((x-2)/13,(z-23)/12.5)-1)*12.5)**1.18,-4.65];}
export function habitatRectCap(x,z,r){const a=[Infinity,Infinity,Infinity];for(const xx of [x-r,x+r])for(const zz of [z-r,z+r]){const h=habitatBranches(xx,zz);for(let k=0;k<3;k++)a[k]=Math.min(a[k],h[k]);}return Math.max(...a);}
export function originalBedHeight(x,z){const d=bankDistance(x,z);return -(.34+Math.min(4.35,d**1.18*.86))+(oldNoise(x*2.7,z*2.7)-.5)*.065*Math.min(d,1);}
// Gravel is concentrated in depositional patches, not an even carpet. The
// clay/silt floor is recessed, never lifted into the original fish habitat.
export function gravelFraction(x,z){const d=bankDistance(x,z);const patches=noise(x*.26+18,z*.26,17)*.69+noise(x*.74,z*.74,4)*.31;return smooth(.30,.77,patches)*(1-.68*smooth(2.8,7,d));}
export function refinedBedHeight(x,z){
  const d=bankDistance(x,z),old=originalBedHeight(x,z),g=gravelFraction(x,z);
  const channel=.13*Math.pow(1-noise(x*.63+9,z*.34,71),2),shelf=.105*(.5+.5*Math.sin(d*5.4+4.2*noise(x*.27,z*.27,72)))*(1-smooth(3,6,d));
  const relief=.08+.12*noise(x*.85,z*.85,3)+g*.43+.075*noise(x*2.2,z*2.2,6)+.18*smooth(.25,.75,g)*(1-smooth(2,5,d))+channel+shelf;
  // Keep the connection beneath the actual bank mass. Outside its foot, small
  // recesses expose sedimentary relief and provide room for partially buried stones.
  const h=Math.max(-5.12,old-relief*smooth(.04,.65,d));
  // The old rectangle-specific depression exposed the competing far plane.
  // Preserve the entire detailed basin inside r=35m (fish, foundations, boat,
  // anchor); outside it transition to a quiet shelf, then below the natural
  // shoreline. No geometry-dependent square or hard material boundary.
  const r=Math.hypot(x,z),shelfDepth=-5.16+.035*(noise(x*.14,z*.14,91)-.5);
  return mix(mix(h,shelfDepth,smooth(36,53,r)),-7.8,smooth(72,115,r));
}
const linear=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const rgb=(r,g,b)=>[linear(r/255),linear(g/255),linear(b/255)];
const sand=rgb(153,138,110),silt=rgb(96,99,84),gravel=rgb(130,127,113),clay=rgb(114,96,73);
export function bedColor(x,z){
 const d=bankDistance(x,z),deep=smooth(.3,5,d),g=gravelFraction(x,z),patch=noise(x*.31,z*.31,21),fine=noise(x*2.8,z*2.8,22);
 return sand.map((v,i)=>mix(mix(mix(v,silt[i],deep),clay[i],smooth(.39,.81,patch)*.66),gravel[i],g*.65)*(.88+.14*patch+.09*fine));
}
const {x0,z0,width,depth,nx,nz}=BED_GRID,dx=width/nx,dz=depth/nz;
export function createBedGrid(){
 const count=(nx+1)*(nz+1),original=new Float32Array(count),height=new Float32Array(count),position=new Float32Array(count*3),color=new Float32Array(count*3),uv=new Float32Array(count*2),index=new Uint16Array(nx*nz*6);
 let n=0;for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++,n++){
  const x=x0+i*dx,z=z0+j*dz;original[n]=originalBedHeight(x,z);height[n]=refinedBedHeight(x,z);position.set([x,height[n],z],n*3);color.set(bedColor(x,z),n*3);uv.set([x/1.35,-z/1.35],n*2);
 }
 // At the meeting of two bank slopes the old mesh can interpolate ABOVE the
 // analytic habitat ceiling. For each relevant cell choose one concave branch
 // that needs the smallest correction. Its linear interpolant is guaranteed
 // below the ceiling anywhere in either triangle. Adjacent cells only lower
 // shared vertices further, so this proof survives all subsequent corrections.
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const x=x0+i*dx,z=z0+j*dz;if(x>17||x+dx<-17||z>16||z+dz<-16)continue;
  const a=j*(nx+1)+i,b=a+nx+1,ids=[a,a+1,b,b+1],branches=ids.map(id=>habitatBranches(position[id*3],position[id*3+2]));
  let best=0,cost=Infinity;for(let k=0;k<3;k++){let c=0;for(let m=0;m<4;m++)c=Math.max(c,height[ids[m]]-branches[m][k]+.002);if(c<cost){best=k;cost=c;}}
  if(cost>0)for(let m=0;m<4;m++){const id=ids[m];height[id]=Math.min(height[id],branches[m][best]-.002);position[id*3+1]=height[id];}
 }
 let k=0;for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1,c=b+1,d=a+1;index.set([a,b,d,b,c,d],k);k+=6;}
 return {original,height,position,color,uv,index};
}
// Exact piecewise-linear height of the triangles (not bilinear interpolation).
export function gridHeight(grid,x,z){
 const u=clamp((x-x0)/dx,0,nx),v=clamp((z-z0)/dz,0,nz),i=Math.min(nx-1,Math.floor(u)),j=Math.min(nz-1,Math.floor(v)),f=u-i,g=v-j,a=j*(nx+1)+i,b=a+nx+1;
 return f+g<=1?grid[a]+f*(grid[a+1]-grid[a])+g*(grid[b]-grid[a]):grid[b+1]+(1-f)*(grid[b]-grid[b+1])+(1-g)*(grid[a+1]-grid[b+1]);
}
// A rectangle can cross many grid triangles. The exact extrema of each
// clipped triangle provide a conservative bound across its full area.
export function gridBounds(grid,x,z,r){
 const left=x-r,right=x+r,near=z-r,far=z+r;
 const i0=Math.max(0,Math.floor((left-x0)/dx)),i1=Math.min(nx-1,Math.floor((right-x0)/dx)),j0=Math.max(0,Math.floor((near-z0)/dz)),j1=Math.min(nz-1,Math.floor((far-z0)/dz));let min=Infinity,max=-Infinity;
 const add=(a,b)=>{const h=gridHeight(grid,a,b);min=Math.min(min,h);max=Math.max(max,h);};
 // Extrema occur at clipped rectangle corners or where its edges meet the
 // grid's diagonal crease. Evaluate all of them, not a sampling approximation.
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
  const a=x0+i*dx,b=z0+j*dz,l=Math.max(left,a),rr=Math.min(right,a+dx),n=Math.max(near,b),f=Math.min(far,b+dz);
  add(l,n);add(l,f);add(rr,n);add(rr,f);
  for(const xx of [l,rr]){const zz=b+dz*(1-(xx-a)/dx);if(zz>=n&&zz<=f)add(xx,zz);}
  for(const zz of [n,f]){const xx=a+dx*(1-(zz-b)/dz);if(xx>=l&&xx<=rr)add(xx,zz);}
 }
 return {min,max};
}
// No all-pairs loop: one candidate per cell, jitter bounded so neighbouring
// stones remain separated. Large stones are sparse; small pebbles in clusters.
export function planBedStones(grid,{step=.53}={}){
 const stones=[];let rejected=0;
 const occupied=new Map(),key=(x,z)=>`${Math.floor(x)},${Math.floor(z)}`;
 function accept(s){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const other of occupied.get(`${Math.floor(s.x)+a},${Math.floor(s.z)+b}`)??[])if(Math.hypot(s.x-other.x,s.z-other.z)<s.bound+other.bound+.008)return false;const k=key(s.x,s.z);if(!occupied.has(k))occupied.set(k,[]);occupied.get(k).push(s);stones.push(s);return true;}
 for(let j=-29;j<=73;j++)for(let i=-38;i<=38;i++){
  const x=(i+.22+.56*hash(i,j,10))*step,z=(j+.22+.56*hash(i,j,11))*step,d=bankDistance(x,z);
  if(d<.18||d>9.5||Math.abs(x)<1.35&&z>4.5&&z<12.3)continue;
  const g=gravelFraction(x,z),density=.055+g*.64;
  if(hash(i,j,12)>density)continue;
  const size=hash(i,j,13),radius=.055+.145*size**2,stretch=.59+.30*hash(i,j,14),r=radius*1.18;
  // Upper cap on the entire rock footprint, including its outward deformation.
  const cap=Math.min(gridBounds(grid.original,x,z,r).min-.014,habitatRectCap(x,z,r)-.004,WATER_LEVEL-.045);
  const floor=gridHeight(grid.height,x,z),rim=gridBounds(grid.height,x,z,r);
  const top=Math.min(cap,floor+radius*(.45+.47*hash(i,j,15)));
  if(top-floor<.022){rejected++;continue;}
  const base=Math.min(floor-.035,rim.min-.012);
  accept({x,z,radius,stretch,yaw:TAU*hash(i,j,16),phase:TAU*hash(i,j,17),seed:hash(i,j,18),base,top,cap,bound:r});
 }
 // Widely spaced cobbles, individually tested against the same envelope. Use
 // an occupancy check against nearby smaller stones to prevent intersections.
 for(let j=-12;j<=28;j++)for(let i=-14;i<=14;i++){
   if(hash(i,j,42)>.62)continue;const x=(i+.25+hash(i,j,43)*.45)*1.4,z=(j+.25+hash(i,j,44)*.45)*1.4,d=bankDistance(x,z),g=gravelFraction(x,z);
   if(d<.35||d>6||g<.28||Math.abs(x)<1.6&&z>4&&z<13)continue;
   const radius=.22+.16*hash(i,j,45),r=radius*1.18;
   const cap=Math.min(gridBounds(grid.original,x,z,r).min-.014,habitatRectCap(x,z,r)-.004,WATER_LEVEL-.045),floor=gridHeight(grid.height,x,z),rim=gridBounds(grid.height,x,z,r),top=Math.min(cap,floor+radius*.65);
   if(top-floor<.06){rejected++;continue;}
   accept({x,z,radius,stretch:.65+.22*hash(i,j,46),yaw:TAU*hash(i,j,47),phase:TAU*hash(i,j,48),seed:hash(i,j,49),base:Math.min(floor-.04,rim.min-.015),top,cap,bound:r});
 }
 // Secondary gravel clusters on the bank shelf. A spatial hash reuses the
 // same nonoverlap constraint. Keep a fixed geometry budget for tiny stones.
 let clusterCount=0;
 for(let j=-45;j<=115&&clusterCount<420;j++)for(let i=-61;i<=61&&clusterCount<420;i++){
  const step=.32,x=(i+.18+.64*hash(i,j,81))*step,z=(j+.18+.64*hash(i,j,82))*step,d=bankDistance(x,z);
  if(d<.42||d>3.7||Math.abs(x)<1.5&&z>4.2&&z<12.6)continue;
  const g=gravelFraction(x,z),patch=noise(x*.8+11,z*.8,83);
  if(g<.30||patch<.57||hash(i,j,84)>.65*smooth(.50,.83,patch))continue;
  const radius=.041+.071*hash(i,j,85)**1.4,r=radius*1.18,floor=gridHeight(grid.height,x,z),rim=gridBounds(grid.height,x,z,r);
  const cap=Math.min(gridBounds(grid.original,x,z,r).min-.014,habitatRectCap(x,z,r)-.004,WATER_LEVEL-.045),top=Math.min(cap,floor+radius*(.55+.27*hash(i,j,86)));
  if(top-floor<.018)continue;
  if(accept({x,z,radius,stretch:.58+.34*hash(i,j,87),yaw:TAU*hash(i,j,88),phase:TAU*hash(i,j,89),seed:hash(i,j,90),base:Math.min(floor-.023,rim.min-.009),top,cap,bound:r}))clusterCount++;
 }
 return {stones,rejected,clusterCount};
}
const palettes=[rgb(128,127,116),rgb(150,142,122),rgb(107,115,107),rgb(160,150,133),rgb(117,108,96)];
// Closed irregular rounded stone, with flattened sedimentary shoulders and
// different upper/lower weathering. No billboard, sphere or floating rock.
export function stoneGeometryData(s){
 const sides=s.radius>.22?14:s.radius<.085?7:9,rings=s.radius>.22?6:3,position=[],color=[],uv=[],index=[];
 const baseColor=palettes[Math.min(palettes.length-1,Math.floor(s.seed*palettes.length))],co=Math.cos(s.yaw),si=Math.sin(s.yaw),height=s.top-s.base;
 function vertex(x,y,z,t,a){const mineral=.91+.11*Math.sin(a*2+s.phase+t*4)+.045*Math.cos(a*5-t*8+s.phase);const stain=mix(.70,1,smooth(.08,.68,t));position.push(s.x+x*co-z*si,s.base+y,s.z+x*si+z*co);color.push(...baseColor.map((v,i)=>v*mineral*stain*(i===1?1.02:1)));uv.push((x+z*.38)/.33+s.seed*11,(z*.48+y)/.33+s.seed*7);}
 vertex(0,0,0,0,0);
 for(let j=0;j<rings;j++){
  const t=(j+1)/(rings+1),profile=Math.pow(Math.sin(Math.PI*t),.62)*(1.02-.18*t);
  for(let k=0;k<sides;k++){
   const a=k/sides*TAU,warp=1+.075*Math.sin(a*3+s.phase)+.045*Math.cos(a*5+s.phase*.7+t*2);
   const x=Math.cos(a)*s.radius*profile*warp,z=Math.sin(a)*s.radius*s.stretch*profile*warp;
   vertex(x,height*clamp(t+.035*Math.sin(a*2+s.phase)*Math.sin(Math.PI*t)),z,t,a);
  }
 }
 const top=position.length/3;vertex(0,height,0,1,0);
 for(let k=0;k<sides;k++){
  const n=(k+1)%sides;index.push(0,1+k,1+n);
  for(let j=0;j<rings-1;j++){const a=1+j*sides+k,b=1+j*sides+n,c=a+sides,d=b+sides;index.push(a,c,b,b,c,d);}
  index.push(top,1+(rings-1)*sides+n,1+(rings-1)*sides+k);
 }
 return {position,color,uv,index};
}
export function createStonePatches(stones){const patches=new Map();for(const s of stones){const key=`${Math.floor(s.x/11)},${Math.floor(s.z/11)}`;if(!patches.has(key))patches.set(key,{position:[],color:[],uv:[],index:[]});const p=patches.get(key),g=stoneGeometryData(s),offset=p.position.length/3;p.position.push(...g.position);p.color.push(...g.color);p.uv.push(...g.uv);for(const i of g.index)p.index.push(i+offset);}return patches;}
// Seamless centimetre-scale sediment. Mineral grit is discrete and irregular,
// embedded in finer silt; height, albedo and roughness share the same grain.
const wrap=(x,n)=>(x%n+n)%n;
function periodic(u,v,n,seed){const x=u*n,z=v*n,i=Math.floor(x),j=Math.floor(z),f=smooth(0,1,x-i),g=smooth(0,1,z-j),h=(a,b)=>hash(wrap(a,n),wrap(b,n),seed);return mix(mix(h(i,j),h(i+1,j),f),mix(h(i,j+1),h(i+1,j+1),f),g);}
export function sedimentTexel(u,v){
 const n=39,x=u*n,z=v*n,i=Math.floor(x),j=Math.floor(z);let nearest=Infinity,tone=.5;
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){
  const cx=i+a,cz=j+b,ix=wrap(cx,n),iz=wrap(cz,n),px=cx+.18+.64*hash(ix,iz,51),pz=cz+.18+.64*hash(ix,iz,52),size=.19+.25*hash(ix,iz,53);
  const ax=x-px,az=z-pz,angle=hash(ix,iz,59)*TAU,co=Math.cos(angle),si=Math.sin(angle),u0=ax*co-az*si,v0=ax*si+az*co,shape=1+.12*Math.sin(Math.atan2(v0,u0)*3+hash(ix,iz,60)*TAU);const d=Math.hypot(u0,v0*(.82+.76*hash(ix,iz,54)))/(size*shape);if(d<nearest){nearest=d;tone=hash(ix,iz,55);}
 }
 const fine=periodic(u,v,113,56),silt=periodic(u,v,14,57),organic=periodic(u,v,27,58),pore=(1-fine)**5;const grit=(1-smooth(.60,1.04,nearest))*smooth(.15,.58,tone)*(.35+.65*smooth(.25,.75,silt));
 const t=.75+silt*.14+fine*.075-pore*.14+grit*(.03+tone*.18)-smooth(.62,.96,organic)*.085;
 return {color:[clamp(t*1.025),clamp(t),clamp(t*.948)],height:.45+silt*.09+fine*.055+grit*.20-pore*.07,roughness:clamp(.87+silt*.10-grit*.15)};
}

// Static indirect-light contact at the sediment/stone interface. Rasterize
// only each stone's footprint, once at startup. This is AO, not a painted sun
// shadow; direct sunlight and water caustics still follow the light direction.
export const BED_AO=Object.freeze({size:512,x0:-22,z0:-18,width:44,depth:60});
export function createBedOcclusion(stones,{size=BED_AO.size,x0=BED_AO.x0,z0=BED_AO.z0,width=BED_AO.width,depth=BED_AO.depth}={}){
 const data=new Uint8Array(size*size).fill(255),dx=width/size,dz=depth/size;let visited=0;
 for(const s of stones){const radius=s.radius*1.9,co=Math.cos(s.yaw),si=Math.sin(s.yaw),i0=Math.max(0,Math.floor((s.x-radius-x0)/dx)),i1=Math.min(size-1,Math.ceil((s.x+radius-x0)/dx)),j0=Math.max(0,Math.floor((s.z-radius-z0)/dz)),j1=Math.min(size-1,Math.ceil((s.z+radius-z0)/dz));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
   const x=x0+(i+.5)*dx-s.x,z=z0+(j+.5)*dz-s.z,u=(x*co+z*si)/s.radius,v=(-x*si+z*co)/(s.radius*s.stretch),r=Math.hypot(u,v);
   if(r>=1.75)continue;visited++;const weight=(1-smooth(.48,1.75,r))*.37,at=j*size+i;data[at]=Math.min(data[at],Math.round(255*(1-weight)));
  }
 }
 return {data,size,x0,z0,width,depth,visited};
}
