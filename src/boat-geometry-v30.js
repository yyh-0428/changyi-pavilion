// Yi Ting: an original Jiangnan-inspired wooden pleasure boat. All dimensions in metres.
// Geometry is independent of Three.js so the exact live mesh can be audited and previewed offline.
import { WATER_LEVEL, surfaceWave } from './water-optics.js';
import { chamferedBoxData } from './solid-box-v20.js';
export const BOAT = Object.freeze({ length:14.4, beam:4.10, draft:.56, x:21,z:-22,yaw:.91 });
const TAU=2*Math.PI, clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,s)=>a.map(v=>v*s),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
// Stern has a small transom; the bow rises and closes into a narrow stem. No singular tips.
const stations=[[-7.2,.42,.76,.24],[-6.5,1.05,.70,-.12],[-5.3,1.63,.62,-.40],[-3.8,1.94,.57,-.54],[-1.8,2.05,.56,-.56],[.5,2.05,.57,-.56],[2.8,1.92,.61,-.52],[4.7,1.49,.71,-.34],[6.1,.84,.86,-.05],[7.2,.105,1.02,.44]];
function interpolate(x,col){let j=0;while(j<stations.length-2&&x>stations[j+1][0])j++;const a=stations[j],b=stations[j+1],p=stations[Math.max(0,j-1)],q=stations[Math.min(stations.length-1,j+2)];const d=b[0]-a[0],t=clamp((x-a[0])/d),m0=(b[col]-p[col])/(b[0]-p[0]),m1=(q[col]-a[col])/(q[0]-a[0]);const y=(2*t**3-3*t*t+1)*a[col]+(t**3-2*t*t+t)*d*m0+(-2*t**3+3*t*t)*b[col]+(t**3-t*t)*d*m1;return clamp(y,Math.min(a[col],b[col]),Math.max(a[col],b[col]));}
export function hullSection(x){return {width:interpolate(x,1),sheer:interpolate(x,2),keel:interpolate(x,3)};}
const qLevels=[0,.08,.18,.29,.41,.53,.65,.77,.89,1];
const widths=[.50,.65,.77,.86,.925,.965,.99,1.004,1.008,1];
export function sidePoint(x,q,sign=1){const {width,sheer,keel}=hullSection(x);let i=0;while(i<qLevels.length-2&&q>qLevels[i+1])i++;const r=lerp(widths[i],widths[i+1],clamp((q-qLevels[i])/(qLevels[i+1]-qLevels[i])));return [x,lerp(keel,sheer,q),sign*width*r];}
export function deckHeight(x,z=0){const {width,sheer}=hullSection(x);return sheer+.045*(1-clamp(Math.abs(z)/width));}
export function toWorld(p,pose={heave:0,pitch:0,roll:0}){let [x,y,z]=p;const cp=Math.cos(pose.pitch),sp=Math.sin(pose.pitch),cr=Math.cos(pose.roll),sr=Math.sin(pose.roll);[x,y]=[cp*x-sp*y,sp*x+cp*y];[y,z]=[cr*y-sr*z,sr*y+cr*z];const c=Math.cos(BOAT.yaw),s=Math.sin(BOAT.yaw);return [BOAT.x+c*x+s*z,WATER_LEVEL+pose.heave+y,BOAT.z-s*x+c*z];}
export function boatPose(time){const wave=(x,z)=>{const p=toWorld([x,0,z]);return surfaceWave(p[0],p[2],time).height-WATER_LEVEL;};let mean=0;for(const x of [-5,-2.5,0,2.5,5])for(const z of [-1.25,0,1.25])mean+=wave(x,z)/15;const front=(wave(5,-1)+wave(5,1))*.5,back=(wave(-5,-1)+wave(-5,1))*.5;let port=0,star=0;for(const x of [-3,0,3]){port+=wave(x,1.45)/3;star+=wave(x,-1.45)/3;}return {heave:mean,pitch:Math.atan2(front-back,10),roll:-Math.atan2(port-star,2.9)};}
export const BOAT_MATERIALS=Object.freeze({hull:'#695041',deck:'#a47a5e',trim:'#634b3b',frame:'#a06d50',panel:'#785943',roof:'#506b63',roofEdge:'#405a50',brass:'#a38a55',iron:'#434a45',rope:'#9b8060',linen:'#e2d4b8',paper:'#ead8a6',ceramic:'#b8c8bd',seal:'#965448'});
// Parts are merged by material without changing topology. A single vertex format
// enables compact 16-bit indices and shared building texture objects at runtime.
class MeshData {
  constructor(){this.position=[];this.uv=[];this.color=[];this.index=[];this.smoothPairs=[];}
  vertex(p,uv=[0,0],color=[1,1,1]){const i=this.position.length/3;this.position.push(...p);this.uv.push(...uv);this.color.push(...color);return i;}
  tri(a,b,c){this.index.push(a,b,c);}
  quad(a,b,c,d){this.tri(a,b,c);this.tri(a,c,d);}
  append(other){const at=this.position.length/3;this.position.push(...other.position);this.uv.push(...other.uv);this.color.push(...other.color);for(const i of other.index)this.index.push(at+i);for(const [a,b] of other.smoothPairs??[])this.smoothPairs.push([at+a,at+b]);}
  normals(){const n=new Float64Array(this.position.length);for(let i=0;i<this.index.length;i+=3){const a=this.index[i],b=this.index[i+1],c=this.index[i+2],p=j=>this.position.slice(j*3,j*3+3),v=cross(sub(p(b),p(a)),sub(p(c),p(a)));for(const j of [a,b,c])for(let k=0;k<3;k++)n[j*3+k]+=v[k];}for(let i=0;i<n.length;i+=3){const l=Math.hypot(n[i],n[i+1],n[i+2])||1;for(let k=0;k<3;k++)n[i+k]/=l;}return Array.from(n);}
  result(){const normal=this.normals();for(const [a,b] of this.smoothPairs){const n=unit(add(normal.slice(a*3,a*3+3),normal.slice(b*3,b*3+3)));normal.splice(a*3,3,...n);normal.splice(b*3,3,...n);}return {position:this.position,uv:this.uv,color:this.color,index:this.index,normal};}
}
const xSamples=Array.from({length:97},(_,i)=>lerp(-7.2,7.2,i/96));
// Simplify the exact hull polylines only where their chord error is below 3 mm.
export function simplifyBoatLine(points,tolerance=.003){const keep=new Set([0,points.length-1]);function visit(a,b){const d=sub(points[b],points[a]),dd=dot(d,d)||1;let error=0,at=-1;for(let i=a+1;i<b;i++){const e=Math.hypot(...sub(points[i],add(points[a],mul(d,clamp(dot(sub(points[i],points[a]),d)/dd)))));if(e>error){error=e;at=i;}}if(error>tolerance){keep.add(at);visit(a,at);visit(at,b);}}visit(0,points.length-1);return [...keep].sort((a,b)=>a-b).map(i=>points[i]);}

const colorScale=(s)=>[s,s,s];
function hull(){const g=new MeshData();let rings=[];
 for(const x of xSamples){const {width,sheer,keel}=hullSection(x),r=[];const put=(p,u)=>{const wet=1-.27*(1-clamp((p[1]+.14)/.36));const tone=.94+.025*Math.sin(x*2.1+u*5.1);r.push(g.vertex(p,[u,x/2],colorScale(wet*tone)));};
  put([x,sheer+.045,0],0);for(const q of [...qLevels].reverse())put(sidePoint(x,q,1),(1-q)*2.6+.12);for(const q of qLevels)put(sidePoint(x,q,-1),2.9+q*2.6);rings.push(r);
 }
 const count=rings[0].length;for(let i=0;i<rings.length-1;i++)for(let j=0;j<count;j++)g.quad(rings[i][j],rings[i][(j+1)%count],rings[i+1][(j+1)%count],rings[i+1][j]);
 for(const end of [0,rings.length-1]){const x=xSamples[end],{keel,sheer}=hullSection(x),c=g.vertex([x,(keel+sheer)*.5,0],[.5,.5],colorScale(.88));for(let j=0;j<count;j++){let a=rings[end][j],b=rings[end][(j+1)%count];if(end===0)g.tri(c,b,a);else g.tri(c,a,b);}}
 return g;
}
// Each cuboid has independent face vertices for hard normals and longitudinal grain.
function box(center,dim,axis=[1,0,0],color=[1,1,1],bevel=0){const g=new MeshData(),x=unit(axis),ref=Math.abs(x[1])>.95?[0,0,1]:[0,1,0],z=unit(cross(x,ref)),y=cross(z,x),axes=[x,y,z];const grain=dim.indexOf(Math.max(...dim)),gaxis=axes[grain];const transform=p=>add(center,add(mul(x,p[0]),add(mul(y,p[1]),mul(z,p[2]))));
 const uv=(p,n)=>{const along=dot(p,gaxis);if(Math.abs(dot(n,gaxis))>.95){return [dot(p,axes[(grain+1)%3])/.22+.5,dot(p,axes[(grain+2)%3])/.22+.5];}const side=unit(cross(n,gaxis));return [dot(p,side)/.22+.5,along/2+.5];};
 if(bevel>0){const d=chamferedBoxData(...dim,bevel);for(let i=0;i<d.position.length;i+=3){const q=d.position.slice(i,i+3),p=transform(q),n=unit(sub(transform(d.normal.slice(i,i+3)),center));g.vertex(p,uv(sub(p,center),n),color);}g.index.push(...d.index);return g;}
 const corners=[[-1,-1,-1],[-1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1],[1,-1,1],[1,1,-1],[1,1,1]];for(const ids of [[0,2,3,1],[4,5,7,6],[0,1,5,4],[2,6,7,3],[0,4,6,2],[1,3,7,5]]){const verts=ids.map(i=>transform(corners[i].map((v,k)=>v*dim[k]/2))).reverse();const n=unit(cross(sub(verts[1],verts[0]),sub(verts[2],verts[0])));const k=verts.map(p=>g.vertex(p,uv(sub(p,center),n),color));g.quad(...k);}return g;}
function rod(a,b,r,segments=8,r2=r,color=[1,1,1]){return tube([a,b],[r,r2],segments,color);}
// Parallel transport avoids a sudden 90-degree twist when a curved rail
// changes from horizontal to vertical. Duplicate UV seam, smooth its normals.
function tube(points,radii,sides=8,color=[1,1,1]){const g=new MeshData(),rings=[];let travel=0,u=null;
 const closed=Math.hypot(...sub(points[0],points.at(-1)))<1e-8;if(closed)points=points.slice(0,-1);
 for(let i=0;i<points.length;i++){
  const p=points[i],axis=unit(sub(points[closed?(i+1)%points.length:Math.min(i+1,points.length-1)],points[closed?(i+points.length-1)%points.length:Math.max(0,i-1)]));
  const ref=Math.abs(axis[1])>.90?[0,0,1]:[0,1,0];
  const projected=u?sub(u,mul(axis,dot(u,axis))):cross(axis,ref);
  u=unit(Math.hypot(...projected)>.0001?projected:cross(axis,ref));
  const v=cross(axis,u),r=Array.isArray(radii)?radii[i]:radii,ring=[];
  if(i)travel+=Math.hypot(...sub(p,points[i-1]));
  for(let j=0;j<=sides;j++){const a=j*TAU/sides;ring.push(g.vertex(add(p,add(mul(u,r*Math.cos(a)),mul(v,r*Math.sin(a)))),[j/sides*r*TAU/.22,travel/2],color));}
  g.smoothPairs.push([ring[0],ring[sides]]);rings.push(ring);
 }
 for(let i=0;i<rings.length-(closed?0:1);i++)for(let j=0;j<sides;j++){const k=(i+1)%rings.length;g.quad(rings[i][j],rings[i][j+1],rings[k][j+1],rings[k][j]);}
 // Independent cap normals preserve the dressed end grain.
 for(const end of closed?[]:[0,rings.length-1]){const c=g.vertex(points[end],[.5,.5],color),rim=rings[end].slice(0,sides).map(j=>g.vertex(g.position.slice(j*3,j*3+3),g.uv.slice(j*2,j*2+2),color));for(let j=0;j<sides;j++){const a=rim[j],b=rim[(j+1)%sides];if(end===0)g.tri(c,b,a);else g.tri(c,a,b);}}
 return g;}
function smoothCurve(points,subdivisions=4){const out=[];for(let i=0;i<points.length-1;i++){const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];for(let k=0;k<subdivisions;k++){const t=k/subdivisions,t2=t*t,t3=t2*t;out.push(b.map((v,j)=>.5*(2*v+(-a[j]+c[j])*t+(2*a[j]-5*v+4*c[j]-d[j])*t2+(-a[j]+3*v-3*c[j]+d[j])*t3)));}}out.push(points.at(-1));return out;}
// A continuous hollow spout with a rolled mouth; the base is embedded in
// the pot. The inner wall is oppositely wound and joins both annular ends.
function hollowSpout(control){const p=smoothCurve(control,5),g=new MeshData(),outer=[],inner=[],n=20;for(let i=0;i<p.length;i++){const t=i/(p.length-1),axis=unit(sub(p[Math.min(p.length-1,i+1)],p[Math.max(0,i-1)])),u=unit(cross(axis,[0,0,1])),v=cross(axis,u),r=lerp(.037,.020,t)+.003*Math.sin(t*Math.PI),rr=r-.0045;
 const ring=(r)=>Array.from({length:n},(_,j)=>{const a=j*TAU/n;return g.vertex(add(p[i],add(mul(u,r*Math.cos(a)),mul(v,r*Math.sin(a)))),[j/n,t]);});outer.push(ring(r));inner.push(ring(rr));}
 for(let i=0;i<p.length-1;i++)for(let j=0;j<n;j++){const k=(j+1)%n;g.quad(outer[i][j],outer[i][k],outer[i+1][k],outer[i+1][j]);g.quad(inner[i][k],inner[i][j],inner[i+1][j],inner[i+1][k]);}for(let j=0;j<n;j++){const k=(j+1)%n;g.quad(outer[0][k],outer[0][j],inner[0][j],inner[0][k]);g.quad(outer.at(-1)[j],outer.at(-1)[k],inner.at(-1)[k],inner.at(-1)[j]);}return g;}
// A true rounded rectangular cushion, with a gently crowned top, a rolled
// edge and a bottom face. All sections are connected, not floating pillows.
function softPad(cx,bottom,cz,length,depth,height){
 const g=new MeshData(),rings=[],n=32,rad=Math.min(.085,depth*.23),profile=[[.0,.91],[.15,.99],[.40,1],[.68,.985],[.88,.94],[1,.83]];
 for(const [t,scale] of profile){const row=[];for(let i=0;i<n;i++){const a=i*TAU/n,co=Math.cos(a),si=Math.sin(a),x=(Math.sign(co)*(length/2-rad)+rad*co)*scale,z=(Math.sign(si)*(depth/2-rad)+rad*si)*scale;row.push(g.vertex([cx+x,bottom+height*t,cz+z],[x/.22+.5,z/.22+.5],colorScale(.92+.08*t)));}rings.push(row);}
 for(let k=0;k<rings.length-1;k++)for(let j=0;j<n;j++)g.quad(rings[k][j],rings[k+1][j],rings[k+1][(j+1)%n],rings[k][(j+1)%n]);
 for(const k of [0,rings.length-1]){const c=g.vertex([cx,bottom+height*profile[k][0]+(k?height*.045:0),cz],[.5,.5]);for(let j=0;j<n;j++){const a=rings[k][j],b=rings[k][(j+1)%n];if(k===0)g.tri(c,a,b);else g.tri(c,b,a);}}
 return g;
}
// Each curved leg is a continuous tapered, eight-sided section with a modest
// softened edge. Its foot sits on the local cambered deck; its head is buried
// into the seat/apron. Keep the long-grain UV along the length of the leg.
function furnitureLeg(foot,head,width){const g=new MeshData(),rings=[],profile=[[0,.66],[.13,.72],[.37,.80],[.69,.91],[1,1]],corners=[[1,.65],[.65,1],[-.65,1],[-1,.65],[-1,-.65],[-.65,-1],[.65,-1],[1,-.65]];
 for(const [t,w] of profile){const p=add(foot,mul(sub(head,foot),t)),bend=.025*Math.sin(Math.PI*t);const row=corners.map(([a,b],j)=>g.vertex([p[0]+a*width*w/2,p[1],p[2]+b*width*w/2+bend],[j/8,t*.22]));rings.push(row);}
 for(let k=0;k<rings.length-1;k++)for(let j=0;j<8;j++)g.quad(rings[k][j],rings[k+1][j],rings[k+1][(j+1)%8],rings[k][(j+1)%8]);
 for(const k of [0,rings.length-1]){const c=g.vertex(k?head:foot,[.5,.5]);for(let j=0;j<8;j++){const a=rings[k][j],b=rings[k][(j+1)%8];if(k===0)g.tri(c,a,b);else g.tri(c,b,a);}}
 return g;
}
export function benchLayout(x,sign){const z=sign*.89,y=deckHeight(x,z)+.017,seat=y+.415;return {x,z,sign,y,seat,length:1.30,depth:.50,backZ:sign*1.125,backTopZ:sign*1.205,backTop:seat+.53,feet:[-.49,.49].flatMap(dx=>[-.174,.174].map(dz=>{const xx=x+dx,zz=z+dz;return {foot:[xx,deckHeight(xx,zz)+.014,zz],head:[x+dx*.93,seat-.029,z+dz*.9]};}))};}
// Deck planks have a slight camber, actual seams and a thin raised wear surface.
function deckPlank(j,count){const g=new MeshData(),left=-1+2*j/count,right=-1+2*(j+1)/count,rows=[];for(const x of xSamples){const {width}=hullSection(x),gap=Math.min(.004,width*.018);const l=width*left+gap,r=width*right-gap;const shade=.87+.12*(.5+.5*Math.sin(j*5.12));rows.push([g.vertex([x,deckHeight(x,l)+.017,l],[l/.22,x/2],colorScale(shade)),g.vertex([x,deckHeight(x,r)+.017,r],[r/.22,x/2],colorScale(shade))]);}for(let i=0;i<rows.length-1;i++)g.quad(rows[i][0],rows[i][1],rows[i+1][1],rows[i+1][0]);return g;}
// Ceramic vessels use a connected outer wall, rolled lip and inner wall;
// positive radii avoid collapsed triangle rings at the two cap centres.
export function turnedVessel(cx,base,cz,profile,sides=24){
 const g=new MeshData(),rings=[];
 for(const [r,y] of profile){const ring=[];for(let j=0;j<sides;j++){const a=j*TAU/sides;ring.push(g.vertex([cx+r*Math.cos(a),base+y,cz+r*Math.sin(a)],[j/sides,y/.2]));}rings.push(ring);}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<sides;j++)g.quad(rings[i][j],rings[i+1][j],rings[i+1][(j+1)%sides],rings[i][(j+1)%sides]);
 for(const end of [0,rings.length-1]){const c=g.vertex([cx,base+profile[end][1],cz],[.5,.5]);for(let j=0;j<sides;j++){const a=rings[end][j],b=rings[end][(j+1)%sides];if(end===0)g.tri(c,a,b);else g.tri(c,b,a);}}
 return g;
}
export const CUP_PROFILE=Object.freeze([[.033,0],[.039,.006],[.043,.020],[.053,.058],[.053,.065],[.049,.068],[.045,.065],[.044,.058],[.033,.021],[.030,.013]]);
export const TEA_TOP=.7525;
export const ANCHOR_EYE_HEIGHT=.60;
const EAVE=2.67,HALF_ROOF=1.63;
// Gentle fore/aft upsweep; the light wooden cover retains its drainage camber.
export function roofWidth(x){const t=clamp((Math.abs(x+.35)-3.15)/.68);return HALF_ROOF-.13*t*t*(3-2*t);}
export function roofY(x,z){const q=clamp(Math.abs(z)/roofWidth(x)),end=Math.pow(Math.abs((x+.35)/4.2),5);return EAVE+.49*(1-q*q)+.19*end+.23*end*q**4+.026*q**8;}

function roofPanel(a,b,shade){const g=new MeshData(),n=22,rows=[];for(const x of [a,b]){const row=[];for(let j=0;j<=n;j++){const z=lerp(-roofWidth(x),roofWidth(x),j/n);row.push(g.vertex([x,roofY(x,z),z],[x/.22,z/2],colorScale(shade)));}rows.push(row);}for(let j=0;j<n;j++)g.quad(rows[0][j],rows[0][j+1],rows[1][j+1],rows[1][j]);return g;}
function roofShell(){const g=new MeshData(),nx=52,nz=22,a=-4.18,b=3.48,top=[],bottom=[];for(let i=0;i<=nx;i++){const x=lerp(a,b,i/nx),t=[],u=[];for(let j=0;j<=nz;j++){const z=lerp(-roofWidth(x),roofWidth(x),j/nz),uv=[x/.22,z/2];t.push(g.vertex([x,roofY(x,z)-.018,z],uv,colorScale(.80)));u.push(g.vertex([x,roofY(x,z)-.061,z],uv,colorScale(.94)));}top.push(t);bottom.push(u);}
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){g.quad(top[i][j],top[i][j+1],top[i+1][j+1],top[i+1][j]);g.quad(bottom[i][j+1],bottom[i][j],bottom[i+1][j],bottom[i+1][j+1]);}
 for(let i=0;i<nx;i++){g.quad(top[i][0],top[i+1][0],bottom[i+1][0],bottom[i][0]);g.quad(top[i][nz],bottom[i][nz],bottom[i+1][nz],top[i+1][nz]);}
 for(let j=0;j<nz;j++){g.quad(top[0][j],bottom[0][j],bottom[0][j+1],top[0][j+1]);g.quad(top[nx][j],top[nx][j+1],bottom[nx][j+1],bottom[nx][j]);}return g;}
export const BOAT_LAMP=[2.42,2.16,0];
export const BOW_FAIRLEAD=[7.25,1.14,0];
export function createBoatGeometry(){const batches=new Map(),features={};const put=(key,g,feature)=>{if(!batches.has(key))batches.set(key,new MeshData());batches.get(key).append(g);if(feature)features[feature]=(features[feature]||0)+1;};
 const B=(m,c,d,feature,axis=[1,0,0],tone=1)=>put(m,box(c,d,axis,colorScale(tone),['frame','trim','panel','deck'].includes(m)&&Math.min(...d)>=.065?.0035:0),feature);
 const R=(m,a,b,r,feature,r2=r)=>put(m,rod(a,b,r,8,r2),feature);
 const T=(m,p,r,feature,sides=8)=>put(m,tube(p,r,sides),feature);
 const C=(m,p,r,feature,sides=10)=>T(m,smoothCurve(p),r,feature,sides);
 const beam=(m,a,b,w,h,feature)=>B(m,mul(add(a,b),.5),[Math.hypot(...sub(b,a)),h,w],feature,sub(b,a));
 const shell=hull();put('hull',shell,'closedHull');
 for(let j=0;j<17;j++)put('deck',deckPlank(j,17),'deckPlanks');
 for(const sign of [-1,1]){
  for(let j=1;j<qLevels.length-1;j++)T('trim',simplifyBoatLine(xSamples.map(x=>{const p=sidePoint(x,qLevels[j],sign);p[2]+=sign*.002;return p;})),.0045,'plankSeams',5);
  for(const q of [.46,.82,1])T(q===1?'frame':'trim',xSamples.map(x=>{const p=sidePoint(x,q,sign);p[2]+=sign*.015;if(q===1)p[1]+=.025;return p;}),q===1?.055:.033,'longitudinalWales');
  // Rails only over the open decks, connected to the actual deck and side frames.
  for(const [a,b] of [[-6.25,-4.2],[3.48,6.15]]){const ps=[];for(let j=0;j<=4;j++){const x=lerp(a,b,j/4),z=sign*(hullSection(x).width-.14),y=deckHeight(x,z)+.017;const h=.64;B('frame',[x,y+h/2,z],[.07,h,.07],'deckStanchions');ps.push([x,y+h,z]);}C('trim',ps,.040,'deckRails');for(let j=0;j<ps.length-1;j++)beam('frame',add(ps[j],[0,-.26,0]),add(ps[j+1],[0,-.26,0]),.035,.045,'deckRails');}
 }
 // Fore and aft transverse deck beams and a stem cap define the real hull ends.
 for(const x of [-6.85,6.68]){const w=hullSection(x).width;B('trim',[x,deckHeight(x,0)+.05,0],[.13,.09,w*1.65],'endBeams');}
 T('trim',[[7.12,.48,0],[7.2,.72,0],[7.2,1.04,0]],.063,'stem');
 // Replace the abrupt stem seam with a fitted, tapered bronze wear shoe.
 T('brass',[[7.207,.62,0],[7.244,.79,0],[7.247,.98,0],[7.225,1.045,0]],.031,'stemShoe',8);
 // Discrete iron bolts set into the protective longitudinal wale; small heads
 // remain attached even at the curved bow and stern.
 for(const sign of [-1,1])for(const x of [-5.6,-4.2,-2.8,-1.4,0,1.4,2.8,4.2,5.6]){const p=sidePoint(x,.82,sign);R('iron',[x,p[1],p[2]+sign*.039],[x,p[1],p[2]+sign*.055],.016,'waleBolts');}

 // Four framed bays with real sill-to-post load path. Cabin roof is lightweight
 // curved wooden sheathing with lacquered grey-green finish, not masonry tiles.
 const posts=[-3.72,-2.18,-.64,.90,2.44,3.12],zPost=1.28;
 for(const sign of [-1,1])for(const x of posts){const z=sign*zPost,y=deckHeight(x,z)+.017,top=roofY(x,z)-.09;B('trim',[x,y+.045,z],[.21,.09,.22],'columnShoes');B('frame',[x,(top+y+.09)/2,z],[.13,top-y-.09,.13],'cabinPosts');B('brass',[x,y+.105,z],[.145,.04,.145],'postCollars');
  // Head blocks and transverse timber knees genuinely bridge post to roof rib.
  B('trim',[x,top-.044,z],[.22,.10,.24],'capitalBlocks');
  const zz=z-sign*.31,yy=roofY(x,zz)-.075;C('frame',[[x,top-.30,z],[x,top-.17,z-sign*.09],[x,yy-.10,zz],[x,yy,zz]],.038,'roofKnees',8);
  // Two small exposed bronze fasteners rather than an oversized decorative cap.
  for(const dx of [-.055,.055])R('brass',[x+dx,y+.046,z+sign*.108],[x+dx,y+.046,z+sign*.117],.013,'shoePins');
 }
 for(const sign of [-1,1]){
  const z=sign*zPost;const rail=posts.map(x=>[x,roofY(x,z)-.09,z]);T('trim',rail,.072,'eaveBeams',8);
  for(let i=0;i<posts.length-1;i++){
   const a=posts[i],b=posts[i+1],m=(a+b)/2,base=deckHeight(m,z)+.018,top=base+.65;
   beam('trim',[a,top,z],[b,top,z],.09,.095,'cabinSills');beam('frame',[a,base+.13,z],[b,base+.13,z],.07,.07,'cabinSills');
   const lo=base+.13,mid=(lo+top)/2;
   for(let j=1;j<=3;j++){const x=lerp(a,b,j/4);B('frame',[x,mid,z],[.036,top-lo,.043],'balusters');}
   // A lighter carved panel vocabulary: restrained rounded lozenges with
   // short vertical links, rather than a solid forest of overlapping Xs.
   // In each small opening the motif meets both horizontal rails and mullions.
   for(let j=0;j<4;j++){const x0=lerp(a,b,j/4),x1=lerp(a,b,(j+1)/4),xm=(x0+x1)/2,dx=(x1-x0)*.32,dy=(top-lo)*.31;
    const pts=[[xm,mid+dy,z],[xm+dx*.72,mid+dy*.58,z],[xm+dx,mid,z],[xm+dx*.72,mid-dy*.58,z],[xm,mid-dy,z],[xm-dx*.72,mid-dy*.58,z],[xm-dx,mid,z],[xm-dx*.72,mid+dy*.58,z],[xm,mid+dy,z]];
    T('panel',pts,.014,'lowerFretwork',6);
    beam('panel',[xm,mid+dy,z],[xm,top-.02,z],.022,.021,'fretLinks');beam('panel',[xm,lo+.02,z],[xm,mid-dy,z],.022,.021,'fretLinks');
    beam('panel',[x0,mid,z],[xm-dx,mid,z],.019,.022,'fretLinks');beam('panel',[xm+dx,mid,z],[x1,mid,z],.019,.022,'fretLinks');
   }
   // Shaped longitudinal brackets connect the columns and eave beam.
   for(const [x,dir] of [[a,1],[b,-1]]){const y=roofY(x,z)-.09;C('trim',[[x,y-.25,z],[x+dir*.09,y-.15,z],[x+dir*.22,y-.07,z],[x+dir*.30,roofY(x+dir*.30,z)-.09,z]],.031,'eaveKnees',6);}

   // Airy long-window frames: two mullions and a single high transom. A
   // shallow top fret is attached to the frame, away from the seated eye line.
   if(i<3){const y0=top+.012,y1=2.35,yt=lerp(y0,y1,.72);beam('trim',[a,y1,z],[b,y1,z],.055,.06,'windowHeaders');for(const f of [1/3,2/3]){const x=lerp(a,b,f);B('frame',[x,(y0+y1)/2,z],[.047,y1-y0,.049],'windowMullions');}beam('frame',[a,yt,z],[b,yt,z],.033,.043,'windowTransoms');for(let j=0;j<3;j++){const x0=lerp(a,b,j/3),x1=lerp(a,b,(j+1)/3),xm=(x0+x1)/2;C('panel',[[x0,yt+.02,z],[lerp(x0,xm,.65),yt+.06,z],[xm,y1-.018,z],[lerp(xm,x1,.35),yt+.06,z],[x1,yt+.02,z]],.014,'lattice',6);}}

  }
 }
 for(const x of posts){const roofPoints=Array.from({length:19},(_,i)=>{const z=lerp(-roofWidth(x),roofWidth(x),i/18);return [x,roofY(x,z)-.075,z];});T('frame',roofPoints,.052,'roofRibs');if(x!==posts[0]&&x!==posts.at(-1))beam('trim',[x,2.55,-zPost],[x,2.55,zPost],.12,.09,'tieBeams');}
 // Two shaped end headers join the outer cabin posts. The lifted centre
 // frames the entrance without lowering the head clearance in the aisle.
 for(const x of [posts[0],posts.at(-1)]){
  const yEnd=roofY(x,zPost)-.24,mid=2.65;
  C('frame',[[x,yEnd,-zPost],[x,mid-.10,-.94],[x,mid,-.46],[x,mid,0],[x,mid,.46],[x,mid-.10,.94],[x,yEnd,zPost]],.052,'entranceArches',10);
  for(const z of [-.92,.92]){const y=mid-.10;R('trim',[x,y+.035,z],[x,roofY(x,z)-.075,z],.025,'headerHangers');}
 }
 // Close the underside and edge with a fine fascia. Panels follow roof camber.
 put('roofEdge',roofShell(),'roofShell');const n=52;for(let i=0;i<n;i++){const a=lerp(-4.18,3.48,i/n),b=lerp(-4.18,3.48,(i+1)/n);put('roof',roofPanel(a,b-.003,.88+.11*(.5+.5*Math.sin(i*2.39996))),'roofBoards');}
 for(const sign of [-1,1]){const points=Array.from({length:25},(_,i)=>{const x=lerp(-4.18,3.48,i/24);const z=sign*roofWidth(x);return [x,roofY(x,z)-.027,z];});T('roofEdge',points,.050,'roofFascia');T('trim',points.map(p=>[p[0],p[1]-.052,p[2]*.985]),.028,'eaveShadowBead',6);}
 for(const x of [-4.18,3.48]){const p=Array.from({length:25},(_,i)=>{const z=lerp(-roofWidth(x),roofWidth(x),i/24);return [x,roofY(x,z)-.022,z];});T('roofEdge',p,.045,'endFascia');T('trim',p.map(v=>[v[0],v[1]-.060,v[2]*.985]),.026,'endShadowBead',6);}
 const ridge=Array.from({length:25},(_,i)=>{const x=lerp(-4.20,3.50,i/24);return [x,roofY(x,0)+.018,0];});T('roofEdge',ridge,.036,'ridge');
 // Fixed shipboard seating inspired by the Jiangnan meirenkao: a real
 // sitting surface, splayed legs, support rails, inclined back and rounded arms.
 const seating=[];
 for(const sign of [-1,1])for(const x of [-2.45,-.98]){
  const q=benchLayout(x,sign),{z,y,seat,backZ,backTopZ,backTop}=q;seating.push(q);
  put('frame',box([x,seat,z],[1.30,.070,.50],[1,0,0],colorScale(1),.012),'benchSeats');
  put('linen',softPad(x,seat+.034,z-sign*.018,1.055,.425,.061),'seatCushions');
  // A continuous slender bead softens the exposed front seat edge.
  T('trim',[[x-.62,seat-.005,z-sign*.234],[x-.30,seat-.005,z-sign*.249],[x+.30,seat-.005,z-sign*.249],[x+.62,seat-.005,z-sign*.234]],.014,'seatEdgeBeads',8);
  for(const {foot,head} of q.feet){put('frame',furnitureLeg(foot,head,.075),'benchLegs');}
  for(const dz of [-.174,.174]){
   put('trim',box([x,seat-.085,z+dz],[1.05,.097,.063],[1,0,0],colorScale(.96),.008),'benchAprons');
   beam('trim',[x-.49,y+.17,z+dz],[x+.49,y+.17,z+dz],.035,.043,'benchStretchers');
  }
  for(const dx of [-.49,.49]){
   beam('trim',[x+dx,seat-.085,z-.17],[x+dx,seat-.085,z+.17],.055,.084,'benchSideAprons');
   beam('trim',[x+dx,y+.17,z-.17],[x+dx,y+.17,z+.17],.037,.041,'benchStretchers');
  }
  // Back posts start under the seat; the rail is supported at both ends.
  for(const dx of [-.575,.575]){
   C('frame',[[x+dx,seat-.09,backZ],[x+dx,seat+.12,backZ],[x+dx,seat+.34,backZ+sign*.036],[x+dx,backTop,backTopZ]],.032,'benchBackPosts',10);
   const armZ=z-sign*.13;
   C('frame',[[x+dx,seat+.026,armZ],[x+dx,seat+.16,armZ],[x+dx,seat+.20,armZ+sign*.018]],.023,'armSupports',8);
   C('frame',[[x+dx,seat+.20,armZ-sign*.032],[x+dx,seat+.22,armZ+sign*.06],[x+dx,seat+.26,backZ-sign*.035],[x+dx,seat+.30,backZ+sign*.030]],.033,'benchArms',12);
  }
  C('frame',[[x-.607,backTop-.015,backTopZ],[x-.39,backTop+.018,backTopZ],[x,backTop+.033,backTopZ],[x+.39,backTop+.018,backTopZ],[x+.607,backTop-.015,backTopZ]],.037,'benchCrestRails',12);
  beam('trim',[x-.575,seat+.135,backZ],[x+.575,seat+.135,backZ],.048,.055,'backLowerRails');
  for(const dx of [-.36,-.18,0,.18,.36])C('panel',[[x+dx,seat+.135,backZ],[x+dx,seat+.24,backZ+sign*.021],[x+dx,seat+.39,backZ+sign*.057],[x+dx,backTop+.013,backTopZ]],.019,'backSplats',8);
 }
 const tableX=.05,tableY=deckHeight(tableX,0)+.017;
 put('frame',box([tableX,tableY+.72,0],[1.05,.065,.67],[1,0,0],colorScale(1),.011),'teaTable');
 for(const x of [-.38,.48])for(const z of [-.25,.25]){const foot=[x,deckHeight(x,z)+.014,z],head=[tableX+(x-tableX)*.94,tableY+.70,z*.93];put('frame',furnitureLeg(foot,head,.075),'tableLegs');}
 for(const z of [-.23,.23]){put('trim',box([tableX,tableY+.632,z],[.89,.115,.066],[1,0,0],colorScale(.96),.008),'tableAprons');beam('trim',[-.38,tableY+.22,z],[.48,tableY+.22,z],.037,.043,'tableStretchers');}
 for(const x of [-.36,.46]){beam('trim',[x,tableY+.632,-.23],[x,tableY+.632,.23],.066,.10,'tableAprons');beam('trim',[x,tableY+.22,-.23],[x,tableY+.22,.23],.035,.043,'tableStretchers');}
 const potY=tableY+TEA_TOP;
 // The V30 tea set used solid cylinders and floated 27.5 mm above the table.
 // A low wooden tray and true hollow cups rest on the exact tabletop surface.
 B('trim',[.05,potY+.012,0],[.82,.024,.44],'teaTray');
 for(const z of [-.207,.207])B('frame',[.05,potY+.030,z],[.82,.035,.026],'trayRims');
 for(const x of [-.347,.447])B('frame',[x,potY+.030,0],[.026,.035,.39],'trayRims');
 const trayY=potY+.024,px=-.015;
 put('ceramic',turnedVessel(px,trayY,0,[[.078,0],[.095,.014],[.119,.045],[.128,.086],[.114,.128],[.082,.158],[.074,.165]],32),'teaPot');
 put('ceramic',turnedVessel(px,trayY+.165,0,[[.082,0],[.083,.008],[.071,.017],[.039,.029],[.025,.033]],24),'teaLid');
 put('ceramic',turnedVessel(px,trayY+.194,0,[[.024,0],[.020,.007],[.026,.014],[.026,.022],[.020,.029],[.008,.032]],32),'teaKnob');
 put('ceramic',hollowSpout([[px+.098,trayY+.064,0],[px+.151,trayY+.072,0],[px+.198,trayY+.110,0],[px+.252,trayY+.159,0]]),'teaSpout');
 C('ceramic',[[px-.10,trayY+.122,0],[px-.166,trayY+.152,0],[px-.208,trayY+.111,0],[px-.191,trayY+.055,0],[px-.111,trayY+.047,0]],.014,'teaHandle',10);
 for(const z of [-.114,.114])put('ceramic',turnedVessel(.30,trayY,z,CUP_PROFILE,24),'teaCups');

 // Rudder blade, stock, pintles and tiller are attached to the stern transom.
 B('panel',[-7.32,.015,0],[.31,.93,.105],'rudderBlade');R('iron',[-7.31,-.39,0],[-7.31,.81,0],.052,'rudderStock');for(const y of [.29,.59])beam('brass',[-7.18,y,0],[-7.31,y,0],.11,.07,'rudderPintles');beam('frame',[-7.31,.78,0],[-6.15,.82,0],.085,.09,'tiller');
 // Stowed sculling oar supported by two cradles on the aft deck; it does not propel a moored ship.
 const oarA=[-7.45,1.06,.69],oarB=[-3.46,1.08,.69];R('frame',oarA,oarB,.041,'oarShaft',.055);B('frame',[-7.15,1.06,.69],[.94,.045,.24],'oarBlade');for(const x of [-6.15,-4.58]){const y=deckHeight(x,.69)+.017;B('trim',[x,(y+1.01)/2,.69],[.13,1.01-y,.16],'oarCradles');}
 // Fairlead and two cleats are tied into deck timbers. The live rope is separate.
 for(const [x,z] of [[6.05,0],[-6.02,-.45]]){const y=deckHeight(x,z)+.017;B('trim',[x,y+.065,z],[.16,.13,.15],'cleatBase');B('brass',[x,y+.17,z],[.35,.07,.09],'cleatCross');B('brass',[x,y+.12,z],[.09,.10,.09],'cleatStem');}
 R('brass',[7.18,1.03,0],BOW_FAIRLEAD,.045,'fairlead');T('rope',[[6.05,deckHeight(6.05,0)+.18,0],[6.55,deckHeight(6.55,0)+.13,0],BOW_FAIRLEAD],.021,'bowLine');
 // A single hanging paper lantern is the real local night light. The cage has
 // eight ribs, collars, hanging hook and tassel, attached to a roof tie beam.
 const [lx,ly,lz]=BOAT_LAMP;R('brass',[lx,2.55,lz],[lx,ly+.18,lz],.019,'lanternHanger');const ringPoints=[];for(let j=0;j<=12;j++){const t=j/12,y=ly+lerp(-.18,.18,t),r=.05+.13*Math.sin(Math.PI*t);ringPoints.push({y,r});}const lamp=new MeshData(),rings=[];for(const {y,r} of ringPoints){let ring=[];for(let i=0;i<=24;i++){const a=i/24*TAU;ring.push(lamp.vertex([lx+r*Math.cos(a),y,lz+r*Math.sin(a)],[i/24,(y-ly+.18)/.36]));}rings.push(ring);}for(let i=0;i<rings.length-1;i++)for(let j=0;j<24;j++)lamp.quad(rings[i][j],rings[i+1][j],rings[i+1][j+1],rings[i][j+1]);put('paper',lamp,'lanternShell');for(let j=0;j<8;j++){const a=j*TAU/8;T('trim',ringPoints.map(({y,r})=>[lx+(r+.006)*Math.cos(a),y,lz+(r+.006)*Math.sin(a)]),.009,'lanternRibs',6);}for(const y of [ly-.18,ly+.18])R('brass',[lx,y-.025,lz],[lx,y+.025,lz],.061,'lanternCollars');R('seal',[lx,ly-.205,lz],[lx,ly-.32,lz],.017,'lanternTassel',.012);
 // Two plaque backing boards. Their lettering is an independent small canvas texture.
 for(const sign of [-1,1]){B('trim',[.1,2.48,sign*1.337],[1.55,.24,.05],'nameBoard');for(const x of [-.47,.67])R('brass',[x,2.56,sign*1.337],[x,roofY(x,sign*1.28)-.09,sign*1.28],.018,'nameBoardHangers');}
 B('trim',[-.25,1.21,-1.235],[1.02,.25,.045],'dedicationBoard');
 const output=Object.fromEntries([...batches].map(([key,g])=>[key,g.result()]));
 // The UV seam needs duplicate vertices but one continuous surface normal.
 const pn=output.paper.normal;for(let ring=0;ring<=12;ring++){const a=ring*25*3,b=a+24*3,n=unit(add(pn.slice(a,a+3),pn.slice(b,b+3)));pn.splice(a,3,...n);pn.splice(b,3,...n);}
 return {batches:output,hull:shell.result(),features,seating};
}
// Numerical hydrostatics, clipped to the design waterline. Not a certified naval design.
function sectionPolygon(x){const {sheer}=hullSection(x);return [[sheer+.045,0],...[...qLevels].reverse().map(q=>sidePoint(x,q,1).slice(1)),...qLevels.map(q=>sidePoint(x,q,-1).slice(1))];}
function clippedSection(x,level){const src=sectionPolygon(x),out=[];for(let i=0;i<src.length;i++){const a=src[i],b=src[(i+1)%src.length],aa=a[0]<=level,bb=b[0]<=level;if(aa)out.push(a);if(aa!==bb){let t=(level-a[0])/(b[0]-a[0]);out.push([level,lerp(a[1],b[1],t)]);}}let area=0,cy=0;for(let i=0;i<out.length;i++){const a=out[i],b=out[(i+1)%out.length],w=a[0]*b[1]-a[1]*b[0];area+=w;cy+=(a[0]+b[0])*w;}const span=out.filter(p=>Math.abs(p[0]-level)<1e-9);return {area:Math.abs(area/2),centroid:Math.abs(area)>1e-9?cy/(3*area):0,width:span.length?Math.max(...span.map(p=>p[1]))-Math.min(...span.map(p=>p[1])):0};}
export function hydrostatics(level=0){const n=800,dx=BOAT.length/n;let volume=0,waterplane=0,inertia=0,verticalMoment=0,longMoment=0;for(let i=0;i<=n;i++){const x=-BOAT.length/2+i*dx,w=(i===0||i===n ? .5 : 1)*dx,p=clippedSection(x,level);volume+=p.area*w;verticalMoment+=p.area*p.centroid*w;longMoment+=p.area*x*w;waterplane+=p.width*w;inertia+=p.width**3/12*w;}return {volume,displacementKg:volume*1000,waterplane,centreOfBuoyancyY:verticalMoment/volume,centreOfBuoyancyX:longMoment/volume,transverseBM:inertia/volume};}

// The submerged mooring point stays fixed. A short slack curve is solved to a
// fixed length, rather than letting a rope stretch with every wave.
export const ANCHOR_LOCAL=Object.freeze([10.7,0,.25]);
export function mooringCurve(start,end,length,segments=12){const at=(t,sag)=>[lerp(start[0],end[0],t),lerp(start[1],end[1],t)-4*sag*t*(1-t),lerp(start[2],end[2],t)];const horizontal=Math.hypot(end[0]-start[0],end[2]-start[2])/segments,vertical=(end[1]-start[1])/segments;const measure=sag=>{let total=0;for(let i=1;i<=segments;i++){const delta=vertical-4*sag*(segments-2*i+1)/(segments*segments);total+=Math.hypot(horizontal,delta);}return total;};let lo=0,hi=Math.max(.1,length);for(let i=0;i<20;i++){const mid=(lo+hi)/2;if(measure(mid)>length)hi=mid;else lo=mid;}return Array.from({length:segments+1},(_,i)=>at(i/segments,(lo+hi)/2));}
export function curveLength(points){let length=0;for(let i=1;i<points.length;i++)length+=Math.hypot(...sub(points[i],points[i-1]));return length;}

// A tight oriented envelope for the boat caster, plus points along the same
// light rays where they meet water and sediment. No new shadow pass.
export function boatShadowPoints(lightDirection){const d=unit(lightDirection),p=[];for(const x of [-7.76,7.42])for(const y of [-.72,3.34])for(const z of [-2.25,2.25]){const w=toWorld([x,y,z]);p.push(w);if(d[1]>.01)for(const level of [WATER_LEVEL,-5.2])if(w[1]>level)p.push(w.map((v,i)=>v-d[i]*(w[1]-level)/d[1]));}return p;}
// Dedicated view is now an ordinary menu item. Keep the same FOV, with
// centered projection and a safe margin around the complete visible hull.
export function boatInspectionComposition(aspect=16/9,mobile=false){
 const portrait=aspect<1,target=toWorld([0,1.20,0]),eye=toWorld(portrait?[15.2,6.4,8.2]:[8.8,5.7,15.8]);
 const d=sub(eye,target),forward=unit(mul(d,-1)),right=unit(cross(forward,[0,1,0])),up=cross(right,forward),t=Math.tan(39*Math.PI/360);let distance=Math.hypot(...d);
 for(const x of [-7.78,7.46])for(const y of [-.16,3.40])for(const z of [-2.25,2.25]){const p=sub(toWorld([x,y,z]),target),h=dot(p,right),v=dot(p,up),long=dot(p,forward);distance=Math.max(distance,Math.abs(h)/(t*aspect*.85)-long,Math.abs(v)/(t*.75)-long);}
 return {position:add(target,mul(unit(d),Math.min(70,distance))),target};
}
