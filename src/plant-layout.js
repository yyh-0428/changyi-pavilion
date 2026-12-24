import {woodRadius,woodRings,ringAttachment} from './plant-tube-v33.js';
import {sampledBranch,unexpectedWoodContact} from './plant-clearance-v33.js';
import {FLOWER_DIAMETER,LEAF_LENGTHS} from './plant-organ-v34.js';
// Garden planting data in metres. Keep all existing root positions and the
// original roof support-plane constant for historical building audits.
export const EAVE_PLANE = 4.66 * Math.cos(Math.PI / 6) + .26;
export const PEACH_SITES = Object.freeze([
  Object.freeze({ id:'west', x:-5.05, y:-.045, z:-1.2, angle:7*Math.PI/6, size:1.20, island:true, seed:4817, rootRadius:.65 }),
  Object.freeze({ id:'east', x:4.8, y:-.045, z:-2.25, angle:-Math.PI/6, size:1.06, island:true, seed:8221, rootRadius:.62 }),
  Object.freeze({ id:'arrival', x:-3.25, y:-.07, z:14.8, angle:Math.PI, size:1.16, island:false, seed:6713, rootRadius:.72 }),
]);
// Five scaffold limbs per tree. Each row is [bearing in local degrees,
// horizontal reach, rise, sideways bend, arch height], in unscaled metres.
// The lake bough sits low, the east tree opens upwards, and the two long
// arrival limbs run along the path. Local +X always faces away from the roof.
const CROWN_FORMS = {
  west: { lean:1.10, twist:.12, limbs:[
    [8,2.02,.77,.23,.33], [77,1.48,1.48,-.28,.13], [147,1.14,1.04,.24,.21],
    [230,1.19,1.43,-.10,.09], [289,1.42,1.79,.24,-.06],
  ]},
  east: { lean:-.65, twist:-.18, limbs:[
    [-3,1.46,1.77,-.18,.07], [69,1.65,1.10,.29,.26], [144,1.04,1.48,-.18,.10],
    [213,1.20,1.15,.24,.19], [291,1.32,1.88,-.17,-.05],
  ]},
  arrival: { lean:.78, twist:-.20, limbs:[
    [4,1.57,1.38,-.24,.13], [79,1.82,1.02,.21,.30], [150,1.10,1.55,.20,.08],
    [216,1.24,1.24,-.23,.13], [285,1.88,1.02,.30,.27],
  ]},
};
// Conservative, finite 3D volumes derived from model.js. A branch below the
// wide lower roof may enter the space between the eave and the column ring.
// Ground-level masonry is rotated 30 degrees relative to the wooden hexagon.
// Use its circumscribed cylinder, with clearance for its dressed edges.
export function pavilionClearance(x,y,z){
  const h=Math.max(Math.abs(z),Math.abs(x)*Math.sqrt(3)/2+Math.abs(z)*.5);
  const plinth=Math.max(Math.hypot(x,z)-4.25,y-.78,-.16-y);
  const frame=Math.max(h-3.18,y-4.43,.65-y);
  const roof=Math.max(h-EAVE_PLANE,y-6.65,4.05-y);
  const upper=Math.max(h-2.42,y-8.50,5.90-y);
  // Stairs and bridge approach on the south side (not a global plane).
  const steps=Math.max(Math.abs(x)-1.33,3.25-z,z-5.3,y-1.1,-.5-y);
  return Math.min(plinth,frame,roof,upper,steps);
}
export function plantingClearance(site,x,y,z){
  const wx=site.x+x,wy=site.y+y,wz=site.z+z;
  if(site.island)return pavilionClearance(wx,wy,wz);
  // Keep the established pedestrian corridor clear. The lower crown can reach
  // toward the garden, while the stem and hanging foliage stay off the path.
  return -.90-wx;
}
export function localToOffset(site, p) {
  const c=Math.cos(site.angle),s=Math.sin(site.angle);
  return [site.size*(p[0]*c-p[2]*s),site.size*p[1],site.size*(p[0]*s+p[2]*c)];
}
export function plantRandom(seed) {
  return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}

// A dependency-free centripetal Catmull-Rom curve with the same endpoint
// extrapolation and 200-step arc-length lookup used by Three.js Curve.
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
const mul=(a,k)=>a.map(v=>v*k);
const length=a=>Math.hypot(...a);
const unit=a=>mul(a,1/(length(a)||1));
export function plantCurve(points) {
  // Arc-length lookup, clearance checks and bark sampling all reuse the
  // same Hermite tangents. They depend on the control points alone.
  const spans=points.slice(0,-1).map((p1,i)=>{
    const p2=points[i+1],p0=points[i-1]??sub(mul(p1,2),p2),p3=points[i+2]??sub(mul(p2,2),p1);
    let d0=Math.sqrt(length(sub(p1,p0))),d1=Math.sqrt(length(sub(p2,p1))),d2=Math.sqrt(length(sub(p3,p2)));
    if(d1<1e-4)d1=1;if(d0<1e-4)d0=d1;if(d2<1e-4)d2=d1;
    const t1=mul(add(sub(mul(sub(p1,p0),1/d0),mul(sub(p2,p0),1/(d0+d1))),mul(sub(p2,p1),1/d1)),d1);
    const t2=mul(add(sub(mul(sub(p2,p1),1/d1),mul(sub(p3,p1),1/(d1+d2))),mul(sub(p3,p2),1/d2)),d1);
    return {p1,p2,t1,t2};
  });
  function sample(t) {
    const span=spans.length*Math.max(0,Math.min(1,t));
    const i=Math.min(spans.length-1,Math.floor(span)),w=span-i;
    const {p1,p2,t1,t2}=spans[i];
    const w2=w*w,w3=w2*w;
    return p1.map((v,k)=>(2*w3-3*w2+1)*v+(w3-2*w2+w)*t1[k]+(-2*w3+3*w2)*p2[k]+(w3-w2)*t2[k]);
  }
  const lut=[0];let prev=sample(0);
  for(let i=1;i<=200;i++){const next=sample(i/200);lut.push(lut.at(-1)+length(sub(next,prev)));prev=next;}
  function at(u) {
    const d=Math.max(0,Math.min(1,u))*lut.at(-1);
    let low=0,high=200;while(high-low>1){const mid=(low+high)>>1;if(lut[mid]<d)low=mid;else high=mid;}
    const fraction=(d-lut[low])/(lut[high]-lut[low]||1);
    return sample((low+fraction)/200);
  }
  return {sample,at,length:lut.at(-1)};
}

export function createPeachPlan(site) {
  const random=plantRandom(site.seed), range=(a,b)=>a+(b-a)*random(), ornamentRandom=plantRandom(site.seed^0x7c289331), organRange=(a,b)=>a+(b-a)*ornamentRandom(), TAU=2*Math.PI;
  const P=(x,y,z)=>localToOffset(site,[x,y,z]);
  const branches=[],leaves=[],flowers=[],samples=[],nodes=[];
  let rejectedBranches=0,rejectedOrnaments=0,avoidedContacts=0;
  function branch(points,r0,r1,segments,parent=-1,parentT=null) {
    r0*=site.size;r1*=site.size;
    const curve=plantCurve(points), result={points,r0,r1,segments,parent,parentT,id:branches.length};
    const radius=Math.max(r0,r1)*1.32+.018;
    // A terminal vegetative organ needs room beyond the woody twig itself.
    if(segments===16&&plantingClearance(site,...points.at(-1))<.130){rejectedBranches++;return null;}
    if(points.some(p=>plantingClearance(site,...p)<radius)) {rejectedBranches++;return null;}
    for(let i=0;i<=segments*4;i++){const p=curve.at(i/(segments*4));if(plantingClearance(site,...p)<radius){rejectedBranches++;return null;}}
    const sample=sampledBranch(result,curve);
    if(samples.some(other=>unexpectedWoodContact(sample,other))){avoidedContacts++;return null;}
    samples.push(sample);branches.push(result);return {at:curve.at,id:result.id,curve,data:result};
  }
  const grow=(from,angle,len,rise,bend,arch)=>{
    const dx=Math.cos(angle),dz=Math.sin(angle);
    const point=(t,lift,drift)=>add(from,P(dx*len*t-dz*drift,lift,dz*len*t+dx*drift));
    return [from,point(.23,rise*.26+arch*.70,bend*.44),
      point(.64,rise*.70+arch*.92,bend),point(1,rise,0)];
  };
  function shoot(parent,t,a,len,rise,bend,r0,r1,segments,arch=0){
    const base=parent.at(t), available=woodRadius(parent.data,t,parent.curve.length)/site.size;
    const r=Math.min(r0,available*.76);if(r<r1*1.12)return null;
    // Re-route a prospective shoot before dropping it. Major scaffold limbs
    // are planned first, then secondary limbs, then small flowering twigs.
    for(const [j,offset] of [0,.27,-.27,.49,-.49,.73,-.73,.15,-.15].entries()){
      const shrink=j>=7?.64:1-.036*j;
      const candidate=branch(grow(base,a+offset,len*shrink,rise*(j>=7?.83:1+.025*j),bend*shrink,arch*shrink),r,r1,segments,parent.id,t);
      if(candidate)return candidate;
    }return null;
  }
  function tipBearing(parent){
    const tip=sub(parent.at(1),parent.at(.94));
    return Math.atan2(tip[2],tip[0])-site.angle;
  }
  function ornament(kind,attachment,axis,scale,color,branchId,ring,angle,slot=0,nodeId=-1){
    // Sizes in metres, independent of tree size and growth hierarchy.
    const node=add(attachment.surface,mul(attachment.radial,-.00045));
    const extent=(kind==='leaf'?LEAF_LENGTHS[slot]*1.22+.004:FLOWER_DIAMETER*.66)*scale+.004;
    if(plantingClearance(site,...node)<extent){rejectedOrnaments++;return false;}
    (kind==='leaf'?leaves:flowers).push({node,axis,scale,color,slot,roll:organRange(0,TAU),branch:branchId,ring,angle,radial:attachment.radial,nodeId});return true;
  }
  // Grow a complete, asymmetric open crown before resolving local obstacles.
  // Local +X points away from the pavilion. The inboard limbs are shorter,
  // not absent, and rise in the free space between the frame and the eave.
  const form=CROWN_FORMS[site.id]??CROWN_FORMS.west;
  const {lean,twist}=form;
  const trunk=branch([P(0,-.15,0),P(-.025*lean,.14,0),P(-.106*lean,.39,twist*.32),
    P(-.083*lean,.61,twist*.85),P(.092*lean,.86,twist),P(.26*lean,1.10,twist*.58)],.159,.063,24);
  if(!trunk)throw new Error(`Unsafe tree trunk: ${site.id}`);
  for(let i=0;i<6;i++){
    const a=i*TAU/6+range(-.15,.15),r=range(.36,.48),t=.17+range(-.025,.025),join=trunk.at(t);
    branch([P(Math.cos(a)*r,-.10,Math.sin(a)*r),P(Math.cos(a)*r*.65,-.048,Math.sin(a)*r*.65),P(Math.cos(a)*r*.28,.025,Math.sin(a)*r*.28),join],.010,.065,12,trunk.id,t);
  }
  const primaries=[],secondaries=[];
  for(const [i,[bearing,len,rise,bend,arch]] of form.limbs.entries()){
    const a=bearing*Math.PI/180,t=[.50,.65,.72,.85,.985][i];
    const thickness=[.092,.082,.073,.067,.061][i];
    const primary=shoot(trunk,t,a,len,rise,bend,thickness,.016,28,arch);
    if(primary)primaries.push({primary,a});
  }
  for(const {primary,a} of primaries)for(let j=0;j<10;j++){
    // Carry the mature bough into a tapering leader, including the low lake
    // bough. Without this continuation the scaffold ends in a visible knob.
    const leader=j===9;
    const b=leader?tipBearing(primary):a+(j%2?1:-1)*range(.48,1.53);
    const t=leader?.956:.25+j*.078+range(-.019,.019);
    const upright=j===1||j===4, inward=Math.max(0,-Math.cos(b));
    const len=(upright?range(.32,.56):range(.54,.91))*(1-.22*inward);
    const rise=leader?range(.10,.31):upright?range(.66,1.00):range(.08,.61);
    const secondary=shoot(primary,t,b,len,rise,range(-.19,.19),.028-j*.0014,.006,14,upright?-.045:range(.04,.16));
    if(secondary)secondaries.push({secondary,b});
  }
  for(const {secondary,b} of secondaries){
    // Flower buds occur on last season's shoots. Longer, more upright shoots
    // have greater internodal length; no blossoms on trunks or scaffold wood.
    for(let k=0;k<8;k++){
      const leader=k===7;
      const c=leader?tipBearing(secondary):b+(k%2?1:-1)*range(.43,1.48);
      const len=leader?range(.24,.39):range(.20,.44);
      const rise=leader?range(.06,.22):k<5?range(.10,.40):range(-.035,.25);
      const twig=shoot(secondary,leader?.979:.12+k*.123,c,len,rise,range(-.078,.078),.0065,.00125,16,range(-.055,.06));
      if(!twig)continue;twig.data.age=1;
      const rings=woodRings(twig.curve,twig.data),phase=organRange(0,TAU);
      // A whole spray opens together, with darker buds towards its tip.
      const bloom=organRange(.52,.96);
      const sunward=Math.min(1,Math.max(0,.48-.13*twig.at(.5)[0]+.1*(twig.at(.5)[1]-1.6)));
      const blush=organRange(.61,.967)+.103*sunward;
      // Work in actual metres rather than a fixed number of flowers per twig.
      // Pick distinct mesh rings, with variable 25-40 mm internode targets.
      const num=Math.min(14,Math.max(3,Math.floor(twig.curve.length/organRange(.025,.040))));
      let previous=-1;
      for(let n=0;n<num;n++){
        const ring=Math.max(previous+1,Math.min(15-(num-1-n),Math.round(1+(14*n)/Math.max(1,num-1)+organRange(-.27,.27))));previous=ring;
        const az=phase+n*2.399963, nodeId=nodes.length;
        const nodeInfo={id:nodeId,branch:twig.id,ring,az,terminal:false};nodes.push(nodeInfo);
        const a1=ringAttachment(rings,ring,az);
        // A vegetative bud is pointed and may still be closed; just a minority
        // of nodes carry expanding leaves in this chosen early spring stage.
        const leafChance=.16+(n/num)*.20+(1-bloom)*.11;
        if(ornamentRandom()<leafChance){
          const axis=unit(add(a1.radial,mul(a1.tangent,.70+organRange(-.18,.28))));
          const slot=ornamentRandom()<.20?0:ornamentRandom()<.55?1:2;
          ornament('leaf',a1,axis,organRange(.84,1.10),[organRange(.87,1.04),organRange(.94,1.04),organRange(.83,.99)],twig.id,ring,az,slot,nodeId);
        }else{
          ornament('leaf',a1,unit(add(a1.radial,mul(a1.tangent,1.0))),organRange(.85,1.14),[1,1,1],twig.id,ring,az,3,nodeId);
        }
        // Common FLF arrangement: the two floral buds flank the central leaf
        // bud at the SAME node. Diverge the bloom axes to avoid coplanar overlap.
        const chance=(n===0?.62:n>=num-2?.68:.97)*(.82+.22*bloom);
        if(ornamentRandom()<chance){
          const sign=ornamentRandom()<.5?-1:1,pair=ornamentRandom()<(.60+.22*bloom);
          for(const side of pair?[-1,1]:[sign]){
            const fa=az+side*1.06,at=ringAttachment(rings,ring,fa);
            const axis=unit(add(add(at.radial,mul(at.tangent,organRange(-.08,.23))),[0,.11,0]));
            const r=ornamentRandom(),open=bloom-(n===num-1?.16:0),stage=r<open?0:r<open+(1-open)*.62?1:2;
            ornament('flower',at,axis,organRange(.96,1.16),[1,blush*organRange(.94,1),(.79+.24*blush)*organRange(.97,1)],twig.id,ring,fa,stage,nodeId);
          }
        }
      }
      // Terminal bud is vegetative, never a terminal flower.
      const az=phase+num*2.399963,at=ringAttachment(rings,16,az),nodeId=nodes.length;
      nodes.push({id:nodeId,branch:twig.id,ring:16,az,terminal:true});
      ornament('leaf',at,unit(add(at.radial,mul(at.tangent,1.0))),organRange(.85,1.15),[.96,1,.90],twig.id,16,az,2,nodeId);
    }
  }
  return {site,branches,leaves,flowers,nodes,rejectedBranches,rejectedOrnaments,avoidedContacts};
}
