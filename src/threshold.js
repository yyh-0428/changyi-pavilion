// Lime, kiln-fired brick and a separate overhanging cornice. All details use
// the gate's own coordinate system, including the reverse elevation.
import * as T from 'three';
import {batch,v,tau,seed,colour,put,paint,branch} from './garden-forms.js';
import {beveledBoxGeometry} from './architecture-geometry.js';
import {wings,gateYaw} from './court-layout.js';

export function gardenMasonry(material,brick=false,hall=false){
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 masonryP;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nmasonryP=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader='varying vec3 masonryP;\n'+shader.fragmentShader
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec2 site=(masonryP.xz-vec2(4.7,16.3))*mat2(.841901,-.539632,.539632,.841901);
      float y=masonryP.y;
      float u=${hall?'masonryP.z+.81*masonryP.x':'site.x+.36*site.y'};
      float top=${hall?'3.04':'abs(site.x)<2.32?3.36:(site.x<0.?1.94:1.69)'};
      vec2 st=vec2(u,y);
      float bloom=texture2D(normalMap,st*.61+.083).g;
      float salt=texture2D(normalMap,st*vec2(1.52,.19)+.032*bloom).r;
      float pits=texture2D(normalMap,st*vec2(4.1,3.2)).g;
      float low=1.-smoothstep(.29,.81,y+.29*(bloom-.5)+.28*(salt-.5));
      float drip=1.-smoothstep(.026,.42,top-y+.34*(salt-.45));
      float streak=pow(clamp(1.-salt,0.,1.),2.)*(1.-smoothstep(.0,1.3,top-y));
      float run=.49*sin(u*11.13+2.6*bloom)+.37*sin(u*22.+salt*3.);
      float waterline=texture2D(map,st*vec2(.57,1.26)).g;
      float old=texture2D(normalMap,vec2(.391*u,y*.41)).r;
      float limeDust=smoothstep(.43,.58,.45*salt+.33*old+.22*pits);
      float spall=smoothstep(.62,.78,.64*pits+.36*bloom);
      float lip=1.-smoothstep(.025,.127,top-y);
      vec3 grain=vec3(1.)+vec3(.23,.20,.18)*(bloom-.5)+.09*(pits-.5);
      float damp=clamp(low*(.74+.41*run)+.44*drip+.58*streak+.14*limeDust,0.,1.);
      diffuseColor.rgb*=grain*(.86+.15*waterline+.08*old-.18*spall-.32*lip-.19*drip);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.51,.58,.48),damp);
      ${brick?`
       float kiln=.5+.5*sin(dot(floor(st*vec2(3.86,6.4)),vec2(3.65,9.43)));
       diffuseColor.rgb*=vec3(.8,.84,.83)*(.89+.11*kiln+.22*(salt-.5));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.062,.080,.034),low*spall*.58);`:`
       float rim=abs(length(vec2(site.x,y-1.18))-1.739);
       float contact=${hall?'0.':'(1.-smoothstep(.0,.118,rim))*(1.-smoothstep(.19,.36,abs(site.y)))'};
       diffuseColor.rgb*=vec3(1.03,1.008,.97)*(1.-.28*contact);
       diffuseColor.rgb*=.84+.24*smoothstep(.2,1.96,y)+.054*run*drip;`}
    `)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
       roughnessFactor=clamp(.94+.16*(pits-.5)-.17*damp,.54,1.);`);
 };
 material.customProgramCacheKey=()=> 'garden-masonry-'+Number(brick)+'-'+Number(hall);
 return material;
}

export function gateCarving(root,surfaces){
 const r=seed(5625),mould=batch(),clay=batch(),wood=batch();
 const point=(x,y,z)=>v(x,y,z);
 function box(b,w,h,d,x,y,z,c,bevel=.004,angle=0){
  const g=beveledBoxGeometry(w,h,d,Math.min(bevel,w/5,h/5,d/5));
  g.rotateZ(angle);g.translate(x,y,z);
  const p=g.attributes.position,id=[];
  for(let i=0;i<p.count;i++){
   const q=v().fromBufferAttribute(p,i);
   id.push(b.vertex(q,colour(c,.85+.14*g.attributes.normal.getY(i)),q.x+.63*q.z,q.y+.26*q.z));
  }
  const ix=g.index.array;
  for(let i=0;i<ix.length;i+=3)b.tri(id[ix[i]],id[ix[i+1]],id[ix[i+2]]);
  g.dispose();
 }
 function relief(b,path,radius,c){
  branch(b,path.map(p=>point(...p)),radius,radius*.92,Math.max(2,path.length*2-2),5,c,0,.018);
 }
 const ink=0x475360,soot=0x333d42,ash=0x819096,ash2=0x68777c;
 const cornice=[[4.86,3.198,.046,.451,ash],[4.9,3.247,.061,.517,soot],[5.04,3.307,.058,.601,ash2],[5.2,3.364,.074,.693,ink]];
 for(const [w,y,h,d,c] of cornice)box(mould,w,h,d,0,y,0,c,.009);
 for(const side of [-1,1]){
  const at=(x,y,z)=>[x,y,z*side];
  const line=(pts,rad,tint)=>relief(mould,pts.map(p=>at(...p)),rad,tint);
  // Rounded edge tiles and fired-clay water drops. The real backs are
  // attached to the packing course, each has its own projecting front.
  for(let i=0;i<38;i++){
   const x=(i-18.5)*.13,y=3.386+.006*Math.sin(i*8.67);
   const tint=[0x667481,0x4e5963,0x5d6871,0x535f63][i%4];
   branch(clay,[v(x,y,side*.35),v(x,y,side*.473)],.056,.054,1,12,tint,i,.012);
   line([[x-.053,y-.039,.455],[x,y-.092,.455],[x+.053,y-.039,.455]],.011,ash2);
   for(let k=0;k<5;k++){
    const a=k*tau/5;
    branch(mould,[v(x+.009*Math.cos(a),y+.009*Math.sin(a),side*.476),
     v(x+.034*Math.cos(a),y+.034*Math.sin(a),side*.477)],.010,.006,1,4,0x869095);
   }
  }
  // A framed relief of flowering plum branches occupies the lintel.
  box(mould,2.16,.205,.055,0,3.048,side*.215,soot,.013);
  for(let k of [-1,1]){
   box(mould,2.22,.026,.065,0,3.048+k*.109,side*.233,ash2);
   box(mould,.036,.21,.066,k*1.091,3.048,side*.235,ash);
   for(let j=0;j<5;j++){
    const x=k*(.128+.208*j);
    line([[x-.104,3.015,.255],[x,3.08,.26],[x+.104,3.015,.255]],.011,ash);
    line([[x-.104,3.015,.255],[x,2.983,.26],[x+.104,3.015,.255]],.009,ash2);
   }
   // Projecting piers, bases and corbelled shoulder blocks.
   const x=2.237*k;
   box(mould,.179,2.66,.096,x,1.846,side*.221,ash2,.009);
   for(const a of [-1,1])box(mould,.026,2.59,.041,x+.065*a,1.843,side*.281,ink);
   for(const [y,w,h,d] of [[.528,.273,.096,.146],[.614,.226,.072,.121],[2.935,.256,.075,.143],[3.02,.30,.072,.18],[3.117,.36,.13,.22]])
    box(mould,w,h,d,x,y,side*(.182+d*.5),ink,.009);
   for(let j=0;j<11;j++)box(mould,.177,.064,.024,x,.786+.19*j,side*.264,ash2);
   const bx=k*1.946;
   for(const q of [-1,1]){
    line([[bx-.157,2.54,.23],[bx,2.54+q*.194,.239],[bx+.157,2.54,.23]],.014,ink);

   }
   for(let j=0;j<11;j++){
    const t=j/10,x=k*(1.235+.81*t);
    box(mould,.049,.075,.05,x,3.127,side*.234,j%2?ash2:ink);
   }
   // Bracketed corner over the jamb.
   const a=2.36*k;
   line([[a,3.04,.272],[2.411*k,3.12,.304],[2.47*k,3.246,.323],[2.532*k,3.28,.37]],.036,ash2);
  }
 }
 // A broken crest line and two short, returning finials.
 for(const side of [-1,1]){
  relief(clay,[[0,3.534,0],[1.62*side,3.54,0],[2.28*side,3.577,0],[2.56*side,3.693,0]],.062,ink);
  relief(clay,[[2.27*side,3.535,0],[2.47*side,3.61,0],[2.47*side,3.753,0],[2.389*side,3.765,0],[2.37*side,3.713,0]],.029,ash2);
 }
 // Slender strips of wood shelter the backs of the window reveals.
 for(const wing of wings){
  const a=wing.yaw,L=wing.length,cy=wing.height*.54;
  const local=(x,y,z)=>[wing.mid[0]+x*Math.cos(a)+z*Math.sin(a),y,wing.mid[1]-x*Math.sin(a)+z*Math.cos(a)];
  for(const side of [-1,1]){
   for(const j of [-1,1]){
    relief(wood,[local(-.574,cy+.553*j,.167*side),local(.574,cy+.553*j,.167*side)],.021,0x564335);
    relief(wood,[local(.554*j,cy-.57,.167*side),local(.554*j,cy+.57,.167*side)],.021,0x564335);
   }
   for(let row=0;row<2;row++){
    const n=Math.round(L/.326)+row,w=L/n;
    for(let i=0;i<n;i++){
     const x=(i+.5)*w-L*.5;
     const p=(u,y)=>v(...local(x+u,y,.197*side));
     const y=.019+.111*row;
     const idx=mould.vertex(p(-w*.48,y),colour(ink,r(.6,1)),x,y);
     mould.vertex(p(w*.48,y),colour(ink),x+w,y);
     mould.vertex(p(w*.48,y+.104),colour(ash2),x+w,y+.104);
     mould.vertex(p(-w*.48,y+.104),colour(ash2),x,y+.104);
     mould.quad(idx,idx+1,idx+2,idx+3);
    }
   }
  }
 }
 const gate=new T.Group();gate.name='月洞·梅纹门楼';gate.position.set(4.7,.01,16.3);gate.rotation.y=gateYaw;root.add(gate);
 for(const [b,name,map] of [[mould,'月洞·砖雕门楼','stone'],[clay,'月洞·脊吻与滴水','tile'],[wood,'月洞·漏窗木线','wood']]){
  const m=paint(name,{...surfaces[map],side:T.DoubleSide,roughness:.93,normalScale:new T.Vector2(.67,.67)});
  put(gate,b.geometry(true),m,name);
 }
 return {drips:76,piers:2,lintel:true};
}
