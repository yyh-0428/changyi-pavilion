import * as THREE from 'three';
import {turnedSurface} from './tea-surfaces.js';
import {detailRandom} from './surface-finishing.js';

const v=(...a)=>new THREE.Vector3(...a);
export function dressLantern({mesh,tube,group,brass,bamboo}){
  // The cap and lower socket each turn back against the rim of the paper.
  const top=[[0,-.027],[.084,-.027],[.089,-.023],[.089,-.018],[.081,-.014],
    [.08,.003],[.084,.006],[.084,.011],[.078,.015],[.062,.016],[.046,.024],
    [.035,.037],[.024,.041],[0,.041]];
  for(const sign of [-1,1]){
    const g=turnedSurface(top,20);
    if(sign===-1)g.rotateX(Math.PI);
    const y=sign===1?-.25:-.81;
    mesh(g,brass,v(0,y,0),group).name='悬灯·卷沿铜座';
    const lip=new THREE.TorusGeometry(.077,.0031,5,22).rotateX(Math.PI*.5);
    mesh(lip,bamboo,v(0,y+sign*.018,0),group).name='悬灯·竹编收边';
  }
  const brassKnot=turnedSurface([[0,-.885],[.011,-.885],[.015,-.881],[.013,-.876],
    [.008,-.874],[.007,-.851],[.010,-.849],[.01,-.846],[0,-.846]],16);
  mesh(brassKnot,brass,null,group).name='悬灯·坠扣';
  const knot=turnedSurface([[0,-.914],[.012,-.914],[.019,-.908],[.020,-.899],[.016,-.89],
    [.007,-.884],[0,-.884]],16);
  mesh(knot,bamboo,null,group).name='悬灯·穗头';
  mesh(new THREE.TorusGeometry(.015,.0035,5,16).rotateX(Math.PI/2),brass,v(0,-.911,0),group);
  for(let j=0;j<18;j++){
    const a=j*Math.PI/9,r=.017+.008*detailRandom(j,5),length=.142+.022*detailRandom(j,8);
    const point=t=>v(Math.cos(a)*r*(.51+.57*t)+.004*t*t,-.906-length*t,Math.sin(a)*r*(.54+.54*t)+.011*t*t);
    const strand=tube([point(0),point(.46),point(1)],.0036,bamboo,group,4,4);
    strand.name='悬灯·散丝垂穗';
    const p=strand.geometry.attributes.position,data=[];
    for(let i=0;i<p.count;i++){
      const t=THREE.MathUtils.clamp((-.906-p.getY(i))/length,0,1);
      data.push(.59+.4*t,.10+.13*t,.12+.09*t);
    }
    strand.geometry.setAttribute('color',new THREE.Float32BufferAttribute(data,3));
  }
}

// Use the unscaled fabric coordinates for piping and backlighting.
// The linen repeat belongs to the woven thread texture alone.
export function shadeGauze(shader){
  shader.vertexShader='varying vec2 vFabricUV;\n'+shader.vertexShader
    .replace('#include <uv_vertex>','#include <uv_vertex>\n vFabricUV=uv;');
  if(!shader.fragmentShader)return;
  shader.fragmentShader='varying vec2 vFabricUV;\n'+shader.fragmentShader
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec2 edgeDist=min(vFabricUV,1.-vFabricUV)*vec2(.76,2.59);
      float edging=min(edgeDist.x,edgeDist.y*.54);
      float px=max(.0004,fwidth(edging)*.56);
      float hem=1.-smoothstep(.012-px,.012+px,edging);
      float stitch=1.-smoothstep(.00072,.00072+px,abs(edging-.009));
      float weight=1.-smoothstep(.0,.31,abs(vFabricUV.y-.388));
      float thin=abs(dot(normalize(vNormal),normalize(vViewPosition)));
      float pleat=.5+.5*sin(23.7*vFabricUV.x+.42*sin(vFabricUV.y*7.2));
      float fabricThickness=.74+.64*weight+.62*(1.-thin)+.14*pleat+.67*hem;
      diffuseColor.a=clamp(1.-exp(-diffuseColor.a*fabricThickness*1.3),.19,.93);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.91,.78,.56),.47*hem+.45*stitch);`)
    .replace('#include <aomap_fragment>',`#include <aomap_fragment>
      #if NUM_DIR_LIGHTS > 0
        float opposite=max(0.,-dot(normal,directionalLights[0].direction));
        reflectedLight.indirectDiffuse+=diffuseColor.rgb*directionalLights[0].color*
          opposite*(.049-.028*hem)*(1.-.4*weight);
      #endif`);
}
