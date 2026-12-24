// Convert the artistic albedo curve BEFORE generating mipmaps, so minification
// averages linear radiance, not nonlinear post-filter reflectance.
export const MOON_RADIANCE_SCALE=1.25;
export function prepareMoonRadiance(base64){
  return Uint8Array.from(atob(base64),c=>Math.min(255,Math.round(255*Math.pow(c.charCodeAt(0)*1.10/255,2.3)/MOON_RADIANCE_SCALE)));
}
// Directions are reconstructed from the current render camera. In particular,
// an oblique reflection projection changes only the depth row, not these rays.
// A far-depth triangle is drawn after opaque geometry, never in refraction.
export const nightSkyVertex = /* glsl */`
  varying vec3 skyRay;
  void main(){
    vec2 xy=position.xy;
    vec2 viewXY=(xy+vec2(projectionMatrix[2][0],projectionMatrix[2][1]))/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
    skyRay=transpose(mat3(viewMatrix))*vec3(viewXY,-1.0);
    gl_Position=vec4(xy,1.0,1.0);
  }
`;
export const nightSkyFragment = /* glsl */`
  varying vec3 skyRay;
  uniform samplerCube skyProbe;
  uniform sampler2D moonAtlas;
  uniform vec3 moonDirection,moonRight,moonUp;
  uniform float moonRadius,moonRadianceScale;
  const float TAU=6.283185307179586;
  // Fixed cells on the celestial sphere: no time-dependent shimmer or screen-space drift.
  float starHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  // Quadratic B-spline: translates continuously and forms a partition of unity
  // across pixel centers when the source is subpixel, conserving stellar flux.
  float starPSF(float x){x=abs(x);float edge=max(0.0,1.5-x);return x<.5?.75-x*x:.5*edge*edge;}
  vec3 stars(vec3 d,vec3 rayDx,vec3 rayDy,float footprint,float mu){
    // Coherent longitude wrap. Near the poles fade unresolved sub-cell detail
    // instead of evaluating an increasingly dense and singular longitude grid.
    const vec2 cells=vec2(360.0,180.0);
    vec2 grid=vec2(atan(d.z,d.x)/TAU+.5,asin(clamp(d.y,-1.0,1.0))/3.141592653589793+.5)*cells;
    vec2 cell=floor(grid),f=fract(grid)-.5;
    cell.x=mod(cell.x,cells.x);
    float seed=starHash(vec3(cell,19.1));
    if(seed<.883)return vec3(0.0);
    vec2 shift=(vec2(starHash(vec3(cell,2.1)),starHash(vec3(cell,8.4)))-.5)*.48;
    float cosLat=sqrt(max(.0001,1.0-d.y*d.y));
    vec2 angularCell=vec2(TAU/cells.x*cosLat,3.141592653589793/cells.y);
    float magnitude=starHash(vec3(cell,51.7));
    float sigma=mix(.00016,.00039,pow(magnitude,3.0));
    vec2 delta=(f-shift)*angularCell;
    // Transform the angular displacement to actual pixel coordinates, even
    // for oblique views. Early reject outside the maximum compact support.
    if(length(delta)>4.5*footprint+3.0*sigma)return vec3(0.0);
    vec3 east=vec3(-d.z,0.0,d.x)/cosLat;
    vec3 north=vec3(-d.x*d.y/cosLat,cosLat,-d.z*d.y/cosLat);
    vec2 px=vec2(dot(rayDx,east),dot(rayDx,north));
    vec2 py=vec2(dot(rayDy,east),dot(rayDy,north));
    float determinant=px.x*py.y-px.y*py.x;
    if(abs(determinant)<1e-12)return vec3(0.0);
    vec2 pixel=vec2(py.y*delta.x-py.x*delta.y,px.x*delta.y-px.y*delta.x)/determinant;
    float spread=clamp(1.75*sigma/max(footprint,.000001),1.0,2.0);
    vec2 support=1.5*spread*(abs(px)+abs(py));
    vec2 ratio=support/(.26*angularCell);
    float resolve=1.0-smoothstep(.72,1.0,max(ratio.x,ratio.y));
    vec2 k=pixel/spread;
    float core=starPSF(k.x)*starPSF(k.y)/(spread*spread);
    // In linear HDR, the integral is the intrinsic stellar flux divided by
    // the pixel's solid angle. Keep this independent of pixel alignment.
    float flux=mix(.72,6.4,pow(magnitude,3.2))*TAU*sigma*sigma/abs(determinant);
    float colorSeed=starHash(vec3(cell,74.4));
    vec3 tint=mix(vec3(1.0,.89,.77),vec3(.72,.86,1.0),colorSeed);
    float visibility=smoothstep(.04,.20,d.y)*(1.0-.96*pow(max(0.0,mu),100.0));
    return tint*core*flux*resolve*visibility;
  }
  void main(){
    vec3 d=normalize(skyRay);
    // Derivatives are evaluated unconditionally before divergent branches.
    vec3 rayDx=dFdx(d),rayDy=dFdy(d);
    float footprint=max(length(rayDx),length(rayDy));
    vec4 atmosphere=textureCube(skyProbe,weatherRay(d));
    float mu=dot(d,moonDirection);
    vec2 lunar=vec2(dot(d,moonRight),dot(d,moonUp))/moonRadius;
    vec2 dx=dFdx(lunar),dy=dFdy(lunar);
    float r=length(lunar),aa=clamp(.5*(length(dx)+length(dy)),.002,.5);
    float disk=(1.0-smoothstep(1.0-aa,1.0+aa,r))*step(.99,mu);
    vec3 celestial=vec3(0.0);
    if(d.y>.02)celestial=stars(d,rayDx,rayDy,footprint,mu);
    if(disk>0.0){
      // The runtime atlas contains display-calibrated linear lunar radiance.
      // Explicit gradients keep mip selection valid inside the lunar branch.
      float lunarRadiance=textureGrad(moonAtlas,lunar*.5+.5,dx*.5,dy*.5).r*moonRadianceScale;
      // Local contrast protects mare and crater detail against the ACES shoulder.
      // It is an artistic display calibration, not a change to scene exposure.
      celestial=mix(celestial,vec3(.90,.93,.96)*lunarRadiance,disk);
    }
    // Alpha in the low-resolution probe is effective cloud transmission,
    // including the original horizon fade. Composite in linear HDR once.
    float arc=length(d-moonDirection);
    atmosphere.rgb*=vec3(.65,.99,1.2);
    atmosphere.rgb+=vec3(.215,.408,.56)*exp(-arc*43.)+vec3(.036,.084,.113)*exp(-arc*9.);
    gl_FragColor=vec4(atmosphere.rgb+celestial*atmosphere.a,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
