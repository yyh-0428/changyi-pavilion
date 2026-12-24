import {paintSpray} from './spring-pattern.js';
import {tableUV,teaReturn,fallenPetal} from './tea-surfaces.js';
// The two settings, the open letter and the vase are built at metre scale.
// All surfaces are local geometry / procedural textures and survive GLB export.
import * as THREE from 'three';
import { detailRandom } from './surface-finishing.js';
import { peachFlowerMesh } from './plant-organ-v34.js';
import {paintedPorcelain,decorate,pulledHandle,ventedLid,piercedPot} from './kiln.js';

const v=(...a)=>new THREE.Vector3(...a), tau=2*Math.PI;
export const NOTE={x:-.195,z:-.61,y:1.436,width:.283,height:.151,angle:.59};
export const CUP_PROFILE=[
  [0,.006],[.032,.006],[.034,.001],[.035,0],[.041,0],[.044,.002],[.044,.009],
  [.047,.012],[.059,.016],[.068,.023],[.077,.035],[.084,.052],[.087,.074],
  [.089,.082],[.091,.086],[.091,.088],[.090,.090],[.087,.090],[.085,.089],
  [.084,.086],[.082,.074],[.078,.054],[.071,.038],[.064,.030],[.052,.023],
  [.035,.021],[0,.021]
];
const saucer=[[0,.005],[.059,.005],[.061,.001],[.062,0],[.067,0],[.068,.002],
  [.069,.005],[.094,.011],[.113,.018],[.121,.024],[.121,.027],[.119,.028],
  [.115,.028],[.105,.024],[.086,.019],[.059,.015],[0,.015]];
export const CUP_SCALE=.62,POT_SCALE=.68;
export const potBody=[[0,.002],[.050,.002],[.052,0],[.062,0],[.065,.006],[.065,.011],
 [.070,.014],[.081,.018],[.094,.029],[.103,.043],[.108,.057],[.110,.075],
 [.109,.089],[.105,.103],[.098,.115],[.089,.126],[.073,.137],[.068,.141],
 [.067,.145],[.069,.148],[.068,.151],[.059,.151],[.058,.145],[.056,.136],
 [.070,.130],[.084,.126],[.093,.115],[.100,.103],[.104,.089],[.105,.075],[.103,.057],
 [.098,.043],[.089,.029],[.076,.023],[.062,.016],[.048,.012],[0,.012]];

function paperMap(){
  const c=document.createElement('canvas');c.width=768;c.height=408;
  const ctx=c.getContext('2d');
  ctx.scale(1.5,1.5);
  ctx.fillStyle='#fff2d6';ctx.fillRect(0,0,512,272);
  for(let i=0;i<3600;i++){
    const f=j=>detailRandom(i,j+92);
    ctx.fillStyle=i%3?'rgba(147,109,64,.09)':'rgba(255,255,251,.36)';
    ctx.fillRect(512*f(0),272*f(1),.5+f(2)*7,.35+f(3));
  }
  ctx.strokeStyle='#b59869';ctx.lineWidth=1.5;ctx.strokeRect(13,13,486,246);
  ctx.strokeStyle='#cab38a';ctx.lineWidth=.8;ctx.strokeRect(17,17,478,238);
  ctx.save();ctx.globalAlpha=.84;ctx.translate(18,54);ctx.scale(.89,1.06);
  paintSpray(ctx,'#665039','#9c4537','#d08774');ctx.restore();
  ctx.textBaseline='middle';ctx.textAlign='center';
  const face='"Pavilion Letter","Songti SC","STSong","Noto Serif CJK SC","SimSun",serif';
  ctx.fillStyle='#233b31';ctx.font='68px '+face;ctx.fillText('予张依婷',265,104,318);
  ctx.fillStyle='#5a4639';ctx.font='36px '+face;ctx.fillText('一声衣亭，一声依婷。',266,190,370);
  ctx.fillStyle='#a74432';ctx.fillRect(418,84,42,44);
  ctx.font='31px '+face;ctx.fillStyle='#f9e3bb';ctx.fillText('依',439,106);
  const map=new THREE.CanvasTexture(c);
  map.name='依婷·茶案小笺';map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return map;
}

// Rolled corners rise just above the polished surface. Normals follow the curl.
export function letterGeometry(){
  const g=new THREE.PlaneGeometry(NOTE.width,NOTE.height,20,8);
  g.rotateX(-Math.PI/2);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)*2/NOTE.width,w=p.getZ(i)*2/NOTE.height;
    p.setY(i,.004*Math.pow(Math.abs(u),5)*(.65+.35*w)+.00065*w*w);
  }
  g.computeVertexNormals();return g;
}

function ring(radius,tube=.0014,segments=48){
  return new THREE.TorusGeometry(radius,tube,5,segments).rotateX(Math.PI/2);
}
export function addTeaCraft({tea,add,lathe,box,tube,cutting,mats,porcelain,teaLiquid,accents}){
  const metal=(r,x,y,z,root=tea,t=.0013)=>add(ring(r,t),mats.brass,v(x,y,z),root,'茶席·细金线');
  const wood=(points,x,y,z,material,name,n=64)=>{
    const m=lathe(points,material,v(x,y,z),tea,name,n);
    tableUV(m.geometry);
    return m;
  };
  wood([[0,-.083],[.57,-.083],[.60,-.077],[.62,-.06],[.64,-.055],[.647,-.05],
    [.648,-.035],[.644,-.030],[.647,-.023],[.65,-.019],[.65,-.011],[.648,-.006],
    [.643,-.002],[.636,0],[.616,0],[.613,-.00085],[.611,0],[.602,0],
    [.60,-.0008],[.598,0],[.53,0],[.45,0],[.38,0],[.29,0],[.20,0],[.1,0],[0,0]],-.65,1.435,-.70,mats.darkWood,'茶席·攒边圆案',96);
  metal(.608,-.65,1.435,-.7,tea,.0016);metal(.647,-.65,1.394,-.7,tea,.0019);
  wood([[0,0],[.188,0],[.20,.012],[.20,.045],[.18,.065],[.14,.08],[.11,.124],
    [.095,.26],[.092,.5],[.11,.575],[.16,.609],[.18,.64],[.265,.655],[.27,.672],[0,.672]],
    -.65,.683,-.7,mats.wood,'茶席·束腰案足',32);
  for(const z of [-1.65,.25]){
    wood([[0,0],[.252,0],[.275,.009],[.279,.021],[.276,.056],[.267,.067],[.252,.07],[0,.07]],
      -.65,1.072,z,mats.darkWood,'茶席·圆凳');
    for(const dx of [-.16,.16])box(.058,.393,.165,-.65+dx,.878,z,mats.wood,tea,'圆凳·落地榫腿');
    box(.296,.046,.082,-.65,.814,z,mats.wood,tea,'圆凳·下枨');
  }
  const painted=paintedPorcelain(porcelain);
  for(const [place,z] of [-1.02,-.39].entries()){
    const setting=new THREE.Group();setting.position.set(-.65,1.435,z);
    setting.scale.setScalar(CUP_SCALE);tea.add(setting);
    lathe(saucer,porcelain,v(0,0,0),setting,'茶席·青瓷托盏',64);
    const cup=lathe(CUP_PROFILE,painted,v(0,.015,0),setting,'茶席·束口青瓷杯',64);
    decorate(cup,CUP_PROFILE,16,place?.126:.679,.009,.085);
    metal(.0906,0,.104,0,setting,.00096);metal(.087,0,.086,0,setting,.00046);
    metal(.118,0,.028,0,setting,.00072);
    // The waterline sits exactly on the rising interior wall.
    const brew=lathe([[.08174,.0027],[.081,.0013],[.0795,.0004],[.077,0],[.073,0],[.071,0],
      [.067,0],[.064,0],[.058,0],[.052,0],[.043,0],[.036,0],[0,0]],
      teaLiquid,v(0,.085,0),setting,'茶席·琥珀弯月面',64);
    const p=brew.geometry.attributes.position,c=[];
    for(let i=0;i<p.count;i++)c.push(...teaReturn(Math.hypot(p.getX(i),p.getZ(i)),CUP_PROFILE,CUP_SCALE));
    brew.geometry.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
    // A few millimetre bubbles share the same Fresnel response as the liquor.
    for(const [da,r] of [[0,.0028],[.055,.00135],[.096,.0017],[.17,.00108],[-.067,.0021]]){
      const a=(place?2.34:4.37)+da;
      const bubble=add(new THREE.SphereGeometry(r,9,5,0,tau,0,1.69),teaLiquid,
        v(.0776*Math.cos(a),.0851,.0776*Math.sin(a)),setting,'茶席·贴盏水泡','#f2db8e');
      bubble.scale.y=.47;bubble.castShadow=false;
    }
  }
  const pot=new THREE.Group();pot.position.set(-.60,1.462,-.70);
  pot.scale.setScalar(POT_SCALE);pot.rotation.y=.28;tea.add(pot);
  add(piercedPot(potBody),painted,null,pot,'茶席·通腹壶流');
  add(ventedLid(),porcelain,v(0,.1493,0),pot,'茶席·贯通气孔壶盖');
  metal(.068,0,.149,0,pot,.001);metal(.066,0,.159,0,pot,.0007);
  metal(.065,0,.008,0,pot,.0008);metal(.0168,0,.188,0,pot,.00064);
  add(pulledHandle(),porcelain,null,pot,'茶席·扁圆提把');
  const jar=[[0,.004],[.039,.004],[.04,0],[.046,0],[.048,.005],[.049,.009],
    [.055,.012],[.059,.019],[.06,.026],[.06,.084],[.059,.093],[.056,.098],
    [.048,.103],[.046,.106],[.046,.109],[.044,.111],[.041,.111],[.04,.105],[0,.105]];
  decorate(lathe(jar,painted,v(-.95,1.435,-.78),tea,'茶席·收肩茶罐',56),jar,15,.585,.009,.105);
  wood([[0,0],[.04,0],[.046,.001],[.049,.003],[.051,.006],[.051,.012],[.049,.015],
    [.046,.017],[.034,.018],[.032,.017],[.018,.017],[.014,.019],[.012,.023],
    [.013,.027],[.015,.029],[.015,.032],[.013,.035],[.007,.036],[0,.036]],
    -.95,1.545,-.78,mats.darkWood,'茶席·旋木罐盖',56);
  metal(.0507,-.95,1.552,-.78,tea,.0007);
  metal(.046,-.95,1.542,-.78,tea,.00076);
  for(const x of [-.824,-.376])for(const z of [-.869,-.531]){
    const pin=add(new THREE.CylinderGeometry(.0037,.0037,.0012,14),mats.brass,v(x,1.4739,z),tea,'茶盘·压角铜钉');
    pin.castShadow=false;
  }
  const note=new THREE.MeshStandardMaterial({name:'予张依婷·茶案小笺',map:paperMap(),roughness:.92,side:THREE.DoubleSide});
  add(letterGeometry(),note,v(NOTE.x,NOTE.y,NOTE.z),tea,'予张依婷·茶案小笺').rotation.y=NOTE.angle;
  // A flowering cutting, built from the same petal and stamen surfaces as
  // the courtyard. Each flower starts on a twig, with its own bud stage.
  const start=v(-.987,1.732,-.504);
  for(const [i,[dx,dy,dz,stage]] of [[.074,.111,.014,0],[-.061,.093,-.013,1],
    [-.078,.137,-.011,2],[.010,.155,-.03,0],[.043,.096,.04,0],[.10,.137,.03,1],
    [.096,.238,.015,0],[.068,.219,-.018,2],[.036,.17,.041,1]].entries()){
    const point=start.clone().add(v(dx,dy,dz)), data=peachFlowerMesh('medium',stage);
    const joint=[12,13,14,15,13,16,22,20,18][i];
    const base=v(...cutting.rings.rings[joint].center);
    tube([base,base.clone().lerp(point,.56).add(v(.008,-.008,0)),point],.0015,mats.bark,tea,'瓶花·分枝');
    const g=new THREE.BufferGeometry();
    for(const key of ['position','normal','color'])g.setAttribute(key,new THREE.Float32BufferAttribute(data[key],3));
    g.setIndex(data.index);
    const bloom=add(g,accents,point,tea,'瓶花·桃枝',i%2?'#fde3e2':'#fff7f3');
    bloom.scale.setScalar(i%3===1?.98:1.18);
    bloom.quaternion.setFromUnitVectors(v(0,1,0),v(.6+Math.sin(i*4),.34+.4*Math.cos(i),.73+Math.cos(i*3)).normalize());
  }
  for(const [x,z,a] of [[-.42,-.46,.25],[-.51,-.30,-1.3],[-.27,-.82,-.28],[-.86,-.53,.70],[-.84,-.46,-1.2]]){
    const g=fallenPetal(a*5);
    const petal=add(g,accents,v(x,1.4351,z),tea,'茶席·落英','#ffcdd6');petal.rotation.y=a;
  }
}
