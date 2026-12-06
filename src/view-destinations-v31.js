import { overviewComposition,starlightComposition } from './scenic-composition.js';
import { boatInspectionComposition } from './boat-geometry-v30.js';
import { validView } from './view-state-v31.js';
import { WATER_LEVEL } from './water-optics.js';
// Original view endpoints are unchanged. The new boat view alone uses a
// centered projection, and recalculates its framing for the actual aspect.
const fixed=Object.freeze({
 architecture:{position:[8.5,10.1,11],target:[0,5.25,0]},
 inside:{position:[3.5,3.15,7.2],target:[0,2.5,.1]},
 blossom:{position:[-11,6.1,8.4],target:[-3.0,3.4,-.3]},
 garden:{position:[11,6.8,23],target:[1,2.3,6.5]},
 moonGate:{position:[10.65,3.42,24.5],target:[4.7,1.68,16.3]},
 tea:{position:[.45,2.35,.58],target:[-.66,1.52,-.7]},
 fish:{position:[10.8,5.8,12.4],target:[7.2,-.8,5.3]},
});
export function viewDestination(name,theme='sunset',aspect=16/9,mobile=false){
 if(!validView(name))return null;
 if(name==='boat')return boatInspectionComposition(aspect,mobile);
 if(name==='overview')return overviewComposition(theme,mobile);
 if(name==='starlight')return starlightComposition(mobile);
 const {position,target}=fixed[name];
 return {target:[...target],position:!mobile?[...position]:name==='fish'?[10.7,6.8,12.0]:position.map((v,i)=>target[i]+(v-target[i])*1.65)};
}
export function viewLimits(name,target){
 const minDistance=({tea:1.05,fish:2.2,boat:8.3})[name]??3;
 const rise=WATER_LEVEL+.38-target[1];
 return {minDistance,maxDistance:70,minPolarAngle:.22,maxPolarAngle:Math.min(Math.PI/2-.05,Math.acos(Math.max(0,Math.min(.96,rise/minDistance))))};
}
export function viewOffset(name,width,height,mobile){return name==='fish'||name==='boat'?null:mobile?[width,height,0,-height*.045,width,height]:[width,height,-width*.10,0,width,height];}
