// Linear HDR radiance. A genuine 3D density field is integrated along each ray,
// once per environment face, then reused by the sky, water and IBL. No sprites.
export const cloudVertex = /* glsl */`
  varying vec3 ray;
  void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
`;
export const cloudFragment = /* glsl */`
  varying vec3 ray;
  uniform vec3 lightDir;
  uniform float night;
  uniform int steps;
  float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fbm(vec3 p){float f=0.0,a=.55;for(int i=0;i<4;i++){f+=a*noise(p);p=p*2.08+vec3(17.1,11.7,8.3);a*=.47;}return f;}
  float density(vec3 p){
    float h=(p.y-680.0)/680.0;
    float cover=noise(vec3(p.xz*.00073,4.7));
    float base=smoothstep(0.0,.13,h)*(1.0-smoothstep(.52,1.0,h));
    float body=fbm(p*vec3(.0032,.0042,.0032)+vec3(9.0,4.0,7.0));
    float erosion=noise(p*.016);
    // A gently thinning opening in the selected night's weather, not a moon
    // drawn over clouds. The same 3D density also controls internal lighting.
    float opening=0.0;
    if(night>.5)opening=smoothstep(.976,.998,dot(normalize(p),lightDir));
    return max(0.0,(body-.48+(cover-.50)*.68-(1.0-base)*.27-erosion*.075))*base*3.2*(1.0-.88*opening);
  }
  vec3 clearSky(vec3 d){
    float h=max(0.0,d.y),mu=max(0.0,dot(d,lightDir));
    vec3 horizon=mix(vec3(.55,.65,.73),vec3(.032,.052,.077),night);
    vec3 zenith=mix(vec3(.070,.195,.405),vec3(.0035,.008,.020),night);
    vec3 c=mix(horizon,zenith,pow(h,.48));
    c+=vec3(.062,.022,.005)*(1.0-night)*exp(-h*10.0);
    c+=mix(vec3(.55,.30,.12),vec3(.020,.036,.066),night)*pow(mu,9.0)*(1.0-.55*h);
    c+=mix(vec3(1.3,.78,.35),vec3(.055,.075,.105),night)*pow(mu,100.0);
    // High-frequency celestial detail is composited from this probe's transmission.
    return mix(c,mix(vec3(.19,.23,.19),vec3(.008,.013,.017),night),smoothstep(0.0,.16,-d.y));
  }
  void main(){
    vec3 d=normalize(ray), sky=clearSky(d);
    float transmission=1.0;
    if(d.y>.018){
      float a=680.0/d.y,b=min(1360.0/d.y,12500.0),len=max(0.0,b-a),ds=len/float(steps);
      vec3 sum=vec3(0.0);float tr=1.0;
      float mu=dot(d,lightDir),g=.52;
      // Stable stratified offset suppresses repeated ray-step bands at grazing angles.
      float jitter=.12+.76*hash(d*8192.0);
      float phase=(1.0-g*g)/pow(max(.18,1.0+g*g-2.0*g*mu),1.5);
      for(int i=0;i<48;i++){
        if(i>=steps||tr<.012||ds<=0.0)break;
        vec3 p=d*(a+(float(i)+jitter)*ds);float den=density(p);
        if(den>.001){
          float tau=0.0;
          for(int j=0;j<3;j++){float s=45.0+float(j)*125.0;tau+=density(p+lightDir*s)*125.0;}
          float sunT=exp(-tau*.008);
          vec3 ambient=mix(vec3(.22,.30,.42),vec3(.012,.022,.039),night);
          vec3 sun=mix(vec3(1.5,1.15,.82),vec3(.052,.069,.105),night);
          vec3 lighting=ambient*(.56+.44*exp(-den*2.7))+sun*(.12+.88*sunT)*(.67+.22*phase);
          float absorb=1.0-exp(-den*ds*.008);
          sum+=tr*absorb*lighting;tr*=1.0-absorb;
        }
      }
      float horizonFade=smoothstep(.045,.20,d.y);
      sky=mix(sky,sky*tr+sum,horizonFade);
      transmission=mix(1.0,tr,horizonFade);
    }
    gl_FragColor=vec4(sky,mix(1.0,transmission,night));
  }
`;
