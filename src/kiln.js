import * as THREE from 'three';
import {detailRandom} from './surface-finishing.js';
import {turnedSurface} from './tea-surfaces.js';

const tau=Math.PI*2;
const v=(...a)=>new THREE.Vector3(...a);
function canvas(w,h){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;return c;
}
function wrap(c,name){
  const t=new THREE.CanvasTexture(c);
  t.name=name;t.wrapS=THREE.RepeatWrapping;t.anisotropy=4;return t;
}

// Two sprigs, drawn in fired pigments on the unfurled belly. Wet outlines,
// translucent brush tips, a few buds and the calyx echo the courtyard peach.
function sprig(c,x,y,angle,scale,seed){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,Math.abs(scale));
  c.lineCap='round';c.lineJoin='round';
  function branch(p,width){
    c.beginPath();c.moveTo(p[0],p[1]);
    for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
    c.strokeStyle='rgba(27,64,75,.35)';c.lineWidth=width*1.58;c.stroke();
    c.strokeStyle='rgba(19,54,66,.88)';c.lineWidth=width;c.stroke();
  }
  function leaf(x,y,a,s){
    c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
    const g=c.createLinearGradient(0,0,26,0);
    g.addColorStop(0,'rgba(22,59,77,.92)');g.addColorStop(1,'rgba(47,116,118,.54)');
    c.fillStyle=g;c.beginPath();c.moveTo(0,0);
    c.bezierCurveTo(6,-6,20,-4,28,-1);c.bezierCurveTo(16,-.4,8,5,0,0);c.fill();
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(14,-2,22,-1);
    c.strokeStyle='#d0e1c8';c.lineWidth=.53;c.stroke();c.restore();
  }
  branch([-94,34,-74,30,-65,21,-41,17,-32,11,-7,5,5,7,16,0],3.1);
  branch([13,2,36,-9,53,-10,64,-15,86,-20],1.55);
  branch([-61,20,-52,7,-53,-2,-44,-21,-44,-30],1.8);
  branch([-36,12,-25,18,-6,21,14,27,33,22],1.36);
  branch([3,6,12,-9,13,-22,27,-36],1.63);
  branch([34,-9,49,1,71,4],1.12);
  branch([-51,0,-65,-8,-68,-17],1.28);
  for(const p of [[-65,21,-2,.95],[-65,23,-2.7,1.14],[-31,11,-1.25,.89],[-24,9,-.8,.7],
    [11,25,.82,.7],[10,25,1.2,.52],[39,-9,-1.08,.93],[47,-10,-.58,.64],[56,1,.55,.85],[-48,-12,-2.2,.62],[14,-19,-.25,.65]])leaf(...p);
  for(const [i,[x,y,r]] of [[-44,-25,8.1],[-64,-13,5.2],[-27,11,5.8],[-7,5,10],[11,-14,7.7],
    [28,-36,4.3],[35,-9,6.6],[73,4,4.7],[81,-20,7.5],[32,22,5.9],[2,24,5.6],[-74,28,7.1]].entries()){
    c.save();c.translate(x,y);c.rotate(detailRandom(i,seed)*tau);
    for(let j=0;j<5;j++){
      c.rotate(tau/5);
      c.beginPath();c.ellipse(0,-r*.55,r*.39,r*(.44+.18*detailRandom(i*5+j,seed)),0,0,tau);
      c.fillStyle=j%2?'rgba(243,177,153,.95)':'rgba(244,210,185,.98)';c.fill();
      c.strokeStyle='rgba(126,61,52,.93)';c.lineWidth=.96;c.stroke();
      c.beginPath();c.moveTo(0,0);c.lineTo(.8,-r*.6);c.stroke();
    }
    c.beginPath();c.arc(0,0,r*.25,0,tau);c.fillStyle='#994834';c.fill();c.restore();
  }
  c.restore();
}
export function paintedPorcelain(base){
  const w=512,h=160,c=canvas(w,h),ctx=c.getContext('2d');
  ctx.fillStyle='#fafffb';ctx.fillRect(0,0,w,h);
  sprig(ctx,128,83,-.09,1.06,14);
  sprig(ctx,388,81,.23,-.86,62);
  const image=ctx.getImageData(0,0,w,h),pixels=image.data;
  const width=256,height=128,normal=canvas(width,height),n=normal.getContext('2d');
  const ni=n.createImageData(width,height);
  // A finer glaze skin lies over the painting. Deliberately decouple relief
  // from pigment. Circular throwing ridges waver with the potter's hand.
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=y*w+x,u=x/w,v=y/h,s=detailRandom(i,31);
    const haze=1.85*Math.sin(6*tau*u+v*17)*Math.cos(3*tau*u-v*22)+s*3;
    const stain=s>.998?42*detailRandom(i,232):0;
    const pool=Math.pow(Math.sin(Math.PI*v),3)*(2+2*Math.sin(tau*u*4+v*11));
    pixels[i*4]+=haze-pool-stain;pixels[i*4+1]+=haze*.5-stain;pixels[i*4+2]+=haze*.48-stain*.85;
  }
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=y*width+x,u=x/width,v=y/height;
    const ring=Math.cos(tau*v*27+.6*Math.sin(u*tau*2)+.5*Math.cos(u*tau*5+v*7));
    const dx=(detailRandom(i,19)-.5)*7+2*Math.sin(u*tau*24+v*6);
    const dy=(detailRandom(i,24)-.5)*8+ring*5.3+Math.sin(43*v+tau*3*u)*2;
    ni.data.set([128+dx,128+dy,255,255],i*4);
  }
  n.putImageData(ni,0,0);ctx.putImageData(image,0,0);
  const m=base.clone();m.name='青瓷·桃枝釉下彩';
  m.map=wrap(c,'釉下·两枝桃');m.map.colorSpace=THREE.SRGBColorSpace;
  m.normalMap=wrap(normal,'青瓷·拉坯波纹');m.normalScale.setScalar(.33);
  return m;
}

// Align glaze to physical height, not meridian point count. Map only the
// outside, pin the inside to a clear swatch and hide the join under the lip.
export function decorate(mesh,profile,lip,phase,low,high){
  const {position:p,uv,color}=mesh.geometry.attributes;
  for(let i=0;i<p.count;i++){
    const k=i%profile.length,y=p.getY(i);
    if(k<=lip){
      const t=THREE.MathUtils.clamp((y-low)/(high-low),0,1);
      uv.setXY(i,uv.getX(i)+phase,t);
    }else uv.setXY(i,.49,.988);
    const depth=k>lip?Math.max(0,(high-y)/(high-low)):0;
    const root=k<=6;
    const thin=k>=lip-2&&k<=lip+2;
    const amount=root?.77:thin?.17:Math.min(.80,.31+.76*depth);
    color.setXYZ(i,1-amount*.47,1-amount*.17,1-amount*.22);
  }
  return mesh;
}

export const ventRadius=.00225;
export const lidProfile=[
  [ventRadius,0],[.051,0],[.054,.002],[.065,.002],[.068,.004],[.069,.006],[.068,.009],
  [.065,.011],[.055,.014],[.042,.019],[.025,.022],[.016,.023],[.013,.025],[.010,.030],
  [.010,.033],[.013,.036],[.017,.039],[.018,.043],[.0175,.046],[.0147,.049],
  [.010,.051],[.004,.0515],[ventRadius,.05],[ventRadius,.035],[ventRadius,0]
];
export function ventedLid(segments=56){
  const g=turnedSurface(lidProfile,segments),c=[];
  for(let i=0;i<g.attributes.position.count;i++){
    const j=i%lidProfile.length;
    const t=j===23||j===24||j===0?.054:j===22?.34:j===13?.71:.97;
    c.push(.93*t,t,.99*t);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;
}
export function pulledHandle(){
  const curve=new THREE.CatmullRomCurve3([v(-.087,.045,0),v(-.128,.040,0),v(-.167,.062,0),
    v(-.184,.104,0),v(-.175,.135,0),v(-.147,.153,0),v(-.116,.148,0),v(-.077,.119,0)]);
  const rows=36,sides=14,p=[],uv=[],indices=[],color=[];
  for(let j=0;j<=rows;j++){
    const t=j/rows,pos=curve.getPointAt(t),tangent=curve.getTangentAt(t);
    const flare=Math.exp(-((t-.062)**2)/.005)+1.21*Math.exp(-((t-.942)**2)/.005);
    const width=.0104+.0079*flare+.0022*Math.sin(t*2.2);
    const depth=.0129+.0065*flare+.0027*t;
    for(let k=0;k<=sides;k++){
      const a=tau*(k%sides)/sides,x=Math.cos(a)*width;
      p.push(pos.x-tangent.y*x,pos.y+tangent.x*x,Math.sin(a)*depth);
      uv.push(k/sides,t);const l=.99-.20*flare;
      color.push(l*.94,l,l*.99);
      if(j<rows&&k<sides){
        const a=j*(sides+1)+k,b=a+sides+1;
        indices.push(a,a+1,b,b,a+1,b+1);
      }
    }
  }
  // Cap both buried tenons, winding outward along the end tangents.
  for(const j of [0,rows]){
    const center=curve.getPointAt(j/rows),id=p.length/3;
    p.push(...center.toArray());color.push(.52,.60,.57);uv.push(.5,.5);
    const start=j*(sides+1);
    for(let k=0;k<sides;k++){
      if(!j)indices.push(id,start+k+1,start+k);
      else indices.push(id,start+k,start+k+1);
    }
  }
  const g=new THREE.BufferGeometry();g.setIndex(indices);
  for(const [key,data,dim] of [['position',p,3],['uv',uv,2],['color',color,3]])g.setAttribute(key,new THREE.Float32BufferAttribute(data,dim));
  g.computeVertexNormals();
  const n=g.attributes.normal;
  for(let j=0;j<=rows;j++){
    const a=j*(sides+1),b=a+sides;
    const mid=v().fromBufferAttribute(n,a).add(v().fromBufferAttribute(n,b)).normalize();
    n.setXYZ(a,...mid.toArray());n.setXYZ(b,...mid.toArray());
  }
  return g;
}

// Perforate both walls of the pot and grow the spout from the two actual
// boundary loops. Cross-sections are normal to the centreline. The last
// three rings roll over the lip and join the return wall, with no end cap.
export function piercedPot(profile){
  const segments=64,rows=profile.length,sides=24;
  const body=turnedSurface(profile,segments);
  const colors=new Float32Array(body.attributes.position.count*3).fill(1);
  body.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  decorate({geometry:body},profile,20,.212,.010,.147);
  const pos=Array.from(body.attributes.position.array),uv=Array.from(body.attributes.uv.array),color=Array.from(colors);
  const ix=body.index.array,indices=[];
  const i0=segments/4,outer=9,inner=profile.findLastIndex(([r,y])=>y===.043);
  for(let i=0;i<ix.length;i+=3){
    const tri=[ix[i],ix[i+1],ix[i+2]];
    const x=Math.min(...tri.map(k=>Math.floor(k/rows))),y=Math.min(...tri.map(k=>k%rows));
    if(x>=i0-3&&x<i0+3&&((y>=outer&&y<outer+6)||(y>=inner-6&&y<inner)))continue;
    indices.push(...tri);
  }
  function edge(inside){
    const ring=[];
    for(let i=0;i<sides;i++){
      const a=i*tau/sides,scale=3/Math.max(Math.abs(Math.sin(a)),Math.abs(Math.cos(a)));
      const u=i0-Math.round(scale*Math.sin(a)),j=3+Math.round(scale*Math.cos(a));
      const id=u*rows+(inside?inner-j:outer+j);
      ring.push(id);
    }
    return ring;
  }
  function sew(A,B){
    for(let i=0;i<sides;i++){
      const j=(i+1)%sides;
      indices.push(A[i],A[j],B[i], B[i],A[j],B[j]);
    }
  }
  let prev=edge(false);
  const path=new THREE.CubicBezierCurve3(v(.108,.083,0),v(.145,.091,0),v(.146,.148,0),v(.180,.169,0));
  function section(t,offset,radius,tint){
    const ring=[],dir=path.getTangentAt(t),center=path.getPointAt(t).addScaledVector(dir,offset);
    for(let i=0;i<sides;i++){
      const a=i*tau/sides,dy=Math.cos(a)*radius,dz=Math.sin(a)*radius;
      ring.push(pos.length/3);
      const lip=t**5*Math.cos(a);
      pos.push(center.x-dy*dir.y-.002*lip,center.y+dy*dir.x-.0013*lip,dz*(1-.19*t*t));
      color.push(.91*tint,tint,.98*tint);
      uv.push(.49,.978);
    }
    sew(prev,ring);prev=ring;
  }
  const radius=t=>.019+.01*(1-t)**3+.0017*t**8;
  for(let j=2;j<=18;j++){
    const t=j/18;
    section(t,0,radius(t),.96-.19*(1-t)**7);
  }
  section(1,.00145,.0201,1);section(1,.0021,.0186,1);section(1,.00145,.017,.97);
  for(let j=18;j>=1;j--){
    const t=j/18;
    section(t,0,radius(t)-.0042,.095+.86*t**7);
  }
  sew(prev,edge(true));
  const g=new THREE.BufferGeometry();
  // Compact the unused patch interiors. An unused zero-length vertex normal
  // is still invalid in a GLB accessor, even if no triangle references it.
  const remap=new Map(),P=[],C=[],U=[];
  const ids=indices.map(i=>{
    if(!remap.has(i)){
      remap.set(i,remap.size);
      P.push(...pos.slice(i*3,i*3+3));C.push(...color.slice(i*3,i*3+3));U.push(...uv.slice(i*2,i*2+2));
    }
    return remap.get(i);
  });
  for(const [key,data,dim] of [['position',P,3],['uv',U,2],['color',C,3]])g.setAttribute(key,new THREE.Float32BufferAttribute(data,dim));
  g.setIndex(ids);g.computeVertexNormals();
  // The UV meridian is split; share its normals across the seam.
  const n=g.attributes.normal;
  for(let k=0;k<rows;k++){
    const a=remap.get(k),b=remap.get(k+segments*rows);
    if(a==null||b==null)continue;
    const mid=v().fromBufferAttribute(n,a).add(v().fromBufferAttribute(n,b)).normalize();
    n.setXYZ(a,...mid.toArray());n.setXYZ(b,...mid.toArray());
  }
  return g;
}
