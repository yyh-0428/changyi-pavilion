// Normalized carp geometry. +X = head, +Y = dorsal, +Z = left flank.
// Length, origin and maximum swept radius intentionally match the existing
// fish simulation. Each fin has an embedded, distributed anatomical base.
export const FISH_OFFSET=.132;
export const FISH_PROFILE=[[-.48,.034,.020,-.005],[-.40,.052,.035,-.006],[-.28,.091,.061,-.004],[-.12,.139,.096,0],[.06,.169,.118,.006],[.19,.158,.115,-.001],[.27,.129,.101,-.012],[.36,.101,.083,-.020],[.42,.069,.060,-.028],[.448,.045,.046,-.031],[.47,.027,.035,-.032]];
const TAU=2*Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(a,s)=>a.map(x=>x*s),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function profile(x,k){let i=0;while(i<FISH_PROFILE.length-2&&x>FISH_PROFILE[i+1][0])i++;const a=FISH_PROFILE[i],b=FISH_PROFILE[i+1],before=FISH_PROFILE[Math.max(0,i-1)],after=FISH_PROFILE[Math.min(FISH_PROFILE.length-1,i+2)];const t=clamp((x-a[0])/(b[0]-a[0]),0,1),s=b[0]-a[0],ma=(b[k]-before[k])/(b[0]-before[0]),mb=(after[k]-a[k])/(after[0]-a[0]);return (2*t*t*t-3*t*t+1)*a[k]+(t*t*t-2*t*t+t)*s*ma+(-2*t*t*t+3*t*t)*b[k]+(t*t*t-t*t)*s*mb;}
// One continuous surface serves body, eyes, fins and both pairs of barbels.
export function fishSurface(x,a,inset=0){const c=profile(x,3),v=Math.cos(a),blend=clamp((v+.18)/.36,0,1),ry=profile(x,1)*(.86+.14*blend*blend*(3-2*blend))-inset,rz=profile(x,2)-inset;return [x,c+v*ry,Math.sin(a)*rz];}
function sample(points,t){const s=clamp(t,0,1)*(points.length-1),i=Math.min(points.length-2,Math.floor(s)),f=s-i,a=points[i],b=points[i+1],c=points[Math.max(0,i-1)],d=points[Math.min(points.length-1,i+2)];return a.map((v,k)=>.5*((2*v)+(-c[k]+b[k])*f+(2*c[k]-5*v+4*b[k]-d[k])*f*f+(-c[k]+3*v-3*b[k]+d[k])*f*f*f));}
export function fishShape(detail='high'){
  const high=detail==='high',rows=high?44:22,sides=high?28:16;
  const position=[],uv=[],part=[],solids=[],fins=[],seams=[],bases=[];
  function vert(p,t,kind){const i=position.length/3;position.push(...p);uv.push(...t);part.push(kind);return i;}
  for(let i=0;i<=rows;i++){const t=i/rows,x=-.48+t*.95;for(let j=0;j<=sides;j++)vert(fishSurface(x,(j%sides)/sides*TAU),[t,j/sides],0);seams.push([i*(sides+1),i*(sides+1)+sides]);}
  for(let i=0;i<rows;i++)for(let j=0;j<sides;j++){const a=i*(sides+1)+j,b=a+1,c=a+sides+1,d=c+1;solids.push(a,b,c,b,d,c);}
  const tail=vert([-.48,profile(-.48,3),0],[0,.5],0);for(let j=0;j<sides;j++)solids.push(tail,j+1,j);
  const mouthStart=position.length/3;
  for(let j=0;j<=sides;j++){const a=j/sides*TAU;vert([.47,-.032+.016*Math.cos(a),.020*Math.sin(a)],[1,j/sides],0);}
  for(let j=0;j<sides;j++){const a=rows*(sides+1)+j,b=a+1,c=mouthStart+j;solids.push(a,b,c,b,c+1,c);}
  seams.push([mouthStart,mouthStart+sides]);
  // The mouth is open with a real recessed interior. Keep the original depth.
  const m=position.length/3;
  for(let r=0;r<2;r++)for(let j=0;j<=sides;j++){const a=j/sides*TAU,s=r?.55:1;vert([r?.453:.4705,-.032+.016*s*Math.cos(a),.020*s*Math.sin(a)],[j/sides,r],10);}
  for(let j=0;j<sides;j++){const a=m+j,b=a+1,c=a+sides+1;solids.push(a,b,c,b,c+1,c);}
  const mc=vert([.451,-.032,0],[.5,1],10);for(let j=0;j<sides;j++)solids.push(mc,m+sides+1+j,m+sides+2+j);
  // Fleshy oval lip ring, not a drawn line; the central aperture remains open.
  const lipStart=position.length/3,lipSides=high?24:14,lipRings=high?6:4;
  for(let j=0;j<lipSides;j++)for(let k=0;k<lipRings;k++){const a=j/lipSides*TAU,b=k/lipRings*TAU;vert([.4708+.0032*Math.sin(b),-.032+(.0173+.0028*Math.cos(b))*Math.cos(a),(.021+.0031*Math.cos(b))*Math.sin(a)],[j/lipSides,k/lipRings],11);}
  for(let j=0;j<lipSides;j++)for(let k=0;k<lipRings;k++){const a=lipStart+j*lipRings+k,b=lipStart+((j+1)%lipSides)*lipRings+k,c=lipStart+j*lipRings+(k+1)%lipRings,d=lipStart+((j+1)%lipSides)*lipRings+(k+1)%lipRings;solids.push(a,b,c,b,d,c);}
  // Eye ellipsoids follow flank surface normals, with a dark pupil and warm iris.
  function ellipsoid(center,axis,r,kind){const n=unit(axis),u=unit(cross([0,1,0],n)),v=cross(n,u),ns=high?24:10,nr=high?10:4,start=position.length/3;
    const top=vert(add(center,mul(n,r[2])),[.5,0],kind);
    for(let j=1;j<nr;j++){const b=j/nr*Math.PI;for(let k=0;k<ns;k++){const a=k/ns*TAU;vert(add(center,add(mul(n,r[2]*Math.cos(b)),add(mul(u,r[0]*Math.sin(b)*Math.cos(a)),mul(v,r[1]*Math.sin(b)*Math.sin(a))))),[k/ns,j/nr],kind);}}
    const bot=vert(add(center,mul(n,-r[2])),[.5,1],kind);
    for(let k=0;k<ns;k++){const next=(k+1)%ns;solids.push(top,start+1+k,start+1+next);for(let j=0;j<nr-2;j++){const a=start+1+j*ns+k,b=start+1+j*ns+next,c=a+ns,d=b+ns;solids.push(a,c,b,b,c,d);}solids.push(bot,start+1+(nr-2)*ns+next,start+1+(nr-2)*ns+k);}
  }
  function tube(points,r,kind){const seg=high?7:4,ns=high?5:4,start=position.length/3;
    for(let j=0;j<=seg;j++){const t=j/seg,c=sample(points,t),axis=unit(sub(sample(points,Math.min(1,t+.002)),sample(points,Math.max(0,t-.002)))),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u),rr=r*mix(1,.17,t);for(let k=0;k<ns;k++){const a=k/ns*TAU;vert(add(c,add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a)))),[k/ns,t],kind);}}
    for(let j=0;j<seg;j++)for(let k=0;k<ns;k++){const a=start+j*ns+k,b=start+j*ns+(k+1)%ns,c=a+ns,d=b+ns;solids.push(a,b,c,b,d,c);}for(let k=1;k<ns-1;k++){solids.push(start,start+k+1,start+k);const end=start+seg*ns;solids.push(end,end+k,end+k+1);}
  }
  for(const sign of [-1,1]){
    const angle=sign*1.04,x=.354,base=fishSurface(x,angle),axis=unit([.14,Math.cos(angle)*.70,Math.sin(angle)]);
    // One shallow corneal dome, with pupil and iris on the same surface.
    ellipsoid(add(base,mul(axis,-.006)),axis,[.0235,.023,.014],8);
    // Short rostral barbels and longer corner barbels, each rooted inside skin.
    const short=fishSurface(.443,sign*1.56,.003),long=fishSurface(.452,sign*2.04,.004);
    tube([short,add(short,[-.006,-.014,sign*.009]),add(short,[-.020,-.027,sign*.018])],.0026,12);
    tube([long,add(long,[-.012,-.018,sign*.015]),add(long,[-.045,-.034,sign*.037])],.0032,12);
  }
  // Root-to-tip ruled surfaces: one row per actual fin ray. UV.y is its
  // free-membrane weight, ensuring the GPU never moves the root off the fish.
  function ribbon(root,tip,kind,n,depth){const start=position.length/3;for(let i=0;i<=n;i++){const t=i/n,a=root(t),b=tip(t);for(let j=0;j<=depth;j++){const w=j/depth,p=a.map((x,k)=>mix(x,b[k],w));const bow=Math.sin(Math.PI*w)*Math.sin(Math.PI*t);if(kind>=2&&kind<=5)p[1]+=.010*bow;else p[2]+=.0035*bow;const rib=.0018*bow*Math.sin(t*n*Math.PI*2+Math.PI/4);if(kind>=2&&kind<=5)p[1]+=rib;else p[2]+=rib;const id=vert(p,[t,w],kind);if(!j)bases.push({id,kind,x:a[0],point:a});}}
    for(let i=0;i<n;i++)for(let j=0;j<depth;j++){const a=start+i*(depth+1)+j,b=a+1,c=a+depth+1,d=c+1;fins.push(a,b,c,b,d,c);}}
  // Long dorsal insertion, tall leading rays and low trailing rays.
  ribbon(t=>fishSurface(mix(.205,-.342,t),0,.005),t=>sample([[.205,.155,0],[.145,.257,0],[.040,.229,0],[-.103,.185,0],[-.239,.130,0],[-.356,.071,0]],t),6,high?22:12,high?4:2);
  // Caudal peduncle is embedded across the base, with a real central fork.
  ribbon(t=>[-.479,mix(.024,-.026,t),0],t=>sample([[-.590,.108,0],[-.679,.181,0],[-.728,.183,0],[-.746,.153,0],[-.687,.087,0],[-.598,.001,0],[-.684,-.079,0],[-.735,-.145,0],[-.713,-.176,0],[-.665,-.174,0],[-.585,-.103,0]],t),1,high?26:14,high?4:2);
  for(const sign of [-1,1]){
    ribbon(t=>fishSurface(mix(.25,.168,t),sign*mix(1.88,2.11,t),.005),t=>sample([[.255,-.066,sign*.130],[.183,-.090,sign*.199],[.081,-.105,sign*.247],[.027,-.099,sign*.197],[.119,-.076,sign*.115]],t),sign<0?2:3,high?14:7,high?3:2);
    ribbon(t=>fishSurface(mix(-.055,-.154,t),sign*mix(2.27,2.65,t),.005),t=>sample([[-.068,-.104,sign*.075],[-.167,-.142,sign*.137],[-.233,-.151,sign*.124],[-.211,-.115,sign*.057]],t),sign<0?4:5,high?8:5,high?3:2);
  }
  ribbon(t=>fishSurface(mix(-.202,-.355,t),Math.PI,.004),t=>sample([[-.201,-.104,0],[-.266,-.184,0],[-.354,-.145,0],[-.385,-.058,0]],t),7,high?9:5,high?3:2);
  const index=Uint16Array.from([...solids,...fins]),normal=new Float64Array(position.length);
  // Average area-weighted normals within a surface; never smooth across fins.
  for(let i=0;i<index.length;i+=3){const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3,n=cross(sub(position.slice(b,b+3),position.slice(a,a+3)),sub(position.slice(c,c+3),position.slice(a,a+3)));for(const j of [a,b,c])for(let k=0;k<3;k++)normal[j+k]+=n[k];}
  for(const [a,b] of seams){const n=add(Array.from(normal.subarray(a*3,a*3+3)),Array.from(normal.subarray(b*3,b*3+3)));normal.set(n,a*3);normal.set(n,b*3);}
  for(let i=0;i<position.length;i+=3){normal.set(unit(Array.from(normal.subarray(i,i+3))),i);position[i]+=FISH_OFFSET;}
  return {position:Float32Array.from(position),normal:Float32Array.from(normal),uv:Float32Array.from(uv),part:Float32Array.from(part),index,solidCount:solids.length,bases,rows,sides};
}
// Same deformation in the production vertex shader and the numerical audit.
export function deformFishPoint(x,y,z,part,phase,speed,turn,out,finWeight=1){const t=clamp((.43-(x-FISH_OFFSET))/1.04,0,1),amplitude=.013+clamp(speed/.48,0,1)*.027;let lateral=Math.sin(phase-t*5.4)*(t*t*.78+.02)*amplitude+turn*t*t*.029;
  if(part>=2&&part<=5){const side=part%2===0?-1:1,spread=Math.max(0,Math.abs(z)-.064)*finWeight;y+=Math.sin(phase*.56+side*.8)*spread*.17;lateral+=side*Math.sin(phase*.56)*spread*.055;}
  if(part===1)y+=Math.sin(phase-t*5.4+.6)*Math.abs(y)*.035*finWeight;
  out[0]=x;out[1]=y;out[2]=z+lateral;return out;}
