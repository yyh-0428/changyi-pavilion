// A lakeside ornamental peach trained out over open water. Long lateral
// scaffolds carry short, drooping sprays and upright one-year twigs.
import * as T from 'three';
import {batch,v,seed,colour,branch,radial,tau,paint,put,instances,up} from './garden-forms.js';
import {PEACH_SITES} from './plant-layout.js';

export function florets(bud=false,single=false){
  const b=batch(),r=seed(330);
  // One axillary flower or a pair flanking a pointed vegetative bud.
  // Local +Y follows the young shoot. Both pedicels meet its node.
  for(let i=0;i<(single?1:2);i++){
    const a=i*2.81+.11,p=radial(a,.020,.006+i*.003),d=radial(a,.93,r(.19,.58)).normalize();
    const x=v().crossVectors(d,up).normalize(),z=v().crossVectors(x,d).normalize();
    const pos=(a,l,h=0)=>p.clone().addScaledVector(x,Math.cos(a)*l).addScaledVector(z,Math.sin(a)*l).addScaledVector(d,h);
    const s=r(.82,1.16),heart=b.vertex(p,colour(bud?0x8f3336:0xe28685));
    const stalk=b.vertex(v(),colour(0x783931)),l=b.vertex(pos(0,.006),colour(0xb84454)),m=b.vertex(pos(3.14,.006),colour(0xbb3c47));
    b.tri(stalk,l,m);
    if(bud&&i===1){
      // A closed blush tip rises out of its dark red five-pointed calyx.
      const crown=b.vertex(p.clone().addScaledVector(d,.026*s),colour(0xffe5db));
      for(let j=0;j<5;j++)b.vertex(pos(a+j*tau/5,.011*s,.012*s),colour(j%2?0xef8597:0xf59892));
      for(let j=0;j<5;j++){
        const k=crown+1+j,t=crown+1+(j+1)%5;
        b.tri(heart,t,k);b.tri(crown,k,t);
      }
      continue;
    }
    for(let j=0;j<5;j++){
      const ang=a+j*tau/5,dx=r(.024,.032)*s*(bud?.87:1),h=r(.004,.012)*s*(bud?1.46:1);
      const base=b.vertex(pos(ang-.623,dx*.659,h*.64),colour(0xffeae2));
      b.vertex(pos(ang-.281,dx,h),colour(0xfff8ee));
      b.vertex(pos(ang,dx*.951,h*.78),colour(0xffebdf));
      b.vertex(pos(ang+.282,dx*.975,h*.94),colour(0xfffaf5));
      b.vertex(pos(ang+.606,dx*.68,h*.74),colour(0xffe5db));
      b.tri(heart,base,base+1);b.tri(heart,base+1,base+2);b.tri(heart,base+2,base+3);b.tri(heart,base+3,base+4);
    }
    const dot=b.vertex(pos(0,.006,.004),colour(0xffc257));
    b.vertex(pos(2.1,.006,.004),colour(0xffde97));b.vertex(pos(4.2,.006,.004),colour(0xfeac44));
    b.tri(dot,dot+1,dot+2);
  }
  if(!single){
    const k=b.vertex(v(),colour(0x986139));
    b.vertex(v(.004,.011,.008),colour(0xb4a351));
    b.vertex(v(-.004,.012,.007),colour(0xb9b063));
    b.vertex(v(.001,.024,.013),colour(0xe0cd88));
    b.tri(k,k+1,k+2);b.tri(k+2,k+1,k+3);
  }
  return b.geometry();
}
export function addSpringTree(root,bark){
  const r=seed(93206),stages=seed(480311),wood=batch(),flowers=[],buds=[],leaves=[],single=[],nodes=seed(61502);
  const site=PEACH_SITES.find(s=>s.id==='east');
  const origin=v(site.x,site.y,site.z),u=v(.76,0,-.649923),front=v(-u.z,0,u.x);
  const point=([x,y,z])=>origin.clone().addScaledVector(u,x).addScaledVector(front,z).addScaledVector(up,y);
  // Guide tender growth outwards, around the bevelled plane of the eave.
  // Smooth the restriction across the change in clearance near the lintel.
  const guide=p=>{
    const need=3.49+1.23*T.MathUtils.smoothstep(p.y,3.16,3.79);
    const s=p.x*.8660254-p.z*.5;
    return p.addScaledVector(u,Math.log1p(Math.exp(6*(need-s)))/5.88);
  };
  const limb=(nodes,start,end,n=14,k=10)=>branch(wood,nodes.map(point).map(guide),start,end,n,k,0xc5ac9d,r(0,7),.128);
  const rootKnots=[[0,-.19,0],[-.06,.26,.03],[.06,.68,.05],[.42,1.04,.06],[.55,1.47,-.04],[.36,1.91,-.21],[.25,2.17,-.28]];
  const trunk=limb(rootKnots,.262,.126,34,20);
  for(let i=0;i<10;i++){
    const d=radial(i*2.39,r(.36,.57),-.039);
    branch(wood,[trunk(.18),origin.clone().addScaledVector(d,.49).addScaledVector(up,.065),origin.clone().add(d)],.096,.022,7,7,0xb8a28e,i);
  }
  const arms=[
   [[.42,1.15,.04],[1.01,1.46,.21],[1.98,1.47,.43],[2.41,1.86,.64],[3.39,1.98,.93],[4.08,2.24,1.05]],
   [[.44,2.01,-.22],[-.12,2.48,.08],[-.78,2.49,.23],[-1.35,2.78,.56],[-1.98,2.88,.56]],
   [[.29,2.13,-.25],[.14,2.78,-.47],[.52,3.23,-.76],[.38,4.02,-.73],[.68,4.57,-1.21],[.48,5.28,-1.29]],
   [[.30,2.13,-.25],[.67,2.7,-.29],[1.24,2.98,-.16],[1.84,3.09,-.31],[2.62,3.64,-.33],[3.36,3.68,-.73]],
   [[.50,1.51,0],[.66,2.19,1.08],[1.22,2.44,1.68],[1.59,2.93,2.28],[1.5,3.41,2.83]],
   [[.48,1.92,-.16],[1.12,2.18,-1.22],[1.24,2.71,-1.57],[1.97,2.97,-2.21],[2.23,3.55,-2.82]],
   [[.50,3.23,-.76],[1.12,3.88,-.54],[1.62,4.28,-.42],[2.24,4.62,-.37],[2.73,5.03,-.03]],
   [[.38,4.02,-.73],[.07,4.6,-.47],[-.13,4.97,-.65],[-.31,5.49,-.57]]
  ];
  let twigs=0;
  function sprout(base,dest,palette){
    guide(dest);
    const mid=base.clone().lerp(dest,.55).add(radial(r(0,tau),.07,r(.015,.12)));
    const twig=branch(wood,[base,guide(mid),dest],.0064,.0016,4,3,0xc48060,r(0,4),.03);
    const count=Math.min(11,Math.max(4,Math.floor(base.distanceTo(dest)/.076))),start=r(0,tau);
    for(let j=0;j<count;j++){
      const t=(j+.85)/count,a=start+2.39996*j,pos=twig(t),size=r(1.19,1.64)*(1.13-.22*t);
      // Preserve the scaffold seed. Light and vigor vary per node.
      const reach=r(.56,1),lift=r(-.15,1.04);
      const dir=twig(Math.min(1,t+.025)).sub(twig(Math.max(0,t-.025))).normalize();
      dir.addScaledVector(radial(a,reach,lift),.124).normalize();
      const tint=palette.clone().lerp(colour(0xfff7ef),r(.019,.4)).multiplyScalar(r(.52,1.05)*(.56+.44*t));
      const twist=a+r(-.28,.28);
      const cluster={pos,dir,rot:twist,scale:v(size,size,size),tone:tint};
      const late=stages()<.04+.56*t*t;
      const chance=nodes();
      // A few blind nodes, mostly toward the base. Stronger one-year
      // shoots carry more pairs. Leaf tips and buds follow the tangent.
      if(chance<.018+.024*(1-t))continue;
      if(chance<.143+.058*(1-t))single.push(cluster);
      else if(late)buds.push(cluster);
      else flowers.push(cluster);
    }
    const tip=twig(.94),w=stages(.62,1.14);
    leaves.push({pos:tip,dir:dest.clone().sub(tip).normalize(),rot:start,scale:v(w,w,w),
      tone:colour([0x9b924e,0xb5b655,0xaf803f,0x90a348][Math.floor(stages(0,4))],stages(.61,.99))});
    twigs++;
  }
  const leaders=[];
  for(const [i,strand] of arms.entries()){
    const src=i>=6?leaders[2]:trunk;
    // Start inside the existing stem, exactly at the closest sampled ring.
    const wanted=point(strand[0]);
    let base=src(0);
    const steps=i>=6?23:34;
    for(let k=1;k<=steps;k++){
      const p=src(k/steps);
      if(p.distanceToSquared(wanted)<base.distanceToSquared(wanted))base=p;
    }
    const startRadius=[.13,.089,.112,.104,.086,.074,.055,.047][i];
    const arm=branch(wood,[base,...strand.slice(1).map(point).map(guide)],
      startRadius,.012,23,10,0xc5ac9d,r(0,7),.128);
    // The branch collar is widest at the crotch and gradually merges
    // into the limb. Its ring centres lie on the source branch itself.
    const shoulder=Math.min(.22,1.85*startRadius/Math.max(.36,base.distanceTo(arm(.45))/.45));
    branch(wood,[base,arm(shoulder*.25),arm(shoulder*.62),arm(shoulder)],
      startRadius*1.35,startRadius*.68,7,12,0xcab4a5,i*1.693,.088);
    leaders.push(arm);
    for(let j=0;j<13;j++){
      const t=.23+.77*(j/12),o=arm(t),heading=r(-.81,.81)+j*2.4;
      const long=(.73+.42*Math.sin(t*3.1))*r(.59,1.44),back=i===1;
      const vec=radial(heading,long*(back?.58:1),long*r(.25,.91));
      if(back)vec.addScaledVector(front,.38);
      const end=o.clone().add(vec),mid=o.clone().lerp(end,.46).add(radial(heading+1.57,r(-.21,.21),r(.03,.21)));
      const side=branch(wood,[o,guide(mid),guide(end)],.029-.013*t,.005,7,5,0xcb9986,r(0,5));
      const shade=colour([0xd8658c,0xffbbd1,0xfff2f3,0xffc7d6,0xfff5ff,0xf58fa7][Math.floor(r(0,6))]);
      for(let h=0;h<10;h++){
        const a=heading+h*2.4,b=side(.19+.09*h);
        const dy=(i===0&&t>.59&&h%2===0)?r(-.81,-.18):r(.16,.69);
        const last=b.clone().add(radial(a,r(.17,.53),dy)).addScaledVector(vec,.2);
        sprout(b,last,shade);
        if(h%3===0)sprout(b,b.clone().add(radial(a+1.53,r(.13,.39),r(.1,.57))),shade);
      }
    }
  }
  const trunkMat=bark.clone();trunkMat.name='东汀·蟠桃老干';trunkMat.vertexColors=true;trunkMat.color.set(0xa09384);
  if(trunkMat.map)trunkMat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
      #include <roughnessmap_fragment>
      vec3 trunkP=(vec4(-vViewPosition,0.)*viewMatrix).xyz+cameraPosition;
      vec2 cambium=vMapUv*vec2(1.9,2.25)+vec2(.33,.19);
      float barkGrain=texture2D(map,cambium).g;
      float lichen=smoothstep(.55,.82,barkGrain)*smoothstep(.19,.85,inverseTransformDirection(normalize(vNormal),viewMatrix).y);
      float cool=1.-smoothstep(.04,.71,trunkP.y+.11*barkGrain);
      diffuseColor.rgb*=mix(vec3(.61,.70,.78),vec3(1.32,1.24,1.16),smoothstep(.26,.75,barkGrain));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.117,.141,.064),lichen*.30);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.69,.63),cool);
      roughnessFactor=clamp(roughnessFactor+.063*barkGrain-.125*cool,.52,.97);`);
  };
  put(root,wood.geometry(true),trunkMat,'东汀·临波桃枝');
  const silk=paint('东汀·五瓣春桃',{side:T.DoubleSide,roughness:.96});
  silk.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    #if NUM_DIR_LIGHTS > 0
    float back=max(0.,-dot(normal,directionalLights[0].direction));
    float farBloom=smoothstep(6.,19.,length(vViewPosition));
    vec3 petalN=inverseTransformDirection(normal,viewMatrix);
    float shade=clamp(dot(petalN,vec3(-.43,.82,.37))*.3+.7,.35,1.);
    vec3 diffuseBloom=diffuseColor.rgb*(directionalLights[0].color*vec3(.122,.223,.367)+vec3(.191,.124,.129));
    outgoingLight=mix(outgoingLight,diffuseBloom*(.84+.20*shade),.18+.59*farBloom);
    outgoingLight+=diffuseColor.rgb*(.015+.039*back)*directionalLights[0].color;
    #endif
    #include <opaque_fragment>`);};
  silk.customProgramCacheKey=()=> 'spring-translucent';
  const shoots=batch();
  for(let l=0;l<2;l++){
    const a=l*2.487,axis=radial(a,1),edge=radial(a+1.57,1);
    const leaf=(u,w,h)=>axis.clone().multiplyScalar(u).addScaledVector(edge,w).addScaledVector(up,h);
    const len=l?.095:.124;
    const foot=shoots.vertex(v(),colour(0x743623));
    const vein=t=>leaf(len*t,.0,len*(.105+(.56+.46*l)*t-.474*t*t+.167*Math.sin(t*3.14)));
    let last;
    for(let j=1;j<6;j++){
      const t=j/6,spread=(l?.011:.014)*Math.sin(t*Math.PI)**.77;
      const c=vein(t);
      const k=shoots.vertex(c.clone().addScaledVector(edge,-spread).addScaledVector(up,-.004),colour(j===1?0xb7833c:0xafc57c));
      shoots.vertex(c,colour(0xe5eeb3));
      shoots.vertex(c.clone().addScaledVector(edge,spread).addScaledVector(up,-.003),colour(0x8fa865));
      if(j===1){shoots.tri(foot,k,k+1);shoots.tri(foot,k+1,k+2);}
      else{shoots.quad(last,k,k+1,last+1);shoots.quad(last+1,k+1,k+2,last+2);}
      last=k;
    }
    const tip=shoots.vertex(vein(1),colour(0xe7eb96));
    shoots.tri(last,tip,last+1);shoots.tri(last+1,tip,last+2);
  }
  instances(root,shoots.geometry(),paint('东汀·铜红初叶',{roughness:.76,side:T.DoubleSide}),'东汀·叶芽',leaves,false);
  // Integrate shelter along each flowering shoot, including the blossoms
  // immediately overhead. Occupancy is computed once for both sun angles.
  const bloom=[...flowers,...single,...buds], bins=new Map();
  function address(pos,dx=0,dy=0,dz=0){
    return Math.floor(pos.x*3+dx)+128*Math.floor(pos.y*3+dy)+16384*Math.floor(pos.z*3+dz);
  }
  for(const node of bloom){const slot=address(node.pos);bins.set(slot,1+(bins.get(slot)??0));}
  for(const node of bloom){
    const p=node.pos;
    let cover=0;
    for(let i=0;i<4;i++)cover+=(bins.get(address(p,-i*.43,i*.73,-i*.37))??0)/(1+.32*i);
    const density=1.-Math.exp(-cover*.019);
    node.tone.multiplyScalar(1.08-.63*density);
    node.tone.g*=1.-.14*density;
    node.tone.b*=1.+.15*density;
  }
  instances(root,florets(),silk,'东汀·花簇',flowers);
  instances(root,florets(true),silk,'东汀·含苞',buds);
  instances(root,florets(false,true),silk,'东汀·单花',single);
  const pairs=flowers.length+buds.length,spurs=pairs+single.length;
  return {sprays:arms.length*13,twigs,spurs,pairs,singles:single.length,flowers:pairs*2+single.length,open:flowers.length*2+buds.length+single.length,
    closed:buds.length,youngLeaves:leaves.length*2,root:origin.toArray()};
}
