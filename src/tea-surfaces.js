import * as THREE from 'three';

// LatheGeometry keeps a non-unit final meridian normal. Normalize before
// choosing planar versus cylindrical UVs. Remove collapsed pole triangles.
export function turnedSurface(profile,segments){
  const g=new THREE.LatheGeometry(profile.map(p=>new THREE.Vector2(...p)),segments);
  g.normalizeNormals();
  const indices=[],ids=g.index.array,n=profile.length;
  for(let i=0;i<ids.length;i+=3){
    const a=ids[i],b=ids[i+1],c=ids[i+2];
    if(Number(!profile[a%n][0])+Number(!profile[b%n][0])+Number(!profile[c%n][0])<2)
      indices.push(a,b,c);
  }
  g.setIndex(indices);
  return g;
}

export function tableUV(g){
  const {position:p,normal,uv}=g.attributes;
  for(let j=0;j<p.count;j++){
    if(Math.abs(normal.getY(j))>.67)uv.setXY(j,(p.getX(j)+.11)/.45,(p.getZ(j)+.32)/1.55);
    else uv.setXY(j,uv.getX(j)*6,p.getY(j)*3);
  }
}

// Computed in model metres. Intersect a vertical ray with the rising inside
// wall, then attenuate the diffuse return from the bowl along both paths.
export function teaReturn(r,profile,scale=1){
  const wall=profile.slice(-8);
  let bottom=.021;
  for(let i=1;i<wall.length;i++){
    const [a,ha]=wall[i-1],[b,hb]=wall[i];
    if(r>=b&&r<=a){bottom=hb+(ha-hb)*(r-b)/(a-b);break;}
  }
  const path=2*scale*Math.max(.001,.070-bottom);
  return [6.1,14.1,35.7].map(k=>Math.exp(-k*path));
}

export function fallenPetal(seed){
  const g=new THREE.PlaneGeometry(1,1,6,7);
  const {position:p}=g.attributes,colors=[];
  for(let i=0;i<p.count;i++){
    const u=2*p.getX(i),t=p.getY(i)+.5;
    const width=.00045+.0105*Math.sin(Math.PI*t)**.52*(.68+.56*t);
    const tilt=u*(.54+.42*Math.sin(seed));
    p.setXYZ(i,u*width+.002*t*t,.0001+.0018*u*u*t+.0027*t**4*(1+tilt)+.00044*(1-t),
      .014-.028*t+.0025*Math.exp(-u*u*18)*t**6);
    colors.push(.76+.24*t,.34+.61*t,.55+.42*t);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}

export function infuseTea(material,scale){
  const before=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,...rest){
    before.call(this,shader,...rest);
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      vec3 teaWorld=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 teacup=vec2(teaWorld.x+.65,abs(teaWorld.z+.705)-.315)/${scale};
      float radius=length(teacup);
      float meniscus=smoothstep(.074,.081,radius);
      float bowlSky=smoothstep(-.022,.071,teacup.y*.52+teacup.x);
      diffuseColor.rgb*=mix(vec3(.69,.58,.45),vec3(1.34,1.17,1.09),bowlSky);
      diffuseColor.rgb*=1.-.29*meniscus;
      roughnessFactor=mix(.047,.093,meniscus);`)
      .replace('#include <opaque_fragment>',`
        // Thin-film edge reflects more of the shaded inside of the cup.
        float rimGlint=smoothstep(.0775,.0815,radius)*(1.-smoothstep(.0815,.083,radius));
        outgoingLight+=vec3(.168,.107,.029)*rimGlint*(.39+.61*bowlSky);
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey=()=>key+'|tea-infusion-52';
}

// Shadows of cup feet on saucers, pigment pooling at the shoulder and
// thrown glaze bands. Band-limit the finer turning marks at screen scale.
export function installGlaze(material,cupScale,potScale){
  const old=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,...args){
    old.call(this,shader,...args);
    shader.vertexShader='varying vec3 vKiln;\n'+shader.vertexShader.replace('#include <project_vertex>',
      'vKiln=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
    shader.fragmentShader='varying vec3 vKiln;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      vec3 w=vKiln;
      float h=w.y-1.435;
      float r=length(vec2(w.x+.65,abs(w.z+.705)-.315))/${cupScale};
      float cup=1.-smoothstep(.115,.122,r);
      float s=length(w.xz+vec2(.60,.70))/${potScale};
      float cupH=h/${cupScale};
      float seat=(1.-smoothstep(.016,.022,cupH))*cup*(1.-smoothstep(.042,.064,r));
      float shoulder=1.-smoothstep(.0,.026,abs(mix(h,cupH,cup)-.041));
      float rim=cup*smoothstep(.092,.106,cupH);
      float lid=(1.-smoothstep(.064,.076,s))*(1.-smoothstep(.001,.005,abs((h-.027)/${potScale}-.151)));
      float foot=(1.-smoothstep(.008,.032,h))*(1.-cup);
      float phase=h*1120.+.31*sin(w.x*137.+w.z*91.);
      float rings=sin(phase)*(1.-smoothstep(.9,3.1,fwidth(phase)));
      float tone=.008*rings+.021*sin(w.x*93.-h*124.)*cos(w.z*83.+h*51.);
      float pool=clamp(.57*shoulder+.42*foot+.18*cos(phase*.059)*sin(w.z*76.),0.,1.);
      diffuseColor.rgb*=vec3(1.+tone)*mix(vec3(1.),vec3(.46,.71,.69),pool);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.79,.64),rim*.36);
      diffuseColor.rgb*=1.-.56*seat-.42*lid;
      roughnessFactor=clamp(roughnessFactor+.022*rings+.023*shoulder-.038*pool,.14,.32);`);
  };
  material.customProgramCacheKey=()=>key+'|celadon-v45';
}
