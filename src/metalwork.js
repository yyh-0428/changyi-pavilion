// Turned bronze under the six eaves, chased borders and carved stone.
// All points use model metres. The paper and wood seed streams stay independent.
import * as T from 'three';
import {v,up,radial,batch,put,branch,paint,colour,tau} from './garden-forms.js';
import {turnedSurface} from './tea-surfaces.js';
import {roofPoint} from './roof-geometry.js';

export function lotusCap(){
  const g=turnedSurface([[0,0],[.083,0],[.093,.009],[.095,.023],[.078,.034],[.073,.049],
    [.065,.053],[.076,.064],[.074,.084],[.061,.111],[.027,.132],[.016,.145],[0,.149]],16);
  const {position:p,uv}=g.attributes;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),h=p.getY(i);
    if(h>=.059){
      const a=Math.atan2(x,z),f=1+.109*Math.cos(8*a);
      p.setXYZ(i,x*f,h,z*f);
    }
    uv.setXY(i,uv.getX(i)*.52,h*1.35);
  }
  g.computeVertexNormals();
  const n=g.attributes.normal;
  // At both poles the collapsed strip was dropped by turnedSurface.
  for(let i=0;i<p.count;i++){
    if(Math.hypot(p.getX(i),p.getZ(i))<1e-7)n.setXYZ(i,0,p.getY(i)>.1?1:-1,0);
  }
  for(let i=1;i<12;i++){
    const seam=v().fromBufferAttribute(n,i).add(v().fromBufferAttribute(n,16*13+i)).normalize();
    for(const ix of [i,16*13+i])n.setXYZ(ix,seam.x,seam.y,seam.z);
  }
  return g;
}

export function addMetalwork(root,patina){
  const bronze=batch(),silk=batch(),jade=batch();
  const gilt=0xe6bc78,ox=0x4d786b;
  // A longitudinal profile, swept with a single shared vertex per ring sector.
  function spin(B,o,profile,n,tone,flutes=0){
    let prev;
    for(let j=0;j<profile.length;j++){
      const [r,y,k=1]=profile[j];let row;
      for(let i=0;i<n;i++){
        const a=tau*i/n,s=1+flutes*Math.sin(8*a);
        const q=o.clone().add(radial(a,r*s,y));
        const id=B.vertex(q,colour(tone,k*(.94+.06*Math.cos(a*3+y*13))),i/n,y*3.31);
        if(!i)row=id;
      }
      if(j)for(let i=0;i<n;i++){
        const l=(i+1)%n;
        B.quad(prev+i,row+i,row+l,prev+l);
      }
      prev=row;
    }
  }
  for(let i=0;i<6;i++){
    const tip=roofPoint(i,1,0,1,4.66,4.48,1.94);
    // The bronze stem begins inside the lower fascia. At rest the six
    // clappers plumb through the open mouth of their bells.
    const o=tip.clone().add(v(0,-.455,0));
    spin(bronze,o,[[.009,-.174],[.011,-.157],[.008,.161],[.018,.189],[.012,.222],[.011,.435]],12,gilt);
    spin(bronze,o,[[.018,.105,.44],[.046,.078,.55],[.063,.029,.42],[.093,-.012,.45],
      [.096,-.033,.7],[.108,-.039],[.111,-.032],[.108,-.019],[.099,-.015,.73],
      [.078,.024,.8],[.064,.092],[.052,.115],[.019,.142],[.009,.145,.75]],48,0xb88d55,.011);
    // Raised lotus blades taper into the skirt. Each transverse rib is
    // swept on the cast profile so its ends disappear into the bronze.
    for(let blade=0;blade<8;blade++){
      let prev;
      for(let j=0;j<=8;j++){
        const t=j/8, h=.0505-.058*t, w=.331*(1-.14*t-.84*t**4);
        const r=h>.024?.078-(h-.024)*.014/.068:.078+(.024-h)*.021/.039;
        let row;
        for(let k=-3;k<=3;k++){
          const a=blade*tau/8+w*k/3;
          const l=k===0?.0039:Math.abs(k)===2?.0035:Math.abs(k)===1?.0015:-.0035;
          const r1=(r+l*(1-.73*t**3))*(1+.011*Math.sin(a*8));
          const pos=o.clone().add(radial(a,r1,h));
          const id=bronze.vertex(pos,colour(k===0?0xeac37d:Math.abs(k)===2?0xbda063:0x8d683a,.88-.22*t),.42*a,h*5);
          if(k===-3)row=id;
        }
        if(j)for(let k=0;k<6;k++)bronze.quad(prev+k,prev+k+1,row+k+1,row+k);
        prev=row;
      }
    }
    spin(bronze,o,[[.063,.085],[.068,.086],[.068,.089],[.063,.091]],32,gilt);
    spin(bronze,o,[[.092,-.013],[.101,-.011],[.098,-.008],[.093,-.009]],32,0xd3ad75);
    spin(bronze,o,[[.069,.048],[.075,.051],[.076,.062],[.067,.066]],36,ox);
    // Raised beaded line around the verdigris collar and a turned lip.
    for(const [y,r] of [[.052,.075],[.063,.074],[-.029,.111]]){
      spin(bronze,o,[[r-.003,y-.0018],[r+.0006,y-.0013],[r+.0006,y+.0007],[r-.002,y+.0017]],44,0xd3a558);
    }
    spin(bronze,o,[[.01,-.093],[.031,-.079],[.029,-.058],[.009,-.049]],10,gilt);
    spin(silk,o,[[.005,-.312],[.012,-.299],[.005,-.186],[.016,-.165],[.018,-.153],[.007,-.139]],12,0x9b2720);
    // A small pierced disc with a silk cord along its axis and two knots.
    const p=o.clone().add(v(0,-.231,0)),theta=(i+.98)*tau/6;
    const side=radial(theta,1),normal=radial(theta+1.571,1);
    function toroid(B,R,r,shade){
      const n=42,K=12;let start;
      for(let k=0;k<n;k++){
        const a=k*tau/n,ray=side.clone().multiplyScalar(Math.cos(a)).add(v(0,Math.sin(a),0));
        for(let j=0;j<K;j++){
          const b=tau*j/K;
          const q=p.clone().addScaledVector(ray,R+r*Math.cos(b)).addScaledVector(normal,r*.62*Math.sin(b));
          const tint=colour(shade,.88+.105*Math.cos(a*4+Math.cos(b)));
          if(B===jade){
            const vein=.5+.5*Math.sin(a*5+1.3*Math.sin(a*3)+Math.cos(b*2)+i);
            tint.lerp(colour(0x346e61),.38*vein**2).lerp(colour(0xe7edd5),.45*(1-vein)**4);
          }
          const id=B.vertex(q,tint,k/n,j/K);
          if(!k&&!j)start=id;
        }
      }
      for(let k=0;k<n;k++)for(let j=0;j<K;j++){
        const a=start+k*K,b=start+((k+1)%n)*K,c=(j+1)%K;
        B.quad(a+j,b+j,b+c,a+c);
      }
    }
    toroid(jade,.040,.019,0x99d1ad);toroid(bronze,.059,.003,gilt);
    // Two strands pass through the eye of the jade rather than a straight
    // rod disappearing into the mineral. Each returning turn seats in the knot.
    for(const sign of [-1,1]){
      const point=(x,y,z)=>p.clone().addScaledVector(side,x*sign).addScaledVector(normal,z).addScaledVector(up,y);
      branch(silk,[point(.001,.080,0),point(.008,.063,.011),point(.009,.042,.015),
        point(.008,.023,.011),point(.006,.015,-.001),point(.004,.028,-.014),
        point(.006,.049,-.013),point(.003,.073,-.004)],.0027,.0027,16,5,sign>0?0x96311d:0xb93c26);
      branch(silk,[point(.003,-.013,.001),point(.007,-.034,.015),point(.008,-.052,.011),
        point(.004,-.067,0),point(.005,-.054,-.011),point(.005,-.039,-.015),point(.003,-.013,.001)],.0027,.0027,14,5,0xb33e25);
    }
    spin(bronze,o,[[.007,-.318],[.017,-.311],[.014,-.291],[.007,-.286]],8,gilt);
    for(let k=0;k<17;k++){
      const q=o.clone().add(v(0,-.309,0)),d=radial(k*2.39996,.006+.011*Math.sqrt(k/16));
      branch(silk,[q.clone().addScaledVector(d,.25),q.clone().addScaledVector(d,.83).add(v(.003,-.046,0)),
        q.clone().addScaledVector(d,1.15).add(v(.008,-.132-.012*Math.sin(k*14+i),.006))],.0037,.00175,4,4,k%5===0?0xd47b41:0x983229);
    }
  }
  const crown=v(0,8,0);
  spin(bronze,crown,[[.174,-.06,.62],[.215,-.042],[.219,-.013],[.19,.01],[.169,.048],[.147,.065]],28,0xb2874c);
  spin(bronze,crown,[[.14,.044],[.176,.077],[.153,.101],[.121,.118],[.095,.167],[.072,.177]],32,ox,.078);
  spin(bronze,crown,[[.08,.132],[.146,.179],[.18,.197],[.182,.213],[.172,.23],[.061,.248],
    [.052,.263],[.084,.292],[.104,.352],[.095,.403],[.041,.464],[.032,.53],[.001,.582]],24,0xd3a363);
  // Inlaid return frets follow the dark mitred frame. Nothing crosses a glyph.
  for(const a of [-1,1])for(const b of [-1,1]){
    const point=(x,y)=>v(a*(.757-x),3.95+b*(.224-y),2.86);
    const path=[[.165,0],[.057,0],[.057,.046],[0,.046],[0,.131],[.034,.131],[.034,.085],[.099,.085],[.099,.039],[.132,.039]];
    for(let j=1;j<path.length;j++)branch(bronze,[point(...path[j-1]),point(...path[j])],.0041,.0041,1,4,gilt,0,0);
    branch(bronze,[point(.166,0),point(.757,0)],.0026,.0026,1,4,gilt,0,0);
    branch(bronze,[point(0,.132),point(0,.224)],.0034,.0034,1,4,gilt,0,0);
  }
  put(root,bronze.geometry(true),paint('风铎·旧铜错金',{...patina,metalness:.8,roughness:.56,side:T.DoubleSide}),'檐铎与匾角·金线');
  const nephrite=new T.MeshPhysicalMaterial({name:'青玉·玉环',vertexColors:true,roughness:.31,ior:1.60,clearcoat:.49,clearcoatRoughness:.16,side:T.DoubleSide});
  put(root,jade.geometry(),nephrite,'檐铎·平安扣');
  put(root,silk.geometry(),paint('檐铎·朱绳',{roughness:.83,side:T.DoubleSide}),'檐铎·丝穗');
  return {bells:6,jade:6,finial:1,fretCorners:4,bridgeCaps:22};
}

// Sub-millimetre highlight accuracy on curved metal, half UVs for cast
// texture and no unused UV stream for untextured jade or the silk knots.
export function packFittings(root){
  for(const name of ['檐铎与匾角·金线','檐铎·平安扣','檐铎·丝穗']){
    const mesh=root.getObjectByName(name),g=mesh.geometry;
    const {normal,uv}=g.attributes;
    const n=new T.Int16BufferAttribute(new Int16Array(normal.count*3),3,true);
    for(let i=0;i<normal.count;i++)n.setXYZ(i,normal.getX(i),normal.getY(i),normal.getZ(i));
    g.setAttribute('normal',n);
    if(uv){
      const coords=new T.Float16BufferAttribute(new Uint16Array(uv.count*2),2);
      for(let i=0;i<uv.count;i++)coords.setXY(i,uv.getX(i),uv.getY(i));
      g.setAttribute('uv',coords);
    }
  }
}
