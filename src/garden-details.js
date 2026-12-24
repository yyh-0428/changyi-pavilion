import {turnedSurface,fallenPetal} from './tea-surfaces.js';
import {meadowBlooms} from './meadow-blooms.js';
import {bankSedges} from './bank-sedges.js';
import * as THREE from 'three';
import { beveledBoxGeometry } from './architecture-geometry.js';
import {PAVING_TOP} from './architecture-geometry.js';
import {plantCurve} from './plant-layout.js';
import {woodRings,woodMesh,ringAttachment,add as add3,mul,unit} from './plant-tube-v33.js';
import {peachLeafMesh,ornamentFrame} from './plant-organ-v33.js';
import {POT_SITES,IRIS_SITES,irisClumps} from './garden-planting-v33.js';
import { detailRandom, timberUV } from './surface-finishing.js';
import {addTeaCraft} from './tea-craft.js';
import { irisPetalGeometry, createGardenLeafSurface } from './garden-geometry.js';

const TAU = Math.PI * 2;
const v = (x, y, z) => new THREE.Vector3(x, y, z);
const r = (i, salt = 0) => detailRandom(i, 200 + salt);

// All additions use their own deterministic fields and are placed after the
// original garden has finished. No placement or colour seed is shared with V6.
export function addGardenDetails({ garden, pavilion, gate, mats, porcelain, surfaces, shelter, cover,groundAt }) {
  const counts = { planters: 0, bambooCulms: 0, irisFlowers: 0, pebbles: 0, fallenPetals: 0, teaObjects: 0 };
  const accents = new THREE.MeshStandardMaterial({ name: '园趣·花瓣与细叶', color: '#ffffff', vertexColors: true, roughness: .8, side: THREE.DoubleSide });
  const pottery = new THREE.MeshStandardMaterial({ name: '陶盆·窑变灰褐', color: '#796b57', ...surfaces.tile, normalScale: new THREE.Vector2(.25, .25), roughness: .9 });
  const earth = new THREE.MeshStandardMaterial({ name: '盆土', color: '#453f2d', ...surfaces.stone, roughness: .96 });
  const teaLiquid = new THREE.MeshPhysicalMaterial({ name: '茶汤·琥珀清润', color: '#b58138', vertexColors:true, roughness: .049, metalness: 0, ior: 1.333, clearcoat: 0 });
  const foliage = new THREE.MeshStandardMaterial({ name: '园趣·细叶脉络', color: '#ffffff', vertexColors: true, ...createGardenLeafSurface(), normalScale: new THREE.Vector2(.20,.20), roughness: .72, side: THREE.DoubleSide });
  let id = 0;
  const add = (geometry, material, position, parent, name, tint) => {
    const mesh = new THREE.Mesh(geometry, material); mesh.name = name;
    if (position) mesh.position.copy(position);
    mesh.castShadow = true; mesh.receiveShadow = true;
    if (material.vertexColors || tint) {
      const shade = tint ? new THREE.Color(tint) : new THREE.Color().setScalar(.88 + r(id++, 1) * .12);
      const colors = new Float32Array(geometry.attributes.position.count * 3);
      const existing = geometry.attributes.color;
      for (let i = 0; i < colors.length; i += 3) colors.set([shade.r*(existing?.getX(i/3)??1),shade.g*(existing?.getY(i/3)??1),shade.b*(existing?.getZ(i/3)??1)],i);
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    }
    parent.add(mesh); return mesh;
  };
  const box = (w, h, d, x, y, z, material, parent, name) => {
    const geometry = beveledBoxGeometry(w, h, d, Math.min(.003, h * .12));
    if (material === mats.darkWood || material === mats.wood) timberUV(geometry, d>w?'z':'x');
    return add(geometry, material, v(x, y, z), parent, name);
  };
  const tube = (points, radius, material, parent, name, tint) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 10, radius, 5, false), material, null, parent, name, tint);
  const lathe = (profile, material, position, parent, name, segments = 32) => add(turnedSurface(profile,segments), material, position, parent, name);
  function pebble(x, y, z, scale, parent, i) {
    const geometry = new THREE.IcosahedronGeometry(1, 1), p = geometry.attributes.position, n = geometry.attributes.normal;
    const uv = new Float32Array(p.count * 2);
    for (let k = 0; k < p.count; k++) {
      const nx = Math.abs(n.getX(k)); uv[k * 2] = (nx > .6 ? p.getZ(k) : p.getX(k)) * .16; uv[k * 2 + 1] = p.getY(k) * .16;
    }
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const item = add(geometry, i % 3 ? mats.stoneDark : mats.stone, v(x, y, z), parent, '园趣·水磨卵石');
    item.scale.set(scale, scale * (.42 + r(i, 2) * .22), scale * (.7 + r(i, 3) * .35));
    item.rotation.y = r(i, 4) * TAU; counts.pebbles++; return item;
  }
  function planter({x,z,y,scale}) {
    const group = new THREE.Group(); group.name = '门畔·陶盆小景'; group.position.set(x,y,z); group.scale.setScalar(scale); gate.add(group);
    // A closed lathed cross-section, with a visible inner wall and recessed soil.
    lathe([[0,0],[.23,0],[.24,.05],[.29,.08],[.37,.42],[.40,.44],[.40,.49],[.35,.49],[.33,.43],[.27,.12],[0,.12]], pottery, v(0,0,0), group, '门畔·厚壁陶盆', 40);
    add(new THREE.CylinderGeometry(.335,.335,.016,32), earth, v(0,.417,0), group, '门畔·盆中土');
    for (const h of [.115,.39]) {
      const band = add(new THREE.TorusGeometry(h < .2 ? .297 : .365,.006,4,40), mats.stoneDark, v(0,h,0), group,'门畔·陶盆弦纹'); band.rotation.x = Math.PI / 2;
    }
    for (let i = 0; i < 12; i++) {
      const a = i * 2.39996, rad = .12 + r(i, 5) * .17;
      pebble(Math.cos(a)*rad,.432,Math.sin(a)*rad,.025+r(i,6)*.016,group,i);
    }
    counts.planters++; return group;
  }
  // Larger, asymmetrical planters. Roots start below the soil disk, branches
  // start on their actual parent curve and foliage uses the swept ring surface.
  function dataGeometry(d){const g=new THREE.BufferGeometry();for(const [key,n] of [['position',3],['normal',3],['uv',2],['color',3]])if(d[key])g.setAttribute(key,new THREE.Float32BufferAttribute(d[key],n));g.setIndex(d.index);return g;}
  function branch(points,r0,r1,segments,parent,material,name,tint){
    const b={points:points.map(p=>p.toArray()),r0,r1,segments,parent:0},curve=plantCurve(b.points),rings=woodRings(curve,b);
    add(dataGeometry(woodMesh(rings)),material,null,parent,name,tint);return {curve,rings};
  }
  function branchLeaf(branch,ring,angle,length,width,parent,tint){
    const a=ringAttachment(branch.rings,ring,angle),axis=unit(add3(a.radial,mul(a.tangent,.48))),node=add3(a.surface,mul(a.radial,-.0004));
    const item={axis,roll:Math.PI+.55*Math.sin(angle)},f=ornamentFrame(item),g=dataGeometry(peachLeafMesh(ring%3,false));g.scale(width/.062,length/.26,length/.26);
    const mesh=add(g,foliage,v(...node),parent,'园趣·有叶柄的卷曲叶',tint);
    const rotation=new THREE.Matrix4().makeBasis(v(...f.x),v(...f.y),v(...f.z));mesh.quaternion.setFromRotationMatrix(rotation);
  }
  const bonsai=planter(POT_SITES[0]);
  const main=branch([v(0,.39,0),v(.045,.65,-.045),v(-.075,.91,.035),v(-.11,1.17,.05),v(-.035,1.49,.02)],.058,.017,24,bonsai,mats.bark,'门畔·盆景主干');
  let bonsaiLeaves=0,bambooLeaves=0;
  for(let i=0;i<9;i++){
    const a=i*2.399963,y=.83+i%3*.21,rad=.24+r(i,7)*.17,base=v(...main.curve.at(.36+i*.066)),end=v(Math.cos(a)*rad-.08,y+.18,Math.sin(a)*rad);
    const primary=branch([base,base.clone().lerp(end,.42).add(v(0,.03,0)),end],.018,.005,12,bonsai,mats.bark,'门畔·盆景承枝');
    for(let j=0;j<5;j++){
      const k=i*5+j,angle=a+j*2.399963,origin=v(...primary.curve.at(.25+j*.16));
      const tip=origin.clone().add(v(Math.cos(angle)*(.12+r(k,8)*.10),.04+r(k,9)*.08,Math.sin(angle)*(.12+r(k,10)*.10)));
      const twig=branch([origin,origin.clone().lerp(tip,.50).add(v(0,.017,0)),tip],.0043,.0012,8,bonsai,mats.bark,'门畔·盆景细枝');
      for(let n=0;n<4;n++){branchLeaf(twig,2+n*2,angle+n*2.399963,.12+r(k+n,11)*.045,.044+r(k+n,12)*.014,bonsai,n===3?'#8c9b60':'#677f48');bonsaiLeaves++;}
    }
  }
  const bamboo=planter(POT_SITES[1]);
  for(let i=0;i<6;i++){
    const a=i*2.399963,x=Math.cos(a)*(.09+i*.014),z=Math.sin(a)*(.09+i*.014),h=1.43+r(i,16)*.76,lean=(i-2.5)*.035;
    const culm=new THREE.Group();culm.position.set(x,.399,z);culm.rotation.z=lean;bamboo.add(culm);
    // Turned, tapered culm with integrated narrow annular collars. Each node
    // follows the same radius as the internode instead of floating as a ring.
    const radius=t=>.025*(1-t)+.011*t,profile=[[0,0],[radius(0),0]];
    for(let j=1;j<=8;j++){
      const t=j/9,y=h*t,r0=radius(t);
      profile.push([r0*1.006,y-.026],[r0*.985,y-.011],[r0*1.12,y-.005],[r0*1.12,y+.004],[r0*.99,y+.014]);
    }
    profile.push([radius(1),h],[0,h]);lathe(profile,accents,v(0,0,0),culm,'门畔·收分竹秆与连续竹节',12);
    // Apply a natural culm tint while retaining the original material batch.
    const culmMesh=culm.children[0],colors=culmMesh.geometry.attributes.color,tint=new THREE.Color(i%2?'#718654':'#84965e');
    for(let k=0;k<colors.count;k++)colors.setXYZ(k,colors.getX(k)*tint.r,colors.getY(k)*tint.g,colors.getZ(k)*tint.b);
    for(let j=4;j<=8;j++){
      const y=h*j/9,a=i*2.2+j*2.4,len=.26+r(i*9+j,19)*.15,tip=v(Math.cos(a)*len,y+.10+r(j,20)*.055,Math.sin(a)*len);
      const twig=branch([v(0,y,0),v(Math.cos(a)*len*.44,y+.07,Math.sin(a)*len*.44),tip],.0052,.0013,10,culm,accents,'门畔·竹枝','#677847');
      for(let k=0;k<5;k++){branchLeaf(twig,2+k*2,a+k*2.399963,.19+r(i*10+k,21)*.09,.027+r(k,22)*.012,culm,k%2?'#6f8552':'#9baf72');bambooLeaves++;}
    }counts.bambooCulms++;
  }

  // Sword leaves have a real fold/midrib and pointed tip, emerging in a fan
  // rather than radiating in five unrelated azimuths from a single vertex.
  function irisBlade(height,spread,lean){
    const p=[],uv=[],indices=[],rows=12,columns=2;
    for(let i=0;i<rows;i++){
      const t=i/rows,w=.019*(.55+.45*Math.sin(Math.PI*t))*Math.pow(1-t,.53);
      for(let j=0;j<=columns;j++){const u=j-1;p.push(u*w+lean*t*t,height*(t-.13*t*t),spread*t*t+.008*(1-Math.abs(u))*Math.sin(Math.PI*t));uv.push(j/columns,t);}
      if(i<rows-1)for(let j=0;j<columns;j++){const a=i*3+j,b=a+3;indices.push(a,b,a+1,a+1,b,b+1);}
    }
    const tip=p.length/3;p.push(lean,height*.87,spread);uv.push(.5,1);for(let j=0;j<columns;j++)indices.push((rows-1)*3+j,tip,(rows-1)*3+j+1);
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();return geo;
  }
  for(const [bed,site] of IRIS_SITES.entries()){
    const group=new THREE.Group();group.name='临水·鸢尾与卵石';group.position.set(site.x,site.y,site.z);garden.add(group);
    for(const [i,c] of irisClumps(bed).entries()){
      const bx=c.x,bz=c.z;
      for(let j=0;j<7;j++){
        const off=(j-3)*.011,lean=(j-3)*.095,h=(.85-.11*Math.abs(j-3))*(.93+r(i*7+j,20+bed)*.22);
        const blade=add(irisBlade(h,.06+r(j,22)*.06,lean),foliage,v(bx+Math.cos(c.angle)*off,0,bz-Math.sin(c.angle)*off),group,'临水·折脊鸢尾剑叶',j%2?'#778b54':'#506f4c');blade.rotation.y=c.angle;
      }
      if(i%2)continue;
      const h=.83+r(i,25+bed)*.18,end=v(bx+.047,h,bz+.025);
      tube([v(bx,0,bz),v(bx+.024,h*.67,bz),end],.007,accents,group,'临水·鸢尾花茎','#677d4e');
      // Calyx / ovary supports all six tepals on the stem end.
      lathe([[0,-.021],[.013,-.016],[.021,.006],[.015,.022],[0,.022]],accents,end.clone(),group,'临水·鸢尾花托',10);
      const flower=new THREE.Group();flower.position.copy(end).add(v(0,.019,0));flower.rotation.y=c.angle;flower.scale.setScalar(.52+.17*r(i,77+bed));group.add(flower);
      for(let j=0;j<6;j++){
        const phase=c.angle+j*2.4;
        const petal=add(irisPetalGeometry(j>=3,phase),accents,v(0,0,0),flower,'临水·鸢尾花瓣','#ffffff');
        petal.rotation.set(.065*Math.cos(phase),j*TAU/3+(j<3?0:Math.PI/3)+.045*Math.sin(phase),.11*Math.sin(phase),'YXZ');
        petal.scale.set(.90+.16*r(j,178+i),.90+.2*r(i,112+j),.95+.12*r(i,j+bed+95));
      }counts.irisFlowers++;
    }
    for(let i=0;i<12;i++){const a=i*2.399963,rad=.43+r(i,31+bed)*.13;pebble(Math.cos(a)*rad,-.005,Math.sin(a)*rad,.045+r(i,35+bed)*.032,group,i+bed*14);}
  }
  // A handful of petals at the feet of the existing peach trees, on stone and turf.
  for(const [site,[x,z]] of [[-2.52,.88],[-2.72,-.47],[-3.5,14.7]].entries()) {
    for(let i=0;i<12;i++) {
      const a=r(i,43+site)*TAU,rad=Math.sqrt(r(i,47+site))*.37;
      let px=x+Math.cos(a)*rad,pz=z+Math.sin(a)*rad;
      if(site<2){
        // Leave the flagstone joints clear.
        const offset=(Math.floor(pz/.62)%2===0)?0:.52;
        const fit=(q,w)=>w*Math.floor(q/w)+THREE.MathUtils.clamp(q-w*Math.floor(q/w),.026,w-.026);
        pz=fit(pz,.62);px=fit(px-offset,1.04)+offset;
      }
      const py=site===2?groundAt(pz,px):PAVING_TOP;
      const petal=add(fallenPetal(i+site*14),accents,v(px,py+.00004,pz),site===2?garden:pavilion,'桃径·零落花瓣',i%3?'#ffe2e9':'#fffafa');
      petal.scale.setScalar(.84+.38*r(i,71+site));petal.rotation.y=a;petal.castShadow=false;counts.fallenPetals++;
    }
  }

  // Tea props are scaled to the existing 1.3 m table; original cups stay in place.
  const tea=new THREE.Group();tea.name='亭内·双人茶席细作';pavilion.add(tea);
  box(.43,.014,.32,-.60,1.442,-.70,mats.darkWood,tea,'茶席·承水底盘');
  const slatStep=.32/8;
  for(let i=0;i<8;i++)box(.43,.013,slatStep-.0032,-.60,1.4555,-.86+(i+.5)*slatStep,mats.wood,tea,'茶席·沥水格栅');
  for(const x of [-.824,-.376]) box(.018,.039,.356,x,1.4545,-.70,mats.darkWood,tea,'茶席·茶盘包边');
  for(const z of [-.869,-.531]) box(.43,.039,.018,-.60,1.4545,z,mats.darkWood,tea,'茶席·茶盘包边');

  const cutting=branch([v(-.99,1.49,-.49),v(-.99,1.63,-.49),v(-.985,1.82,-.51),v(-.91,1.99,-.49)],.004,.0017,24,tea,mats.bark,'茶席·瓶中枝');
  addTeaCraft({tea,add,lathe,box,tube,cutting,mats,porcelain,teaLiquid,accents});
  // A small narrow vase with a single twig balances the compact tea set.
  lathe([[0,0],[.034,0],[.035,.009],[.045,.035],[.051,.061],[.052,.077],[.049,.096],[.039,.118],[.026,.146],[.02,.167],[.019,.20],[.022,.22],[.026,.229],[.025,.232],[.021,.233],[.018,.23],[.014,.19],[.021,.13],[.037,.06],[0,.02]],porcelain,v(-.99,1.435,-.49),tea,'茶席·一枝瓶',44);
  branchLeaf(cutting,15,.53,.067,.016,tea,'#92a976');
  branchLeaf(cutting,19,3.31,.062,.015,tea,'#a0b779');

  add(bankSedges(shelter),accents,null,garden,'汀岸·莎草与秋穗','#ffffff');
  if(cover&&shelter){
    const blooms=meadowBlooms(cover,shelter,groundAt);
    add(blooms.geometry,accents,null,garden,'庭草·碎花','#ffffff');
    counts.meadowFlowers=blooms.count;
  }
  counts.teaObjects=7;
  counts.bonsaiLeaves=bonsaiLeaves; counts.bambooLeaves=bambooLeaves; counts.hollowTeapotSpout=true;
  garden.userData.gardenCraft=counts;
  return counts;
}
