import {koiFrame} from './koi-camera.js';
import { overviewComposition,starlightComposition } from './scenic-composition.js';
import { boatInspectionComposition } from './boat-geometry-v30.js';
import { validView } from './view-state-v31.js';
import { WATER_LEVEL } from './water-optics.js';
// The boat and koi use a centred projection. Fit tea to narrow portrait
// screens so the vase and dedication remain visible together.
const fixed=Object.freeze({
 architecture:{position:[8.5,10.1,11],target:[0,5.25,0]},
 inside:{position:[2.3,3.35,8.1],target:[.32,2.74,.1]},
 blossom:{position:[-10.8,4.62,6.3],target:[-2.85,4.01,-1.05]},
 garden:{position:[12.7,8.77,35.8],target:[.52,3.34,16.5]},
 gallery:{position:[-7.72,2.09,9.25],target:[-17.35,1.43,1.32]},
 moonGate:{position:[11.721,3.7332,25.976],target:[4.7,1.68,16.3]},
 tea:{position:[.25,2.55,.44],target:[-.48,1.54,-.68]},
 fish:{position:[9.6,3.85,9.7],target:[6.55,-.31,5.42]},
});
export function viewDestination(name,theme='sunset',aspect=16/9,mobile=false){
 if(!validView(name))return null;
 if(name==='pineCove')return {position:[-8.62,1.76,-6.91],target:[-13.53,1.19,-10.78]};
 if(name==='slate')return {position:[6.69,.76,21.55],target:[5.4,.08,17.31]};
 if(name==='lintel')return {position:[6.2,1.68,19.7],target:[4.57,1.43,16.59]};
 if(name==='moonPath')return {position:[6.24,.96,24.15],target:aspect<.9?[5.16,.64,18.8]:[3.79,.61,18.8]};
 if(name==='fern')return {position:[4.45,.72,25.21],target:[.91,.4,21.06]};
 if(name==='pineGrove')return {position:[-20.52,1.68,11.34],target:[-23.84,1.14,8.83]};
 if(name==='meadow')return {position:[5.64,.68,12.12],target:[2.5,.1,12.81]};
 if(name==='waterline')return {position:[9.15,1.46,10.91],target:[4.4,.71,3.3]};
 if(name==='clouds')return aspect<.9?{position:[29.8,4.2,20.2],target:[.83,1.85,0]}:{position:[17.3,3.68,15.9],target:[0,2.22,-1.7]};
 if(name==='koi')return koiFrame({x:6.04,y:-.74,z:6.30,yaw:-.90,size:.69},aspect);
 if(name==='bell'){
   if(mobile||aspect<.9)return {position:[3.71,4.67,5.34],target:[2.22,4.30,4.14]};
   return {position:[3.39,4.58,5.08],target:[2.13,4.30,3.99]};
 }
 if(name==='rockery'){
   if(theme==='moonlight'){
     // Keep the hanging lamp, the upper opening and the eye collinear.
     // Portrait screens move back along that ray, not along the target ray.
     const r=Math.max(1,Math.min(1.68,.729/aspect));
     const x=4.85+6.66*r,y=2.43-1.06*r,z=1.506+.084*r;
     return {position:[x,y,z],target:[4.89,y-.42*r,1.35]};
   }
   const r=Math.max(1,Math.min(1.74,.68/aspect)),target=[4.9,1.37,1.13];
   return {target,position:target.map((v,i)=>v+[8.04,1.30,6.27][i]*r)};
 }
 if(name==='boat')return boatInspectionComposition(aspect,mobile);
 if(name==='overview'){
   if(aspect<.90){
     if(theme==='moonlight')return {position:[18.3,9.6,25.5],target:[1.6,6.91,0]};
     return {position:[31.8,5.4,18.8],target:[.52,2.94,-.32]};
   }
   return overviewComposition(theme,false);
 }
 if(name==='starlight'&&aspect<.9)return {position:[19.1,10.02,26.31],target:[1.47,7.35,.15]};
 if(name==='starlight')return starlightComposition(mobile);
 // Look diagonally along the cove on narrow screens. The field at the
 // blossom plane must span its two outermost petals as well as the stems.
 if(name==='fish'&&aspect<1.24){
   const target=[5.79,-.36,6.02],scale=Math.max(.73,Math.min(1.65,.462/aspect));
   return {target,position:target.map((v,i)=>v+[4.92,8.50,10.29][i]*scale)};
 }
 if(name==='tea'&&(mobile||aspect<1.14)){
   const target=[-.60,1.54,-.668],scale=Math.min(2.42,Math.max(1.58,.935/aspect));
   return {target,position:target.map((v,i)=>v+[.73,1.01,1.12][i]*scale)};
 }
 const {position,target}=fixed[name];
 return {target:[...target],position:!mobile?[...position]:name==='fish'?[10.7,6.8,12.0]:position.map((v,i)=>target[i]+(v-target[i])*1.65)};
}
export function viewLimits(name,target){
 const minDistance=({koi:1.04,bell:1.065,tea:1.05,fish:2.2,boat:8.3})[name]??3;
 if(name==='koi')return {minDistance,maxDistance:24,minPolarAngle:.10,maxPolarAngle:1.26};
 const rise=WATER_LEVEL+.38-target[1];
 return {minDistance,maxDistance:70,minPolarAngle:.22,maxPolarAngle:Math.min(Math.PI/2-.05,Math.acos(Math.max(0,Math.min(.96,rise/minDistance))))};
}
export function viewOffset(name,width,height,mobile,theme){
 const portrait=mobile||width/height<.90;
 if(['pineCove','moonPath','fern','pineGrove','slate','lintel'].includes(name))return [width,height,0,0,width,height];
 if(name==='meadow')return [width,height,0,height*.027,width,height];
 if(name==='waterline')return [width,height,0,-height*.059,width,height];
 if(name==='clouds')return [width,height,0,-height*(portrait?.19:.264),width,height];
 if(name==='koi')return [width,height,0,height*.029,width,height];
 if(name==='rockery'){
   const r=Math.max(1,Math.min(1.68,.729*height/width));
   const lift=theme==='moonlight'?(1.42-(2.43-1.48*r))/(4.72*r):.01;
   return [width,height,0,-height*lift,width,height];
 }
 if(name==='fish'||name==='boat'||name==='gallery')return null;
 if((name==='overview'||name==='starlight')&&theme==='moonlight'&&width/height<.90){
   const narrow=Math.max(0,Math.min(1,(.46-width/height)*12));
   return [width,height,(name==='overview'?.009:.019)*width+narrow*width*.083,-height*(name==='overview'?.054:.043),width,height];
 }
 if(name==='overview'){
   const aspect=width/height;
   if(theme==='moonlight')return [width,height,-Math.min(.192,.242/aspect)*width,-.046*height,width,height];
   return aspect<.9?[width,height,0,-height*.105,width,height]:[width,height,-.049*width,-.123*height,width,height];
 }
 return portrait?[width,height,0,-height*.045,width,height]:[width,height,-width*.10,0,width,height];
}
