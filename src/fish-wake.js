import { WATER_LEVEL } from './water-optics.js';
import { bottomHeight } from './fish-habitat.js';

// A small, world-aligned optical slope field. A submerged swimmer generates a
// weak trailing disturbance, not a surface boat's Kelvin wake. This is a
// bounded analytic approximation, not a Navier–Stokes/free-surface solver.
export const WAKE_SIZE=192, WAKE_HALF=18, WAKE_SLOPE=.10, WAKE_STRIDE=6;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
export function wakeAmplitude(depth,speed,size){
  if(!Number.isFinite(depth+speed+size)||depth<0||speed<=.015||size<=0)return 0;
  return .020*clamp(size/.60,.5,1.4)*clamp(speed/.46,0,1.4)**2*Math.exp(-3.2*depth);
}
// Height gradient in the fish's local trailing/lateral axes. Both envelope
// derivatives are included, so the slope does not jump at the edge.
export function wakeSample(s,l,length,amplitude,out){
  out[0]=out[1]=out[2]=0;
  if(s<=0||s>=length)return out;
  const w=.22+.31*s,r=l/w;
  if(Math.abs(r)>=1)return out;
  const q=Math.PI*s/length,e=Math.sin(q),e2=e*e,side=1-r*r,side2=side*side;
  const rr=Math.sqrt(l*l+.04),k=6.8,phase=k*(s-.74*(rr-.2)),c=Math.cos(phase),sn=Math.sin(phase);
  const env=e2*side2,ds=Math.sin(2*q)*Math.PI/length*side2+e2*4*side*r*r*.31/w,dl=-e2*4*side*r/w;
  out[0]=amplitude*env*c;
  out[1]=amplitude*(ds*c-env*k*sn);
  out[2]=amplitude*(dl*c+env*k*.74*l/rr*sn);
  return out;
}
export function createWakeField({size=WAKE_SIZE,half=WAKE_HALF,shoreMask=true}={}){
  const cell=2*half/size,coords=Float32Array.from({length:size},(_,i)=>-half+(i+.5)*cell);
  const slopeX=new Float32Array(size*size),slopeZ=new Float32Array(size*size),mask=new Float32Array(size*size),data=new Uint8Array(size*size*4),sample=new Float64Array(3);
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const at=j*size+i;mask[at]=shoreMask?smooth(.02,.38,WATER_LEVEL-bottomHeight(coords[i],coords[j])):1;
    data[at*4]=data[at*4+1]=128;data[at*4+3]=255;
  }
  let stats={sources:0,visited:0,maxSlope:0,ms:0,updates:0};
  function update(fish){
    const start=performance.now();slopeX.fill(0);slopeZ.fill(0);let sources=0,visited=0,maxSlope2=0;
    for(let f=0;f+WAKE_STRIDE<=fish.length;f+=WAKE_STRIDE){
      const x=fish[f],y=fish[f+1],z=fish[f+2],yaw=fish[f+3],speed=fish[f+4],scale=fish[f+5];
      if(!Number.isFinite(x+y+z+yaw+speed+scale))continue;
      const amp=wakeAmplitude(WATER_LEVEL-y,speed,scale);if(amp<.00012)continue;
      const length=clamp(1.5+speed*2.3,1.5,2.8),width=.22+.31*length,fx=Math.cos(yaw),fz=Math.sin(yaw),sx=-fz,sz=fx;
      const endX=x-fx*length,endZ=z-fz*length;
      const i0=Math.max(0,Math.floor((Math.min(x,endX)-width+half)/cell)),i1=Math.min(size-1,Math.ceil((Math.max(x,endX)+width+half)/cell));
      const j0=Math.max(0,Math.floor((Math.min(z,endZ)-width+half)/cell)),j1=Math.min(size-1,Math.ceil((Math.max(z,endZ)+width+half)/cell));
      if(i0>i1||j0>j1)continue;sources++;
      for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){
        visited++;const at=j*size+i;if(mask[at]===0)continue;
        const dx=coords[i]-x,dz=coords[j]-z,s=-(dx*fx+dz*fz),l=dx*sx+dz*sz;
        wakeSample(s,l,length,amp,sample);
        // The normal is minus the gradient, not the gradient itself.
        slopeX[at]+=(fx*sample[1]-sx*sample[2])*mask[at];slopeZ[at]+=(fz*sample[1]-sz*sample[2])*mask[at];
      }
    }
    for(let at=0;at<slopeX.length;at++){
      const x=slopeX[at],z=slopeZ[at],mag2=x*x+z*z;
      const factor=mag2>WAKE_SLOPE*WAKE_SLOPE?WAKE_SLOPE/Math.sqrt(mag2):1;
      maxSlope2=Math.max(maxSlope2,mag2);
      data[at*4]=128+Math.round(x*factor/WAKE_SLOPE*127);data[at*4+1]=128+Math.round(z*factor/WAKE_SLOPE*127);
    }
    stats={sources,visited,maxSlope:Math.min(WAKE_SLOPE,Math.sqrt(maxSlope2)),ms:performance.now()-start,updates:stats.updates+1};return data;
  }
  return {data,size,half,update,stats:()=>({...stats})};
}
