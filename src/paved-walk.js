// The two ribbons of pebble work follow the same perpendicular sections as
// the modular paving. Millimetres of relief separate the inset joints, face,
// raised border and quartz setts. The subbase continues under every joint.
import * as T from 'three';
import {firstFrame,pathFrame} from './court-stone.js';
import {dressedPathSlabGeometry} from './architecture-geometry.js';
import {batch,v,seed,tau,colour,paint,put} from './garden-forms.js';

export function buildWalk(root,path,start,surfaces){
 const random=seed(903702),length=path.getLength()*(1-start),b=batch(),edge=batch();
 const masks=[],at=d=>start+(1-start)*d/length;
 const surface=new T.MeshStandardMaterial({name:'园路·旧青石与雨痕',...surfaces.stone,roughness:.94,
   normalScale:new T.Vector2(.91,.91),vertexColors:true});
 const rail=paint('园路·黑白卵石',{roughness:.97,side:T.DoubleSide});
 let flags=0,pebbles=0,flowers=0;
 function flag(a,d,u,w,h,tint){
  const g=dressedPathSlabGeometry(path,at(a),at(d),u,w,h,a===0?firstFrame():undefined);
  const {position:p,normal:n}=g.attributes;
  const k=random(0,17),q=random(0,13),lift=random(-.0024,.0015),tilt=random(-.002,.002);
  const tone=colour(tint,random(.74,1.09)),phi=random(-.67,.53),c=Math.cos(phi),s=Math.sin(phi);
  const ids=[],m=pathFrame(path,at((a+d)/2));
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),up=n.getY(i);
   const u0=(x-m.point.x)*m.across.x+(z-m.point.z)*m.across.z;
   const z0=(x-m.point.x)*-m.across.z+(z-m.point.z)*m.across.x;
   const wear=Math.max(0,1-Math.abs(u0)*1.48);
   const shade=up>.95?1:up>.1?.78:.62;
   const id=b.vertex(v(x,y+lift+tilt*z0-.003*wear,z),tone.clone().multiplyScalar(shade),
      k+(.94*c*x+.94*s*z)+.32*y,q+(.91*c*z-.91*s*x)+.63*y);
   const joint=Math.min(u0-u,w-u0,(d-a)*.5-Math.abs(z0));
   masks.push(wear,Math.max(0,joint),k/17,up);
   ids.push(id);
  }
  const ix=g.index.array;
  for(let i=0;i<ix.length;i+=3)b.tri(ids[ix[i]],ids[ix[i+1]],ids[ix[i+2]]);
  g.dispose();flags++;
 }
 let a=0,row=0;
 while(a<length-.001){
  let d=a+random(.38,.57);if(length-d<.28)d=length;
  const cut=row%4===0?[0]:row%4===2?[random(-.27,-.135),random(.22,.39)]:[random(.09,.27)*(row%3?1:-1)];
  const cuts=[-.57,...cut,.57];
  for(let j=1;j<cuts.length;j++)flag(a?a+.004:0,d-.0037,cuts[j-1]+.003,cuts[j]-.003,.092,
    [0x9a9d98,0xa5a7a0,0xb5b1a3,0x989d9f,0xb3aea0][Math.floor(random(0,5))]);
  a=d;row++;
 }
 const count=Math.round(length/.535);
 for(const side of [-1,1]){
  for(let i=0;i<count;i++){
   const a=i*length/count,d=(i+1)*length/count;
   for(const [lo,hi,h,tone] of [[.573,.612,.103,0x545755],[.773,.889,.119,0x737b7c]]){
    flag(i?a+.004:a,d-.004,side<0?-hi:lo,side<0?-lo:hi,h,tone);
   }
  }
  function stone(dist,across,rx,rz,angle,tone,gain=1){
   const {point,across:axis}=pathFrame(path,at(dist));
   const P=point.clone().addScaledVector(axis,side*across);
   const f=v(-axis.z,0,axis.x),tint=colour(tone,random(.78,1.11)*gain);
   const ca=Math.cos(angle),sa=Math.sin(angle),h=random(.011,.017);
   P.y+=.028;
   const tip=edge.vertex(P.clone().add(v(0,h,0)),tint);
   for(let j=0;j<7;j++){
    const t=tau*j/7,dx=rx*Math.cos(t)*random(.89,1.12),dz=rz*Math.sin(t)*random(.91,1.07);
    const p=P.clone().addScaledVector(axis,side*(dx*ca-dz*sa)).addScaledVector(f,dx*sa+dz*ca);
    edge.vertex(p.add(v(0,.005,0)),tint.clone().multiplyScalar(.77));
    edge.vertex(p.add(v(0,-.011,0)),tint.clone().multiplyScalar(.42));
   }
   for(let j=0;j<7;j++){
    const l=tip+1+2*j,r=tip+1+2*((j+1)%7);
    if(side>0){edge.tri(tip,r,l);edge.quad(l,r,r+1,l+1);}
    else{edge.tri(tip,l,r);edge.quad(r,l,l+1,r+1);}
   }
   pebbles++;
  }
  const beats=Math.round(length/.48);
  for(let i=0;i<beats;i++){
   const pitch=length/beats,center=pitch*(i+.5);
   for(let j=0;j<5;j++){
    const a=tau*j/5+.26*i;stone(center+.039*Math.sin(a),.692+.039*Math.cos(a),.026,.014,a,0xc7bca4);
   }
   stone(center,.692,.014,.014,0,0xaa7e54);flowers++;
   for(let j=0;j<11;j++)for(let k=0;k<4;k++){
    const z=pitch*((j+.5)/11-.5)+random(-.004,.004),u=(k-1.5)*.037+random(-.003,.003);
    if(Math.hypot(z,u)<.081)continue;
    stone(center+z,.692+u,random(.015,.020),random(.017,.023),random(-.65,.65),
     [0x49504d,0x4f5652,0x5a5e58,0x716f67,0x353c3b][Math.floor(random(0,5))]);
   }
  }
 }
 const g=b.geometry(true);
 g.setAttribute('paving',new T.Float32BufferAttribute(masks,4));
 surface.onBeforeCompile=s=>{
  s.vertexShader='attribute vec4 paving; varying vec4 vPaving;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvPaving=paving;');
  s.fragmentShader='varying vec4 vPaving;\n'+s.fragmentShader
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec2 st=vMapUv;
      vec3 vein=texture2D(map,st*vec2(.57,1.89)+.03).rgb;
      vec3 grit=texture2D(map,st*3.34+.314).rgb;
      float scuff=texture2D(map,st*vec2(.33,.51)+vec2(.21,.039)).g;
      float moss=(1.-smoothstep(.07,.37,vPaving.x))*(1.-smoothstep(.32,.66,vein.g+.20*grit.r));
      float porous=smoothstep(.24,.65,.6*scuff+.4*vein.g);
      float damp=(1.-porous)*(.45+.48*(1.-vPaving.x));
      diffuseColor.rgb*=.53+.72*vein.g+.32*grit.r+.17*vPaving.z;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.37,.53,.52),damp);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.046,.058,.021),moss*.58);`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(.81+.21*grit.g-.29*vPaving.x-.39*damp,.3,.96);`);
 };
 put(root,g,surface,'曲径·错缝青石');
 put(root,edge.geometry(),rail,'曲径·卵石梅花边',false);
 return {flags,pebbles,flowers,length};
}
