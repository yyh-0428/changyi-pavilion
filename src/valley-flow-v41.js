import {SUN_GLSL} from './scenic-composition.js';
// World-fixed terrain-following moisture transport. The solved scalar is the
// near-ground droplet loading, not a claimed Navier-Stokes weather simulation.
// Semi-Lagrangian advection uses a steady terrain-deflected velocity field;
// condensation replenishes cool depressions and evaporation clears the edges.
import {surfaceAt} from './distant-landscape.js';
import {MIST_CELLS} from './valley-mist-v40.js';
export const FLOW_SIZE=160, FLOW_EXTENT=280, FLOW_STEP=.8, HEIGHT_MIN=-8, HEIGHT_RANGE=80, MAX_EXTINCTION=.023;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=v=>{v=clamp(v);return v*v*(3-2*v);};
const spacing=2*FLOW_EXTENT/FLOW_SIZE;
export function bilinear(a,x,z){
 const u=clamp((x+FLOW_EXTENT)/spacing-.5,0,FLOW_SIZE-1),v=clamp((z+FLOW_EXTENT)/spacing-.5,0,FLOW_SIZE-1),i=Math.floor(u),j=Math.floor(v),i1=Math.min(i+1,FLOW_SIZE-1),j1=Math.min(j+1,FLOW_SIZE-1),fx=u-i,fz=v-j;
 return (a[j*FLOW_SIZE+i]*(1-fx)+a[j*FLOW_SIZE+i1]*fx)*(1-fz)+(a[j1*FLOW_SIZE+i]*(1-fx)+a[j1*FLOW_SIZE+i1]*fx)*fz;
}
export function createValleyFlow(terrain){
 const n=FLOW_SIZE**2,ground=new Float32Array(n),top=new Float32Array(n),potential=new Float32Array(n),vx=new Float32Array(n),vz=new Float32Array(n),wx=new Float32Array(n),wz=new Float32Array(n);
 let current=new Float32Array(n),previous=new Float32Array(n),scratch=new Float32Array(n),simulationTime=0;
 const bytes=new Uint8Array(n*4);
 for(let j=0;j<FLOW_SIZE;j++)for(let i=0;i<FLOW_SIZE;i++){
  const k=j*FLOW_SIZE+i,x=(i+.5)*spacing-FLOW_EXTENT,z=(j+.5)*spacing-FLOW_EXTENT,r=Math.hypot(x,z);wx[k]=x;wz[k]=z;
  const hit=surfaceAt(terrain,x,z);ground[k]=hit?.y??-8;
  if(r<102||r>273||!hit){top[k]=ground[k];continue;}
  // Irregular footprints, not radially symmetric visible ellipsoids. The
  // reference valley centers supply moisture, the actual terrain sets depth.
  let weight=0,ceiling=0;
  const warpX=x+4.8*Math.sin(z*.073+x*.024)+2.1*Math.sin(x*.181-z*.097),warpZ=z+4.0*Math.sin(x*.057-z*.031)+1.9*Math.cos(z*.17+x*.103);
  for(const c of MIST_CELLS){const dx=warpX-c.x,dz=warpZ-c.z,u=(c.cos*dx+c.sin*dz)/(c.rx*1.16),v=(-c.sin*dx+c.cos*dz)/(c.rz*1.12);const q=1-u*u-v*v;if(q<=0)continue;
   const w=smooth(q/.58)*c.sigma/.047;weight+=w;ceiling+=w*(c.y+c.ry+1.0);}
  // The ceiling follows the surveyed pocket altitude, not the camera or each
  // little surface bump. The warp gives connected tongues along the ravines.
  const cap=weight>0?ceiling/weight:ground[k];top[k]=Math.max(ground[k],Math.min(34,cap+1.0*Math.sin(x*.08+z*.065)));
  const depth=top[k]-ground[k],grain=.70+.16*Math.sin(x*.117+z*.064)+.10*Math.sin(x*.235-z*.19)+.09*Math.cos(z*.31+x*.043);
  potential[k]=clamp(weight*.92)*smooth(depth/3.5)*smooth((r-102)/9)*smooth((273-r)/9)*smooth((ground[k]+.12)/1.2)*clamp(grain,.30,1.0);
  current[k]=potential[k]*(.7+.3*Math.sin(x*.051-z*.094)**2);
 }
 for(let j=0;j<FLOW_SIZE;j++)for(let i=0;i<FLOW_SIZE;i++){
  const k=j*FLOW_SIZE+i,x=wx[k],z=wz[k];
  const gx=(ground[j*FLOW_SIZE+Math.min(i+1,FLOW_SIZE-1)]-ground[j*FLOW_SIZE+Math.max(i-1,0)])/(2*spacing),gz=(ground[Math.min(j+1,FLOW_SIZE-1)*FLOW_SIZE+i]-ground[Math.max(j-1,0)*FLOW_SIZE+i])/(2*spacing);
  const bx=.74+.28*Math.sin(z*.037),bz=.34-.24*Math.cos(x*.041),d=(bx*gx+bz*gz)/(.2+gx*gx+gz*gz);
  vx[k]=clamp(bx-d*gx-.32*gx+.22*Math.sin(x*.081+z*.061),-1.55,1.55);
  vz[k]=clamp(bz-d*gz-.32*gz-.22*Math.cos(x*.081+z*.061),-1.55,1.55);
 }
 function advance(dt=FLOW_STEP){
  for(let k=0;k<n;k++){
   const x=wx[k],z=wz[k],gust=1+.16*Math.sin(simulationTime*.21+x*.016+z*.013);
   const mx=x-.5*dt*vx[k]*gust,mz=z-.5*dt*vz[k]*gust,u=bilinear(vx,mx,mz)*gust,v=bilinear(vz,mx,mz)*gust,transport=bilinear(current,x-dt*u,z-dt*v),p=potential[k];
   // Reaction is a bounded exponential relaxation, with faster evaporation
   // beyond the cold/moist valley support. This is an open moisture system.
   const rate=p>.01?.035:.22,relax=1-Math.exp(-dt*rate);
   scratch[k]=top[k]-ground[k]>.4?clamp(transport*(1-relax)+p*relax):0;
  }
  [previous,current,scratch]=[current,scratch,previous];simulationTime+=dt;
 }
 function pack(){for(let i=0;i<n;i++){bytes[4*i]=Math.round(clamp((ground[i]-HEIGHT_MIN)/HEIGHT_RANGE)*255);bytes[4*i+1]=Math.round(clamp((top[i]-HEIGHT_MIN)/HEIGHT_RANGE)*255);bytes[4*i+2]=Math.round(clamp(previous[i])*255);bytes[4*i+3]=Math.round(clamp(current[i])*255);}}
 for(let i=0;i<9;i++)advance();pack();
 let step=0,blend=0;
 function update(time){time=Math.max(0,time);const target=Math.floor(time/FLOW_STEP);let changed=false;while(step<target){advance();step++;changed=true;}blend=clamp(time/FLOW_STEP-step);if(changed)pack();return {changed,blend};}
 return {bytes,ground,top,potential,vx,vz,update,advance,pack,get current(){return current;},get previous(){return previous;},get blend(){return blend;}};
}
// Uniform objects are shared by the actual landscape and both sky materials.
// Main and reflection cameras see exactly the same evolving field snapshot.
export const flowUniforms={uValleyField:{value:null},uValleyBlend:{value:0}};
export function createFlowTexture(THREE,terrain){
 const flow=createValleyFlow(terrain),texture=new THREE.DataTexture(flow.bytes,FLOW_SIZE,FLOW_SIZE,THREE.RGBAFormat,THREE.UnsignedByteType);
 texture.name='Valley moisture / terrain / temporal states';texture.colorSpace=THREE.NoColorSpace;texture.minFilter=texture.magFilter=THREE.LinearFilter;texture.generateMipmaps=false;texture.needsUpdate=true;
 flowUniforms.uValleyField.value=texture;flowUniforms.uValleyBlend.value=0;
 return {update(time=0){const s=flow.update(time);flowUniforms.uValleyBlend.value=s.blend;if(s.changed)texture.needsUpdate=true;return s.changed;},dispose(){texture.dispose();if(flowUniforms.uValleyField.value===texture)flowUniforms.uValleyField.value=null;}};
}
// Conservative support circles include coordinate warp and bilinear filtering.
const spanCalls=MIST_CELLS.map(c=>`flowSpan(eye.xz,dir.xz,a,lo,hi,vec2(${c.x.toFixed(2)},${c.z.toFixed(2)}),${(Math.max(c.rx,c.rz)*1.16+16).toFixed(3)},covered);`).join("\n");
export const valleyFlowGLSL=/* glsl */`
uniform sampler2D uValleyField;
uniform float uValleyBlend;
float flowDensity(vec3 p){
 if(p.y<.12||p.y>35.||length(p.xz)<102.||length(p.xz)>273.)return 0.;
 vec4 data=texture2D(uValleyField,p.xz/560.+.5);
 float floorY=data.r*80.-8.,topY=data.g*80.-8.,height=topY-floorY;
 float humidity=mix(data.b,data.a,uValleyBlend);
 float bottom=smoothstep(.05,.95,p.y-floorY),upper=1.-smoothstep(max(floorY+.8,topY-max(1.4,height*.39)),max(floorY+1.,topY),p.y);
 float radial=length(p.xz);return ${MAX_EXTINCTION.toFixed(3)}*humidity*bottom*upper*smoothstep(.4,2.,height)*smoothstep(102.,110.,radial)*(1.-smoothstep(265.,273.,radial));
}
void flowSpan(vec2 eye,vec2 dir,float a,float lo,float hi,vec2 center,float radius,inout vec2 covered){
 vec2 p=center-eye;float b=dot(p,dir),disc=b*b-a*(dot(p,p)-radius*radius);if(disc<=0.)return;float r=sqrt(disc),start=max(lo,(b-r)/a),end=min(hi,(b+r)/a);if(end>start){covered.x=min(covered.x,start);covered.y=max(covered.y,end);}
}
float flowOpticalDepth(vec3 eye,vec3 dir,float limit,float night){
 // Clip against the outer cylinder and the thin vertical weather layer.
 float a=dot(dir.xz,dir.xz);if(a<1e-7)return 0.;
 float b=dot(eye.xz,dir.xz),c=dot(eye.xz,eye.xz)-273.*273.,disc=b*b-a*c;if(disc<=0.)return 0.;
 float lo=max(0.,(-b-sqrt(disc))/a),hi=min(limit,(-b+sqrt(disc))/a);
 if(dot(eye.xz,eye.xz)<102.*102.){float d=b*b-a*(dot(eye.xz,eye.xz)-102.*102.);lo=max(lo,(-b+sqrt(max(0.,d)))/a);}
 if(abs(dir.y)<1e-6){if(eye.y<.12||eye.y>35.)return 0.;}else{vec2 v=(vec2(.12,35.)-eye.y)/dir.y;lo=max(lo,min(v.x,v.y));hi=min(hi,max(v.x,v.y));}
 if(hi<=lo)return 0.;
 vec2 covered=vec2(hi,lo);
 ${spanCalls}
 lo=covered.x;hi=covered.y;if(hi<=lo)return 0.;
 int count=int(clamp(ceil((hi-lo)/3.5),1.,64.));float ds=(hi-lo)/float(count),tau=0.;
 for(int i=0;i<64;i++){if(i>=count||tau>5.)break;tau+=flowDensity(eye+dir*(lo+(float(i)+.5)*ds))*ds;}
 return tau*mix(1.,1.08,night);
}
vec3 valleyMist(vec3 surface,vec3 eye,vec3 dir,float limit,float night){
 float tau=flowOpticalDepth(eye,dir,limit,night);vec3 l=mix(${SUN_GLSL},vec3(-.445,.199,-.873),night);
 float phase=pow(max(0.,dot(dir,l)),4.);vec3 source=mix(vec3(.36,.342,.322),vec3(.023,.039,.055),night)+mix(vec3(.166,.061,.006),vec3(.008,.014,.020),night)*phase;
 return mix(source,surface,exp(-tau));
}`;
export function mistNightSky(fragment){const anchor='gl_FragColor=vec4(atmosphere.rgb+celestial*atmosphere.a,1.0);';if(!fragment.includes(anchor))throw Error('Night sky composite changed');return valleyFlowGLSL+fragment.replace(anchor,'gl_FragColor=vec4(valleyMist(atmosphere.rgb+celestial*atmosphere.a,cameraPosition,d,1200.,1.),1.0);');}
export const mistDaySkyFragment=valleyFlowGLSL+/* glsl */`
 varying vec3 skyRay;uniform samplerCube skyProbe;
 void main(){
   vec3 d=normalize(skyRay);
   vec4 probe=textureCube(skyProbe,weatherRay(d));
   // Angular coverage, in linear HDR before exposure. The mirror pass also
   // uses this direction and the same transmissivity through the clouds.
   float arc=length(d-${SUN_GLSL});
   float aa=max(.0001,.55*fwidth(arc));
   float disk=1.-smoothstep(.0105-aa,.0105+aa,arc);
   vec3 corona=vec3(1.,.44,.099)*(.85*exp(-arc*16.)+3.5*exp(-arc*65.));
   vec3 sun=vec3(32.,18.,8.)*disk+corona;
   float streaks=sin(d.x*18.+d.y*31.)*.009+sin(d.z*37.+d.x*12.)*.006;
   float high=smoothstep(.12,.395,d.y+streaks);
   probe.rgb*=mix(vec3(.95,.85,.8),vec3(.72,.86,1.09),high);
   probe.rgb+=vec3(.33,.099,.025)*(1.-smoothstep(.07,.235,d.y))*exp(-arc*2.3);
   gl_FragColor=vec4(valleyMist(probe.rgb+sun*probe.a,cameraPosition,d,1200.,0.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`;
