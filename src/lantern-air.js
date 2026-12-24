import {RENDER_LAYERS} from './render-pipeline.js';
import * as THREE from 'three';

// Short-range atmospheric scatter around the actual moving light positions.
// One instanced draw, depth-tested against opaque geometry before lens scatter.
export function lanternAir(positions){
  const g=new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(1,1));
  const lights=new THREE.InstancedBufferAttribute(new Float32Array(positions.length*3),3);
  g.setAttribute('source',lights);
  g.instanceCount=positions.length;
  const m=new THREE.ShaderMaterial({
    uniforms:{lume:{value:.42}},depthWrite:false,transparent:true,blending:THREE.AdditiveBlending,
    vertexShader:`attribute vec3 source; varying vec2 d; varying float nearFade;
      void main(){
        vec4 p=viewMatrix*vec4(source,1.);
        nearFade=smoothstep(.48,1.6,-p.z);
        d=position.xy*2.;
        p.z+=.105;
        p.xy+=position.xy*2.05;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`uniform float lume; varying vec2 d; varying float nearFade;
      void main(){
        float r2=dot(d,d);
        float scatter=(.26*exp(-14.*r2)+.105*exp(-3.6*r2))*(1.-smoothstep(.52,1.,r2));
        gl_FragColor=vec4(1.,.53,.19,lume*scatter*nearFade);
      }`
  });
  const mesh=new THREE.Mesh(g,m);mesh.name='灯畔·微光';mesh.frustumCulled=false;
  // Main and reflected image only.
  mesh.layers.set(RENDER_LAYERS.aboveWater);
  function sync(){for(let i=0;i<positions.length;i++)positions[i].toArray(lights.array,i*3);lights.needsUpdate=true;}
  sync();
  return {mesh,sync,setTheme(value){m.uniforms.lume.value=value==='moonlight'?1.48:.63;}};
}
