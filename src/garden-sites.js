import {bankLamp} from './peak-lamp.js';
import {stampCourt} from './court-layout.js';
// Plan coordinates are in metres. The large lawn has a long diagonal view
// to the doorway. Keep its centre open and place a sitting stone off the walk.
import { PEACH_SITES } from './plant-layout.js';
import { detailRandom } from './surface-finishing.js';

export const lawnY = z => z < 8 ? -.045 : -.070;
export const peaks = [
  // x,z, width,height,depth, bearing, shape
  [-.65,19.40,1.77,2.28,1.18,.69,0],
  [8.93,17.75,1.27,1.42,.91,-.83,1],
  [4.96,1.29,2.70,2.85,.95,1.055,2],
];
// Low companions follow the direction of the strata and taper into the sod.
export const beds = [
  [ .47,19.15,.88,.93,.55,.74],[-1.59,19.90,.74,.78,.61,.43],
  [-2.13,20.52,.92,.42,.53,.88],[1.31,18.94,.54,.47,.44,-.32],
  [-.06,20.02,.53,.48,.43,-.71],[1.93,19.28,.40,.32,.31,.17],
  [-2.92,16.08,.73,.58,.48,.22],[-3.82,16.32,.48,.36,.38,.6],
  [8.24,18.52,.66,.55,.42,.96],[9.57,17.61,.63,.48,.51,-.34],
  [9.13,18.23,.45,.34,.33,-.3],[8.64,19.10,.38,.23,.28,.32],
  [.51,14.77,.59,.52,.40,1.04],[-.01,15.26,.48,.30,.37,-.96],
  [-2.16,22.87,.648,.616,.47,.32],[-2.32,23.60,.403,.34,.33,-.93],
  [2.55,27.96,1.18,.93,.75,.33],[1.43,28.47,.87,.52,.57,.65],
  [3.53,28.07,.51,.42,.47,1.17],[9.48,26.86,.65,.51,.54,-.21],
  [-6.94,17.51,1.08,.79,.71,.27],[-6.17,17.97,.74,.41,.46,.57],
  [5.09,1.16,.58,.42,.39,.89],[4.55,2.32,.44,.31,.29,.25],
  [-2.45,4.04,.68,.64,.43,.14],[-1.85,4.23,.42,.41,.35,-.2],
  [-4.78,1.83,.58,.43,.46,.58],[-4.95,1.17,.42,.58,.38,-.76],
  [-1.32,-4.37,.79,.64,.42,.31],[-.51,-4.45,.49,.37,.35,.1],
  [2.54,-3.97,.49,.46,.32,-.15],
];
// Long axes across the stride. Smaller pads alternate sides of a worn track.
export const steps=[
  [5.49,20.68,.248,.104,.409,.32], [4.98,20.83,.202,.091,.326,.16],
  [4.49,21.12,.247,.092,.388,.58], [4.03,21.31,.194,.088,.319,.28],
  [3.51,21.50,.242,.097,.364,.18], [2.98,21.49,.236,.095,.318,-.12],
  [2.49,21.38,.199,.085,.294,.08], [1.96,21.49,.247,.091,.396,.25],
  [1.43,21.53,.205,.097,.287,.31], [ .92,21.84,.256,.102,.366,.41],
  [ .42,22.04,.208,.092,.317,.30], [-.13,22.38,.265,.093,.402,.49]
];
export const seat=[-.17,23.31,1.06,.144,.337,.20];

// One CPU field feeds both the 16 texels/m turf and its instanced blades.
// Stamp only a local rectangle for each feature, never scan every rock for
// every root. The texture origin is chosen so the south bank cannot wrap.
export function groundPlan(path){
  const size=1024,ppm=16,cut=new Uint8Array(size*size),shade=new Uint8Array(size*size);
  function stamp(x,z,rx,rz,a,falloff,strength,shadow){
    const c=Math.cos(a),s=Math.sin(a),rad=Math.max(rx,rz)+falloff;
    const x0=(x+32)*ppm-.5,z0=(z+16)*ppm-.5,n=rad*ppm;
    for(let j=Math.ceil(z0-n);j<=z0+n;j++)for(let i=Math.ceil(x0-n);i<=x0+n;i++){
      const dx=(i-x0)/ppm,dz=(j-z0)/ppm;
      const u=(dx*c-dz*s)/rx,v=(dx*s+dz*c)/rz;
      const dist=(Math.sqrt(u*u+v*v)-1)*Math.min(rx,rz);
      const t=Math.max(0,Math.min(1,1-dist/falloff)),k=j*size+i,f=t*t*(3-2*t);
      cut[k]=Math.max(cut[k],255*strength*f);
      shade[k]=Math.max(shade[k],255*shadow*f*f);
    }
  }
  for(const [x,z,w,,d,a] of peaks)stamp(x,z,w*.45,d*.49,a,.53,1,.63);
  for(const [x,z,rx,,rz,a] of beds)stamp(x,z,rx*.89,rz*.89,a,.39,1,.55);
  for(const [x,z,rx,,rz,a] of steps)stamp(x,z,rx,rz,a,.21,1,.18);
  for(const [x,z,rx,,rz,a] of [seat])stamp(x,z,rx,rz*1.25,a,.44,1,.26);
  for(const {x,z,rootRadius:r} of PEACH_SITES)stamp(x,z,r*.72,r*.78,0,.47,1,.38);
  for(const {x,z} of path)stamp(x,z,.88,.88,0,.37,.96,.28);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    stamp(3.56*Math.sin(a),3.56*Math.cos(a),2.18,.14,a,.21,.88,.45);
  }
  // Soft fringes of the two rolling banks. The actual outline is also used
  // by the planting ray test so the fringe never places roots over water.
  function sample(x,z){
    const tx=(x+32)*ppm-.5,tz=(z+16)*ppm-.5,i=Math.floor(tx),j=Math.floor(tz);
    const u=tx-i,v=tz-j,k=i+size*j;
    return ((1-v)*(cut[k]*(1-u)+cut[k+1]*u)+v*(cut[k+size]*(1-u)+cut[k+size+1]*u))/255;
  }
  stampCourt({stamp});
  stamp(bankLamp.x,bankLamp.z,.232,.232,0,.13,1,.65);
  return {cut,shade,sample,stamp};
}
