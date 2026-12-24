// Ordinary single-flowered peach, at full bloom / early leaf break.
// All dimensions in metres. One mesh family serves the garden, close views and export.
import {add,mul,sub,cross,unit} from './plant-tube-v33.js';
const TAU=2*Math.PI;
const lin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
const rgb=h=>[1,3,5].map(i=>lin(parseInt(h.slice(i,i+2),16)/255));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const FLOWER_STAGES=Object.freeze(['open','opening','bud']);
export const PETAL_COUNT=5,SEPAL_COUNT=5,STAMEN_COUNT=24;
export const FLOWER_DIAMETER=.0348;
export const LEAF_LENGTHS=Object.freeze([.080,.056,.035,.009]);
function builder(){
  const position=[],color=[],uv=[],index=[],parts={};
  const v=(p,c,st=[.5,.5])=>{const i=position.length/3;position.push(...p);color.push(...c);uv.push(...st);return i;};
  const tri=(a,b,c)=>index.push(a,b,c);
  function part(name,fn){const first=index.length;fn();(parts[name]??=[]).push([first,index.length]);}
  function finish(){const normal=new Float64Array(position.length);for(let i=0;i<index.length;i+=3){const [a,b,c]=index.slice(i,i+3).map(j=>position.slice(j*3,j*3+3)),n=cross(sub(b,a),sub(c,a));for(let j=0;j<3;j++)for(let k=0;k<3;k++)normal[index[i+j]*3+k]+=n[k];}for(let i=0;i<normal.length;i+=3){const n=unit(Array.from(normal.slice(i,i+3)));normal.set(n,i);}return {position,color,uv,index,normal:Array.from(normal),parts};}
  return {v,tri,part,finish};
}
function grid(m,rows,cols,fn,flip=false){
  const ids=Array.from({length:rows+1},(_,i)=>Array.from({length:cols+1},(_,j)=>{const t=i/rows,u=j/cols*2-1,{p,c}=fn(t,u,i,j);return m.v(p,c,[j/cols,t]);}));
  const f=(a,b,c)=>flip?m.tri(a,c,b):m.tri(a,b,c);
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=ids[i][j],b=ids[i][j+1],c=ids[i+1][j],d=ids[i+1][j+1];f(a,c,b);f(b,c,d);}
}
// Swept tapered stem. The round section is perpendicular to the local axis.
function tube(m,points,radii,sides,colors){
  const rings=points.map((p,i)=>{const a=unit(sub(points[Math.min(i+1,points.length-1)],points[Math.max(0,i-1)])),n=unit(cross(a,Math.abs(a[1])>.88?[1,0,0]:[0,1,0])),q=cross(a,n);return Array.from({length:sides},(_,j)=>m.v(add(p,add(mul(n,radii[i]*Math.cos(j*TAU/sides)),mul(q,radii[i]*Math.sin(j*TAU/sides)))),colors[Math.min(i,colors.length-1)]));});
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<sides;j++){const k=(j+1)%sides,a=rings[i][j],b=rings[i][k],c=rings[i+1][j],d=rings[i+1][k];m.tri(a,b,c);m.tri(b,d,c);}
  for(const end of [0,rings.length-1]){const center=m.v(points[end],colors[Math.min(end,colors.length-1)]);for(let j=0;j<sides;j++){const k=(j+1)%sides;if(end)m.tri(center,rings[end][j],rings[end][k]);else m.tri(center,rings[end][k],rings[end][j]);}}
}
function ellipsoid(m,center,r,detail,c){
  const n=detail?8:5,k=detail?4:2,rows=[];const a=m.v(add(center,[0,-r[1],0]),c),b=m.v(add(center,[0,r[1],0]),c);
  for(let i=1;i<k;i++){const t=i/k*Math.PI;rows.push(Array.from({length:n},(_,j)=>{const z=j*TAU/n;return m.v(add(center,[r[0]*Math.sin(t)*Math.cos(z),-r[1]*Math.cos(t),r[2]*Math.sin(t)*Math.sin(z)]),c);}));}
  for(let j=0;j<n;j++){const l=(j+1)%n;m.tri(a,rows[0][j],rows[0][l]);m.tri(b,rows.at(-1)[l],rows.at(-1)[j]);for(let i=0;i<rows.length-1;i++){m.tri(rows[i][j],rows[i+1][j],rows[i][l]);m.tri(rows[i][l],rows[i+1][j],rows[i+1][l]);}}
}
export function peachLeafMesh(variant=0,detail=true){
  const medium=detail==='medium';
  detail=detail===true;
  const m=builder();
  if(variant===3){
    // Pointed vegetative bud, not another pink flower bud.
    const brown=rgb('#906348'),olive=rgb('#a1a25e');
    m.part('closed-leaf-bud',()=>{
      if(detail||medium){
        tube(m,[[0,0,0],[0,.002,0],[0,.005,0],[0,.009,0]],[.0013,.0021,.00165,.00012],8,[brown,brown,olive,olive]);
        return;
      }
      // Same attachment and length; one shoulder ring for this 9 mm bud.
      const base=m.v([0,0,0],brown),tip=m.v([0,.009,0],olive),ring=[];
      for(let i=0;i<4;i++){const a=i*TAU/4;ring.push(m.v([.0021*Math.cos(a),.0028,.0021*Math.sin(a)],brown));}
      for(let i=0;i<4;i++){const j=(i+1)%4;m.tri(base,ring[i],ring[j]);m.tri(tip,ring[j],ring[i]);}
    });return m.finish();
  }
  const L=LEAF_LENGTHS[variant],W=L*(variant===2?.24:.27),stalk=L*.12,rootY=.0032,baseY=rootY+stalk;
  const green=rgb('#a6a567'),blade=rgb(variant===0?'#768f51':variant===1?'#94a662':'#a2aa70'),edge=rgb('#7f884d'),vein=rgb('#c0c28a'),bud=rgb('#9a6652');
  m.part('bud-scales',()=>ellipsoid(m,[0,.002,0],[.0023,.0035,.0018],detail,bud));
  m.part('petiole',()=>tube(m,[[0,.001,0],[0,rootY,0],[0,baseY,.001]], [.00085,.0007,.0006],detail?6:4,[bud,green,green]));
  // At middle distance keep every tooth and the full midrib. Extra samples
  // across a blade only a few pixels wide can be spent on the nearby flowers.
  const rows=detail||medium?40:8,cols=detail?6:2;
  function surface(t,u,serration=0){
    // A cuneate base, broad middle and drawn-out acuminate tip. Curved midrib,
    // folded lamina and teeth are separate rather than a generic pointed oval.
    const width=W*.5*Math.max(.0004,Math.sin(Math.PI*t))**.83*(1-.19*t)*(1+serration);
    const bend=.012*(L/.08)*t*t,fold=(variant===2?.53:.20)*width*Math.abs(u);
    return [u*width+L*.045*Math.sin(Math.PI*t)*t,baseY+L*t,.001+bend+fold+.002*Math.sin(Math.PI*t)*(1-u*u)];
  }
  m.part('blade',()=>grid(m,rows,cols,(t,u,i,j)=>{
    const tooth=(detail||medium)&&Math.abs(u)>.99?(i%2===0?.038:-.035):0;
    const vascular=Math.abs(u)<.01?.48:Math.max(0,1-Math.abs(Math.sin((t-Math.abs(u)*.075)*Math.PI*12)))*.16;
    return {p:surface(t,u,tooth),c:mix(mix(blade,edge,Math.abs(u)*.29),vein,vascular)};
  }));
  return m.finish();
}
export function peachFlowerMesh(detail=true,stage=0,tinyClaw=false){
  const medium=detail==='medium';detail=detail===true;
  const m=builder(),calyx=rgb('#a25259'),green=rgb('#9a9360'),throat=rgb('#bc526e'),petal=rgb('#f3aebe'),rim=rgb('#ffe5dc'),filament=rgb('#f2c1bb'),anther=rgb('#e8b154'),pistil=rgb('#c8cf89');
  const R=stage===0?1:.77, rise=stage===0?.0038:.010, y0=.0055;
  const orient=(a,x,y,z)=>[Math.cos(a)*x+Math.sin(a)*z,y,-Math.sin(a)*x+Math.cos(a)*z];
  // A short pedicel and a real open bell-shaped hypanthium. No solid disc
  // obscures the ovary or the bases of the five petals and two stamen whorls.
  if(detail)m.part('pedicel',()=>tube(m,[[0,0,0],[0,.0015,0]], [.0011,.00145],7,[green,calyx]));
  m.part('hypanthium',()=>{const sides=detail?15:5,profile=detail?[[.0013,.0013],[.0028,.0022],[y0,.0034],[y0-.00045,.0029],[.0024,.0011]]:[[0,.0012],[y0,.0034]],rs=profile.map(([y,r],i)=>Array.from({length:sides},(_,j)=>{const a=j*TAU/sides;return m.v([r*Math.cos(a),y,-r*Math.sin(a)],mix(i>=3?throat:green,calyx,i>=3?.3:.65));}));for(let i=0;i<rs.length-1;i++)for(let j=0;j<sides;j++){const k=(j+1)%sides;m.tri(rs[i][j],rs[i][k],rs[i+1][j]);m.tri(rs[i][k],rs[i+1][k],rs[i+1][j]);}});
  for(let k=0;k<5;k++){
    const a=(k+.5)*TAU/5;
    const sepal=(t,u)=>{
      const w=.00155*(1-t)+.00145*Math.sin(Math.PI*t)+.00002*t;
      const closed=stage===2;
      return {p:orient(a,u*w,y0-.00045+(closed?.0070:-.0010)*t+.00075*Math.sin(Math.PI*t),.0031+(closed?.00165:.0039)*t),c:mix(green,calyx,.42+.38*t)};
    };
    m.part('sepal',()=>{
      if(detail||medium){grid(m,detail?5:2,detail?4:1,sepal);return;}
      const ids=[[0,-1],[1,0],[0,1]].map(([t,u])=>{const p=sepal(t,u);return m.v(p.p,p.c);});m.tri(...ids);
    });
  }
  for(let k=0;k<5;k++){
    const a=k*TAU/5+.055*Math.sin(k*2.3),variation=1+.047*Math.sin(k*2.7+.4);
    function surface(s,u){
      const t=.5-.5*Math.cos(Math.PI*s),sin=Math.sin(Math.PI*s);
      if(stage===2){
        const r=.0030*(1-t)+.0043*Math.sin(Math.PI*t)+.00014*t,ang=a+u*.65+.16*t;
        return {p:[Math.sin(ang)*r,y0+.0114*t+.0003*sin*(1-u*u),Math.cos(ang)*r],c:mix(throat,petal,.16+.58*t)};
      }
      // Broad shoulders, a short claw at the calyx and a soft, slightly
      // rolled outer lip. Overlap builds the bowl without enlarging the flower.
      const width=(.00076*(1-t)+.00885*Math.max(.001,sin)**.91*(.44+.78*t))*variation;
      const x=u*width*(stage===1?.84:1)+.0007*sin*t*Math.sin(k+1);
      const z=.0031+R*(.0147*t*variation+.00045*sin*u*Math.sin(k*1.8));
      const lift=rise*(.60*t+.40*t*t)+.00082*t*Math.sin(k*2.12+.4);
      const y=y0+lift+.0019*sin*u*u+.00062*sin*u*Math.cos(k)+.00052*t*t*Math.cos(4*u+k);
      const vein=.11*(1-t)*Math.max(0,Math.cos(10*u+1.3*t))**4;
      const tint=mix(mix(throat,petal,clamp(1.68*t+.13-vein)),rim,.05+t*.56+Math.abs(u)*.10);
      return {p:orient(a,x,y,z),c:tint};
    }
    m.part('petal',()=>{
      if(detail||medium)grid(m,detail?10:5,detail?5:3,surface,stage===2);
      else{
        const contour=[[0,-1],[.39,-1],[.64,-1],[.83,-1],[1,0],[.83,1],[.64,1],[.39,1],[0,1]],center=surface(.57,0),c=m.v(center.p,center.c);
        // Merge the two corners of the narrow petal foot in the small
        // projected tier. Its half width is under 0.8 mm. Larger tiers
        // and close-view geometry retain the full flared attachment.
        if(tinyClaw&&stage!==2){
          contour[0]=[0,0];contour.pop();
        }
        const ids=contour.map(([t,u])=>{const p=surface(t,u);return m.v(p.p,p.c);});
        if(stage===2)ids.reverse();
        for(let j=0;j<ids.length;j++)m.tri(c,ids[j],ids[(j+1)%ids.length]);
      }
    });
  }
  if(stage!==2){
    if(detail)m.part('ovary',()=>ellipsoid(m,[0,.0037,0],[.0014,.0019,.00135],true,green));
    if(detail||medium){
      for(let i=0;i<STAMEN_COUNT;i+=(medium?2:1)){
        const outer=i<14,j=outer?i:i-14,a=(j/(outer?14:10))*TAU+(outer?0:.23),r0=outer?.00265:.0018,r=outer?.0074:.0052,h=.0095+.0037*(.5+.5*Math.sin(i*2.39996));
        const p0=orient(a,0,y0-.0006,r0),p1=orient(a,0,.0085,r0+(r-r0)*.45),p2=orient(a,0,h,r*(stage===1?.83:1));
        m.part('stamen',()=>{
          const n=unit(cross(sub(p2,p0),[0,1,0])),q=unit(cross(sub(p2,p0),n));
          for(const axis of medium?[n]:[n,q]){const pts=[p0,p1,p2],r=[.00018,.00014,.00011],ids=pts.map((p,k)=>[-1,1].map(s=>m.v(add(p,mul(axis,s*r[k])),k?filament:throat)));for(let k=0;k<2;k++){m.tri(ids[k][0],ids[k+1][0],ids[k][1]);m.tri(ids[k][1],ids[k+1][0],ids[k+1][1]);}}
          if(!medium)ellipsoid(m,p2,[.00048,.00034,.00036],false,anther);else {const a=m.v(add(p2,mul(n,.00048)),anther),b=m.v(add(p2,mul(n,-.00048)),anther),c=m.v(add(p2,[0,.00048,0]),anther);m.tri(a,b,c);}
        });
      }
      m.part('pistil',()=>{tube(m,[[0,.0045,0],[.0003,.0094,.0001],[.0005,.0125,.00015]], [.00040,.00029,.00024],5,[green,pistil,pistil]);ellipsoid(m,[.0005,.0125,.00015],[.00062,.00036,.00055],detail,pistil);});
    }else{
      // At sub-pixel scale, retain a dark throat and the light centre rather
      // than thousands of unresolved, flickering 0.2 mm filament triangles.
      m.part('center',()=>{
        const tip=m.v([0,.0077,0],anther),ring=[];
        for(let i=0;i<5;i++){const a=i*TAU/5;ring.push(m.v([.0033*Math.cos(a),y0,-.0033*Math.sin(a)],throat));}
        for(let i=0;i<5;i++)m.tri(tip,ring[i],ring[(i+1)%5]);
      });
    }
  }
  return m.finish();
}
export function ornamentFrame(item,isFlower=false){
  const y=item.axis,ref=Math.abs(y[1])>.94?[0,0,1]:[0,1,0];
  const x=unit(cross(y,ref)),z=unit(cross(x,y));
  const a=isFlower?item.roll:(item.roll-Math.PI)*.22,c=Math.cos(a),s=Math.sin(a);
  return {x:add(mul(x,c),mul(z,-s)),y,z:add(mul(x,s),mul(z,c))};
}
export function transformOrganPoint(p,item,isFlower=false){const f=ornamentFrame(item,isFlower);return add(item.node,mul(add(add(mul(f.x,p[0]),mul(f.y,p[1])),mul(f.z,p[2])),item.scale));}
