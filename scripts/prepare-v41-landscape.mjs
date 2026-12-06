// Stand-alone diagnostic: V39 and V40 use the exact same geometry, atlases and cameras.
import {mkdir,writeFile} from 'node:fs/promises';
import {makeDistantLandscape,forestSites,landscapeColors,makeForestGeometry,combineLandscapeAndForest,landscapeDetailWeights,landscapeGroundCover} from '../src/distant-landscape.js';
import {makeForestAtlas} from '../src/forest-atlas-v37.js';
import {installLandscapeDetail} from '../src/landscape-detail-v25.js';
import {installLandscapeSurfaceV40} from '../src/landscape-surface-v40.js';
import {bakeLandscapeReference,installLandscapeAir} from '../src/landscape-air-v39.js';
import {installLandscapeAirV41} from '../src/landscape-air-v41.js';
import {refineTerrainRelief,reprojectForestSites} from '../src/mountain-relief-v41.js';
import {createValleyFlow,valleyFlowGLSL} from '../src/valley-flow-v41.js';
import {makeGroundCanopy} from '../src/ground-canopy-v39.js';
import {makeForestUnderstory,appendForestUnderstory} from '../src/forest-understory-v39.js';
import {bakeUnderstoryContact} from '../src/forest-contact-v40.js';
import {mistDaySkyFragment,mistNightSky} from '../src/valley-flow-v41.js';
import {nightSkyVertex,nightSkyFragment} from '../src/night-sky-v28.js';
const out=process.argv[2];await mkdir(out,{recursive:true});
const original=makeDistantLandscape(),data=refineTerrainRelief(original),p=data.position,idx=data.index,norm=new Float32Array(p.length);
for(let i=0;i<idx.length;i+=3){const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3,u=[p[b]-p[a],p[b+1]-p[a+1],p[b+2]-p[a+2]],v=[p[c]-p[a],p[c+1]-p[a+1],p[c+2]-p[a+2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];for(const j of [a,b,c])for(let k=0;k<3;k++)norm[j+k]+=n[k];}
for(let i=0;i<norm.length;i+=3){const m=Math.hypot(norm[i],norm[i+1],norm[i+2])||1;for(let j=0;j<3;j++)norm[i+j]/=m;}
const write=(name,a)=>writeFile(`${out}/${name}.bin`,Buffer.from(a.buffer,a.byteOffset,a.byteLength));
const under=makeForestUnderstory(data),forest=appendForestUnderstory(makeForestGeometry(data,reprojectForestSites(forestSites(original),data),{withSprigs:true}),under);
const m=combineLandscapeAndForest(data,{sunset:landscapeColors(data,norm,'sunset'),moonlight:landscapeColors(data,norm,'moonlight')},forest);
const weights=landscapeDetailWeights(data,norm,m),ground=landscapeGroundCover(data,norm,m);
await write('position',m.position);await write('index',m.index);await write('terrain',weights);await write('forest',m.forestDetail);await write('ground-cover',ground);await write('ground-atlas',makeGroundCanopy().bytes);
for(const pine of [false,true])await write(pine?'pine':'broad',makeForestAtlas(pine).bytes);
const baseline={position:m.position,colors:{sunset:m.colors.sunset.slice(),moonlight:m.colors.moonlight.slice()}};
// Bake contact on V40 only; preserve reference V39 radiance for A/B.
const contact=bakeUnderstoryContact(m,data,under);
bakeLandscapeReference(baseline,[]);bakeLandscapeReference(m,forest.sprigs);
let underwaterDifference=0,changed=0;for(let i=0;i<p.length;i+=3){if(m.colors.sunset[i]!==baseline.colors.sunset[i])changed++;if(p[i+1]<=-.15)for(const theme of ['sunset','moonlight'])for(let c=0;c<3;c++)underwaterDifference=Math.max(underwaterDifference,Math.abs(m.colors[theme][i+c]-baseline.colors[theme][i+c]));}
for(const [name,model] of [['v39',baseline],['v41',m]])for(const theme of ['sunset','moonlight'])await write(`${name}-${theme}`,model.colors[theme]);
const vert=`attribute vec3 position; attribute vec3 color; uniform mat4 vp,modelMatrix; uniform vec3 cameraPosition; varying vec3 vColor;
void main(){vColor=color;vec3 transformed=position;
#include <begin_vertex>
#include <project_vertex>
}`;
const frag=`uniform vec3 cameraPosition; varying vec3 vColor; out vec4 fragColor;
void main(){vec4 diffuseColor=vec4(1.);
#include <color_fragment>
if(diffuseColor.a<.5)discard;
vec3 outgoingLight=diffuseColor.rgb;
#include <opaque_fragment>
}`;
for(const [name,air] of [['v39',installLandscapeAir],['v41',installLandscapeAirV41]]){
 const detail=name==='v41'?installLandscapeSurfaceV40:installLandscapeDetail;const material=detail({customProgramCacheKey:()=>''},[null,null],{texture:null,night:{value:0}});air(material,{value:0});
 const shader={vertexShader:vert,fragmentShader:frag,uniforms:{}};material.onBeforeCompile(shader);await writeFile(`${out}/${name}.vert`,shader.vertexShader);await writeFile(`${out}/${name}.frag`,shader.fragmentShader);
}
const sprig=installLandscapeAirV41({},{value:0},true),s={vertexShader:vert.replace('attribute vec3 position;','attribute vec3 position; attribute mat4 instanceMatrix; attribute vec3 instanceColor;'),fragmentShader:frag,uniforms:{}};sprig.onBeforeCompile(s);await writeFile(`${out}/sprig41.vert`,s.vertexShader);await writeFile(`${out}/sprig41.frag`,s.fragmentShader);
await writeFile(`${out}/mist.glsl`,valleyFlowGLSL);await writeFile(`${out}/sky.vert`,nightSkyVertex);await writeFile(`${out}/sky-day.frag`,mistDaySkyFragment);await writeFile(`${out}/sky-night.frag`,mistNightSky(nightSkyFragment));
const flow=createValleyFlow(data);await write('flow-0',flow.bytes);flow.update(24);await write('flow-24',flow.bytes);
const metrics={relief:data.reliefMetrics,triangles:m.index.length/3,trees:forest.sites.length,understory:forest.understorySites,changed,underwaterDifference,contact};await writeFile(`${out}/metrics-v41.json`,JSON.stringify(metrics,null,2));console.log(metrics);
