import {SUN_DIRECTION} from './scenic-composition.js';
import { MOON_DIRECTION } from './scenic-composition.js';
// World-space mountain terrain, not horizon cards. Irregular overlapping massifs
// form a continuous drainage surface with saddles, branching spurs and valleys.
const TAU=2*Math.PI;
export const TERRAIN_SEGMENTS=400;
export const TERRAIN_ROWS=121;
export const TERRAIN_INNER=38;
export const SHORE_SPLIT_RADIUS=100;
const MOUNTAIN_START=93;
export const TERRAIN_OUTER=535;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const mix=(a,b,t)=>a+(b-a)*t;
function hash(x,z){const n=Math.sin(x*127.1+z*311.7)*43758.5453123;return n-Math.floor(n);}
function noise(x,z){const i=Math.floor(x),j=Math.floor(z),u=smooth(x-i),v=smooth(z-j);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v);}
// The clusters are seeded in 2-D, with deliberately staggered distances,
// orientations and footprints. No shared crest radius or common radial profile.
const massifs=[];
for(const [layer,count,radius,spread,height,width,depth] of [[0,11,160,26,27,59,54],[1,13,260,38,43,86,66],[2,15,397,47,65,105,88]]){
  for(let i=0;i<count;i++){
    const rnd=n=>hash(i+layer*57,n+17),a=TAU*(i+(rnd(1)-.5)*.77+layer*.37)/count;
    const r=radius+(rnd(2)-.5)*2*spread,rot=a+(rnd(3)-.5)*2.7;
    massifs.push({x:r*Math.cos(a),z:r*Math.sin(a),cos:Math.cos(rot),sin:Math.sin(rot),w:width*(.78+.45*rnd(4)),d:depth*(.74+.55*rnd(5)),h:height*(.67+.36*rnd(6)),phase:TAU*rnd(7),spurs:3+Math.floor(rnd(8)*4)});
  }
}
function mountainHeight(x,z){
  const radius=Math.hypot(x,z);if(radius<=MOUNTAIN_START||radius>=TERRAIN_OUTER)return -8;
  // Domain warp bends watersheds and avoids symmetric cones; all samples are
  // evaluated in fixed world coordinates so nothing swims during camera motion.
  const wx=x+19*(noise(x*.024+19,z*.024)-.5),wz=z+19*(noise(x*.024,z*.024+41)-.5);
  let highest=0,second=0;
  for(const m of massifs){
    const dx=wx-m.x,dz=wz-m.z;if(Math.abs(dx)>m.w*1.8||Math.abs(dz)>m.w*1.8)continue;
    const u=(dx*m.cos+dz*m.sin)/m.w,v=(-dx*m.sin+dz*m.cos)/m.d;
    const d=Math.hypot(u,v);if(d>=1.42)continue;
    const a=Math.atan2(v,u),spine=.62+.38*Math.cos(m.spurs*a+m.phase+d*2.7+.45*Math.sin(a*2-m.phase));
    const shoulder=1-smooth(d/1.34),core=Math.pow(shoulder,1.22);
    const summitBlend=smooth(d/.25);
    // Stronger spurs on the middle slopes, quiet summits and naturally merging feet.
    const ridge=.5+.5*Math.cos(2*a+m.phase+.8*Math.sin(a*3+d));
    const value=m.h*(core*(1-summitBlend*.29*(1-spine))+.28*Math.sin(Math.PI*clamp(d/1.34))*spine*shoulder+.11*ridge*shoulder*summitBlend);
    if(value>highest){second=highest;highest=value;}else if(value>second)second=value;
  }
  const blend=highest+second*.24;
  const relief=smooth(blend/15);
  const broad=(noise(x*.043,z*.043)-.5)*9;
  const gullies=(1-Math.abs(2*noise(x*.112+13,z*.112)-1)-.64)*5.4;
  const fine=(noise(x*.23,z*.23)-.5)*2.8;
  // Directional mineral ribs and incised channels, bounded below the major relief.
  const warp=7*(noise(x*.062+4,z*.062-9)-.5);
  const seams=1-Math.abs(2*noise((x+warp)*.117+z*.038,z*.067-x*.026)-1);
  const erosion=(seams-.61)*2.3+(noise(x*.31,z*.31)-.5)*.85;
  const edge=smooth((radius-MOUNTAIN_START)/31)*smooth((TERRAIN_OUTER-radius)/39);
  return -8+edge*Math.max(0,blend+broad*relief+gullies*relief+fine*relief+erosion*relief);
}
// A single height field runs from the submerged lake shelf to the mountain
// valleys. No separate exposed square plane, no circumferential material seam.
export function terrainHeight(x,z){
  const r=Math.hypot(x,z);if(r<=TERRAIN_INNER||r>=TERRAIN_OUTER)return -8;
  const a=Math.atan2(z,x);
  const shore=56+6*Math.sin(a*3+.5)+3*Math.sin(a*7)+6.2*(noise(x*.076,z*.076)-.5)+2.1*(noise(x*.21,z*.21)-.5);
  const slopeWidth=39+12*noise(x*.035-8,z*.035+19);
  const growth=smooth((r-shore)/slopeWidth);
  const low=-5.45+growth*(7.8+5.4*noise(x*.034,z*.034)+2.3*noise(x*.095+7,z*.095)+.65*noise(x*.22,z*.22+8))
    +growth*(1-growth)*2.8*(noise(x*.19+3,z*.19-7)-.5);
  const foothill=2.4+2.8*noise(x*.035+4,z*.035-9)+1.0*noise(x*.11,z*.11);
  // Maintain dry ground behind the lake even at the corners of the water grid.
  // The support fades out well beyond it, preserving the distant valleys.
  const support=smooth((r-80)/22)*(1-smooth((r-181)/55));
  const mountain=mountainHeight(x,z);
  const joined=mix(low,Math.max(mountain,mix(-8,foothill,support)),smooth((r-88)/58));
  return mix(-8,joined,smooth((r-TERRAIN_INNER)/8));
}
export function shorelineIndexCount(){
  let rows=0;for(let j=1;j<TERRAIN_ROWS;j++){
    const t=j/(TERRAIN_ROWS-1),r=mix(TERRAIN_INNER,TERRAIN_OUTER,.72*t+.28*t*t);
    rows=j;if(r>=SHORE_SPLIT_RADIUS)break;
  }return rows*TERRAIN_SEGMENTS*6;
}
export function makeDistantLandscape(){
  const positions=[],indices=[];
  for(let j=0;j<TERRAIN_ROWS;j++){
    const t=j/(TERRAIN_ROWS-1),r=mix(TERRAIN_INNER,TERRAIN_OUTER,.72*t+.28*t*t);
    for(let i=0;i<TERRAIN_SEGMENTS;i++){
      const a=i/TERRAIN_SEGMENTS*TAU,x=r*Math.cos(a),z=r*Math.sin(a);
      positions.push(x,terrainHeight(x,z),z);
    }
  }
  for(let j=0;j<TERRAIN_ROWS-1;j++)for(let i=0;i<TERRAIN_SEGMENTS;i++){
    const a=j*TERRAIN_SEGMENTS+i,b=j*TERRAIN_SEGMENTS+(i+1)%TERRAIN_SEGMENTS,c=a+TERRAIN_SEGMENTS,d=b+TERRAIN_SEGMENTS;
    // Alternate diagonals to prevent a directional triangulation pattern.
    if((i+j)%2)indices.push(a,b,d,a,d,c);else indices.push(a,b,c,b,d,c);
  }
  return {position:Float32Array.from(positions),index:Uint16Array.from(indices)};
}
const palette={sunset:{near:[.066,.102,.049]},moonlight:{near:[.010,.019,.017]}};
const legacyPalette={sunset:{near:[.070,.125,.077],far:[.29,.39,.43],mist:[.24,.34,.35]},moonlight:{near:[.010,.025,.024],far:[.034,.062,.093],mist:[.025,.048,.063]}};
const lights={sunset:SUN_DIRECTION,moonlight:MOON_DIRECTION};
const unitLights=Object.fromEntries(Object.entries(lights).map(([key,v])=>[key,v.map(x=>x/Math.hypot(...v))]));
export function terrainLightVisibility(x,y,z,sun,data){
  const horizontal=Math.hypot(sun[0],sun[2]);let horizon=0;
  if(y>-5)for(const d of [5,12,23,40,65,95]){
    const tx=x+d*sun[0]/horizontal,tz=z+d*sun[2]/horizontal;
    const h=data?.relief&&y>0&&Math.hypot(x,z)>135?(surfaceAt(data,tx,tz)?.y??terrainHeight(tx,tz)):terrainHeight(tx,tz);
    horizon=Math.max(horizon,(h-y)/d);
  }
  return 1-smooth((horizon-sun[1]/horizontal+.085)/.22);
}
// Baked diffuse and terrain self-shadowing use actual terrain normals and
// world-space height queries. No added shadow pass or camera-facing texture.
export function landscapeColors(data,normals,theme){
  const night=theme==='moonlight',pal=palette[theme],sun=unitLights[theme];
  const colors=new Float32Array(data.position.length);
  for(let i=0;i<data.position.length;i+=3){
    const x=data.position[i],y=data.position[i+1],z=data.position[i+2],r=Math.hypot(x,z);
    const nDot=normals[i]*sun[0]+normals[i+1]*sun[1]+normals[i+2]*sun[2];
    const visible=terrainLightVisibility(x,y,z,sun,data);
    const up=clamp(normals[i+1]),cover=forestCover(x,z,y,up);
    // Sky visibility falls on steep facets and in local concavities, while
    // direct irradiance follows the common sun/moon direction.
    const sky=.32+.16*up, direct=1.03*Math.max(0,nDot)*(.10+.90*visible);
    const detail=(noise(x*.18+4,z*.18)-.5)*.16+(noise(x*.064,z*.064+5)-.5)*.19;
    const patch=noise(x*.033+31,z*.033-17),ridgePatch=noise(x*.082-8,z*.082+9);
    const forestTint=.82+.32*patch+.12*ridgePatch;
    const strata=noise((x+z*.42)*.14,y*.19-z*.035);
    const rockTone=.84+.28*strata;
    const rock=night?[.019,.025,.027]:[.115,.111,.092];
    const wet=night?[.019,.027,.024]:[.085,.091,.065],grass=night?[.017,.032,.021]:[.075,.110,.055];
    const shore=smooth((y+.45)/2),mountain=smooth((r-82)/65);
    const warm=night?[.91,1.03,1.10]:[1.13,1.0,.82];
    // Preserve the exact V38 submerged shoreline radiance. Only above-water
    // land transitions to the new palette; no discontinuity at the waterline.
    const land=smooth((y+.15)/1.25),oldPal=legacyPalette[theme];
    const air=clamp((r-105)/425),haze=.06+.66*smooth(air),valley=(1-smooth((y+3)/(night?19:23)))*(.055+.10*air);
    const oldRock=night?[.023,.032,.035]:[.142,.135,.108],oldGrass=night?[.018,.040,.025]:[.080,.142,.082];
    const oldSky=.29+.17*up,oldDirect=1.25*Math.max(0,nDot)*(.13+.87*visible);
    for(let c=0;c<3;c++){
      const mountainBase=mix(rock[c]*rockTone,pal.near[c]*forestTint*(c===0? .90+.25*patch:c===2?1.12-.23*patch:1),cover);
      const base=mix(mix(wet[c],grass[c],shore),mountainBase,mountain);
      const lit=base*Math.max(.12,sky+direct*warm[c]+detail)*(night?1.18:1);
      const oldBase=mix(mix(wet[c],oldGrass[c],shore),mix(oldRock[c]*rockTone,oldPal.near[c],cover),mountain);
      const oldLit=oldBase*Math.max(.12,oldSky+oldDirect*warm[c]+detail)*(night?1.18:1);
      const oldColor=Math.max(.001,mix(mix(oldLit,oldPal.far[c],haze),oldPal.mist[c],valley));
      colors[i+c]=mix(oldColor,Math.max(.001,lit),land);
    }
  }
  return colors;
}

// Patchy mixed forest; exposed steep rock and drainage channels interrupt canopy.
export function forestCover(x,z,y,up){
  const patch=noise(x*.045+31,z*.045-17)*.68+noise(x*.115,z*.115+9)*.32;
  return smooth((up-.42)/.36)*smooth((y+6)/7)*(.16+.84*smooth((patch-.18)/.46));
}
// Intersect the actual triangulated terrain, not the analytic height function.
// This makes trunk roots follow the exact rendered slopes at every camera angle.
export function surfaceAt(data,x,z){
  const r=Math.hypot(x,z);if(r<=TERRAIN_INNER||r>=TERRAIN_OUTER)return null;
  const t=(-.72+Math.sqrt(.72*.72+1.12*(r-TERRAIN_INNER)/(TERRAIN_OUTER-TERRAIN_INNER)))/.56;
  const row=Math.floor(t*(TERRAIN_ROWS-1));
  const sector=Math.floor(((Math.atan2(z,x)+TAU)%TAU)/TAU*TERRAIN_SEGMENTS);
  const p=data.position,idx=data.index;
  for(let j=Math.max(0,row-1);j<=Math.min(TERRAIN_ROWS-2,row+1);j++)for(let k=-1;k<=1;k++){
    const i=(sector+k+TERRAIN_SEGMENTS)%TERRAIN_SEGMENTS,start=(j*TERRAIN_SEGMENTS+i)*6;
    for(let q=start;q<start+6;q+=3){
      const a=idx[q]*3,b=idx[q+1]*3,c=idx[q+2]*3;
      const ux=p[b]-p[a],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vz=p[c+2]-p[a+2],dx=x-p[a],dz=z-p[a+2];
      const den=ux*vz-uz*vx,wb=(dx*vz-dz*vx)/den,wc=(ux*dz-uz*dx)/den,wa=1-wb-wc;
      if(Math.min(wa,wb,wc)<-1e-6)continue;
      const uy=p[b+1]-p[a+1],vy=p[c+1]-p[a+1],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
      return {y:wa*p[a+1]+wb*p[b+1]+wc*p[c+1],up:ny/Math.hypot(nx,ny,nz),ids:[a/3,b/3,c/3],weights:[wa,wb,wc]};
    }
  }return null;
}
export function forestSites(data){
  const sites=[];
  // Jittered cells, not rings; nearer forest uses closer spacing.
  for(const [lo,hi,step] of [[64,107,5.0],[107,218,4.3],[218,342,6.1],[342,505,9.0]]){
    for(let i=-Math.ceil(hi/step);i<=hi/step;i++)for(let j=-Math.ceil(hi/step);j<=hi/step;j++){
      const seed=hash(i+lo,j+hi),x=(i+.12+.76*hash(i+lo,j+3))*step,z=(j+.12+.76*hash(i-7,j+hi))*step,r=Math.hypot(x,z);
      if(r<lo||r>=hi)continue;const hit=surfaceAt(data,x,z);if(!hit||hit.y<(r<107?.65:-1.4)||hit.up<.52)continue;
      const cover=forestCover(x,z,hit.y,hit.up);if(seed>cover*(r<107?.64:.88))continue;
      const h=(2.0+3.7*Math.pow(hash(i+23,j-17),.75))*(.80+.24*cover)*(r<107?.62+.28*smooth((hit.y-.65)/4):1);
      sites.push({x,z,y:hit.y,h,seed,hit,pine:hash(i+91,j+11)>.47});
    }
  }return sites;
}

// World-space solid trees, with capped tapered wood and closed crown lobes.
// No sprites, alpha masks or camera-facing surfaces.
export function makeForestGeometry(data,sites=forestSites(data),{withSprigs=false}={}){
  const p=[],idx=[],sunset=[],moonlight=[],treeDetail=[],sprigs=[];
  let siteLight;
  function vertex(s,x,y,z,wood,angle,vertical,shade){
    const id=p.length/3;p.push(x,y,z);
    // Signed detail mask: crown positive, wood negative. Fade in fixed world
    // space before the distant silhouette tier; no extra mesh or texture.
    const detail=.085+.915*(1-smooth((Math.hypot(s.x,s.z)-110)/108));
    treeDetail.push(detail*(wood?-.80:s.pine?1:.86));
    const horizontal=Math.sqrt(Math.max(0,1-vertical*vertical)),nx=Math.cos(angle)*horizontal,nz=Math.sin(angle)*horizontal;
    for(const [theme,out] of [['sunset',sunset],['moonlight',moonlight]]){
      const night=theme==='moonlight',light=unitLights[theme],{visibility,patch,variation}=siteLight[theme];
      const nd=nx*light[0]+vertical*light[1]+nz*light[2];
      // Foliage is a diffuse porous aggregate, not a shiny smooth stone.
      const tint=wood?.38+.72*Math.max(0,nd)*(.15+.85*visibility)+shade:
        .48+.43*Math.max(0,(nd+.18)/1.18)*(.10+.90*visibility)+.13*Math.max(0,vertical)+shade*.72;
      const base=wood?(night?[.027,.023,.019]:[.115,.084,.049]):(night?(s.pine?[.008,.016,.016]:[.011,.020,.014]):s.pine?[.046,.083,.043]:[.075,.119,.053]);
      // Amber light through the crown fringe. Use the sampled line to
      // the sun so terrain-shadowed trees retain their cooler shaded hue.
      const tip=wood||night?0:.045*visibility*Math.max(0,vertical+.12)*(.42+.58*patch);
      const spectral=night?[.91,1.03,1.10]:[1.10,1.0,.87];
      for(let k=0;k<3;k++){const pigment=wood?1:(k===0?.89+.28*patch:k===2?1.13-.23*patch:1);out.push(base[k]*Math.max(.15,tint)*variation*spectral[k]*pigment+tip*(k===0?1:k===1?.82:.29));}
    }return id;
  }
  function branch(s,from,to,r0,r1,sides){
    const delta=to.map((v,k)=>v-from[k]),len=Math.hypot(...delta),axis=delta.map(v=>v/len);
    const ref=Math.abs(axis[1])>.9?[1,0,0]:[0,1,0],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],u=cross(axis,ref),ul=Math.hypot(...u);u.forEach((v,k)=>u[k]=v/ul);const v=cross(axis,u),start=p.length/3;
    for(let j=0;j<2;j++)for(let k=0;k<sides;k++){const a=k/sides*TAU,r=j?r1:r0,c=j?to:from,n=u.map((x,i)=>x*Math.cos(a)+v[i]*Math.sin(a));vertex(s,c[0]+r*n[0],c[1]+r*n[1],c[2]+r*n[2],true,Math.atan2(n[2],n[0]),n[1],-.04);}
    for(let k=0;k<sides;k++){const a=start+k,b=start+(k+1)%sides,c=a+sides,d=b+sides;idx.push(a,b,c,b,d,c);}
    for(let k=1;k<sides-1;k++)idx.push(start,start+k+1,start+k,start+sides,start+sides+k,start+sides+k+1);
  }
  // A coherent angular lobe field carries across height rings. This avoids
  // the random, faceted gemstone outline of independently jittered rings.
  // Each clump is closed; its supporting branch ends inside the clump.
  function crownLobe(s,cx,cy,cz,rx,ry,rz,phase,taper,sides,rich=false,sprigCount=rich?12:6){
    const start=p.length/3;
    const levels=rich?(s.pine?[[-.78,.53],[-.34,.91],[.08,1],[.53,.78]]:[[-.78,.55],[-.32,.93],[.14,1],[.65,.67]]):sides>5?(s.pine?[[-.69,.72],[-.12,1],[.52,taper]]:[[-.70,.64],[.04,1],[.59,taper]]):[[-.48,.94],[.34,taper]];
    const bottom=vertex(s,cx,cy-ry,cz,false,phase,-1,-.15);
    for(let j=0;j<levels.length;j++)for(let k=0;k<sides;k++){
      const a=phase+TAU*k/sides+j*.075,[height,scale]=levels[j];
      const bulge=1+(rich?.19:.15)*Math.cos(3*a+phase*.7)+(rich?.10:.055)*Math.sin(5*a-s.seed*19)+.10*(hash(k+phase*10,s.seed*29)-.5);
      const drift=.10*height,rad=scale*bulge;
      const lift=.135*Math.cos(2*a+phase)*Math.sin(Math.PI*(j+1)/(levels.length+1));
      // Approximate ellipsoid normal in world space for coherent baked light.
      const nx=Math.cos(a)*scale/Math.max(rx,.01),ny=height/Math.max(ry,.01),nz=Math.sin(a)*scale/Math.max(rz,.01),nl=Math.hypot(nx,ny,nz);
      vertex(s,cx+rx*(Math.cos(a)*rad+drift*Math.cos(phase)),cy+ry*(height+lift),cz+rz*(Math.sin(a)*rad+drift*Math.sin(phase)),false,Math.atan2(nz,nx),ny/nl,(j/(levels.length-1)-.5)*.13+(bulge-1)*.24);
    }
    const top=vertex(s,cx+rx*.10*Math.cos(phase),cy+ry,cz+rz*.10*Math.sin(phase),false,phase,1,.10);
    for(let k=0;k<sides;k++){
      const n=(k+1)%sides;idx.push(bottom,start+1+k,start+1+n);
      for(let j=0;j<levels.length-1;j++){const a=start+1+j*sides+k,b=start+1+j*sides+n,c=a+sides,d=b+sides;idx.push(a,c,b,b,c,d);}
      idx.push(top,start+1+(levels.length-1)*sides+n,start+1+(levels.length-1)*sides+k);
    }
    if(withSprigs&&Math.hypot(s.x,s.z)<107){
      // Sample exact crown ring vertices. Embed a short stem radially into the
      // real closed shell, rather than placing decorative leaves in free space.
      const count=sprigCount;
      for(let j=0;j<count;j++){
        const ring=j%levels.length,k=(Math.floor(j*sides/count)+Math.floor(phase*3))%sides,id=start+1+ring*sides+k;
        const point=p.slice(id*3,id*3+3),delta=[point[0]-cx,point[1]-cy,point[2]-cz],length=Math.hypot(...delta),out=delta.map(v=>v/length),scale=.83+.35*hash(j+phase*31,s.seed*73),embed=Math.min(length*.22,.043*scale),root=point.map((v,k)=>v-out[k]*embed);
        sprigs.push({pine:s.pine,root,out,roll:phase+j*2.399,scale,anchor:point,crownStart:start,crownEnd:p.length/3,sunset:sunset.slice(id*3,id*3+3),moonlight:moonlight.slice(id*3,id*3+3)});
      }
    }
  }
  // Near-canopy form is an aggregate of smaller branch-supported leaf masses.
  // The core intersects the existing branch tip; every satellite overlaps it.
  // Do not change distant tree positions, trunk anchors or the outer envelope.
  function crown(s,cx,cy,cz,rx,ry,rz,phase,taper,sides,rich=false){
    if(!rich){crownLobe(s,cx,cy,cz,rx,ry,rz,phase,taper,sides,false);return;}
    crownLobe(s,cx,cy,cz,rx*.69,ry*.76,rz*.69,phase,taper,6,false,0);
    const count=5;
    for(let k=0;k<count;k++){
      const a=phase+k*TAU/count+(hash(k+phase*17,s.seed*71)-.5)*.32;
      const shift=.43+.10*hash(k+9,phase*31),height=(hash(k+phase,17)-.47)*.55;
      const w=.40+.12*hash(k+27,s.seed*43),v=.58+.16*hash(k+41,phase*23);
      crownLobe(s,cx+rx*shift*Math.cos(a),cy+ry*height,cz+rz*shift*Math.sin(a),rx*w,ry*v,rz*w*(.88+.16*hash(k+12,phase*19)),a,.68,5,false,3);
    }
  }
  // Curved, tapered branch with one continuous skin, no hard cylinder joints.
  function curvedBranch(s,points,radii,sides){
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>{const l=Math.hypot(...a);return a.map(x=>x/l);};
    const start=p.length/3;
    for(let j=0;j<points.length;j++){
      const a=points[Math.max(0,j-1)],b=points[Math.min(points.length-1,j+1)],axis=unit(b.map((x,k)=>x-a[k])),ref=Math.abs(axis[1])>.9?[1,0,0]:[0,1,0],u=unit(cross(axis,ref)),v=cross(axis,u);
      for(let k=0;k<sides;k++){const angle=k/sides*TAU,n=u.map((x,i)=>x*Math.cos(angle)+v[i]*Math.sin(angle)),r=radii[j],c=points[j];vertex(s,c[0]+r*n[0],c[1]+r*n[1],c[2]+r*n[2],true,Math.atan2(n[2],n[0]),n[1],-.025);}
    }
    for(let j=0;j<points.length-1;j++)for(let k=0;k<sides;k++){const a=start+j*sides+k,b=start+j*sides+(k+1)%sides,c=a+sides,d=b+sides;idx.push(a,b,c,b,d,c);}
    const end=start+(points.length-1)*sides;for(let k=1;k<sides-1;k++)idx.push(start,start+k+1,start+k,end,end+k,end+k+1);
  }
  for(const s of sites){
    const {x,y,z,h,seed}=s,phase=seed*TAU,lean=h*.095,tx=x+lean*Math.cos(phase),tz=z+lean*Math.sin(phase),r=Math.hypot(x,z);
    // Sample the same terrain horizon for each tree, once per theme. A crown
    // in a mountain's shadow must not appear independently sunlit.
    const patch=.72*noise(x*.034+12,z*.034-7)+.28*noise(x*.095,z*.095+5),variation=(.79+seed*.37)*(.86+.28*patch);
    siteLight={};for(const theme of ['sunset','moonlight'])siteLight[theme]={patch,variation,visibility:terrainLightVisibility(x,y+h*.65,z,unitLights[theme],data)};
    const straight=t=>[x+(tx-x)*t,y-.48+(h*.87+.48)*t,z+(tz-z)*t];
    const rich=r<107;
    const knots=[0,.34,.70,1],trunk=knots.map((t,j)=>{const a=straight(t),swing=j===1?h*.032:j===2?-h*.021:0;return [a[0]+swing*Math.sin(phase+.6),a[1],a[2]-swing*Math.cos(phase+.6)];});
    const trunkAt=t=>{if(!rich)return straight(t);let i=t<knots[1]?0:t<knots[2]?1:2;return trunk[i].map((x,k)=>mix(x,trunk[i+1][k],(t-knots[i])/(knots[i+1]-knots[i])));};
    // Keep the real terrain root and the distant trunk axis. Only nearby
    // trees gain finer branches; the far silhouettes stay inexpensive.
    if(r<218){
      const woodSides=rich?8:4,leafSides=rich?12:6;
      if(rich)curvedBranch(s,trunk,[h*.046,h*.032,h*.020,h*.007],woodSides);
      else branch(s,trunk[0],trunk[3],h*.041,h*.008,woodSides);
      const count=rich?5:r<152?4:3;
      // Vary crown-base height and aspect by site without detaching a fork.
      // The highest arrivals remain within the existing mature tree envelope.
      const spreadScale=.89+.33*hash(seed*81,73);
      const startLift=.085*(hash(seed*61,31)-.8);
      for(let j=0;j<count-1;j++){
        const a=phase+j*2.399+(hash(j+seed*73,19)-.5)*.45;
        const level=(s.pine?.42+j*.115:.433+j*.103)
          +startLift*(1-j*.19)+.034*(hash(seed*113,j)-.5);
        const spread=h*spreadScale*(s.pine?.26-j*.022:.25-j*.012)*(.85+.25*hash(j+seed*31,17));
        const centre=trunkAt((h*level+.48)/(h*.87+.48));
        const bx=centre[0]+Math.cos(a)*spread,bz=centre[2]+Math.sin(a)*spread,cy=y+h*(level+.045);
        const joint=trunkAt((h*(level-.19)+.48)/(h*.87+.48));
        const end=[bx,cy,bz],elbow=joint.map((v,k)=>mix(v,end[k],.54));elbow[1]-=h*.044;
        if(rich)curvedBranch(s,[joint,elbow,end],[h*.018,h*.011,h*.0035],5);
        else branch(s,joint,end,h*.017,h*.004,3);
        const w=h*(s.pine?.24-j*.018:.25-j*.012)*(.86+.23*hash(j,seed*19));
        const ry=h*(s.pine?.10:.16)*(.82+.36*hash(j+7,seed*39));
        crown(s,bx,cy,bz,w*(rich?.83:1),ry,w*(rich?.68:.74+.20*hash(j+19,seed*41)),a,s.pine?.66:.75,leafSides,rich);
        if(rich){
          // Two branch-supported outward foliage tufts of unequal shape,
          // each actually joined to the original branch endpoint. This breaks
          // the single smooth ball while keeping a continuous crown envelope.
          for(let k=0;k<2;k++){
            const b=a+(k?-.83:.69)+(hash(j+k*7,seed*71)-.5)*.35;
            const offset=w*(k?.60:.71),ox=bx+offset*Math.cos(b),oz=bz+offset*Math.sin(b),oy=cy+ry*(k?-.15:.23+.16*hash(j,seed*59));
            branch(s,end,[ox,oy,oz],h*.0045,h*.0018,4);
            crown(s,ox,oy,oz,w*(k?.43:.51),ry*(k?.63:.73),w*(k?.38:.45),b,.72,8,false);
          }
        }
      }
      // A leader and an irregular terminal crown, not another detached tier.
      const top=trunkAt(.96),w=h*(s.pine?.16:.205);
      crown(s,top[0],y+h*.853,top[2],w,h*.153,w*.87,phase+.8,.72,leafSides,rich);
    }else{
      branch(s,[x,y-.48,z],[tx,y+h*.87,tz],h*.037,h*.009,4);
      // Distant foliage remains a compact closed volume. Retain all crown
      // anchors on the exact trunk axis; extra geometric detail is invisible.
      for(let j=0;j<(r>342?2:3);j++){
        const a=phase+j*2.399,level=s.pine?.37+j*(r>342?.42:.225):r>342?.60+j*.17:j===2?.77:.53+j*.105,w=h*(s.pine?.30-j*.069:j===2?.25:.30)*(.88+.24*hash(j+seed*31,17));
        const cy=y+h*level+(s.pine?h*.045:0),ry=h*(s.pine?.24-j*.015:.27),rz=w*(.76+.23*hash(j,seed*19));
        const anchor=cy-ry*.29,at=(anchor-y+.48)/(h*.87+.48),base=trunkAt(at);
        crown(s,base[0]+Math.cos(a)*w*.13,cy,base[2]+Math.sin(a)*w*.13,w,ry,rz,a,s.pine?.52:.73,r<342?5:4);
      }
    }
  }
  return {position:Float32Array.from(p),index:Uint32Array.from(idx),colors:{sunset:Float32Array.from(sunset),moonlight:Float32Array.from(moonlight)},detail:Float32Array.from(treeDetail),sites,sprigs};
}
export function combineLandscapeAndForest(data,colors,forest){
  // Closed annular land volume. The below-grade base meets both terrain rims;
  // the top is untouched, so the roots still intersect the original triangles.
  const topCount=data.position.length/3,baseCount=2*TERRAIN_SEGMENTS,offset=topCount+baseCount;
  const p=new Float32Array(data.position.length+baseCount*3+forest.position.length),faces=Array.from(data.index),out={};
  p.set(data.position);p.set(forest.position,offset*3);
  for(let ring=0;ring<2;ring++)for(let i=0;i<TERRAIN_SEGMENTS;i++){
    const top=(ring?(TERRAIN_ROWS-1)*TERRAIN_SEGMENTS:0)+i,bottom=topCount+ring*TERRAIN_SEGMENTS+i;
    p.set([data.position[top*3],-11,data.position[top*3+2]],bottom*3);
  }
  for(let i=0;i<TERRAIN_SEGMENTS;i++){
    const j=(i+1)%TERRAIN_SEGMENTS,a=i,b=j,c=(TERRAIN_ROWS-1)*TERRAIN_SEGMENTS+i,d=(TERRAIN_ROWS-1)*TERRAIN_SEGMENTS+j,e=topCount+i,f=topCount+j,g=topCount+TERRAIN_SEGMENTS+i,h=topCount+TERRAIN_SEGMENTS+j;
    faces.push(b,a,e,b,e,f,c,d,g,d,h,g,e,g,f,f,g,h);
  }
  const idx=new Uint32Array(faces.length+forest.index.length);idx.set(faces);
  for(let i=0;i<forest.index.length;i++)idx[faces.length+i]=forest.index[i]+offset;
  // Soft canopy contact occlusion baked onto the nearby terrain vertices, not
  // painted trees: the crowns above cast actual depth-tested silhouettes.
  const bins=new Map(),cell=5;
  for(const s of forest.sites){const key=`${Math.floor(s.x/cell)},${Math.floor(s.z/cell)}`;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(s);}
  const ao=new Float32Array(topCount);
  for(let i=0;i<topCount;i++){
    const x=p[i*3],z=p[i*3+2],ix=Math.floor(x/cell),iz=Math.floor(z/cell);let occ=0;
    for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(const s of bins.get(`${ix+a},${iz+b}`)||[]){const d=Math.hypot(x-s.x,z-s.z);occ=Math.max(occ,(1-smooth(d/(s.h*.46+.65)))*.30);}
    ao[i]=1-occ;
  }
  for(const theme of ['sunset','moonlight']){
    out[theme]=new Float32Array(p.length);out[theme].set(colors[theme]);
    // Local contact shadow belongs to the surface, before atmospheric transport.
    for(let i=0;i<topCount;i++){
      const y=p[i*3+1],r=Math.hypot(p[i*3],p[i*3+2]),air=clamp((r-105)/425),haze=.06+.66*smooth(air),valley=(1-smooth((y+3)/(theme==='moonlight'?19:23)))*(.055+.10*air),pal=legacyPalette[theme],land=smooth((y+.15)/1.25);
      for(let c=0;c<3;c++){
        const color=out[theme][i*3+c],veil=mix(pal.far[c]*haze,pal.mist[c],valley);
        out[theme][i*3+c]=mix(veil+Math.max(0,color-veil)*ao[i],color*ao[i],land);
      }
    }
    for(let i=topCount;i<offset;i++)out[theme].set(theme==='sunset'?[.06,.07,.05]:[.007,.012,.015],i*3);
    out[theme].set(forest.colors[theme],offset*3);
  }
  const forestDetail=new Float32Array(p.length/3);if(forest.detail)forestDetail.set(forest.detail,offset);
  return {position:p,index:idx,colors:out,forestDetail,terrainVertexCount:offset,terrainIndexCount:faces.length};
}

// Spatial batching: exact original triangles, grouped by centroid. Each tile's
// bounding box encloses all its vertices, including triangles crossing a cell.
export function landscapeBatches(combined,split,cellSize=105,skipBase=false){
  const {position:p,index}=combined,groups=new Map();
  const topEnd=(TERRAIN_ROWS-1)*TERRAIN_SEGMENTS*6;
  for(let i=split;i<index.length;i+=3){
    if(skipBase&&i>=topEnd&&i<combined.terrainIndexCount)continue;
    const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3;
    const x=(p[a]+p[b]+p[c])/3,z=(p[a+2]+p[b+2]+p[c+2])/3;
    const key=typeof cellSize==='function'?cellSize(x,z):`${Math.floor(x/cellSize)},${Math.floor(z/cellSize)}`;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(index[i],index[i+1],index[i+2]);
  }
  return [...groups].map(([key,ids])=>({key,index:Uint32Array.from(ids)}));
}

// An interpolated terrain-only mask; no visual detail is applied to trees,
// to the submerged base, or to the lake shoreline fixed in V24.
export function landscapeDetailWeights(data,normals,combined){
  const weights=new Float32Array(combined.position.length/3);
  for(let i=0;i<data.position.length;i+=3){
    const x=data.position[i],y=data.position[i+1],z=data.position[i+2],r=Math.hypot(x,z),up=clamp(normals[i+1]);
    const cover=forestCover(x,z,y,up),air=clamp((r-105)/425);
    weights[i/3]=smooth((r-96)/35)*smooth((y-.8)/3)*(.48+.52*(1-cover))*(.55+.45*(1-up))*(1-.70*smooth(air));
  }
  return weights;
}

// Continuous vegetation coverage on the actual terrain surface. Near lake
// shore uses finer ground cover; tree/wood/base vertices never receive it.
export function landscapeGroundCover(data,normals,combined){
  const cover=new Float32Array(combined.position.length/3);
  for(let i=0;i<data.position.length;i+=3){
    const x=data.position[i],y=data.position[i+1],z=data.position[i+2],r=Math.hypot(x,z),up=clamp(normals[i+1]);
    cover[i/3]=smooth((y+.15)/1.8)*smooth((r-63)/24)*(.18+.82*forestCover(x,z,y,up));
  }return cover;
}

// Lossless local index compaction. Reserve the all-ones Uint16 value (fixed
// primitive restart in WebGL2); large chunks keep Uint32 indices.
export function compactLandscapeIndices(indices){
  const ids=[],map=new Map();
  const remapped=Uint32Array.from(indices,id=>{
    let local=map.get(id);
    if(local===undefined){local=ids.length;map.set(id,local);ids.push(id);}
    return local;
  });
  return {ids,index:ids.length<=65535?Uint16Array.from(remapped):remapped};
}
