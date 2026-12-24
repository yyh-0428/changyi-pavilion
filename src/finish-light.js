import * as THREE from 'three';

// One linear scene buffer means that silk, lamp scatter and subpixel leaves
// are blended before display encoding, using the same shaders as the mirror.
const vertex=/* glsl */`
varying vec2 coord;
void main(){ coord=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }
`;
const lightPass=/* glsl */`
uniform sampler2D sceneColor;
uniform vec2 texel;
varying vec2 coord;
vec3 lightAt(vec2 uv){
  vec3 radiance=texture2D(sceneColor,uv).rgb;
  float y=dot(radiance,vec3(.2126,.7152,.0722));
  return min(radiance,vec3(5.))*smoothstep(.59,2.4,y);
}
void main(){
  vec2 o=texel*1.13;
  vec3 v=lightAt(coord+o)+lightAt(coord-o)+lightAt(coord+vec2(o.x,-o.y))+lightAt(coord+vec2(-o.x,o.y));
  gl_FragColor=vec4(v*.25,1.);
}
`;
const finish=/* glsl */`
uniform sampler2D sceneColor;
uniform sampler2D sceneDepth;
uniform sampler2D highlights;
uniform vec2 texel;
uniform vec2 range;
uniform float focal;
uniform float night;
uniform float contact;
uniform sampler2D sunDepth;
uniform mat4 toWorld,invP,lightTransform;
uniform vec3 beam,eye;
uniform float focus,aperture;
#include <packing>
varying vec2 coord;
float depthAt(vec2 uv){
  float d=texture2D(sceneDepth,uv).r;
  return range.x*range.y/(range.y-d*(range.y-range.x));
}
float horizon(float dz,float dr,float reach){
  float lift=dz*inversesqrt(dz*dz+dr*dr);
  return lift*(1.-smoothstep(reach*.24,reach,abs(dz)));
}
// Pair opposite horizon angles. On a smooth sloping face the two terms
// cancel. Reject large depth breaks and fade under-resolved footprints.
float axisAO(vec2 axis,float z,float stride,float reach){
  vec2 uv=coord+axis*stride*texel;
  vec2 other=coord-axis*stride*texel;
  float u=z-depthAt(uv),v=z-depthAt(other);
  float dr=stride*z/focal;
  return max(0.,horizon(u,dr,reach)+horizon(v,dr,reach)-.065);
}
float enclosure(float z){
  float reach=clamp(.032+.0078*z,.035,.24);
  float s=clamp(reach*focal/z*.155,1.05,9.);
  float v=axisAO(vec2(1,0),z,s,reach)+axisAO(vec2(0,1),z,s,reach);
  v+=axisAO(vec2(.707,.707),z,s*1.31,reach)+axisAO(vec2(-.707,.707),z,s*1.31,reach);
  v+=.72*(axisAO(vec2(.9239,.3827),z,2.4*s,reach)+axisAO(vec2(-.3827,.9239),z,2.4*s,reach));
  float fade=(1.-smoothstep(35.,68.,z))*smoothstep(0.,.018,min(min(coord.x,coord.y),min(1.-coord.x,1.-coord.y)));
  return min(.52,v*.121)*fade;
}
vec3 halo(){
  vec2 d=texel*clamp(1./texel.y*.006,3.75,11.);
  vec3 v=texture2D(highlights,coord).rgb*4.;
  v+=(texture2D(highlights,coord+d).rgb+texture2D(highlights,coord-d).rgb);
  v+=(texture2D(highlights,coord+vec2(-d.x,d.y)).rgb+texture2D(highlights,coord+vec2(d.x,-d.y)).rgb);
  v+=2.*(texture2D(highlights,coord+vec2(0.,d.y)).rgb+texture2D(highlights,coord-vec2(0.,d.y)).rgb);
  v+=2.*(texture2D(highlights,coord+vec2(d.x,0.)).rgb+texture2D(highlights,coord-vec2(d.x,0.)).rgb);
  return v/16.;
}
// Sample the lens in reciprocal depth. Exclude objects in front of the
// focal slice from the defocus kernel behind them, including the roofline.
vec3 lens(vec3 c,float z){
  float coc=abs(focus-z)/max(z,.1);
  float radius=min(10.,coc*aperture);
  if(radius<.5)return c;
  vec3 sum=c;float weight=1.;
  vec2 p=vec2(.87,.49);
  for(int i=0;i<LENS_TAPS;i++){
    vec2 uv=coord+texel*p*radius*sqrt((float(i)+.5)/float(LENS_TAPS));
    float sampleZ=depthAt(uv);
    float w=(z>focus)?smoothstep(-.18,.15,(sampleZ-focus)/focus):1.;
    vec3 tap=texture2D(sceneColor,uv).rgb;
    w*=1.+.38*min(3.,max(tap.r,tap.b));
    sum+=tap*w;weight+=w;
    p=mat2(-.73737,.67549,-.67549,-.73737)*p;
  }
  return mix(c,sum/weight,smoothstep(.42,1.45,radius));
}
float visibility(vec3 uvz){
  if(any(lessThan(uvz,vec3(0.)))||any(greaterThan(uvz,vec3(1.))))return 1.;
  return step(uvz.z-.00025,unpackRGBAToDepth(texture2D(sunDepth,uvz.xy)));
}
vec3 airLight(vec3 c,vec3 ray,float distanceToSurface){
  float len=min(58.,distanceToSurface);
  if(len<.68)return c;
  float mu=clamp(dot(ray,beam),0.,1.);
  vec3 start=(lightTransform*vec4(eye,1.)).xyz;
  vec3 delta=(lightTransform*vec4(ray*len,0.)).xyz;
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
  float mist=0.,lit=0.;
  const int steps=AIR_TAPS;
  for(int i=0;i<steps;i++){
    float t=(float(i)+jitter)/float(steps);
    float h=eye.y+len*t*ray.y;
    float density=exp(-.38*abs(h-.28))+.14;
    float scatter=density*(.17+.83*smoothstep(7.,38.,len*t));
    mist+=scatter;
    lit+=scatter*visibility(start+t*delta);
  }
  float T=exp(-mist*len*.014/float(steps));
  float sunlight=lit/max(.0001,mist);
  vec3 air=mix(vec3(.046,.080,.122),vec3(.015,.05,.084),night);
  vec3 glow=mix(vec3(1.44,.58,.175),vec3(.085,.163,.245),night);
  float phase=.05+.14*pow(mu,6.)+.78*pow(mu,24.);
  return c*T+(1.-T)*(air+glow*phase*sunlight);
}
void main(){
  vec3 c=max(vec3(0.),texture2D(sceneColor,coord).rgb);
  float z=depthAt(coord);
  c=lens(c,z);
  if(contact>0. && z<68.) c*=1.-contact*enclosure(z);
  vec3 viewRay=(invP*vec4(coord*2.-1.,1.,1.)).xyz;
  vec3 ray=normalize(mat3(toWorld)*viewRay);
  c=airLight(c,ray,z*length(viewRay)/abs(viewRay.z));
  c+=halo()*mix(.092,.112,night);
  // Wide, low-energy lens scatter. The radius changes with the raster,
  // with occluded lights contributing no radiance to the gather pass.
  float lod=clamp(log2(.013/texel.y),1.,6.);
  vec3 diffuseGlow=textureLod(highlights,coord,lod).rgb*.66+textureLod(highlights,coord,lod+1.).rgb*.34;
  c+=diffuseGlow*mix(.12,.195,night)*vec3(1.09,.81,.6);
  vec2 q=coord*2.-1.;
  c*=1.-.235*smoothstep(.35,1.90,dot(q,q));
  float l=dot(c,vec3(.2126,.7152,.0722));
  vec3 grade=mix(vec3(.81,.99,1.10),vec3(1.065,.966,.85),smoothstep(.014,.20,l));
  c*=mix(grade,vec3(.93,1.06,1.11),night);
  c+=vec3(.0013,.0026,.0038);
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <dithering_fragment>
}
`;

function screenPass(fragmentShader,uniforms,display){
  const scene=new THREE.Scene(), geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
  const material=new THREE.ShaderMaterial({
    vertexShader:vertex,fragmentShader,uniforms,depthTest:false,depthWrite:false,
    toneMapped:display,dithering:display,blending:THREE.NoBlending,
  });
  const quad=new THREE.Mesh(geometry,material);quad.frustumCulled=false;scene.add(quad);
  return {scene,dispose(){geometry.dispose();material.dispose();}};
}

export function createLightFinish(renderer,camera,mobile,sun,controls){
  const canvas=renderer.domElement;
  const type=THREE.HalfFloatType;
  if(!renderer.extensions.has('EXT_color_buffer_float'))return {
    draw:fn=>fn(),setTheme(){},prepare:fn=>fn(),dispose(){},stats:()=>({hdr:false})
  };
  const gl=renderer.getContext();
  const options=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)??[];
  const maxSamples=options.includes(4)?4:options.includes(2)?2:0;
  let samples=Math.min(2,maxSamples);
  const main=new THREE.WebGLRenderTarget(1,1,{type,samples,depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType)});
  const light=new THREE.WebGLRenderTarget(1,1,{type,depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
  const uniforms={
    sceneColor:{value:main.texture},sceneDepth:{value:main.depthTexture},highlights:{value:light.texture},
    texel:{value:new THREE.Vector2()},range:{value:new THREE.Vector2(camera.near,camera.far)},
    toWorld:{value:camera.matrixWorld},invP:{value:camera.projectionMatrixInverse},
    lightTransform:{value:sun.shadow.matrix},sunDepth:{value:null},
    beam:{value:new THREE.Vector3()},eye:{value:camera.position},
    focus:{value:20},aperture:{value:1},night:{value:0},focal:{value:1},contact:{value:1},
  };
  const gather=screenPass(lightPass,{sceneColor:uniforms.sceneColor,texel:uniforms.texel},false);
  const output=screenPass('#include <common>\n#include <dithering_pars_fragment>\n'+finish,uniforms,true);
  const shader=output.scene.children[0].material;
  shader.defines={LENS_TAPS:mobile?8:14,AIR_TAPS:mobile?8:14};
  const screen=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  let hdr=true;
  function resize(){
    const w=canvas.width,h=canvas.height;
    if(main.width===w&&main.height===h)return;
    main.setSize(w,h);light.setSize(Math.max(1,w>>2),Math.max(1,h>>2));
    uniforms.texel.value.set(1/w,1/h);
    uniforms.focal.value=h/(2*Math.tan(camera.fov*Math.PI/360));
  }
  return {
    async prepare(compile){
      const last=renderer.getRenderTarget();
      try{
        resize();renderer.setRenderTarget(main);
        if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
          hdr=false;
          renderer.setRenderTarget(last);
        }
        await compile();
      }finally{renderer.setRenderTarget(last);}
    },
    setTheme(value){uniforms.night.value=Number(value==='moonlight');},
    setQuality(level){
      const next=level==='high'?maxSamples:Math.min(2,maxSamples);
      if(samples===next)return;
      main.dispose();main.samples=samples=next;
    },
    draw(render,view){
      if(!hdr)return render();
      resize();
      const last=renderer.getRenderTarget();
      try{
        renderer.setRenderTarget(main);render();
        uniforms.beam.value.copy(sun.position).normalize();
        uniforms.sunDepth.value=sun.shadow.map?.texture??null;
        const metres=camera.position.distanceTo(controls.target);
        uniforms.focus.value=metres;
        // A hand-composed view always stays sharp after orbit or zoom.
        const stillLife=view==='tea'||view==='bell';
        uniforms.aperture.value=stillLife?Math.min(3.1,canvas.height*.0021):0;
        renderer.setRenderTarget(light);renderer.render(gather.scene,screen);
        renderer.setRenderTarget(last);renderer.render(output.scene,screen);
      }finally{if(renderer.getRenderTarget()!==last)renderer.setRenderTarget(last);}
    },
    dispose(){main.dispose();light.dispose();gather.dispose();output.dispose();},
    stats:()=>({hdr,samples,aperture:uniforms.aperture.value,width:main.width,height:main.height}),
  };
}
