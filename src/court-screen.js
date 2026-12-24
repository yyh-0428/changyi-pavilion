import * as THREE from 'three';
import {wings} from './court-layout.js';
import {beveledBoxGeometry} from './architecture-geometry.js';
import {detailRandom} from './surface-finishing.js';
const tau=Math.PI*2;

// An open brick fret fitted into a cut-through lime wall. Struts terminate
// on the square surround, the central rotated frame or the plum blossom.
export function screenFret(){
  const rods=[];
  const beam=(x,y,u,v,w=.038)=>rods.push([x,y,u,v,w]);
  const across=.45;
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      beam(0,s*across,t*across,0,.051);
      beam(.222*t,.222*s,.445*t,.445*s);
      beam(.112*t,.338*s,.112*t,.454*s,.031);
      beam(.338*t,.112*s,.454*t,.112*s,.031);
    }
    beam(0,s*.23,0,s*.46,.042);
    beam(s*.23,0,s*.46,0,.042);
  }
  // A continuous lobed surround avoids disconnected decorative rings.
  const petal=t=>{const r=.198+.034*Math.cos(4*t);return [r*Math.cos(t),r*Math.sin(t)];};
  for(let i=0;i<32;i++)beam(...petal(tau*i/32),...petal(tau*(i+1)/32),.031);
  return rods;
}

function coping(length,n){
  const p=[],uv=[],idx=[];
  const count=n*6;
  for(const side of [-1,1]){
    const start=p.length/3;
    // Rolled covers with shallow pans and a turned-under drip edge.
    for(let i=0;i<=count;i++){
      const x=length*(i/count-.5);
      const rib=.045*(.5+.5*Math.cos(i*Math.PI/3))**1.45;
      const ends=.046*(x*2/length)**6;
      for(const [z,h] of [[0,.102],[.112,.051],[.227,.011],[.263,0],[.263,-.041],[0,.022]]){
        p.push(x,h+ends+rib,z*side);uv.push(x/.38,(z+.4*h)/.38);
      }
    }
    const tri=(a,b,c)=>side>0?idx.push(a,c,b):idx.push(a,b,c);
    for(let i=0;i<count;i++)for(let k=0;k<6;k++){
      const a=start+6*i+k,b=start+6*i+(k+1)%6;
      tri(a,a+6,b);tri(b,a+6,b+6);
    }
    // Fan from inside the ridge. The upper outline is concave.
    for(let k=0;k<4;k++){
      const end=start+count*6;
      tri(start+5,start+k,start+k+1);tri(end+5,end+k+1,end+k);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  return g;
}

export function addCourtScreens(gate,{brick,lime,mortar,uv}){
  let seed=82410,windowBars=0,tiles=0;
  function add(g,m,parent,name){
    const p=g.attributes.position,colors=[];
    const tint=.9+.10*detailRandom(seed++,41);
    if(m.vertexColors){
      for(let i=0;i<p.count;i++){
        const y=p.getY(i),x=p.getX(i),z=p.getZ(i);
        const contact=1-THREE.MathUtils.smoothstep(y+.024*Math.cos(11*x),-.1,.46);
        const roof=m===lime?THREE.MathUtils.smoothstep(y,1.48,2):0;
        const value=tint*(.987+.013*Math.cos(5*z+17*x+y*4)-.22*contact-.053*roof);
        colors.push(value*(1-.069*contact),value,value*(1-.115*contact));
      }
      g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    }
    const mesh=new THREE.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;mesh.name=name;parent.add(mesh);
    return mesh;
  }
  function block(parent,m,x,y,z,w,h,d,name,b=0,angle=0){
    const g=b?beveledBoxGeometry(w,h,d,b):new THREE.BoxGeometry(w,h,d);
    if(angle)g.rotateZ(angle);
    g.translate(x,y,z);
    return add(uv(g,m===lime?.82:.43),m,parent,name);
  }
  for(const s of [-1,1]){
    block(gate,brick,s*1.624,-.052,0,1.468,.141,.486,'月门·石槛下脚',.009);
  }
  for(const wing of wings){
    const group=new THREE.Group();gate.add(group);group.name='庭院·斜折漏窗墙';
    group.rotation.y=wing.yaw;group.position.set(wing.mid[0],0,wing.mid[1]);
    const L=wing.length,H=wing.height,cy=H*.54;
    const part=(m,x,y,z,w,h,d,name,b,a)=>block(group,m,x,y,z,w,h,d,name,b,a);
    part(mortar,0,.067,0,L,.37,.343,'折墙·入土灰基');
    // The support and reveal are continuous through the wall depth.
    const shape=new THREE.Shape();
    const rect=(path,x0,x1,y0,y1)=>{
      path.moveTo(x0,y0);path.lineTo(x1,y0);path.lineTo(x1,y1);path.lineTo(x0,y1);path.closePath();
    };
    rect(shape,-L/2,L/2,.222,H);
    const hole=new THREE.Path();rect(hole,-.531,.531,cy+.531,cy-.531);shape.holes.push(hole);
    const wall=new THREE.ExtrudeGeometry(shape,{depth:.286,bevelEnabled:true,bevelSegments:1,bevelSize:.005,bevelThickness:.005,steps:1});
    wall.translate(0,0,-.143);
    add(uv(wall,.82),lime,group,'折墙·灰泥与通透窗洞');
    for(const side of [-1,1]){
      const ledge=side<0;
      part(brick,0,cy+.493*side,0,ledge?1.176:1.084,.086,ledge?.423:.367,'漏窗·承台横楣',.007);
      part(brick,.493*side,cy,0,.084,.905,.368,'漏窗·竖框',.005);
      part(brick,.46*side,cy,0,.028,.941,.232,'漏窗·回口');
      const x=side*(L/2-.082);
      part(lime,x,H/2+.045,0,.315,H-.009,.353,'折墙·收头柱',.007);
      part(brick,x,.075,0,.383,.382,.412,'折墙·石柱脚',.012);
      const n=Math.floor(L/.38);
      for(let j=0;j<n;j++)part(brick,L*((j+.5)/n-.5),.118,side*.176,L/n-.012,.222,.029,'折墙·墙裙面砖');
    }
    part(brick,0,.275,0,L+.054,.077,.394,'折墙·压顶线脚',.004);
    for(const [x,y,u,v,w] of screenFret()){
      part(brick,(x+u)*.5,cy+(y+v)*.5,0,Math.hypot(u-x,v-y)+.009,w,.107+.004*(windowBars%5),'漏窗·菱花棂',0,Math.atan2(v-y,u-x));
      windowBars++;
    }
    part(brick,0,H+.012,0,L+.18,.086,.397,'折墙·出挑檐口',.006);
    const n=Math.round((L+.26)/.147);tiles+=n;
    const tile=coping(L+.26,n);tile.translate(0,H+.04,0);
    add(tile,brick,group,'折墙·双坡筒瓦');
    part(brick,0,H+.182,0,L+.30,.103,.12,'折墙·压脊',.012);
  }
  return {screens:wings.length,windowBars,roofChannels:tiles};
}
