import * as THREE from 'three';
import { meadowNoise,meadowPatch } from './detail-geometry.js';
import { detailRandom } from './surface-finishing.js';
import { PEACH_SITES } from './plant-layout.js';
import {gardenPlantFootprint} from './garden-planting-v33.js';

export const MEADOW_SPACING = .098;

// Use the actual polygon, including inward scallops between shoreline samples.
// An ellipse underfilled outward lobes and put some roots beyond inward ones.
export function polygonClearance(x, z, points) {
  let inside = false, distance2 = Infinity;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const a = points[j], b = points[i], dx = b.x-a.x, dz = b.z-a.z;
    const t = THREE.MathUtils.clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz || 1), 0, 1);
    distance2 = Math.min(distance2, (x-a.x-t*dx)**2+(z-a.z-t*dz)**2);
    if ((a.z>z)!==(b.z>z) && x < (b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x) inside = !inside;
  }
  return Math.sqrt(distance2) * (inside ? 1 : -1);
}

export function pathClearance(x, z, points) {
  let distance2 = Infinity;
  for (let i = 1; i < points.length; i++) {
    const a = points[i-1], b = points[i], dx = b.x-a.x, dz = b.z-a.z;
    const t = THREE.MathUtils.clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz || 1), 0, 1);
    distance2 = Math.min(distance2, (x-a.x-t*dx)**2+(z-a.z-t*dz)**2);
  }
  return Math.sqrt(distance2);
}

export function createMeadowSampler({ islandOutline, shoreOutline, pathPoints, surfaceHeight, cover:optionsCover,groundAt }) {
  return (x, z, island) => {
    const edge = polygonClearance(x,z,island ? islandOutline : shoreOutline);
    let height=groundAt?groundAt(z,x):island?-.045:-.070;
    if (edge < .055) {
      if(edge<-.26 || !surfaceHeight)return null;
      height=surfaceHeight(x,z,island);
      if(!Number.isFinite(height) || height<-.118)return null;
    }
    const wear=optionsCover?.sample(x,z)??0;
    if(wear>.91)return null;
    if(gardenPlantFootprint(x,z,island))return null;
    let walk;
    if (island) {
      const hex = Math.max(Math.abs(x*Math.sqrt(3)/2+z*.5),Math.abs(z),Math.abs(x*Math.sqrt(3)/2-z*.5));
      // The ashlar face and stair/bridge footprints, with room for blade tips.
      if (hex < 3.73 || (Math.abs(x)<1.32 && z>2.9)) return null;
      if (PEACH_SITES.some(site=>site.island && Math.hypot(x-site.x,z-site.z)<site.rootRadius)) return null;
      walk = hex-3.67;
    } else {
      walk = pathClearance(x,z,pathPoints);
      if (walk < .985) return null;
      const gx=(x-4.7)*Math.cos(.57)-(z-16.3)*Math.sin(.57), gz=(x-4.7)*Math.sin(.57)+(z-16.3)*Math.cos(.57);
      if (Math.abs(gx)<2.51 && Math.abs(gz)<.40) return null;
      if (PEACH_SITES.some(site=>!site.island && Math.hypot(x-site.x,z-site.z)<site.rootRadius) || [-1.48,1.51].some(lx=>Math.hypot(x-lx,z-11.8)<.34)) return null;
    }
    return { edge, walk, height, wear };
  };
}

export function createMeadowLayout(options) {
  const sample=createMeadowSampler(options), placements=[];
  const counts={island:0,arrival:0,bankEdges:0,blades:0,minimumPathClearance:Infinity,spacing:MEADOW_SPACING,distribution:'jittered cells following actual land outlines'};
  for (const island of [true,false]) {
    const outline=island?options.islandOutline:options.shoreOutline;
    const margin=options.surfaceHeight ? .28 : 0;
    const minX=Math.min(...outline.map(p=>p.x))-margin, maxX=Math.max(...outline.map(p=>p.x))+margin;
    const minZ=Math.min(...outline.map(p=>p.z))-margin, maxZ=Math.max(...outline.map(p=>p.z))+margin;
    for (let ix=Math.floor(minX/MEADOW_SPACING);ix<=Math.ceil(maxX/MEADOW_SPACING);ix++) {
      for (let iz=Math.floor(minZ/MEADOW_SPACING);iz<=Math.ceil(maxZ/MEADOW_SPACING);iz++) {
        const id=(ix+200)*1024+iz+200+(island?0:1000000), random=channel=>detailRandom(id,channel);
        const cx=(ix+.5)*MEADOW_SPACING, cz=(iz+.5)*MEADOW_SPACING;
        let x=cx+(random(1)-.5)*MEADOW_SPACING*.64, z=cz+(random(2)-.5)*MEADOW_SPACING*.64;
        let site=sample(x,z,island);
        if(!site){x=cx;z=cz;site=sample(x,z,island);}
        if(!site)continue;
        const patch=meadowNoise(x*.78+4,z*.78),dry=meadowNoise(x*.44,z*.44);
        const tuft=meadowNoise(x*2.3+9,z*2.3),edge=THREE.MathUtils.smoothstep(site.edge,-.04,.26);
        const sod=1-THREE.MathUtils.smoothstep(site.wear+.16*(tuft-.5),.04,.99);
        let height=(.42+random(3)*.44)*(.54+.55*patch+.44*tuft)*(.13+.87*sod);
        let spread=(.78+random(4)*.40)*(.55+.45*sod);
        // Narrow, embedded roots along slopes. Keep the taller wet fringe
        // inland from the steep rim instead of growing over exposed earth.
        height*=.63+.37*edge+.19*(1-THREE.MathUtils.smoothstep(site.edge,.26,.64))*edge;
        spread*=.28+.72*edge;
        if(options.shelter&&site.edge<1.05){
          // Close to a rock, keep only short rooted tufts below its crown.
          // Clear the swept tips too, so a gust cannot pierce a stone.
          const top=options.shelter(x,z),nearby=options.shelter(x,z,3);
          if(top>site.height){height=Math.min(height,Math.max(.008,(top-site.height-.05)/.34)*.34);spread*=.19;}
          else if(nearby>site.height){height*=.53;spread*=.37;}
        }
        // Worn ground grades into taller, bent grass in sheltered folds.
        const tussock=THREE.MathUtils.smoothstep(tuft*.66+patch*.34,.54,.84);
        const longGrass=meadowNoise(.54*x+.25*z,.65*z-.13*x);
        const meadow=island?.49+.48*tussock:.33+.44*longGrass+.51*tussock;
        height*=meadow*(.79+.39*random(11));
        const closeToWalk=island?site.walk<.22:site.walk<1.18;
        if(closeToWalk)spread=Math.min(spread,.59);
        const {wet,earth,pore}=meadowPatch(x,z);
        const vigour=.68+.43*random(6)+.16*tuft;
        const straw=THREE.MathUtils.smoothstep(.74*dry+.26*pore+.18*random(5),.64,.95);
        const lush=(1.-earth*.94)*(.73+.38*wet+.22*random(7));
        const verge=1-THREE.MathUtils.smoothstep(site.edge,.05,1.1);
        height=Math.min(1.53,height*lush*(1.39+.41*random(8)+.38*verge));
        spread*=THREE.MathUtils.clamp(.6+height*.84+random(10)*.30,.39,1.22)*(.99-.64*earth);
        if(closeToWalk)spread=Math.min(.58,spread);
        const color=[vigour*(.81+.68*straw),vigour*(.93+.15*wet-.10*straw),vigour*(.88+.19*wet-.34*straw)];

        placements.push({x,z,y:site.height-.001,wear:site.wear,edge:site.edge,height,spread,angle:random(9)*Math.PI*2,color,island});
        if(site.edge<.055)counts.bankEdges++;
        counts[island?'island':'arrival']++;counts.blades+=6;
        if(!island)counts.minimumPathClearance=Math.min(counts.minimumPathClearance,site.walk);
      }
    }
  }
  return {placements,counts};
}
