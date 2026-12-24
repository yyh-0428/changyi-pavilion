import * as THREE from 'three';

// Static blade roots follow the surveyed bank. Within a clump, the phase
// of bending changes continuously across the garden, not at patch edges.
export function createMeadowMaterial({meadowMap}={}) {
  const fallback=meadowMap?null:new THREE.DataTexture(new Uint8Array([70,86,43,255]),1,1);
  if(fallback){fallback.colorSpace=THREE.SRGBColorSpace;fallback.needsUpdate=true;}
  const windTime={value:0};
  const material=new THREE.MeshStandardMaterial({name:'草地·细叶与枯梢',vertexColors:true,roughness:.98,side:THREE.DoubleSide});
  material.onBeforeCompile=shader=>{
    shader.uniforms.meadowGround={value:meadowMap??fallback};
    shader.uniforms.breezeTime=windTime;
    const vary='varying vec3 bladeWorld; varying vec3 bladeInfo;\n';
    shader.vertexShader=vary+'uniform float breezeTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      vec2 origin=instanceMatrix[3].xz;
      float seed=fract(52.982*fract(dot(origin,vec2(4.871,3.147))));
      float tip=clamp(position.y*4.68,0.,1.);
      float theta=dot(origin,vec2(1.37,.49))+sin(origin.y*2.3)-breezeTime*1.46;
      float gust=sin(theta)*.74+.26*cos(2.1*theta+origin.x*.9);
      float tilt=.68*seed-.34;
      float drift=sin(origin.x*1.95+sin(origin.y*2.1)*.78)+cos(origin.y*1.69);
      float damp=clamp(length(instanceMatrix[1].xyz),.03,1.18);
      float sway=.033*gust+.030*drift+.027*(seed-.4);
      transformed.xz=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*transformed.xz;
      vec2 downwind=vec2(.85,.53);
      transformed.xz*=.83+.31*seed;
      transformed.y*=.75+.38*fract(seed*4.51);
      transformed.xz+=tip*tip*sway*damp*vec2(dot(downwind,normalize(instanceMatrix[0].xz)),dot(downwind,normalize(instanceMatrix[2].xz)));
      bladeWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
      bladeInfo=vec3(tip,seed,clamp(length(instanceMatrix[1].xyz),.01,1.));`);
    shader.fragmentShader=vary+'uniform sampler2D meadowGround;\n'+shader.fragmentShader
      .replace('#include <shadowmap_pars_fragment>','#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
      .replace('#include <color_fragment>',`#include <color_fragment>
        vec3 turf=texture2D(meadowGround,vec2(bladeWorld.x,-bladeWorld.z)/64.+vec2(.5,.75)).rgb;
        float tip=bladeInfo.x,age=bladeInfo.y;
        float occluded=1.-smoothstep(.04,.59,tip);
        float parched=smoothstep(.83,1.29,turf.r/max(.012,turf.g));
        float distanceFade=smoothstep(7.,22.,length(vViewPosition));
        vec3 pigment=diffuseColor.rgb*(1.09+.18*bladeInfo.z)*mix(vec3(.99,.91,.83),vec3(1.22,1.04,.89),age);
        pigment=mix(pigment,vec3(.198,.132,.051)*(.39+tip),.54*parched);
        diffuseColor.rgb=mix(pigment,turf,clamp(.19+.53*occluded+.46*distanceFade,.0,.85));
        diffuseColor.rgb*=.66+.47*smoothstep(.08,.95,tip);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        // Small bundles receive light around the midrib. Avoid the hard
        // reverse-side highlights of a shiny double-sided plastic strip.
        vec3 leafNormal=normal;
        vec3 skyNormal=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(mix(normal,skyNormal,.51+.23*distanceFade));`)
      .replace('#include <opaque_fragment>',`
        #if NUM_DIR_LIGHTS > 0
          float forward=pow(max(0.,dot(-normalize(vViewPosition),directionalLights[0].direction)),4.);
          float transmission=(.012+.081*forward)*(.21+.79*tip)*(.31+.69*abs(dot(leafNormal,directionalLights[0].direction)));
          outgoingLight+=diffuseColor.rgb*vec3(.87,1.,.44)*directionalLights[0].color*transmission*(.14+.86*getShadowMask());
        #endif
        outgoingLight*=mix(.72,1.12,smoothstep(.01,.48,tip));
        float upward=smoothstep(.06,.89,tip);
        vec3 skyReturn=diffuseColor.rgb*vec3(.076,.109,.053)*upward;
        outgoingLight+=skyReturn;
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey=()=> 'meadow-light-55';
  if(fallback)material.addEventListener('dispose',()=>fallback.dispose());
  return {material,windTime};
}

// A seamless height field goes from fine silt and clay to weathered grit.
// Derivatives from the same height drive micro-shadows and the local normal.
function earthDetail(){
 const n=384,src=new Float32Array(n*n),raw=new Uint8Array(n*n*4);
 const wrap=(x,y)=>((y+n)%n)*n+(x+n)%n;
 let state=74182;
 function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;}
 for(const grid of [6,12,24,48,96,192,384]){
  const v=Float32Array.from({length:grid*grid},random),weight=.165*(6/grid)**.24;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const a=x*grid/n,b=y*grid/n,i=Math.floor(a),j=Math.floor(b);
    const s=a-i,t=b-j,f=s*s*(3-2*s),g=t*t*(3-2*t),k=(i+1)%grid,m=(j+1)%grid;
    const r=(1-g)*((1-f)*v[j*grid+i]+f*v[j*grid+k])+g*((1-f)*v[m*grid+i]+f*v[m*grid+k]);
    src[y*n+x]+=(r-.5)*weight;
  }
 }
 for(let i=0;i<8100;i++){
  const cx=Math.floor(random()*n),cy=Math.floor(random()*n),radius=.66+4.1*random()**5;
  const h=(.021+.048*random())*(random()<.17?-1:1),k=.66+random()*.74;
  const d=Math.ceil(radius*1.6);
  for(let y=-d;y<=d;y++)for(let x=-d;x<=d;x++){
   const r=(x*x+y*y*k)/(radius*radius);
   if(r<=1)src[wrap(cx+x,cy+y)]+=h*(1-r*r);
  }
 }
 const clamp=x=>Math.max(0,Math.min(255,x));
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const at=(i,j)=>src[wrap(x+i,y+j)],id=4*(y*n+x);
  raw[id]=clamp(128+875*(at(-1,0)-at(1,0)));
  raw[id+1]=clamp(128+875*(at(0,-1)-at(0,1)));
  raw[id+2]=clamp(128+812*at(0,0));
  raw[id+3]=clamp(134+1730*(at(0,0)-.25*(at(2,0)+at(-2,0)+at(0,2)+at(0,-2))));
 }
 const t=new THREE.DataTexture(raw,n,n);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;
 t.needsUpdate=true;t.anisotropy=4;t.name='河岸·土壤起伏';return t;
}

export function blendBank(turf,earth,grass,sediment){
  const grainField=earthDetail();
  turf.addEventListener('dispose',()=>grainField.dispose());
  for(const material of [turf,earth]){
    const upper=material===turf;
    material.onBeforeCompile=shader=>{
      shader.uniforms.bankOther={value:upper?sediment.map:grass};
      shader.uniforms.humus={value:grainField};
      shader.vertexShader='varying vec3 vBank;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n vBank=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='uniform sampler2D bankOther,humus; varying vec3 vBank;\n'+shader.fragmentShader
        .replace('#include <color_fragment>',`#include <color_fragment>
          vec2 local=vec2(vBank.x,-vBank.z)+vec2(.38,1.3)*vBank.y;
          vec3 grain=texture2D(${upper?'bankOther':'map'},local*.85).rgb;
          vec3 green=texture2D(${upper?'map':'bankOther'},vec2(vBank.x,-vBank.z)/64.+vec2(.5,.75)).rgb;
          vec4 hum=texture2D(humus,local*1.19);
          mat2 spin=mat2(.81,.586,-.586,.81);
          vec4 micro=texture2D(humus,spin*local*3.164+.137);
          vec4 bed=texture2D(humus,local*.327);
          float altitude=vBank.y+.025*(bed.b-.5)+.014*(hum.b-.5);
          float sod=smoothstep(-.168,-.058,altitude);
          float dry=smoothstep(-.179,-.049,altitude+.048*(micro.b-.5));
          float wear=smoothstep(.83,1.31,green.r/max(green.g,.01));
          float soil=max(wear,1.-sod);
          vec3 clay=vec3(.145,.086,.042)*(.49+.63*grain.r+.44*bed.b);
          float grit=smoothstep(.55,.85,hum.a)*(.41+.59*micro.a);
          float ao=clamp(.46+.61*hum.a+.27*micro.a,.38,1.35);
          float nap=smoothstep(.23,.71,bed.b+.46*(hum.b-.5)+.31*(micro.b-.5));
          float cavity=smoothstep(.15,.56,.58*bed.b+.42*hum.a);
          vec3 fleck=mix(vec3(.64,.68,.67),vec3(1.26,1.06,1.04),nap);
          vec3 plant=mix(green*fleck,clay,wear*(.38+.56*nap));
          vec3 bankRGB=mix(clay,plant,sod)*(.67+.33*cavity);
          bankRGB*=mix(.51,1.,dry)*ao*(.51+.59*hum.b+.38*micro.b);
          bankRGB=mix(bankRGB,vec3(.25,.217,.158),grit*(.18+.59*soil));
          diffuseColor.rgb=${upper?'bankRGB':'mix(diffuseColor.rgb,bankRGB,smoothstep(-.35,-.184,vBank.y))'};`)
        .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
          roughnessFactor=mix(.65+.2*grit,1.,dry);`)
        .replace('#include <normal_fragment_maps>',`
          vec2 slope=(hum.rg-.5)+.56*(vec2(micro.rg-.5)*spin)+.36*(bed.rg-.5);
          vec3 n=mat3(viewMatrix)*vec3(slope.x,0.,-slope.y);
          normal=normalize(normal+(n-normal*dot(normal,n))*(1.02-.32*soil));`)
        .replace('#include <opaque_fragment>',`
          outgoingLight-=(reflectedLight.indirectSpecular+reflectedLight.directSpecular)*sod*.84;
          #include <opaque_fragment>`);
    };
    material.customProgramCacheKey=()=>upper?'meadow-55':'bank-earth-55';
  }
}
