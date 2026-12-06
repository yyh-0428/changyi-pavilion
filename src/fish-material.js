import * as THREE from 'three';
import {fishNormalGLSL} from './fish-normal-v37.js';

export const fishVertexPrelude=/* glsl */`
attribute float fishPart;
attribute vec4 fishMotion;
attribute vec4 fishAppearance;
varying vec3 vFishLocal;
varying vec3 vFishWorld;
varying vec3 vFishWorldNormal;
varying vec2 vFishUv;
varying float vFishPart;
varying vec4 vFishAppearance;
vec3 deformFish(vec3 p) {
  float t=clamp((.43-(p.x-.132))/1.04,0.,1.);
  float amplitude=.013+clamp(fishMotion.y/.48,0.,1.)*.027;
  float lateral=sin(fishMotion.x-t*5.4)*(t*t*.78+.02)*amplitude+fishMotion.z*t*t*.029;
  if(fishPart>=2. && fishPart<=5.) {
    float side=mod(fishPart,2.)<.5?-1.:1.;float spread=max(0.,abs(p.z)-.064)*uv.y;
    p.y+=sin(fishMotion.x*.56+side*.8)*spread*.17;
    lateral+=side*sin(fishMotion.x*.56)*spread*.055;
  }
  if(fishPart==1.)p.y+=sin(fishMotion.x-t*5.4+.6)*abs(p.y)*.035*uv.y;
  p.z+=lateral;return p;
}
`;

const fragmentPrelude=/* glsl */`
uniform float uFishTime;
uniform float uFishNight;
varying vec3 vFishLocal;
varying vec3 vFishWorld;
varying vec3 vFishWorldNormal;
varying vec2 vFishUv;
varying float vFishPart;
varying vec4 vFishAppearance;
float fishHash(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float fishNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fishHash(i),fishHash(i+vec2(1.,0.)),f.x),mix(fishHash(i+vec2(0.,1.)),fishHash(i+vec2(1.,1.)),f.x),f.y);}
// Cycloid scales overlap tailwards. The head and gill cover are scaleless.
float fishScaleRidge(vec2 uv){
  vec2 grid=uv*vec2(44.,20.);float row=floor(grid.y);
  vec2 q=vec2(fract(grid.x+mod(row,2.)*.5)-.5,fract(grid.y)-.5);
  float edge=.22-.58*sqrt(max(.0,1.-pow(q.y*2.,2.)));
  float d=q.x-edge;
  // A narrow rounded lip and an asymmetric overlap ramp, not an engraved circle.
  return (1.-smoothstep(-.045,.018,d))*smoothstep(-.13,-.035,d)*(1.-smoothstep(.47,.50,abs(q.y)));
}
float fishScaleVisibility(vec2 uv){return 1.-smoothstep(.42,1.20,max(fwidth(uv.x*44.),fwidth(uv.y*20.)));}
float fishScaleMask(vec2 uv){float gill=(.233-.032*abs(sin(uv.y*6.2831853))+.48)/.95;return smoothstep(.035,.115,uv.x)*(1.-smoothstep(gill-.047,gill-.007,uv.x));}
float fishScales(vec2 uv){return fishScaleRidge(uv)*fishScaleVisibility(uv)*fishScaleMask(uv);}
float finRayCount(float part){return part<1.5?20.:part<3.5?14.:part<5.5?8.:part<6.5?22.:9.;}
float fishFinRays(vec2 uv,float part){
  float q=uv.x*finRayCount(part),foot=fwidth(q);
  float main=pow(.5+.5*cos(q*6.2831853),9.);
  float fork=pow(.5+.5*cos((q+.16*smoothstep(.48,.95,uv.y))*6.2831853),13.);
  return (main*.80+fork*.20*smoothstep(.48,.82,uv.y))*(1.-smoothstep(.32,1.0,foot));
}
vec3 fishAlbedo() {
  float kind=vFishAppearance.y,seed=floor(vFishAppearance.x+.5); // Hash a stable discrete seed, never interpolation noise.
  vec3 ivory=vec3(.84,.83,.76),red=vec3(.70,.071,.022),gold=vec3(.76,.47,.13);
  ivory*=.97+vFishAppearance.z*.055;
  // Distinct irregular dorsal colour islands, consistent across both flanks
  // and independent of texture seams. Individual koi retain their seed.
  vec2 q=vec2(vFishLocal.x-.132,vFishLocal.z);
  vec2 field=q*vec2(9.1,19.)+vec2(seed*.071,seed*.037);
  float roughEdge=(fishNoise(field*2.4)-.5)*.17+(fishNoise(field*5.1+3.)-.5)*.095;
  float jitter=fishHash(vec2(seed,7.1))-.5;
  float j2=fishHash(vec2(seed,11.2))-.5;
  float j3=fishHash(vec2(seed,21.7))-.5;
  float a=1.-length((q-vec2(-.30+jitter*.11,j2*.074))/vec2(.128+.055*abs(j3),.110));
  float b=1.-length((q-vec2(-.035+j2*.11,j3*.11))/vec2(.133,.128));
  float c=1.-length((q-vec2(.255+j3*.11,jitter*.089))/vec2(.133,.110));
  float islands=max(a,max(b,c))+roughEdge;
  float dorsal=smoothstep(-.105,-.014,vFishLocal.y);
  float pattern=smoothstep(-.025,.045,islands)*dorsal;
  if(kind>1.5) { // Single crimson crown, on the head rather than the gill cover.
    float crown=length((q-vec2(.340,0.))/vec2(.087,.072));
    pattern=(1.-smoothstep(.91,1.025,crown+roughEdge*.35))*smoothstep(.012,.052,vFishLocal.y);
  }
  vec3 accent=kind>.5&&kind<1.5?gold:red;
  accent*=.92+vFishAppearance.z*.14;
  vec3 colour=mix(ivory,accent,pattern);
  float scaleVisibility=fishScaleVisibility(vFishUv);
  float filteredScales=fishScaleRidge(vFishUv)*scaleVisibility*fishScaleMask(vFishUv);
  float filteredRays=fishFinRays(vFishUv,vFishPart);
  if(vFishPart<.5) {
    float scales=filteredScales;
    colour*=1.-scales*.115;
    float scaleTone=fishNoise(vec2(vFishUv.x*44.,vFishUv.y*20.));
    colour*=1.+(scaleTone-.5)*.055*scaleVisibility*fishScaleMask(vFishUv);
    // A soft, curved opercular seam on the actual skin, not a floating tube.
    float flank=abs(sin(vFishUv.y*6.2831853));
    float gillX=.233-.032*flank;
    float gillDist=abs((vFishLocal.x-.132)-gillX);
    float gill=exp(-pow(gillDist/.0038,2.))*smoothstep(.28,.55,flank);
    float lip=exp(-pow(((vFishLocal.x-.132)-gillX-.006)/.006,2.))*smoothstep(.28,.55,flank);
    colour*=1.-.18*gill+.04*lip;
    float lateral=exp(-pow((vFishLocal.y+.003)/.0045,2.))*smoothstep(.45,.78,flank)*fishScaleMask(vFishUv);
    colour*=1.-.055*lateral;
    float back=smoothstep(.012,.145,vFishLocal.y),belly=1.-smoothstep(-.12,-.035,vFishLocal.y);
    colour*=mix(1.,.88,back);
    colour=mix(colour,ivory*vec3(1.015,1.012,1.045),belly*.40);
  } else if(vFishPart<7.5) {
    float rays=filteredRays;
    colour=mix(ivory,accent,.065+.18*pattern)*.90;
    colour*=mix(.86,1.,smoothstep(.0,.55,vFishUv.y));
    colour+=vec3(.14,.12,.095)*rays*mix(.28,.90,sin(vFishUv.y*3.14159265));
    colour=mix(colour,ivory*.94,smoothstep(.78,1.,vFishUv.y)*.25);
  } else if(vFishPart<8.5){
    // The dark pupil, radially striated amber iris and outer rim belong to
    // one continuous corneal surface; no white bead or separate pupil mesh.
    float radial=vFishUv.y;
    float ray=.5+.5*sin(vFishUv.x*6.2831853*23.+.45*sin(vFishUv.x*6.2831853*7.));
    vec3 iris=mix(vec3(.088,.052,.020),vec3(.27,.17,.061),.35+.55*ray);
    iris*=1.-.43*smoothstep(.31,.42,radial);
    colour=mix(vec3(.006,.010,.013),iris,smoothstep(.175,.208,radial));
  }
  else if(vFishPart<9.5)colour=vec3(.008,.012,.014);
  else if(vFishPart<10.5)colour=vec3(.070,.025,.018);
  else if(vFishPart<11.5)colour=mix(ivory,vec3(.53,.21,.13),.24);
  else if(vFishPart>12.5)colour=mix(ivory,vec3(.44,.31,.20),.12);
  else colour=ivory*.93;
  // Moving, low contrast light bands, attenuated with depth and at night.
  float ca=sin(vFishWorld.x*8.3+sin(vFishWorld.z*6.1+uFishTime*.64))+sin(vFishWorld.z*8.9-uFishTime*.52+sin(vFishWorld.x*4.1));
  float caustic=pow(max(0.,1.-abs(ca)*.62),12.)*.085*(1.-uFishNight)*exp(min(0.,vFishWorld.y+.15)*.45)*pow(max(0.,vFishWorldNormal.y),1.5);
  return colour*(.97+caustic);
}
`;

export function createFishMaterial() {
  const uniforms={uFishTime:{value:0},uFishNight:{value:0}};
  // Low index contrast represents wet skin surrounded by water. Fin membranes
  // blend over opaque fish/lakebed after their depth is resolved.
  const material=new THREE.MeshPhysicalMaterial({name:'锦鲤·水下鳞皮',color:0xffffff,metalness:0,roughness:.40,clearcoat:.08,clearcoatRoughness:.38,ior:1.10,side:THREE.FrontSide});
  const finMaterial=new THREE.MeshPhysicalMaterial({name:'锦鲤·透光鳍膜',color:0xffffff,metalness:0,roughness:.58,clearcoat:0,ior:1.10,side:THREE.DoubleSide,transparent:true,depthWrite:false});
  for(const target of [material,finMaterial]) {
  target.forceSinglePass=true;
  target.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader=fishVertexPrelude+fishNormalGLSL+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
      vec3 fishPosition=fishDeformFrame(position,normal,objectNormal);`);
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=fishPosition;
      vFishLocal=position;vFishUv=uv;vFishPart=fishPart;vFishAppearance=fishAppearance;
      vFishWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      mat3 fishBasis=mat3(modelMatrix*instanceMatrix);
      vFishWorldNormal=normalize(fishBasis*(objectNormal/vec3(dot(fishBasis[0],fishBasis[0]),dot(fishBasis[1],fishBasis[1]),dot(fishBasis[2],fishBasis[2]))));`);
    shader.fragmentShader=fragmentPrelude+shader.fragmentShader;
    shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb*=fishAlbedo();
      float finRay=fishFinRays(vFishUv,vFishPart);
      if(vFishPart>.5 && vFishPart<7.5) {
        diffuseColor.a*=mix(.95,.52,pow(vFishUv.y,1.25))+finRay*.045;
      }`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      float scaleHeight=fishScaleRidge(vFishUv)*.00030*fishScaleMask(vFishUv);
      float scaleDx=dFdx(scaleHeight),scaleDy=dFdy(scaleHeight),scaleFade=fishScaleVisibility(vFishUv);
      vec3 surfaceX=dFdx(-vViewPosition),surfaceY=dFdy(-vViewPosition);
      if(vFishPart<.5) {
        vec3 basisX=cross(surfaceY,normal),basisY=cross(normal,surfaceX);
        float determinant=dot(surfaceX,basisX);
        if(abs(determinant)>1e-12)normal=normalize(abs(determinant)*normal-sign(determinant)*(scaleDx*basisX+scaleDy*basisY)*scaleFade);
      }`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=vFishPart>=8.&&vFishPart<10.?.20:(vFishPart>.5&&vFishPart<7.5?.58:.39);
      float scaleRoughness=fishScales(vFishUv)*.045;
      if(vFishPart<.5)roughnessFactor+=scaleRoughness;`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`// Downward light absorption; the lake separately attenuates the outgoing view ray.
      outgoingLight*=exp(-vec3(.17,.055,.025)*max(0.,-.15-vFishWorld.y));
      #include <opaque_fragment>`);
  };
  target.customProgramCacheKey=()=> target===finMaterial?'pavilion-koi-v37-fins':'pavilion-koi-v37-skin';
  }
  return {material,finMaterial,uniforms};
}
