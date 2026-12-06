import {add,mul,sub,cross,unit} from './plant-tube-v33.js';
const TAU=2*Math.PI;
const linear=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
const rgb=hex=>[1,3,5].map(i=>linear(parseInt(hex.slice(i,i+2),16)/255));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function builder(){
  const position=[],color=[],uv=[],index=[];
  const vertex=(p,c=[1,1,1],st=[.5,.5])=>{const i=position.length/3;position.push(...p);color.push(...c);uv.push(...st);return i;};
  const tri=(a,b,c)=>index.push(a,b,c);
  function finish(){const normal=position.map(()=>0);for(let i=0;i<index.length;i+=3){const [a,b,c]=index.slice(i,i+3).map(j=>position.slice(j*3,j*3+3));const n=cross(sub(b,a),sub(c,a));for(let j=0;j<3;j++)for(let k=0;k<3;k++)normal[index[i+j]*3+k]+=n[k];}for(let i=0;i<normal.length;i+=3)normal.splice(i,3,...unit(normal.slice(i,i+3)));return {position,color,uv,index,normal};}
  return {position,color,uv,index,vertex,tri,finish};
}
// Solid small axial stem or calyx with top/bottom faces. The y axis is the
// anatomical axis of the leaf/flower, rooted at y=0 on the branch surface.
function stem(m,profile,sides,tint){
  const rings=[];
  for(const [y,r,cx=0,cz=0] of profile){const row=[];for(let j=0;j<sides;j++){const a=j/sides*TAU;row.push(m.vertex([cx+r*Math.cos(a),y,cz-r*Math.sin(a)],tint,[.5,y/.26]));}rings.push(row);}
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<sides;j++){const k=(j+1)%sides,a=rings[i][j],b=rings[i][k],c=rings[i+1][j],d=rings[i+1][k];m.tri(a,b,c);m.tri(b,d,c);}
  const first=m.vertex([profile[0][2]??0,profile[0][0],profile[0][3]??0],tint),last=m.vertex([profile.at(-1)[2]??0,profile.at(-1)[0],profile.at(-1)[3]??0],tint);
  for(let j=0;j<sides;j++){const k=(j+1)%sides;m.tri(first,rings[0][k],rings[0][j]);m.tri(last,rings.at(-1)[j],rings.at(-1)[k]);}
}
export function peachLeafMesh(variant=0,detail=true){
  const m=builder(),rootY=.035,rows=detail?12:8,cols=2;
  stem(m,detail?[[0,.0028],[.018,.0025,0,.002],[rootY,.003,0,.004]]:[[0,.0028],[rootY,.003,0,.004]],detail?5:4,[.88,.85,.62]);
  const base=m.vertex([0,rootY,.004],[.96,1,.86],[.5,0]),rings=[];
  for(let i=1;i<rows;i++){
    const t=i/rows,half=.031*(1-.035*variant)*Math.sin(Math.PI*t)**.9*(1+(i%2?.055:-.035));
    const row=[];
    for(let j=0;j<=cols;j++){
      const u=j/cols*2-1, x=u*half+Math.sin(Math.PI*t)*(.003*variant),y=rootY+t*.225;
      const z=.004+.014*Math.sin(Math.PI*t)*(1-.62*Math.abs(u))+.034*t*t+.006*variant*Math.sin(t*Math.PI);
      row.push(m.vertex([x,y,z],[.90+.08*(1-Math.abs(u)),.94+.06*(1-Math.abs(u)),.90+.09*(1-Math.abs(u))],[j/cols,t]));
    }rings.push(row);
  }
  const tip=m.vertex([0,.26,.038],[.88,.93,.82],[.5,1]);
  for(let j=0;j<cols;j++){m.tri(base,rings[0][j],rings[0][j+1]);m.tri(rings.at(-1)[j],tip,rings.at(-1)[j+1]);}
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<cols;j++){const a=rings[i][j],b=rings[i][j+1],c=rings[i+1][j],d=rings[i+1][j+1];m.tri(a,c,b);m.tri(b,c,d);}
  return m.finish();
}
export function peachFlowerMesh(detail=true){
  const m=builder(),calyx=rgb('#887a50'),red=rgb('#bd6978'),throat=rgb('#d17898'),outer=rgb('#f8c5da'),gold=rgb('#c5a05c');
  // The flower is nearly sessile: a tiny stalk and a five-sided calyx cup.
  stem(m,detail?[[0,.0045],[.006,.0055],[.013,.015],[.021,.017],[.024,.010]]:[[0,.0045],[.024,.010]],detail?5:4,calyx);
  stem(m,detail?[[.017,.007],[.024,.010],[.031,.006]]:[[.017,.008],[.031,.006]],detail?7:3,red);
  for(let k=0;k<5;k++){
    const a=k*TAU/5,sa=Math.sin(a),ca=Math.cos(a),shape=1+.035*Math.sin(k*2.4);
    const vertex=(x,y,z,c,u,t)=>m.vertex([ca*x+sa*z,y,-sa*x+ca*z],c,[u,t]);
    const base=vertex(0,.018,.004,throat,.5,0),rows=[],nr=detail?5:2,nc=detail?3:2;
    for(let i=1;i<=nr;i++){
      const t=i/(nr+1),half=.031*Math.sin(t*Math.PI)**.72*shape,row=[];
      for(let j=0;j<=nc;j++){
        const u=j/nc*2-1,z=.006+.061*t*shape,y=.018+.011*t+.014*t*t+.007*u*u*Math.sin(Math.PI*t)+.002*Math.sin(t*8+k)*Math.abs(u);
        const c=mix(throat,outer,Math.min(1,t*1.65));row.push(vertex(u*half,y,z,c,j/nc,t));
      }rows.push(row);
    }
    const tip=vertex(0,.041,.067*shape,outer,.5,1);
    for(let j=0;j<nc;j++){m.tri(base,rows[0][j],rows[0][j+1]);m.tri(rows.at(-1)[j],tip,rows.at(-1)[j+1]);}
    for(let i=0;i<rows.length-1;i++)for(let j=0;j<nc;j++){const a=rows[i][j],b=rows[i][j+1],c=rows[i+1][j],d=rows[i+1][j+1];m.tri(a,c,b);m.tri(b,c,d);}
  }
  // Fine stamen bundles represented as tiny tapered filaments with distinct
  // anther tips. They share the same geometry/material as the flower.
  for(let i=0;i<(detail?9:0);i++){
    const a=i*2.399963,dx=Math.cos(a),dz=Math.sin(a),r=.007+(i%3)*.004,h=.044+(i%3)*.003;
    const p=m.vertex([dx*.004,.025,dz*.004],throat),q=m.vertex([dx*r-dz*.0015,h,dz*r+dx*.0015],gold),s=m.vertex([dx*r+dz*.0015,h,dz*r-dx*.0015],gold),t=m.vertex([dx*r,h+.003,dz*r],gold);
    m.tri(p,q,s);m.tri(q,t,s);
  }
  return m.finish();
}
// Exact shared orthogonal frame for the offline geometry and the Three adapter.
// Leaves keep a mostly upward-facing blade; bloom rotation is more varied.
export function ornamentFrame(item,isFlower=false){
  const y=item.axis,ref=Math.abs(y[1])>.94?[0,0,1]:[0,1,0];
  const x=unit(cross(y,ref)),z=unit(cross(x,y));
  const a=isFlower?item.roll:(item.roll-Math.PI)*.22,c=Math.cos(a),s=Math.sin(a);
  return {x:add(mul(x,c),mul(z,-s)),y,z:add(mul(x,s),mul(z,c))};
}
export function transformOrganPoint(p,item,isFlower=false){const f=ornamentFrame(item,isFlower);return add(item.node,mul(add(add(mul(f.x,p[0]),mul(f.y,p[1])),mul(f.z,p[2])),item.scale));}
