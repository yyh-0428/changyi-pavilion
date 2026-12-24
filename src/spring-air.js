// Small suspended details stay in world space. The particle origins are
// sampled from individual blossoms so they follow the actual crown outline.
import * as T from 'three';
import {RENDER_LAYERS} from './render-pipeline.js';
import {seed,v,tau} from './garden-forms.js';
import {WATER_LEVEL} from './water-optics.js';
import {CUP_SCALE} from './tea-craft.js';
import {fallenPetal} from './tea-surfaces.js';

function makeDrift(tree,r){
 const matrix=new T.Matrix4(),point=new T.Vector3();
 const nodes=[];
 for(let i=0;i<tree.count;i+=5){
  tree.getMatrixAt(i,matrix);
  point.setFromMatrixPosition(matrix);
  if(point.x>5.9&&point.y>1.8&&point.z<1.8)nodes.push(point.clone());
 }
 const items=Array.from({length:92},()=>({
  source:nodes[Math.floor(r(0,nodes.length))],phase:r(),angle:r(0,tau),speed:r(.74,1.09),scale:r(.91,1.54)
 }));
 const g=fallenPetal(7),mat=new T.MeshStandardMaterial({name:'透光花瓣',vertexColors:true,side:T.DoubleSide,
   color:0xffc1c9,roughness:.88,emissive:0x7f263e,emissiveIntensity:.15});
 const mesh=new T.InstancedMesh(g,mat,items.length);
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 mesh.name='东汀·随风飞花';mesh.frustumCulled=false;
 const body=new T.Object3D();
 return {mesh,step(time){
  for(const [i,p] of items.entries()){
   const t=(p.phase+time*p.speed/(p.source.y+.35))%1;
   const h=p.source.y-WATER_LEVEL,fall=t*h,phase=p.angle+fall*5.3;
   body.position.copy(p.source);
   body.position.y-=fall+.033*Math.sin(phase)*Math.sin(Math.PI*t);
   body.position.x+=fall*.47+.15*(Math.sin(phase)-Math.sin(p.angle));
   body.position.z+=fall*.32+.26*(Math.cos(phase*.7)-Math.cos(p.angle*.7));
   body.rotation.set(.6*Math.cos(phase),phase,.88*Math.sin(phase*.72));
   body.scale.setScalar(p.scale*T.MathUtils.smoothstep(1-t,0,.09));
   body.updateMatrix();mesh.setMatrixAt(i,body.matrix);
  }
  mesh.instanceMatrix.needsUpdate=true;
 }};
}
// Thermal plumes. The crossed, translucent sheets taper at the liquid
// surface and disperse with height. Distant views cull the entire system.
function steam(time){
 const material=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.NormalBlending,
  uniforms:{clock:time},
  vertexShader:`
   uniform float clock;
   varying vec2 st;
   varying float phase;
   void main(){
     st=uv;float h=uv.y;
     float age=clock*.67-2.1*h+2.8*position.z;
     phase=age;
     vec3 p=position;
     p.x+=h*(.026*sin(2.7*age)+.018*cos(5.1*age)+.022);
     p.z+=h*.022*sin(age*3.8);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 st;
   varying float phase;
   void main(){
     float h=st.y,q=(st.x-.5)*2.;
     float z=q+.24*sin(phase*3.+h*4.);
     float density=exp(-12.*z*z)*(.6+.37*sin(5.*phase-5.*q));
     density+=.37*exp(-46.*pow(abs(q-.31*sin(phase*4.)),2.));
     float mask=smoothstep(.0,.13,h)*(1.-smoothstep(.16,1.,h));
     gl_FragColor=vec4(.95,.80,.63,.124*density*mask);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`
 });
 material.forceSinglePass=true;
 const g=new T.BufferGeometry(),p=[],uv=[],ids=[];
 for(const z of [-1.02,-.39])for(const axis of [0,1]){
  for(let j=0;j<=25;j++){
   const f=j/25,base=p.length/3;
   for(const side of [-1,1]){
    const d=side*(.034+.05*f);
    p.push(-.65+(axis?d:0),1.435+CUP_SCALE*.085+.002+f*.198,z+(axis?0:d));
    uv.push(side*.5+.5,f);
   }
   if(j)ids.push(base-2,base-1,base,base,base-1,base+1);
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ids);
 const mesh=new T.Mesh(g,material);mesh.name='茶案·热气';mesh.renderOrder=3;
 return mesh;
}
// Bioluminescence is confined to the sedge beds. Each one has its own
// low flight path and pulse, no synchronized blinking.
function glowworms(time,r){
 const p=[],data=[];
 for(let i=0;i<89;i++){
  const t=r(-.25,1.8),d=r(5.7,8.5);
  if(i<61)p.push(Math.cos(t)*d,r(.25,1.06),Math.sin(t)*d*.89);
  else p.push(r(1.44,7.32),r(.29,1.09),r(10.1,12.5));
  data.push(r(0,tau),r(.54,1.5),r(.56,1.13));
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('pulse',new T.Float32BufferAttribute(data,3));
 const scale={value:1000};
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{clock:time,scale},
  vertexShader:`
   uniform float clock,scale;attribute vec3 pulse;varying float flicker;
   void main(){
    float a=pulse.x+clock*pulse.y;
    vec3 p=position+.18*vec3(sin(a*.71)+.4*cos(a*1.52),sin(a*1.57),cos(a*.89));
    vec4 q=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*q;
    gl_PointSize=clamp(scale*.195*pulse.z/max(1.,-q.z),1.8,32.);
    flicker=pow(.5+.5*cos(1.91*a),3.)*smoothstep(1.,4.,-q.z);
   }`,
  fragmentShader:`
   varying float flicker;
   void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float s=dot(q,q);
    float a=3.2*exp(-112.*s)+.29*exp(-7.*s);
    gl_FragColor=vec4(1.,.77,.185,clamp(flicker*a,0.,1.));
   }`
 });
 const points=new T.Points(g,m);points.name='荷岸·流萤';points.frustumCulled=false;
 return {points,scale};
}
export function addSpringAir(scene,model){
 const rng=seed(290307),time={value:0};
 const drift=makeDrift(model.root.getObjectByName('东汀·花簇'),rng);
 const vapor=steam(time),flies=glowworms(time,rng);
 const elements=[drift.mesh,vapor,flies.points];
 for(const m of elements){m.layers.set(RENDER_LAYERS.aboveWater);scene.add(m);}
 const tray=v(-.65,1.56,-.7);
 return {update(t,night,camera,height){
   time.value=t;
   vapor.visible=camera.position.distanceToSquared(tray)<29;
   flies.points.visible=night;flies.scale.value=height;
   drift.step(t);
 },dispose(){for(const m of elements){m.removeFromParent();m.geometry.dispose();m.material.dispose();m.dispose?.();}}};
}
