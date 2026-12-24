import {coatAtlas} from './koi-coats.js';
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
uniform sampler2D uBrocade;
// Elongated cycloid scales overlap tailwards. The phase of every second
// row is offset half a pitch. No scale texture extends over the head.
vec2 fishShell(vec2 uv) {
  vec2 cell=uv*vec2(44.,24.);
  vec2 q=vec2(fract(cell.x+.5*mod(floor(cell.y),2.))-.5,fract(cell.y)-.5);
  return vec2(q.x+.34-1.52*q.y*q.y,q.y);
}
float fishScaleRidge(vec2 uv){
  vec2 shell=fishShell(uv);
  float shoulder=1.-smoothstep(.42,.50,abs(shell.y));
  return (exp(-shell.x*shell.x*48.)*.8+.37*exp(-pow(abs(shell.x-.14)*3.2,2.)))*shoulder;
}
float fishScaleVisibility(vec2 uv){return 1.-smoothstep(.32,.89,max(fwidth(uv.x*44.),fwidth(uv.y*24.)));}
float coverLine(float flank){return .798-.087*pow(flank,3.6);}
float fishScaleMask(vec2 uv){
  float gill=coverLine(abs(sin(uv.y*6.2831853)));
  return smoothstep(.03,.095,uv.x)*(1.-smoothstep(gill-.046,gill-.006,uv.x));
}
float fishScales(vec2 uv){return fishScaleRidge(uv)*fishScaleVisibility(uv)*fishScaleMask(uv);}
float finRayCount(float part){return part<1.5?19.:part<3.5?15.:part<5.5?8.:part<6.5?20.:7.;}
float fishFinRays(vec2 uv,float part){
  float q=uv.x*finRayCount(part),foot=fwidth(q);
  float split=.208*smoothstep(.40,.93,uv.y);
  float bone=pow(.5+.5*cos((q+split)*6.2831853),9.);
  float fork=pow(.5+.5*cos((q-split)*6.2831853),12.);
  return max(bone,fork*.84)*(1.-smoothstep(.38,1.05,foot));
}
vec3 fishAlbedo() {
  float kind=floor(vFishAppearance.y+.5),seed=floor(vFishAppearance.x+.5);
  float u=vFishUv.x,t=vFishUv.y;
  vec2 tile=vec2(mod(kind,4.),floor(kind*.25));
  float arc=fract(t+.5);
  if(vFishAppearance.w>.5)arc=1.-arc;
  vec2 texel=(tile*256.+vec2(4.)+vec2(u,arc)*248.)/1024.;
  vec3 coat=texture2D(uBrocade,texel).rgb;
  vec3 ivory=vec3(1.,.93,.796),colour=coat;
  float flank=abs(sin(t*6.2831853));
  float mask=fishScaleMask(vFishUv);
  float res=fishScaleVisibility(vFishUv)*mask;
  vec2 shell=fishShell(vFishUv);
  float high=fishScaleRidge(vFishUv);
  float finRays=fishFinRays(vFishUv,vFishPart);
  float foot=fwidth(u);
  float gloss=clamp(dot(normalize(vFishWorldNormal),normalize(cameraPosition-vFishWorld)),0.,1.);
  float lighting=mix(1.,.46,uFishNight);
  float warm=(kind==3.||kind==12.)?1.:0.;
  if(vFishPart<.5) {
    float gillX=coverLine(flank);
    float gillW=max(.0034,foot*.64);
    float seam=exp(-pow(abs(u-gillX)/gillW,2.))*smoothstep(.445,.747,flank);
    float bevel=exp(-pow(abs(u-gillX-.012)/.010,2.))*smoothstep(.43,.716,flank);
    // Slate grey pockets, pearl tips and scattered metallic glints.
    vec2 block=vec2(floor(u*44.+.5*mod(floor(t*24.),2.)),floor(t*24.));
    float fleck=fishHash(block+vec2(seed,0.));
    float pocket=exp(-pow(abs(shell.x+.072)*9.,2.));
    float edge=exp(-pow(abs(shell.x-.026)*12.,2.));
    float asagi=(kind==5.)?1.:0.;
    float lateral=exp(-pow(abs(vFishLocal.y+.002)/.0034,2.))*smoothstep(.74,.98,flank)*mask;
    float cheek=exp(-pow(abs(u-.799)/.046,2.))*flank;
    colour*=1.-seam*.49+bevel*.158-lateral*.15;
    colour*=1.+res*((fleck-.5)*.165+high*.086-pocket*(.241+.22*asagi));
    // Model the round shoulder even in the broad skylight of the cove.
    float litSide=max(0.,dot(normalize(vFishWorldNormal),normalize(vec3(.08,.84,-.49))));
    float peach=exp(-pow(abs(u-.86)*5.2,2.));
    float top=abs(cos(t*6.283185));
    float shadow=.26+.74*smoothstep(-.061,.148,vFishLocal.y);
    colour*=mix(shadow,.48+.58*top,peach*.66)*(.67+.525*litSide);
    colour=mix(colour,vec3(.135,.17,.184),.086*(1.-litSide));
    colour*=1.-.105*exp(-pow(abs(u-.64)*12.,2.))*flank;
    float socket=length(vec2((u-.879)/.036,(flank-.835)/.158));
    colour*=1.-.48*exp(-1.8*socket*socket);
    colour+=vec3(.075,.045,.012)*exp(-pow(abs(socket-.891)*4.3,2.));
    colour*=.957+.085*fishNoise(vec2(u*85.,flank*32.));

    colour+=vec3(.14,.051,.032)*cheek;
    colour+=mix(vec3(.23,.252,.30),vec3(.389,.282,.108),warm)*res*
      (edge*.25+high*pow(fleck,7.)*1.15)*(.38+.62*gloss);
    colour*=.70+.30*smoothstep(.018,.54,gloss);
    colour+=vec3(.044,.072,.079)*pow(1.-gloss,2.);
    float back=1.-smoothstep(.0,.027,min(t,1.-t));
    colour*=1.-back*.105*smoothstep(.12,.29,u)*(1.-smoothstep(.60,.72,u));
    // Rounded muzzle, subtle pink skin at the lip.
    colour=mix(colour,vec3(1.,.523,.341),smoothstep(.959,1.,u)*.51);
    colour*=.89+.23*vFishAppearance.z;
  } else if(vFishPart<7.5) {
    float ray=finRays;
    float finEdge=1.-smoothstep(.0,.042,min(u,1.-u));
    float end=smoothstep(.89,.995,t);
    float fold=.5+.5*cos(6.2831853*u*finRayCount(vFishPart));
    colour=mix(vec3(.85,.735,.545),ivory,smoothstep(.075,.6,t));
    colour*=mix(.72,1.,smoothstep(.035,.55,t))*(.83+.13*fold);
    colour=mix(colour,vec3(1.,.638,.121),warm*(.92-.68*t));
    if(kind==5.)colour=mix(colour,vec3(1.,.143,.033),1.-smoothstep(.13,.8,t));
    if((kind==2.||kind==6.||kind==10.||kind==12.)&&vFishPart>1.5&&vFishPart<3.5){
      colour*=.038+.962*smoothstep(.38,.47,t+.138*sin(7.82*u)+.088*sin(17.*u));
    }
    colour+=vec3(.32,.286,.229)*(ray+.44*finEdge+.31*end);
    colour*=.85+.15*cos(9.*u+3.8*t);
    colour*=.985;
  } else if(vFishPart<8.5){
    float ray=.5+.5*sin(u*6.2831853*29.+.52*sin(u*6.2831853*9.));
    vec3 iris=mix(vec3(.42,.19,.052),vec3(.96,.76,.33),.16+.72*ray);
    iris*=1.-.94*smoothstep(.31,.365,t);
    colour=mix(vec3(.003,.006,.009),iris,smoothstep(.201,.226,t));
    colour+=vec3(1.2,1.26,1.25)*pow(max(0.,dot(normalize(vFishWorldNormal),normalize(vec3(.24,.938,.251)))),48.);
  } else if(vFishPart<10.5)colour=vec3(.13,.022,.021);
  else if(vFishPart<11.5)colour=vec3(.99,.535,.364);
  else if(vFishPart>12.5)colour=mix(vec3(.102,.052,.023),vec3(.91,.636,.31),smoothstep(.16,.34,t));
  else colour=mix(vec3(.64,.407,.252),ivory,.32+t*.5);
  return colour*vec3(1.01,.972,.93);
}
`;

export function createFishMaterial() {
  const uniforms={uBrocade:{value:coatAtlas()},uFishTime:{value:0},uFishNight:{value:0}};
  // Low index contrast represents wet skin surrounded by water. Fin membranes
  // blend over opaque fish/lakebed after their depth is resolved.
  const material=new THREE.MeshPhysicalMaterial({name:'锦鲤·水下鳞皮',color:0xffffff,metalness:0,roughness:.40,clearcoat:.08,clearcoatRoughness:.38,ior:1.10,side:THREE.FrontSide});
  const finMaterial=new THREE.MeshPhysicalMaterial({name:'锦鲤·透光鳍膜',color:0xffffff,metalness:0,roughness:.58,clearcoat:0,ior:1.10,side:THREE.DoubleSide,transparent:true,depthWrite:true});
  // The refraction pass recovers water thickness from the nearest depth.
  // Blend over the opaque bed first, but store the actual membrane depth
  // for absorption. Otherwise a shallow fin is shaded as deep sediment.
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
        diffuseColor.a*=min(.96,mix(.872,.254,pow(vFishUv.y,1.19))+finRay*.31);
      }`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      float scaleHeight=fishScaleRidge(vFishUv)*.00068*fishScaleMask(vFishUv);
      float scaleDx=dFdx(scaleHeight),scaleDy=dFdy(scaleHeight),scaleFade=fishScaleVisibility(vFishUv);
      vec3 surfaceX=dFdx(-vViewPosition),surfaceY=dFdy(-vViewPosition);
      if(vFishPart<.5) {
        vec3 basisX=cross(surfaceY,normal),basisY=cross(normal,surfaceX);
        float determinant=dot(surfaceX,basisX);
        if(abs(determinant)>1e-12)normal=normalize(abs(determinant)*normal-sign(determinant)*(scaleDx*basisX+scaleDy*basisY)*scaleFade);
      }`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=vFishPart>=8.&&vFishPart<10.?.132:(vFishPart>.5&&vFishPart<7.5?.51:.29);
      float scaleRoughness=fishScales(vFishUv)*(-.074);
      if(vFishPart<.5)roughnessFactor+=scaleRoughness;`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`// Downward light absorption; the lake separately attenuates the outgoing view ray.
      float koiDepth=max(0.,-.15-vFishWorld.y);
      float viewHaze=smoothstep(10.,36.,distance(cameraPosition,vFishWorld));
      vec3 wetN=normalize(inverseTransformDirection(normal,viewMatrix));
      vec3 incoming=normalize(cameraPosition-vFishWorld);
      #if NUM_DIR_LIGHTS > 0
        vec3 sunWorld=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
        vec3 key=-refract(-sunWorld,vec3(0.,1.,0.),1./1.333);
        vec3 halfRay=normalize(key+incoming);
        float pearl=pow(max(0.,dot(wetN,halfRay)),52.);
        float facing=max(0.,dot(wetN,key));
        float silver=vFishPart<.5?.84:(vFishPart<7.5?.33:vFishPart<8.5?1.4:.32);
        vec3 diffuseSky=mix(vec3(.079,.108,.112),vec3(.022,.054,.086),uFishNight);
        float rim=pow(1.-clamp(dot(incoming,wetN),0.,1.),3.);
        outgoingLight+=diffuseColor.rgb*diffuseSky*(.22+.78*max(0.,wetN.y));
        outgoingLight+=silver*(pearl*vec3(.165,.174,.151)*facing+rim*diffuseSky*.38)*mix(1.,.47,uFishNight);
      #endif
      outgoingLight*=exp(-vec3(.143,.067,.039)*koiDepth)*(1.-.55*viewHaze);
      #include <opaque_fragment>`);
  };
  target.customProgramCacheKey=()=> target===finMaterial?'pavilion-koi-v56-fins':'pavilion-koi-v56-skin';
  }
  return {material,finMaterial,uniforms};
}
