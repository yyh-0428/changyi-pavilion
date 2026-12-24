// One waterside willow, sweeps of sweet flag and stands of Japanese iris.
// Every flower is built around a stalk and every leaf grows from a joint.
import * as T from 'three';
import {v,batch,branch,put,paint,radial,up,seed,colour,tau} from './garden-forms.js';
const tones=[0x497636,0x72954a,0x96b65e,0x547b40,0x397044];
// Leaves are swept along a curved midrib. The side vector turns towards
// the sun. Rib coordinates give longitudinal veins at close distances.
function sword(b,root,tip,side,sag,width,tint,az){
 const h=root.distanceTo(tip);
 const axis=tip.clone().sub(root).normalize();
 const lateral=side.clone().normalize();
 const cross=v().crossVectors(axis,lateral).normalize();
 const cols=5,steps=10;
 for(let j=0;j<=steps;j++){
  const t=j/steps;
  const bend=4*t*(1-t);
  const p=root.clone().lerp(tip,t).addScaledVector(sag,bend);
  const w=width*(.57+.55*Math.sin(2.78*t))*(1-.97*t**3);
  const spin=t*(.46+.52*Math.sin(az));
  const dir=lateral.clone().multiplyScalar(Math.cos(spin)).addScaledVector(cross,Math.sin(spin));
  const ridge=cross.clone().multiplyScalar(Math.cos(spin)).addScaledVector(lateral,-Math.sin(spin));
  for(let k=0;k<cols;k++){
   const u=k*.5-1;
   const off=w*(.29*Math.exp(-8*u*u)+.045*Math.sin(11*t+az)*u);
   const o=p.clone().addScaledVector(dir,w*u).addScaledVector(ridge,off);
   const col=tint.clone().multiplyScalar((.28+.76*t**.59)*(k===2?1.21:k===1?.77:.93));
   if(j>7)col.lerp(colour(0xaa833f),.19*(j-7)*(.5+.5*Math.cos(az*14.)));
   const at=b.vertex(o,col,u,t*h);
   if(j&&k)b.quad(at-1-cols,at-cols,at,at-1);
  }
 }
}
function blade(b,origin,tip,side,sag,width,tint){
 const o=b.vertex(origin,tint.clone().multiplyScalar(.33));
 let last;
 for(let j=1;j<=4;j++){
  const t=j*.20,p=origin.clone().lerp(tip,t).addScaledVector(sag,4*t*(1-t));
  const spread=width*Math.sin(Math.PI*t)**.67*(1.26-.48*t);
  const h=tint.clone().multiplyScalar(.46+.58*t);
  const l=b.vertex(p.clone().addScaledVector(side,-spread),h);
  b.vertex(p.clone().addScaledVector(up,width*.32),h.clone().multiplyScalar(1.34));
  b.vertex(p.clone().addScaledVector(side,spread),h.clone().multiplyScalar(.82));
  if(!last){b.tri(o,l,l+1);b.tri(o,l+1,l+2);}
  else{b.quad(last,l,l+1,last+1);b.quad(last+1,l+1,l+2,last+2);}
  last=l;
 }
 const point=b.vertex(tip,tint);
 b.tri(last,point,last+1);b.tri(last+1,point,last+2);
}
function iris(b,p,r){
 const h=r(.34,.64),a=r(0,tau),end=p.clone().add(radial(a,r(.05,.18),h));
 const stalk=branch(b,[p,p.clone().lerp(end,.54),end],.008,.005,4,4,0x92aa50);
 for(let j=0;j<3;j++){
  const o=stalk(.34+.20*j),dir=radial(a+Math.PI*j,.08,.18);
  blade(b,o,o.clone().add(dir),radial(a+1.57,1),v(.011,.025,0),.016,colour(0xa3ae57));
 }
 const hue=colour([0x7256bd,0x7460a9,0x9886db,0xd8cbee,0x5657a8][Math.floor(r(0,5))]);
 const phase=1.7*a;
 for(let j=0;j<6;j++){
  const fall=j%2===0,ang=a+j*tau/6+.055*Math.sin(j+phase),cols=13;
  const out=radial(ang,1),side=radial(ang+1.571,1);
  const scale=.89+.13*Math.sin(3*phase+j*5);
  for(let k=0;k<=15;k++){
   const t=k/15,s=Math.sin(t*Math.PI);
   const w=(.0016+(fall?.033:.025)*s**.59)*(.51+1.19*t)*scale;
   const axis=end.clone().addScaledVector(out,scale*(fall?.104*t+.014*s-.018*t**4:.043*Math.sin(3.07*t)))
     .addScaledVector(up,scale*(fall?.041*s-.055*t*t:.10*t)).addScaledVector(side,.009*t*t*Math.sin(phase+j));
   for(let c=0;c<cols;c++){
    const u=(c-6)/6,e=Math.abs(u),vein=.5+.5*Math.cos(u*19+4*t+j*.4);
    const ruffle=.010*s**.6*e**1.7*Math.sin(21*t-4*u+phase+j)+.0024*s*Math.cos(11*u+4*t+j);
    const p=axis.clone().addScaledVector(side,u*w+ruffle*.54)
      .addScaledVector(up,.008*s*(1.-u*u)+ruffle).addScaledVector(out,.008*s*u*u+.004*e*ruffle);
    const light=hue.clone().lerp(colour(0xf3e8fd),.045+.33*e**4+(fall?0:.18));
    light.multiplyScalar(.66+.31*vein+.16*t);
    if(fall){
     light.lerp(colour(0xfff8ed),Math.exp(-u*u*6-((t-.44)**2)*11));
     light.lerp(colour(0xffbe26),Math.exp(-u*u*48-((t-.48)**2)*21));
    }
    const at=b.vertex(p,light,u,2+t);
    if(c&&k)b.quad(at-cols-1,at-cols,at,at-1);
   }
  }
 }
 for(let j=0;j<3;j++){
  const dir=radial(a+tau*j/3,.018,.043);
  branch(b,[end,end.clone().add(dir)],.0034,.0021,2,4,0xffc465);
 }
}
function leafMaterial(name,flex){
 const m=paint(name,{side:T.DoubleSide,roughness:.96});
 m.onBeforeCompile=s=>{
  s.uniforms.windTime=flex;
  s.vertexShader='varying vec2 ribCoords; uniform float windTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    ribCoords=uv;
    float bend=.65*sin(windTime*.84+position.x*1.26+position.z*.71)+.35*sin(position.y*3.4+windTime*1.73);
    transformed.xz+=vec2(.048,.022)*bend*smoothstep(1.5,3.,position.y)*(1.-smoothstep(4.1,6.6,position.y));`);
  s.fragmentShader='varying vec2 ribCoords;\n'+s.fragmentShader
    .replace('#include <color_fragment>',`#include <color_fragment>
      float petal=step(1.9,ribCoords.y);
      float u=ribCoords.x,h=ribCoords.y-2.;
      float thread=(u*(7.+3.4*h)+.28*sin(6.*h+8.*u)+.18*cos(4.*h-20.*u))*6.283;
      float resolving=1.-smoothstep(.86,3.3,fwidth(thread));
      float silk=pow(.5+.5*cos(thread),4.)*resolving;
      float marking=smoothstep(.12,.31,abs(u))*(1.-smoothstep(.34,.77,h));
      diffuseColor.rgb*=1.-petal*silk*(.12+.46*marking);
      float strand=ribCoords.x*33.+.73*sin(ribCoords.y*37.)+.18*sin(ribCoords.x*53.);
      float vein=sin(strand)*.116+.051*sin(strand*2.61);
      float resolveVein=1.-smoothstep(.65,2.76,fwidth(strand));
      float greenLeaf=step(diffuseColor.r*1.22,diffuseColor.g);
      diffuseColor.rgb*=1.+resolveVein*vein*(.61+.39*greenLeaf);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.96,.94,.88),greenLeaf);`)
    .replace('#include <opaque_fragment>',`
   #if NUM_DIR_LIGHTS > 0
     float back=clamp(dot(normalize(vViewPosition),-directionalLights[0].direction),0.,1.);
     float through=.5+.5*abs(dot(normal,directionalLights[0].direction));
     outgoingLight+=diffuseColor.rgb*directionalLights[0].color*through*(.014+.057*pow(back,6.));
   #endif
   #include <opaque_fragment>`);
 };
 m.customProgramCacheKey=()=> 'willow-transmission-55';
 return m;
}
export function plantWaterfront(group,{mats,shoreEdge,groundAt}){
 const r=seed(113768),branches=batch(),sprays=batch(),fringe=batch(),time={value:0};
 const start=v(7.32,groundAt(14.25,7.32)-.19,14.25);
 const order=branch(branches,[start,v(7.18,.89,14.34),v(7.51,2.25,14.16),v(7.46,3.42,14.53),v(7.94,4.6,14.64),v(7.78,6.29,14.35)],.215,.073,29,13,0xa79274,1.3,.138);
 for(let i=0;i<8;i++){
  const angle=i*2.4;
  branch(branches,[order(.115),start.clone().add(radial(angle,.21,.35)),start.clone().add(radial(angle,.56,.091))],.092,.022,5,6,0x887953,i);
 }
 const paths=[
  [[7.62,3.47,14.39],[8.45,4.96,14.48],[9.53,5.36,14.28],[10.46,5.99,14.29],[11.53,6.11,14.44]],
  [[7.95,4.19,14.28],[8.47,5.77,14.11],[9.09,6.37,13.57],[10.18,6.67,13.32]],
  [[7.37,3.71,14.39],[6.85,4.63,14.03],[5.38,4.83,13.68],[4.33,5.41,13.92]],
  [[7.55,4.87,14.22],[7.18,5.43,13.94],[6.1,6.52,14.4],[5.61,6.8,14.24]],
  [[7.85,5.51,14.45],[8.89,6.26,15.56],[10.47,6.29,15.95]],
  [[7.42,3.97,14.56],[6.79,5.31,15.32],[5.32,5.61,15.34]],
  [[7.56,4.68,14.46],[8.21,4.52,15.32],[9.72,4.88,15.9]],
  [[7.94,5.52,14.32],[7.03,6.62,14.25],[7.16,7.18,13.21]]
 ];
 let leafCount=0;
 for(const [i,path] of paths.entries()){
  const main=branch(branches,[order([.49,.59,.53,.76,.82,.55,.66,.87][i]),...path.map(a=>v(...a))],.119,.009,18,8,0xb19d7e,i);
  for(let j=0;j<12;j++){
   const a=j*2.4+i,foot=main(.15+j*.075);
   const end=foot.clone().add(radial(a,r(.35,.94),r(.12,.67)));
   const tip=branch(branches,[foot,foot.clone().lerp(end,.63).addScaledVector(up,.12),end],.026,.0048,6,4,0x918454,a);
   for(let k=0;k<3;k++){
    const o=tip(.48+.255*k),dir=a+k*1.83;
    const safe=o.x>8.5&&o.z<14.9;
    const len=Math.max(.31,Math.min(r(.79,2.88),o.y-(safe?r(4.55,5.72):r(2.1,4.05))));
    const tail=o.clone().add(radial(dir,r(.19,.55),-len));
    const sprig=branch(sprays,[o,o.clone().add(radial(dir,.24,-.12*len)),tail.clone().add(v(-.092,.49*len,.04)),tail],.0056,.0017,8,3,0x897436,a);
    const count=Math.floor(len/.075)+3;
    for(let m=1;m<=count;m++){
     const t=m/count,start=sprig(t),az=dir+2.4*m+r(-.25,.25);
     const size=r(.119,.234)*(.64+.41*Math.sin(t*2.66));
     const point=start.clone().add(radial(az,size*r(.24,.87),-size*r(.51,.97)));
     const tint=colour(tones[(m+i)%tones.length],r(.48,1.12));
     blade(sprays,start,point,radial(az+1.57,1,r(-.32,.32)),radial(az,.015,.025),.012,tint);
     leafCount++;
    }
   }
  }
 }
 // Keep a clear sight line through the opening opposite the moon gate.

 const wood=mats.bark.clone();wood.vertexColors=true;wood.color.setHex(0xb5a28c);wood.name='岸柳·老皮';
 function trimCrown(b,uv){
  const g=b.geometry(uv),q=g.attributes.position;
  for(let i=0;i<q.count;i++){
   const x=q.getX(i),y=q.getY(i),overhang=Math.max(0.,x-7.12);
   q.setXYZ(i,x-.39*overhang-.52,y-.52*overhang*T.MathUtils.smoothstep(y,1.7,4.75),q.getZ(i)+.24*overhang);
  }
  g.computeBoundingBox();g.computeBoundingSphere();g.computeVertexNormals();return g;
 }
 put(group,trimCrown(branches,true),wood,'桥畔·垂柳主干');
 const leaves=put(group,trimCrown(sprays,false),leafMaterial('垂柳·春梢',time),'桥畔·新柳',false);
 leaves.userData.renderMotionMargin={x:.06,y:.01,z:.03};
 let blossoms=0;
 function tuft(p,f){
  const angle=r(0,tau);
  for(let j=0;j<13;j++){
   const az=angle+2.4*j,size=r(.19,.53);
   const tip=p.clone().add(radial(az,size*r(.31,.96),size*r(.22,1.05)));
   sword(fringe,p,tip,radial(az+1.57,1),radial(az,.022,size*.33),r(.0034,.0116),colour(tones[j%5],r(.5,.93)),az);
  }
  if(f){iris(fringe,p,r);blossoms++}
 }
 for(let i=0;i<158;i++){
  const a=4.705+r(-.09,.8),base=shoreEdge(a,r(.884,1.018));
  if(Math.abs(base.x)<1.97||base.x>10.3)continue;
  base.y=groundAt(base.z,base.x)-.035;
  tuft(base,r()<.32);
 }
 for(let i=0;i<103;i++){
  const a=r(-.33,1.38),w=r(5.33,6.52);
  tuft(v(Math.cos(a)*w,-.083,Math.sin(a)*w*.88),r()<.145);
 }
 put(group,fringe.geometry(true),leafMaterial('溪畔·菖蒲与鸢尾',time),'水际·花汀',true);
 return {counts:{leafCount,blossoms},update(t){time.value=t;}};
}
