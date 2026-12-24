// Spring ground layers. Positions are rooted in surveyed surfaces. A plant
// shares one small local mesh with its neighbours, including in the glTF.
import * as T from 'three';
import {pathClearance} from './meadow-layout.js';
import {v,up,seed,tau,colour,radial,instances,paint,put,batch,branch} from './garden-forms.js';
import {meadowNoise as noise} from './detail-geometry.js';

export function woodlandMaterial(name,time={value:0},veins=false){
 const m=paint(name,{side:T.DoubleSide,roughness:.975});
 m.onBeforeCompile=s=>{
  s.uniforms.breeze=time;
  if(veins){
   s.vertexShader='varying vec2 leafST;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n leafST=uv;');
   s.fragmentShader='varying vec2 leafST;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float t=leafST.y,u=abs(leafST.x);
     float midrib=1.-smoothstep(.01,.058+fwidth(u),u);
     float ribs=t*7.1-u*(.52+.64*t)+.18*sin(7.*t+u);
     float branch=pow(.5+.5*cos(ribs*6.283),9.)*(1.-smoothstep(.12,.42,fwidth(ribs)));
     float flecks=cos(leafST.x*20.+t*44.)*cos(16.*t-7.*u);
     float clarity=1.-smoothstep(.012,.092,fwidth(t));
     float surface=step(.0001,t);
     diffuseColor.rgb*=1.+surface*clarity*(.34*midrib+.19*branch+.092*flecks);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.225,.086),.18*surface*smoothstep(.73,.98,u));
   `);
  }
  s.vertexShader='uniform float breeze;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   #ifdef USE_INSTANCING
    vec2 ground=instanceMatrix[3].xz;
    float a=dot(ground,vec2(1.37,.49))+sin(ground.y*2.3)-breeze*1.46;
    float flutter=sin(a)*.74+.26*cos(2.1*a+ground.x*.9);
    transformed.xz+=vec2(.034,.014)*max(0.,position.y)*flutter;
   #endif`);
  s.fragmentShader=s.fragmentShader
   .replace('#include <shadowmap_pars_fragment>','#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
   .replace('#include <opaque_fragment>',`
    #if NUM_DIR_LIGHTS > 0
     vec3 beam=directionalLights[0].direction;
     float back=pow(max(0.,dot(-normalize(vViewPosition),beam)),5.);
     float transmit=max(0.,.33-dot(beam,normal));
     outgoingLight+=diffuseColor.rgb*directionalLights[0].color*(.024+.114*back)*transmit*getShadowMask();
    #endif
    #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=> 'woodland-light-55-'+Number(veins);
 return m;
}

// Elliptic leaves with a curled rim and a narrow, folded midrib.
function leaf(b,o,dir,len,w,lift,c){
 const side=radial(dir+1.571,1,.09*Math.cos(17*dir));
 const tip=radial(dir,len,lift);
 const base=b.vertex(o,c.clone().multiplyScalar(.44));
 let last;
 for(let i=1;i<4;i++){
  const t=i/4,center=o.clone().addScaledVector(tip,t).addScaledVector(up,w*.74*Math.sin(t*Math.PI));
  const edge=w*Math.sin(t*Math.PI)**.78*(.82+.31*t);
  const k=b.vertex(center.clone().addScaledVector(side,-edge),c.clone().multiplyScalar(.57+.29*t),-1,t);
  b.vertex(center.clone().addScaledVector(up,.28*edge),c.clone().multiplyScalar(.87+.38*t),0,t);
  b.vertex(center.addScaledVector(side,edge),c.clone().multiplyScalar(.68+.34*t),1,t);
  if(last===undefined){b.tri(base,k,k+1);b.tri(base,k+1,k+2);}
  else{b.quad(last,k,k+1,last+1);b.quad(last+1,k+1,k+2,last+2);}
  last=k;
 }
 const end=b.vertex(o.clone().add(tip),c,0,1);
 b.tri(last,end,last+1);b.tri(last+1,end,last+2);
}
function bushSpray(){
 const b=batch(),r=seed(8762);
 const stem=branch(b,[v(),v(.023,.08,.013),v(.01,.178,.024)],.0038,.0013,4,3,0x695535);
 for(let j=0;j<12;j++){
  const t=.08+j*.083,az=j*2.39996;
  leaf(b,stem(t),az,r(.045,.091)*(1.24-.32*t),r(.013,.021),r(-.027,.039)+.02*t,
    colour([0x648142,0x416c40,0x90aa53,0x57783e][j%4],.49+.72*t));
 }
 return b.geometry(true);
}

// Five joined lobes, pigmented throat, reflexed tips and anther clusters.
function azalea(){
 const b=batch(),r=seed(65455);
 for(let j=0;j<5;j++){
  const a=j*tau/5,side=radial(a+1.57,1),out=radial(a,1),l=r(.87,1.07);
  for(let i=0;i<=6;i++)for(let k=0;k<5;k++){
   const u=(k-2)/2,t=i/6,q=.0013+.009*t+.012*Math.sin(Math.PI*t**1.6);
   const h=.043*Math.sin(t*2.02)*l+.004*u*u*t+.002*Math.sin(4*a+6*u)*t;
   const p=out.clone().multiplyScalar(.003+.036*t**1.6-.007*u*u*t).addScaledVector(side,q*u).addScaledVector(up,h);
   const col=colour(0x9d2341).lerp(colour(0xffafad),.18+t*.72+.09*u*u);
   if(j===0&&i<5&&r()<.43)col.multiplyScalar(.58);
   const n=b.vertex(p,col);
   if(i&&k)b.quad(n-6,n-5,n,n-1);
  }
 }
 for(let i=0;i<6;i++){
  const a=i*2.4,t=radial(a,.009,r(.042,.054));
  const n=b.vertex(v(),colour(0xf49385));
  b.vertex(t,colour(0xffc171));b.vertex(t.clone().add(v(.0018,-.001,.001)),colour(0xffedcb));b.tri(n,n+1,n+2);
 }
 return b.geometry();
}
function fern(){
 const b=batch(),r=seed(693);
 const along=t=>v(.49*t,.29*Math.sin(2.42*t)+.035*t,.045*Math.sin(4*t));
 const stem=branch(b,Array.from({length:6},(_,i)=>along(i/5)),.004,.0008,13,3,0x89a453);
 for(let j=0;j<15;j++)for(const side of [-1,1]){
  const t=.083+j*.06+(side===1?.029:0),p=stem(t);
  const w=(.025+.096*Math.sin(Math.PI*t**.77))*(1-.47*t);
  const hue=colour(j%2?0x81a143:0x708d38,r(.6,1.13)*(.63+.63*t));
  for(let i=0;i<=5;i++){
   const f=i/5,edge=.0008+.014*Math.sin(Math.PI*f)**.65*(1-.52*t)*(i===3?.78:1);
   const mid=p.clone().add(v(w*f*(.34+.65*t),.018*Math.sin(f*3)-.031*f*f,w*side*f));
   const k=b.vertex(mid.clone().add(v(-edge,0,0)),hue);
   b.vertex(mid.clone().add(v(0,.19*edge,0)),hue.clone().multiplyScalar(1.39));
   b.vertex(mid.add(v(edge,0,0)),hue.clone().multiplyScalar(.81));
   if(i){b.quad(k-3,k,k+1,k-2);b.quad(k-2,k+1,k+2,k-1);}
  }
 }
 return b.geometry();
}
function florets(spike){
 const b=batch(),r=seed(spike?5612:1279);
 for(let i=0;i<(spike?4:3);i++){
  const a=i*2.39996,end=radial(a,r(.04,.12),spike?r(.23,.46):r(.138,.235));
  const stalk=branch(b,[v(),end.clone().multiplyScalar(.54).add(v(-.024,.041,.005)),end],.0016,.00075,4,3,0x869447);
  if(spike){
   for(let j=0;j<13;j++){
    const az=a+2.4*j,o=stalk(.764+.018*j),p=o.clone().add(radial(az,.009*(1-j/18),.019));
    const n=b.vertex(o,colour(0x928044));
    b.vertex(p,colour(0xd0b577));b.vertex(o.clone().lerp(p,.57).add(radial(az+1.57,.004)),colour(0xffdd91));
    b.vertex(p.clone().add(radial(az,.005,.024)),colour(0xfce1ab));
    b.tri(n,n+1,n+2);b.tri(n+2,n+1,n+3);
   }
  }else{
   for(let j=0;j<4;j++)leaf(b,stalk(.13+j*.124),a+j*2.4,.051,.011,.022,colour(0x72943f));
   const center=b.vertex(end.clone().addScaledVector(up,.006),colour(0xfcad37));
   for(let j=0;j<7;j++){
    const az=j*tau/7+a,t=radial(az,.005),s=radial(az+1.57,.0073),petal=end.clone().add(radial(az,.017,r(.003,.012)));
    const n=b.vertex(end.clone().add(t),colour(0xffdd59));
    b.vertex(petal.clone().sub(s),colour(0xfaf4ed));b.vertex(petal.clone().add(t),colour(0xfffbe9));
    b.vertex(petal.add(s),colour(0xf7eade));b.tri(n,n+1,n+2);b.tri(n,n+2,n+3);
    b.tri(center,n,j===6?center+1:n+4);
   }
  }
 }
 return b.geometry();
}

export function plantWoodland(root,{sites,bank,placements,groundAt,shelter,pathPoints,windTime}){
 const rnd=seed(55197),twigs=batch();
 const mat=woodlandMaterial('林下·草叶与花序',windTime);
 const leafMat=woodlandMaterial('映山红·细脉',windTime,true);
 const geo=[bushSpray(),azalea(),fern(),florets(true),florets(false)];
 const names=['杜鹃叶丛','映山红','溪蕨','细穗','野花'];
 const counts=[0,0,0,0,0],areas={};
 const group=(name)=>areas[name]??=geo.map(()=>[]);
 function plant(list,pos,dir,rot,k,tone){
  list.push({pos,dir:dir.normalize(),rot,scale:v(k,k,k),tone});
 }
 const white=colour(0xffffff);
 function thicket(x,z,w,index,west){
  const y=west?bank.height(x,z):groundAt(z,x);
  if(!Number.isFinite(y)||y<-.09)return;
  if(!west&&z>8&&pathClearance(x,z,pathPoints)<1.08+.84*w)return;
  const region=group(west?'松汀':z<8?'亭山':z<19?'月洞':'南园');
  const shade=colour([0xdbebc9,0xffefbd,0xcfebd5,0xfffbd6][index%4]);
  const bloom=colour([0xffc3d0,0xff526f,0xff8e9b,0xffe6ec,0xee7baf][index%5]);
  const amount=[.53,.15,.72,.24,.51,.035][index%6];
  const o=v(x,y-.042,z);
  const height=w*rnd(.49,.91);
  for(let i=0;i<10;i++){
   const a=i*2.4,d=Math.sqrt((.5+i)/10),h=height*(1-.56*d*d)*rnd(.82,1.16);
   const tip=o.clone().add(radial(a,w*d*.79,h));
   const arm=branch(twigs,[o,o.clone().add(radial(a,w*d*.35,h*.66)),tip],.014*w,.003,4,3,0x69492b);
   for(let j=0;j<10;j++){
    const t=.37+.069*j,p=arm(t),angle=j*2.4+i,dir=radial(angle,rnd(.2,1.32),rnd(.32,1.13));
    const k=(.64+.54*w)*rnd(.71,1.35);
    const rot=rnd(0,tau);
    plant(region[0],p,dir,rot,k,shade.clone().multiplyScalar(.45+.54*t));
    if(j<4||rnd()>amount)continue;
    const q=new T.Quaternion().setFromUnitVectors(up,dir).multiply(new T.Quaternion().setFromAxisAngle(up,rot));
    const node=v(.01,.178,.024).multiplyScalar(k).applyQuaternion(q).add(p);
    for(let l=0;l<3;l++){
     const u=dir.clone().add(radial(angle+2.09*l,.79,.07));
     plant(region[1],node,u,a+l,rnd(.59,1.07),bloom.clone().lerp(white,rnd(0,.28)));
    }
   }
  }
 }
 // Frame the windows and the steps without blocking the view through the gate.
 const beds=[...sites,[.75,19.83,.78],[-1.69,20.42,.81],[8.91,19.23,.72],[-3.25,16.64,.74],
 [3.06,27.79,.94],[4.23,1.98,.43],[3.25,3.84,.54],[-2.24,4.37,.47],[5.14,-1.57,.66],[5.63,1.27,.52],[4.62,2.95,.48],[1.88,4.71,.54],[5.31,-.16,.69],[-5.12,.24,.59],[-4.34,-2.71,.61],[-3.47,-3.22,.72],[-1.71,-4.25,.58],
 [1.14,-4.62,.75],[3.15,-3.84,.53],[4.33,-3.12,.55],[-4.23,2.6,.58],[-3.74,3.06,.52],
 [3.86,13.01,.43],[-1.47,14.48,.61],[-4.46,25.3,1.19],[.33,29.62,1.04],[9.44,25.7,.94]];
 beds.forEach(([x,z,w],i)=>thicket(x,z,w,i,false));
 const westBeds=[[-12.22,-10.43,.62],[-13.66,-9.3,.85],[-14.68,-10.41,1.25],[-15.68,-8.16,.91],[-17.64,-7.76,1.23],
 [-19.6,-8,1.48],[-14.88,-12.08,1.03],[-24,-3,1.21],[-21.5,4.8,1.13],[-22.63,10.5,.86],[-23.49,12.89,1.47],
 [-24.9,15.62,1.12],[-26.83,2.03,1.41],[-23.43,-5.15,1.18],[-28.41,5.18,1.18],[-21.86,.24,.94],[-21,8.8,.69]];
 westBeds.forEach(([x,z,w],i)=>thicket(x,z,w,i+3,true));
 put(root,twigs.geometry(),paint('杜鹃·细枝',{roughness:1}),'林下·分枝');
 for(const list of [placements,bank.placements])for(const item of list){
  const {x,y,z,west,island,wear,height,edge}=item;
  if(edge<.17||wear>.38||height<.13||(!west&&shelter(x,z,2)>y+.015))continue;
  const area=group(west?'松汀':island?'亭山':z<19?'月洞':'南园');
  const o=v(x,y-.007,z),patch=noise(.95*x,.95*z),cluster=noise(x*1.64+17,z*1.64);
  if(cluster>.66&&height>.28&&rnd()<.057&&(west||island||pathClearance(x,z,pathPoints)>1.5)){
   const size=rnd(.52,.95)*(island?.65:1);
   for(let j=0;j<6;j++){
    const a=j*2.4+item.angle;
    plant(area[2],o,radial(a,.19,1),a,size*rnd(.56,1.07),colour(j%2?0xa3c478:0xe6e5bf));
   }
  }else if(patch>.54&&rnd()<.1&&height>.22){
   plant(area[3],o,up.clone(),item.angle,rnd(.51,.89)*Math.min(1.53,height+.46),colour(0xffe4a4));
  }else if((patch<.28||cluster>.8)&&rnd()<.26&&height>.15){
   const tone=cluster>.8?0xffefd7:patch<.21?0xe2c3ff:0xffd0d6;
   plant(area[4],o,radial(item.angle,.21,1),item.angle,rnd(.42,1.03)*Math.min(1,height+.59),colour(tone));
  }
 }
 for(const [zone,bins] of Object.entries(areas))bins.forEach((list,i)=>{
  counts[i]+=list.length;
  const m=instances(root,geo[i],i===0?leafMat:mat,zone+'·'+names[i],list,i<3);
  if(m){m.boundingBox.expandByScalar(.029);m.boundingSphere.radius+=.029;}
 });
 return Object.fromEntries(names.map((n,i)=>[n,counts[i]]));
}
