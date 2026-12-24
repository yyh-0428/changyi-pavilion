// Integrate the upper hemisphere in linear light. RGB is scattered sky
// radiance, A is the remaining path to the disc, moon or stars.
export const cloudVertex=/* glsl */`
 varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`;
export const cloudFragment=/* glsl */`
 varying vec3 ray;
 uniform vec3 lightDir;
 uniform float night;
 uniform int steps;
 uniform highp sampler3D weather;
 float field(vec3 p){
   vec3 k=floor(p),u=p-k;
   return textureLod(weather,(k+.5+u*u*(3.-2.*u))/64.,0.).r;
 }
 float liquid(vec3 p,float detail){
   float h=(p.y-.63)/1.16;
   if(h<=0.||h>=1.)return 0.;
   p.xz+=vec2(.12,.085)*h*h;
   vec3 q=p*4.4+vec3(4.3,7.8,11.8);
   vec3 warp=vec3(field(q),field(q+17.),field(q-11.))-.5;
   vec3 u=p+warp*.162;
   u.xz=mat2(.9063,.4226,-.4226,.9063)*u.xz+vec2(6.18,2.65);
   float sw=field(vec3(u.xz*.89,19.6));
   float lobe=field(u*vec3(2.51,4.51,2.51)+vec3(10.,7.,5.));
   float cap=sw*.42+.58*lobe;
   float apron=smoothstep(.0,.13,h)*(1.-smoothstep(.31,.84,h));
   float body=cap-.679+.041*apron-.64*h*h;
   if(body<-.18)return 0.;
   vec3 f=q*1.67+warp*.48;
   float fold=field(f)*.211+field(f*2.12)*.126+field(f*4.37)*.075;
   float billow=1.-abs(2.*field(f*1.43)-1.);
   float spiral=1.-abs(2.*field(f*3.5)-1.);
   float ragged=.061*(field(f*8.34)-.5)+.036*(field(f*16.7)-.5);
   float density=body+fold-.221+.109*(billow-.66)+.064*(spiral-.62)+ragged*detail;
   return smoothstep(-.044,.098,density)*smoothstep(.0,.091,h);
 }
 vec3 skyAt(vec3 d,float mu){
   float h=max(0.,d.y);
   vec3 low=mix(vec3(.985,.464,.167),vec3(.043,.085,.142),night);
   vec3 high=mix(vec3(.054,.19,.379),vec3(.003,.008,.027),night);
   vec3 c=mix(low,high,1.-exp(-6.7*h));
   c+=mix(vec3(.44,.192,.078),vec3(.026,.043,.076),night)*pow(mu,8.)*exp(-h*1.65);
   c+=mix(vec3(1.7,.45,.042),vec3(.043,.06,.114),night)*pow(mu,102.);
   return mix(c,mix(vec3(.16,.209,.18),vec3(.008,.013,.017),night),smoothstep(.0,.18,-d.y));
 }
 void main(){
   vec3 d=normalize(ray);
   float mu=clamp(dot(d,lightDir),0.,1.);
   vec3 sky=skyAt(d,mu);
   float transmission=1.;
   if(d.y>.066){
     float a=.63/d.y,b=min(1.79/d.y,10.3);
     // At grazing angles increase path samples rather than stretching
     // sparse noise into bands. This cost is paid only when baking.
     int count=steps+int(float(steps)*1.2*(1.-smoothstep(.28,.70,d.y)));
     float ds=max(.0,b-a)/float(count);
     vec3 sum=vec3(0.);
     float tr=1.;
     float phase=.62+.39*pow(mu,5.)+.64*pow(mu,36.);
     float window=1.-smoothstep(.989,.9987,mu);
     for(int i=0;i<88;i++){
       if(i>=count||tr<.007)break;
       float x=(float(i)+.5+.75*(field(d*819.+float(i)*19.)-.5))/float(count);
       // Spend more of the fixed sample budget in the lower cumulus.
       float t=a+(b-a)*x*(.47+.53*x);
       vec3 p=d*t;
       float den=liquid(p,1.)*window;
       if(den<.0005)continue;
       float thick=0.;
       for(int j=0;j<5;j++){
         float w=.038+float(j*j)*.017;
         float l=.019+.038*float(j)+.017*float(j*j*j)/3.;
         thick+=liquid(p+lightDir*l,.0)*w*window;
       }
       float tau=14.*thick;
       float h=clamp((p.y-.63)*1.38,0.,1.);
       float silver=exp(-tau)*(.46+.54*exp(-den*7.));
       float forward=exp(-.28*tau);
       float up=liquid(p+vec3(.0,.125,.0),.0);
       vec3 shade=mix(mix(vec3(.157,.144,.18),vec3(.347,.406,.52),h),
                       mix(vec3(.005,.009,.022),vec3(.029,.054,.10),h),night);
       vec3 scatter=mix(vec3(.47,.15,.052),vec3(.034,.064,.108),night)*forward;
       vec3 direct=mix(vec3(2.21,.911,.34),vec3(.089,.153,.223),night);
       vec3 light=shade*(.94-.47*up)+scatter+direct*phase*silver;
       float fleck=field(p*14.1)*.53+.3*field(p*31.1)+.17*field(p*69.1);
       light*=mix(.78,1.24,fleck);
       float absorb=1.-exp(-den*ds*(.47+1.06*x)*15.);
       sum+=tr*absorb*light;tr*=1.-absorb;
     }
     float horizonFade=smoothstep(.074,.175,d.y);
     sky=mix(sky,sky*tr+sum,horizonFade);
     transmission=mix(1.0,tr,horizonFade);
   }
   gl_FragColor=vec4(sky,transmission);
 }
`;
// Drift the integrated volume along its prevailing wind. Both lake and
// normal cameras use one clock. The celestial bodies stay fixed.
export const skyWind=/* glsl */`
 uniform float skySeconds;
 vec3 weatherRay(vec3 d){
   float span=skySeconds*.043;
   vec2 wind=vec2(.071*sin(span),.051*sin(span*.81+.66)-.03127);
   vec3 q=d;
   q.xz+=wind*max(0.,d.y)*2.5;
   q.y+=.0031*sin(d.x*17.+d.z*8.+span)*smoothstep(.08,.45,d.y);
   return normalize(q);
 }
`;
