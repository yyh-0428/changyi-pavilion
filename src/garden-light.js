// Material-level response, applied after the existing contact and roof passes.
// The mirror uses the reflected eye. All mixtures are in linear scene RGB.
import {SUN_GLSL} from './scenic-composition.js';
import {stoneLight} from './stone-light.js';
const woodFinish=`
  float strand=texture2D(map,vMapUv*vec2(.59,.82)+vec2(.21,.481)).g;
  float fibre=smoothstep(.33,.70,strand);
  float pores=texture2D(map,vMapUv*vec2(2.7,1.59)+vec2(.311,.162)).g;
  float sapwood=smoothstep(.38,.67,pores);
  roughnessFactor=clamp(roughnessFactor-.12-.105*fibre,.28,.86);
  diffuseColor.rgb*=mix(vec3(.91,.88,.85),vec3(1.085,1.09,1.067),fibre)*(.93+.126*sapwood);
  roughnessFactor=clamp(roughnessFactor+.031-.059*sapwood,.25,.87);
`;
const tileFinish=`
  float kilnDust=texture2D(map,vMapUv*vec2(.38,.51)+.26).g;
  float saltTrace=smoothstep(.48,.715,kilnDust);
  diffuseColor.rgb*=mix(vec3(.85,.87,.88),vec3(1.17,1.16,1.13),saltTrace);
  roughnessFactor=clamp(roughnessFactor-.081-.176*saltTrace,.24,.89);
`;
const moisture=`
  vec3 stoneP=(vec4(-vViewPosition,1.)*viewMatrix).xyz+cameraPosition;
  float shoreDry=smoothstep(-.12,.167,stoneP.y+texture2D(map,vMapUv).r*.09);
  diffuseColor.rgb*=mix(vec3(.48,.59,.58),vec3(1.),shoreDry);
  roughnessFactor*=.56+.44*shoreDry;
`;
// Cast bronze: dark oxide in protected relief, a burnished return on the
// exposed high edges. The polished jade carries a quiet cloudy inclusion.
const bronzeFinish=`
  vec3 metalP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
  vec2 metalUV=vec2(metalP.x*.83+metalP.z*.62,metalP.y);
  float speck=texture2D(roughnessMap,metalUV*vec2(12.,16.)).g;
  float oxide=texture2D(map,metalUV*vec2(5.8,4.)).r;
  float tarnish=(1.-smoothstep(.59,.84,oxide))*smoothstep(.62,.87,speck);
  float edge=pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),.0,1.),2.);
  float turn=metalP.y*2380.;
  float stroke=sin(turn)*(1.-smoothstep(.7,3.,fwidth(turn)));
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.95,.93,.91),vec3(.046,.106,.092),tarnish*.51);
  roughnessFactor=clamp(roughnessFactor+.125*tarnish+.09*(speck-.76)-.065*edge+.017*stroke,.18,.77);
`;
const jadeFinish=`
  vec3 jadeP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
  float p=dot(jadeP,vec3(107.,244.,-87.))+1.9*sin(jadeP.x*111.+jadeP.y*72.);
  float inclusion=.5+.5*cos(p+.68*sin(2.31*p));
  float edge=pow(1.-clamp(abs(dot(normalize(vNormal),normalize(vViewPosition))),0.,1.),2.);
  float vein=pow(inclusion,7.)*(1.-smoothstep(.48,2.35,fwidth(p)));
  diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.77,.93,.973),vec3(.66,.82,.61),.18*vein+.30*edge);
  roughnessFactor+=.021*vein-.063*edge;
`;
export function installGardenLight(model){
  const night={value:0},done=new Set();
  function install(mat,outer){
    if(!mat?.isMeshStandardMaterial||done.has(mat))return;
    const name=mat.name;
    let surface='';
    const karst=(name==='山石·青灰石灰岩'||name==='bankRock'||name==='松汀·层岩')&&mat.map&&mat.normalMap&&mat.roughnessMap;
    if(['wood','darkWood','疏影廊·髹木'].includes(name))surface=woodFinish;
    if(['tile','tileLight','疏影廊·黛瓦'].includes(name))surface=tileFinish;
    if(name==='疏影廊·石作')surface=moisture;
    if(!mat.map)surface='';
    if((name==='风铎·旧铜错金'||name==='brass')&&mat.map&&mat.roughnessMap)surface=bronzeFinish;
    if(name==='青玉·玉环')surface=jadeFinish;
    if(!outer&&!surface&&!karst&&!['东汀·五瓣春桃','风铎·旧铜错金','青玉·玉环','stone','stoneDark','bark','东汀·蟠桃老干'].includes(name))return;
    done.add(mat);
    const previous=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.onBeforeCompile=function(shader,...args){
      previous.call(this,shader,...args);
      if(karst)stoneLight(shader);
      shader.uniforms.uGardenNight=night;
      shader.fragmentShader='uniform float uGardenNight;\n'+shader.fragmentShader
       .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+surface)
       .replace('#include <opaque_fragment>',`
        float eyeRange=length(vViewPosition);
        ${outer?`
        vec3 fragmentPoint=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
        float corridor=exp(-.24*abs(fragmentPoint.x+14.5)-.6*abs(fragmentPoint.z-2.));
        outgoingLight+=vec3(.24,.074,.011)*corridor*(.27+.73*uGardenNight)*diffuseColor.rgb;
        `:''}
        vec3 eyeRay=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);
        float facingSun=max(dot(eyeRay,${SUN_GLSL}),0.);
        float honey=pow(facingSun,19.);
        float nearAir=smoothstep(${outer?'9.0,47.0':'17.0,59.0'},eyeRange);
        float mist=nearAir*${outer?'.064':'.027'}*(.49+.51*honey);
        vec3 horizon=mix(vec3(.17,.232,.239)+honey*vec3(.52,.23,.085),vec3(.021,.047,.077),uGardenNight);
        outgoingLight=mix(outgoingLight,horizon,mist);
        #include <opaque_fragment>`);
    };
    mat.customProgramCacheKey=()=>key+'|v53|'+name+'|'+Number(outer);
    mat.needsUpdate=true;
  }
  for(const group of [model.root,model.outerRoot,model.terrain])group.traverse(m=>{if(m.isMesh)install(m.material,group===model.outerRoot);});
  return {setTheme(t){night.value=t==='moonlight'?1:0;},size:done.size};
}
