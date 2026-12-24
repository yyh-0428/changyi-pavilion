import * as T from 'three';
import {dressGround} from './bank-litter.js';
import {plantPineShore} from './pine-shore.js';
import {plantGrass} from './grass-patches.js';
import {createMeadowMaterial} from './meadow-rendering.js';
import {plantWoodland,woodlandMaterial} from './woodland.js';
import {waterGallery,landingSteps} from './water-gallery.js';
import {batch,colour,v,radial,branch,seed,up,instances,tau,put} from './garden-forms.js';

// A veil of separate needles over a shaded core. Individual branches
// divide towards the light, with a wide, swept crown on the water side.
function pineFan(){
  const r=seed(1636),b=batch();
  // Three upward sprays on a forked twig. Needle pairs start on the twig
  // and point away from the older wood, with a few longer terminal needles.
  for(let i=0;i<3;i++){
    const a=i*2.4,dir=radial(a,r(.163,.273),r(.087,.165)),side=radial(a+1.57,1);
    const o=b.vertex(v(),colour(0x49392a));
    b.vertex(side.clone().multiplyScalar(.012),colour(0x735538));
    b.vertex(dir,colour(0x88633a));b.tri(o,o+1,o+2);
    for(let k=0;k<21;k++){
      const phi=k*2.39996+i*.8,t=k/21,tip=dir.clone().multiplyScalar(.16+.84*t);
      const d=radial(phi,r(.061,.196)*(1.19-.52*t),r(.019,.137)).addScaledVector(dir,.35);
      const axis=v().crossVectors(d,dir).normalize().multiplyScalar(r(.008,.021));
      const n=b.vertex(tip,colour(0x1e3829,.76+t*.47));
      b.vertex(tip.clone().addScaledVector(d,.32).add(axis),colour(0x425f34));
      b.vertex(tip.add(d),colour(k%4===0?0x9da354:0x6f8d50,r(.67,1.13)));
      b.tri(n,n+1,n+2);
    }
  }
  return b.geometry();
}

function bambooSpray(){
  const b=batch(),r=seed(486);
  const shoot=branch(b,[v(),v(.05,.146,.012),v(.18,.293,.031)],.006,.0018,2,3,0x797543);
  for(let k=0;k<7;k++){
    const a=(k%2?-.85:.85)+r(-.48,.48),o=shoot(.073+k*.15);
    const dir=radial(a,r(.176,.38),r(-.18,.018)),side=radial(a+1.57,1,r(-.42,.43));
    const w=r(.012,.026),sag=r(.04,.089);
    const start=b.vertex(o,colour(0x344b29));
    for(let j=1;j<=2;j++){
      const t=j/3,p=o.clone().addScaledVector(dir,t).addScaledVector(up,4*t*(1-t)*sag);
      const edge=w*(1.32-.62*t);
      const mid=b.vertex(p.clone().addScaledVector(side,-edge),colour(0x718347,.52+.61*t));
      b.vertex(p.clone().addScaledVector(up,.24*edge),colour(0xadbb74,.6+.44*t));
      b.vertex(p.addScaledVector(side,edge),colour(0x678951,.56+.57*t));
      if(j===1){b.tri(start,mid,mid+1);b.tri(start,mid+1,mid+2);}
      else{b.quad(mid-3,mid-2,mid+1,mid);b.quad(mid-2,mid-1,mid+2,mid+1);}
    }
    const tip=b.vertex(o.add(dir),colour(0xa9b36a));
    b.tri(tip-3,tip-2,tip);b.tri(tip-2,tip-1,tip);
  }
  return b.geometry();
}
function landingStone(b,x,y,z,rx,rz,h,color,r,rough=.064,bottom=.28){
  const n=21,levels=[[-bottom,.74],[-.006,1],[.22*h,.982],[.59*h,.845],[.845*h,.61],[.968*h,.25]];
  const theta=r(0,6.28);
  let base;
  for(const [j,[rise,radius]] of levels.entries()){
    for(let i=0;i<n;i++){
      const a=tau*i/n;
      const len=radius*(1+rough*(Math.sin(3*a+theta)+.41*Math.cos(7*a+theta)+r(-.34,.34)));
      const p=v(x+rx*Math.cos(a)*len,y+rise+h*rough*r(-.63,.42),z+rz*Math.sin(a)*len);
      const id=b.vertex(p,colour(color,(.48+.121*j)*r(.76,1.08)),p.x*.58,p.z*.58);
      if(!j&&!i)base=id;
      if(j){
        const a=base+n*(j-1)+i,d=base+n*(j-1)+(i+1)%n;
        b.quad(a,a+n,d+n,d);
      }
    }
  }
  const top=b.vertex(v(x,y+h,z),colour(color),x*.58,z*.58);
  const low=b.vertex(v(x,y-bottom,z),colour(color,.27));
  for(let i=0;i<n;i++){
    const a=base+i,d=base+(i+1)%n;
    b.tri(low,a,d);b.tri(top,d+n*5,a+n*5);
  }
}
export function addWestGarden(root,{mats,surfaces,groundAt,pondGrid,grassMaterial,understory,placements=[],shelter,pathPoints,windTime}){
  const walk=waterGallery(root,mats,pondGrid,groundAt,surfaces);
  const r=seed(3119),timber=batch(),earth=batch(),canes=batch(),fans=[],shoots=[];
  const greens=[0xa0b483,0xa1be8e,0x89af94,0x789777,0x89ad80],pineRoots=[],culms=[];
  function pine(x,y,z,h,yaw){
    const o=v(x,y,z),D=(a,s,t)=>radial(yaw+a,s*h,t*h);
    const t=branch(timber,[[0,0,-.044],[.1,.06,.161],[-.18,.055,.301],[.09,.17,.465],
      [.43,.195,.572],[.14,.089,.743],[-.39,.16,.851],[.34,.223,.95]].map(q=>o.clone().add(D(...q))),.043*h,.006*h,41,17,0xa48d78,x+z,.212);
    pineRoots.push([x,y,z]);
    for(let i=0;i<8;i++){
      const az=2.4*i,phi=Math.sin(3*az+x);
      const root=branch(timber,[t(.13+.016*phi),o.clone().add(D(az,.037,.048+.009*phi)),
        o.clone().add(D(az+.13*phi,.071,.012)),o.clone().add(D(az-.12,.093,-.007)),o.clone().add(D(az,.139,-.079))],
        h*.018,h*.002,10,8,0xa28c71,az,.17);
      branch(timber,[root(.46),o.clone().add(D(az+.31,.08,.007)),o.clone().add(D(az+.42,.117,-.049))],
        h*.008,h*.001,5,5,0x8e7556,phi,.2);
    }
    for(let i=0;i<11;i++){
      const d=(i+.42)/11,p=t(.39+.61*d),a=i*2.398+r(-.28,.27),l=(.52-.272*d)*r(.64,1.2);
      const q=p.clone().add(D(a,l,.023+.073*d));
      const axis=branch(timber,[p,p.clone().add(D(a-.22,l*.38,-.026)),p.clone().add(D(a+.03,l*.67,.037)),q],
        .017*h*(1.2-.5*d),h*.003,11,6,0xaf9481,i,.109);
      branch(timber,[t(.39+.61*d-.014),p,axis(.115),axis(.24)],.022*h*(1.19-.5*d),.012*h*(1.23-.5*d),5,7,0xab8a68,i,.23);
      for(let k=0;k<6;k++){
        const at=axis(.317+.134*k),a1=a+(k%2?1:-1)*r(.63,1.58),span=r(.096,.175);
        const tip=at.clone().add(D(a1,span,.073));
        const twig=branch(timber,[at,at.clone().add(D(a1,span*.69,.006)),tip],.0063*h,.0018*h,5,4,0x675044,i+k);
        for(let j=0;j<6;j++){
          const a2=r(-2,2)+a1,size=r(.13,.257)*h*(1-.17*d);
          const center=twig(.18+j*.151+r(.006,.041));
          fans.push({pos:center,dir:radial(a2,.17,1).normalize(),rot:a2,scale:v(size,size*.72,size*.84),
            tone:colour(greens[Math.floor(r(0,5))],r(.53,.95)+d*.13)});
        }
      }
    }
  }
  function bamboo(x,z,h,count,radius){
    for(let i=0;i<count;i++){
      const a=2.39996*i,dist=radius*Math.sqrt(i/count),H=h*r(.55,1.077);
      const ox=x+Math.cos(a)*dist,oz=z+Math.sin(a)*dist,base=groundAt(oz,ox);
      if(!Number.isFinite(base))continue;
      const o=v(ox,base-.10,oz),lean=r(.083,.219);
      const p=t=>o.clone().add(radial(a+.15,lean*H*t**1.78,H*t));
      const width=.0077*H;
      const st=branch(canes,[p(0),p(.4),p(.7),p(1)],width,.0048,14,6,0x81915c,i,.048);
      culms.push(o.toArray());
      for(let k=2;k<=14;k++){
        const s=k/14;
        if(k<10)branch(canes,[st(s-.002),st(s+.004)],width*(1.27-.90*s),width*(1.26-.9*s),1,6,0xc5b572);
        if(k<6)continue;
        const angle=a+2.4*k;
        const end=st(s).add(radial(angle,r(.44,.82)*h/5,r(-.04,.4)));
        const twig=branch(canes,[st(s),st(s).add(radial(angle,.34,.25)),end],.012,.003,3,3,0x8e994e);
        for(let j=0;j<4;j++){
          const size=r(.57,1.24),dir=radial(angle+r(-1.8,1.8),r(.55,1.1),r(.13,.68)).normalize();
          shoots.push({pos:twig(.25+j*.25),rot:angle,dir,scale:v(size,size,size),tone:colour(greens[i%5],r(.55,1.26))});
        }
      }
    }
  }
  const bank=plantPineShore(root,mats,pine);
  if(understory)bank.metrics.litter=dressGround(understory,bank.placements,(z,x)=>bank.height(x,z),true);
  plantGrass(root,bank.placements,grassMaterial??createMeadowMaterial().material,true);
  for(const [x,z,h,a] of [[-6.17,23.09,5.58,-.4],[11.24,18.91,5.77,.75],[1.91,30.25,4.27,-.75]])
    pine(x,groundAt(z,x),z,h,a);
  for(const s of [[-2.35,18.46,4.66,12,.92],[-3.6,19.6,5.92,14,.85],[-4.75,20,4.3,10,.68],
    [9.44,16.29,4.45,14,.67],[10.65,17.44,5.18,10,.732],[12.44,21.28,5.19,19,.94],[12.32,23.17,4.46,11,.793],
    [2.59,27.98,3.88,12,.58]])bamboo(...s);
  // Stepping stones between the gate and the outer walk.
  for(const [i,[x,z]] of landingSteps.entries())landingStone(earth,x,groundAt(z,x)-.045,z,.322,.29,.086+r(0,.015),0xc6bda0,r,.095);
  const sites=[[-5.48,19.53,1.07],[-4.39,21.4,.94],[-6.63,21.12,1.31],[-6.01,24.55,1.4],[-4.37,25.13,1.21],
   [-2.2,18.46,.86],[1.36,18.99,.68],[2.51,17.82,.53],[9.87,16.12,.78],[11.39,17.98,.95],[11.53,20.44,1.41],
   [10.15,22.35,1.07],[9.51,20.79,.87],[9.2,15.97,.55],[-3.54,13.98,.79],[1.95,28.59,1.42],[-2.4,24.75,.98]];
  const foliage=woodlandMaterial('西园·松针与箬叶',windTime);
  const understoryStats=understory&&plantWoodland(understory,{sites,bank,placements,groundAt,shelter,pathPoints,windTime});
  const bark=mats.bark.clone();bark.color.setHex(0xcbc5b6);bark.vertexColors=true;bark.name='西园·松皮';
  if(bark.map)bark.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      vec2 p=vMapUv;
      vec3 grain=texture2D(map,p*vec2(2.23,1.46)+vec2(.311,.813)).rgb;
      float ridges=texture2D(map,p*vec2(4.7,1.18)+.058*grain.rb).g;
      vec3 barkP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 grainUV=vec2(dot(barkP.xz,vec2(.73,.91)),barkP.y);
      float flake=texture2D(map,grainUV*vec2(2.23,.91)+.2*grain.gb).r;
      float fissure=smoothstep(.24,.63,ridges*.61+flake*.39);
      float rootMoss=(1.-smoothstep(.2,1.28,barkP.y+flake*.31))*smoothstep(.42,.61,grain.g);
      float lichens=smoothstep(.62,.84,grain.g)*smoothstep(.35,.63,ridges);
      diffuseColor.rgb*=(.45+.99*grain.r)*(.46+.91*fissure);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.127,.14,.093),max(rootMoss*.57,lichens*.48));`);
  };
  const loam=mats.stoneDark.clone();loam.name='西园·青石汀步';loam.color.set(0xf3f7ec);loam.vertexColors=true;
  put(root,earth.geometry(true),loam,'西廊·引步石');
  put(root,timber.geometry(true),bark,'西廊·松干');
  put(root,canes.geometry(),foliage,'竹庭·修篁');
  instances(root,pineFan(),foliage,'疏影廊·云松',fans);
  instances(root,bambooSpray(),foliage,'竹庭·林叶',shoots);
  return {walk,shore:bank.metrics,understory:understoryStats,pineRoots,culms:culms.length,fans:fans.length,shoots:shoots.length};
}
