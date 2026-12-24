// The two arms of the western promontory share a continuous elevation grid.
// The diagonal used to plant every tree and tuft is the one in the GPU mesh.
import * as T from 'three';
import {meadowNoise as noise,meadowPatch} from './detail-geometry.js';
import {batch,v,seed,colour,put,instances,tau} from './garden-forms.js';
import {shoreRock} from './shore-rock.js';
import {WATER_LEVEL} from './water-optics.js';
const {smoothstep:s,lerp}=T.MathUtils;
const x0=-34,z0=-17,nx=134,nz=200,cell=.2,stride=nx+1;
export const westPines=[
 [-22.46,11.7,7.5,1.29],[-24,7.54,9.11,-.21],[-22.48,4.1,6.97,.83],[-24.29,-.66,8.41,1.87],
 [-22.38,-6.27,7.33,2.4],[-20.03,-9.12,6.95,2.1],[-16.45,-9.83,8.15,-.02],[-12.86,-10.02,4.69,1.38]
];
function ridgeHeight(x,z){
 const n=noise(x*.43,z*.43),m=noise(x*.81+6,z*.81),grain=noise(x*2.6,z*2.6);
 const u=x+.82*(n-.5),w=z+1.37*(noise(x*.37,z*.37+2)-.5);
 const a=(1-Math.hypot((u+25.5)/5.86,(w-3.52)/15.6))*5.86;
 const b=(1-Math.hypot((u+20.42)/9.59,(w+9.9)/4.19))*4.19;
 const d=Math.max(a,b)+.29*(m-.5)+.093*(grain-.5);
 // A gradual beach on the inside bend, a higher folded ridge behind the pines.
 const crest=.17+.52*noise(x*.32,z*.22+2)+.26*noise(x*.236,z*.61);
 const inland=.58*shell(-24,7,3.6,4.5)+.48*shell(-22,-6,3.5,5)+.39*shell(-16,-11,3,2.2);
 function shell(X,Z,rx,rz){return Math.max(0,1-((x-X)/rx)**2-((z-Z)/rz)**2)**2;}
 const top=WATER_LEVEL+.64*s(d,-.22,1.7)+(crest+inland)*s(d,0,3.1)+.19*(m-.5)+.125*(n-.5)+.053*(grain-.5);
 return lerp(-5.6,top,s(d,-1.68,.05));
}

export function pineLandform(){
 const b=batch(),samples=new Float32Array(stride*(nz+1)),r=seed(56208),riprap=[];
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=x0+i*cell,z=z0+j*cell,y=ridgeHeight(x,z),k=i+j*stride;
  samples[k]=y;
  const wet=s(y,-.2,.36),d=noise(x*.58,z*.58);
  const tint=colour(0x665747).lerp(colour(0xc0ceab),wet).multiplyScalar(.82+.17*d);
  const at=b.vertex(v(x,y,z),tint,x/64+.5,-z/64+.75);
  if(i&&j)b.quad(at-stride-1,at-1,at,at-stride);
  if(y>-.26&&y<.04&&r()<.19)riprap.push([x,y,z]);
 }
 function height(x,z){
  const u=(x-x0)/cell,w=(z-z0)/cell,i=Math.floor(u),j=Math.floor(w);
  if(i<0||j<0||i>=nx||j>=nz)return -Infinity;
  const a=u-i,c=w-j,k=j*stride+i,Y=samples;
  return a+c<=1 ? (1-a-c)*Y[k]+a*Y[k+1]+c*Y[k+stride] :
   (a+c-1)*Y[k+1+stride]+(1-a)*Y[k+stride]+(1-c)*Y[k+1];
 }
 return {geometry:b.geometry(true),height,riprap};
}

// The gallery runs along the inside shore. Keep the floor, piers and plaster
// wall foundations free, including where the two roof lines turn a corner.
function behindHall(x,z){
 return (z>-5.62&&z<16.75&&x>-20.13) || (z>-6.28&&z<-1.9&&x>-21.1&&x<-15.85);
}
export function plantPineShore(root,mats,pine){
 const {geometry,height,riprap}=pineLandform(),rnd=seed(55145);
 const turf=mats.soil??mats.stoneDark;
 const soil=put(root,geometry,turf,'苔丘与听雨汀岸');
 soil.userData.westSoil=true;
 const trunks=westPines.map(([x,z,h,a])=>{
  const y=height(x,z);pine(x,y,z,h,a);return [x,z,.084*h];
 });
 const rocks=[[],[],[]],occupied=[];
 for(const [x,y,z] of riprap){
  if(behindHall(x,z))continue;
  const bulk=rnd(.135,.54)*(.62+.82*noise(x*.54,z*.54));
  const az=Math.atan2(height(x,z+.13)-height(x,z-.13),height(x+.13,z)-height(x-.13,z));
  const h=rnd(.38,.93)*bulk;
  const t=colour([0xbbbfa4,0xd6d4c9,0xb8ad9b,0xc4cdba][Math.floor(rnd(0,4))]);
  occupied.push([x,z,bulk*.91,y+h*.62]);
  rocks[Math.floor(rnd(0,3))].push({pos:v(x,y-.11,z),dir:v(rnd(-.21,.21),1,rnd(-.16,.16)).normalize(),
   rot:-az-1.57+rnd(-.48,.48),scale:v(bulk*1.21,h,bulk*.86),tone:t});
 }
 const rock=(mats.bankRock??mats.stoneDark).clone();
 rock.vertexColors=false;rock.name='松汀·层岩';rock.color.setHex(0xc5c5bc);
 rocks.forEach((list,i)=>{
  const g=shoreRock(1,5519+i,2),p=g.attributes.position;
  for(let j=0;j<p.count;j++)g.attributes.uv.setXY(j,.46*p.getX(j)+.2*p.getY(j),.48*p.getZ(j)-.246*p.getY(j));
  instances(root,g,rock,'松汀·水蚀层岩'+i,list);
 });
 const placements=[];
 let north=0,west=0;
 for(let z=-15;z<20;z+=.149)for(let x=-32;x<-10;x+=.149){
  const u=x+rnd(-.063,.063),w=z+rnd(-.063,.063),y=height(u,w);
  if(y<-.079||behindHall(u,w))continue;
  if(trunks.some(([a,b,r])=>(u-a)**2+(w-b)**2<r*r))continue;
  if(occupied.some(([a,b,r,h])=>y<h&&(u-a)**2+(w-b)**2<r*r))continue;
  const slope=Math.hypot(height(u+.07,w)-height(u-.07,w),height(u,w+.07)-height(u,w-.07))/.14;
  if(slope>.85)continue;
  const {wet,earth,clump}=meadowPatch(u,w);
  const vigor=(.48+.85*clump)*(.65+.64*wet)*(.98-.72*earth);
  const vig=rnd(.64,1.22),cover=rnd(.61,1.35)*vigor;
  const bank=w<-6.4?'north':'west';
  if(bank==='north')north++;else west++;
  placements.push({x:u,y:y-.001,z:w,west:true,bank,edge:Math.max(0,y+.15)*2,wear:0,
   height:Math.min(1.46,.25+.86*cover),spread:rnd(1.08,1.48)*(1-.48*slope),angle:rnd(0,tau),
   color:[vig*(.94+.48*(1-wet)),vig*(.87+wet*.18),vig*(.65+.48*wet)]});
 }
 return {height,placements,metrics:{north,west,rocks:occupied.length}};
}
