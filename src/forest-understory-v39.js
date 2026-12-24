import {SUN_DIRECTION} from './scenic-composition.js';
// Compact closed vegetation masses for the lake's distant mixed woodland.
// A second ecological stratum, not replicas of the original mature trees.
// Actual triangulated slope anchors, correlated patch density, and a strict
// geometry cap. No textures, materials, or draw passes per bush.
import {forestCover,surfaceAt,terrainLightVisibility} from './distant-landscape.js';
import {overviewComposition,starlightComposition,projectDirection,cameraBasis,MOON_DIRECTION,MOON_ANGULAR_RADIUS} from './scenic-composition.js';
const TAU=2*Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const hash=(x,y,s=0)=>{let n=Math.imul(x+7919,374761393)^Math.imul(y-2647,668265263)^Math.imul(s+71,1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;};
const mix=(a,b,t)=>a+(b-a)*t;
function noise(x,z){const i=Math.floor(x),j=Math.floor(z),a=smooth(x-i),b=smooth(z-j);return mix(mix(hash(i,j,4),hash(i+1,j,4),a),mix(hash(i,j+1,4),hash(i+1,j+1,4),a),b);}
const lunarViews=[];
for(const [aspect,mobile] of [[1.6,false],[390/844,true],[320/568,true],[768/1024,false]])for(const camera of [overviewComposition('moonlight',mobile),starlightComposition(mobile)]){
 const moon=projectDirection(MOON_DIRECTION,camera.position,camera.target,aspect,mobile),yr=MOON_ANGULAR_RADIUS/Math.tan(39*Math.PI/360)/moon[2];
 lunarViews.push({aspect,mobile,camera,moon,yr,xr:yr/aspect,basis:cameraBasis(camera.position,camera.target)});
}
function lunarClear(x,y,z){
 for(const {aspect,mobile,camera,moon,yr,xr,basis} of lunarViews){const a=x-camera.position[0],b=y-camera.position[1],c=z-camera.position[2],dot=v=>a*v[0]+b*v[1]+c*v[2],d=dot(basis.forward);if(d<=0)continue;const k=1/(d*Math.tan(39*Math.PI/360)),qx=dot(basis.right)*k/aspect+(mobile?0:.2),qy=dot(basis.up)*k-(mobile?.09:0);if(Math.abs(qx-moon[0])<xr+.025&&qy>moon[1]-yr-.025)return false;}
 return true;
}
export const UNDERSTORY_TRIANGLE_BUDGET=370000;
export function makeForestUnderstory(data,budget=UNDERSTORY_TRIANGLE_BUDGET){
 const position=[],indices=[],sunset=[],moonlight=[],detail=[],sites=[];
 const dayLight=SUN_DIRECTION,nightLight=MOON_DIRECTION;
 const candidates=[];
 // Denser in real forest patches, with a more open littoral transition.
 // Collect candidates first so an over-budget selection cannot remove an
 // entire azimuth sector or an entire outer ring.
 const bands=[[64,112,2.08,6],[112,235,3.20,6],[235,356,4.30,5],[356,505,5.30,5]];
 for(const [lo,hi,step,sides] of bands)for(let i=-Math.ceil(hi/step);i<=Math.ceil(hi/step);i++)for(let j=-Math.ceil(hi/step);j<=Math.ceil(hi/step);j++){
  const x=(i+.10+.80*hash(i,j,lo))*step,z=(j+.10+.80*hash(i,j,lo+1))*step,r=Math.hypot(x,z);
  if(r<lo||r>=hi)continue;
  const hit=surfaceAt(data,x,z);if(!hit||hit.y<(lo<112?.69:.25)||hit.up<.48)continue;
  const cover=forestCover(x,z,hit.y,hit.up),patch=.64*noise(x*.037+3,z*.037-11)+.36*noise(x*.105,z*.105+5),chance=smooth((cover-.13)/.55)*(.40+.55*smooth((patch-.18)/.60));
  // Low shrubs occur in coherent thickets, leaving the meadow open.
  if(hash(i,j,lo+2)>chance*(lo<112?.90*smooth((patch-.20)/.40):.89))continue;
  const seed=hash(i,j,lo+3),phase=TAU*hash(i,j,lo+4),pine=hash(i,j,lo+7)>.64;
  const mature=smooth((r-93)/42),height=(.58+(lo<112?.75*patch*seed+.47*patch:0)+(.45+.96*mature)*seed+1.05*mature)*(lo>=235?1.22:1);
  const rx=step*(.36+.23*hash(i,j,lo+5)),rz=rx*(.68+.48*hash(i,j,lo+6));
  const n=lo<112?3:1,rings=lo<112?3:2;
  candidates.push({x,z,hit,r,seed,phase,pine,height,rx,rz,i,j,lo,sides,rings,n,patch,priority:hash(i,j,lo+88),cost:n*2*rings*sides});
 }
 // Preserve equal probability around the whole lake if the quality budget is hit.
 if(candidates.reduce((sum,c)=>sum+c.cost,0)>budget)candidates.sort((a,b)=>a.priority-b.priority);
 for(const c of candidates){
  if(indices.length/3+c.cost>budget)continue;
  const {x,z,r,seed,phase,pine,height,rx,rz,i,j,lo,sides,rings,n,patch}=c;
  const visibility=[terrainLightVisibility(x,c.hit.y+height*.65,z,dayLight,data),terrainLightVisibility(x,c.hit.y+height*.65,z,nightLight,data)];
  // Three uneven, intersecting foliage lobes make the nearby thickets read
  // as shrubs instead of uniformly flattened, isolated boulders.
  for(let l=0;l<n;l++){
   const angle=phase+l*TAU/3,shift=n===1?0:.35+.10*hash(i+l,j,lo+33),cx=x+rx*shift*Math.cos(angle),cz=z+rz*shift*Math.sin(angle),ground=surfaceAt(data,cx,cz);
   if(!ground||ground.y<.48&&lo<112)continue;
   const size=n===1?1:.63+.12*hash(i+l,j,lo+34),h=height*(n===1?1:.79+.37*hash(i+l,j,lo+35)),a0=phase+l*1.7;
   const vertices=[[cx,ground.y-.25,cz]],normals=[[0,-1,0]],shades=[.55];let valid=true;
   for(let row=0;row<rings&&valid;row++)for(let k=0;k<sides;k++){
    const t=row/(rings-1),a=a0+TAU*k/sides+row*.13,shape=1+.18*Math.cos(3*a+a0)+.11*Math.sin(2*a-a0)+.16*(hash(i+k*31+l,j+row*11,lo+12)-.5);
    // Foliage volume narrows both near the ground and at the crest.
    const w=(rings===3?[.74,1,.61][row]:[.94,.65][row])*shape;
    const px=cx+rx*size*w*Math.cos(a),pz=cz+rz*size*w*Math.sin(a),g=surfaceAt(data,px,pz);
    if(!g||g.y<.10){valid=false;break;}
    const py=g.y+h*((rings===3?[.13,.48,.79][row]:[.24,.72][row])+.085*Math.sin(a*3+a0));
    vertices.push([px,py,pz]);normals.push([Math.cos(a)*.84,mix(-.23,.58,t),Math.sin(a)*.84]);shades.push(mix(.70,.99,t)+.18*(hash(i+k+l,j+row,lo+21)-.5));
   }
   if(!valid||vertices.length!==1+rings*sides)continue;
   const topX=cx+rx*size*.16*Math.cos(a0+.8),topZ=cz+rz*size*.16*Math.sin(a0+.8),topGround=surfaceAt(data,topX,topZ);
   if(!topGround)continue;vertices.push([topX,topGround.y+h,topZ]);normals.push([.08*Math.cos(a0),1,.08*Math.sin(a0)]);shades.push(1.04);
   if(!vertices.every(q=>q[1]>-.10&&lunarClear(...q)))continue;
   const start=position.length/3;
   for(let k=0;k<vertices.length;k++){
    const q=vertices[k],normal=normals[k],shade=shades[k],p=.78+.28*seed+.20*patch;position.push(...q);detail.push(lo<112?(pine?1:.86):(pine?.58:.55)*(1-.34*smooth((r-250)/235)));
    for(const [light,out,night,vis] of [[dayLight,sunset,false,visibility[0]],[nightLight,moonlight,true,visibility[1]]]){
     const nd=Math.max(0,normal[0]*light[0]+normal[1]*light[1]+normal[2]*light[2]);
     const lightness=(.45+.36*nd*(.12+.88*vis)+.16*Math.max(0,normal[1]))*shade*p;
     const pigment=night?(pine?[.008,.016,.016]:[.011,.020,.015]):pine?[.046,.083,.043]:[.075,.119,.053];
     const warm=.91+.26*patch,cool=1.13-.22*patch;
     out.push(pigment[0]*lightness*warm,pigment[1]*lightness,pigment[2]*lightness*cool);
    }
   }
   for(let k=0;k<sides;k++){
    const next=(k+1)%sides;indices.push(start,start+1+k,start+1+next);
    for(let row=0;row<rings-1;row++){const a=start+1+row*sides+k,b=start+1+row*sides+next,c=a+sides,d=b+sides;indices.push(a,c,b,b,c,d);}
    const top=start+1+sides*rings,a=start+1+(rings-1)*sides+k,b=start+1+(rings-1)*sides+next;indices.push(top,b,a);
   }
   sites.push({x:cx,y:ground.y,z:cz,height:h,rx:rx*size,rz:rz*size,start,end:position.length/3,sides,rings});
  }
 }
 return {position:Float32Array.from(position),index:Uint32Array.from(indices),colors:{sunset:Float32Array.from(sunset),moonlight:Float32Array.from(moonlight)},detail:Float32Array.from(detail),sites};
}
export function appendForestUnderstory(forest,understory){
 const join=(a,b,Ctor=Float32Array)=>{const c=new Ctor(a.length+b.length);c.set(a);c.set(b,a.length);return c;};
 const offset=forest.position.length/3;
 return {...forest,position:join(forest.position,understory.position),index:join(forest.index,Uint32Array.from(understory.index,i=>i+offset),Uint32Array),detail:join(forest.detail,understory.detail),colors:{sunset:join(forest.colors.sunset,understory.colors.sunset),moonlight:join(forest.colors.moonlight,understory.colors.moonlight)},understorySites:understory.sites.length,understoryTriangles:understory.index.length/3};
}
