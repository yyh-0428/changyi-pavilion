// Terrain graph drainage: route rainfall downhill on the actual radial mesh.
// The shoreline and original skyline crests are protected; carve only inland
// slopes, with a bounded incision proportional to contributing area and slope.
import {TERRAIN_ROWS,TERRAIN_SEGMENTS,surfaceAt} from './distant-landscape.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function refineTerrainRelief(source){
 const p=source.position, n=p.length/3, count=TERRAIN_SEGMENTS, flow=new Float32Array(n), slope=new Float32Array(n), next=new Int32Array(n).fill(-1);
 const order=Array.from({length:n},(_,i)=>i).sort((a,b)=>p[3*b+1]-p[3*a+1]);
 for(let i=0;i<n;i++){
  const row=Math.floor(i/count),col=i%count,x=p[3*i],y=p[3*i+1],z=p[3*i+2];
  flow[i]=Math.max(1,Math.hypot(x,z)/150); let best=0;
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
   if(!dr&&!dc||row+dr<0||row+dr>=TERRAIN_ROWS)continue;
   const j=(row+dr)*count+(col+dc+count)%count,dy=y-p[j*3+1],distance=Math.hypot(x-p[j*3],z-p[j*3+2]);
   const s=dy/Math.max(.001,distance);if(s>best){best=s;next[i]=j;}
  }slope[i]=best;
 }
 for(const i of order){const j=next[i];if(j>=0)flow[j]+=flow[i];}
 const raw=new Float32Array(n);
 for(let i=0;i<n;i++){
  const x=p[i*3],y=p[i*3+1],z=p[i*3+2],r=Math.hypot(x,z);
  raw[i]=1.85*smooth((r-135)/42)*smooth((y-3)/6)*smooth((slope[i]-.045)/.35)*smooth(Math.log1p(flow[i])/5.0)*smooth((510-r)/25);
 }
 const position=p.slice();let changed=0,maxIncision=0,removed=0;
 // Spread a fraction of the incision to neighboring samples; the channel
 // remains continuous instead of becoming a row of disconnected pits.
 for(let i=0;i<n;i++){
  if(raw[i]===0)continue;const row=Math.floor(i/count),col=i%count;
  let sum=0,k=0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc||row+dr<0||row+dr>=TERRAIN_ROWS)continue;sum+=raw[(row+dr)*count+(col+dc+count)%count];k++;}
  const cut=raw[i]*.8+Math.min(raw[i],sum/Math.max(1,k))*.2;position[3*i+1]-=cut;
  if(cut>1e-5){changed++;maxIncision=Math.max(maxIncision,cut);removed+=cut;}
 }
 return {...source,position,relief:true,reliefMetrics:{changed,maxIncision,meanIncision:removed/Math.max(1,changed)}};
}
export function reprojectForestSites(sites,terrain){return sites.map(site=>{const hit=surfaceAt(terrain,site.x,site.z);if(!hit)throw Error('Forest root left terrain');return {...site,y:hit.y,hit};});}
