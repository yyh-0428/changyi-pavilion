// Pure metre-scale construction helpers. Shared by the model, tests and the
// independent inspection renderer; no random global state or WebGL dependency.
const TAU=Math.PI*2;
const mix=(a,b,t)=>a+(b-a)*t;
export const BRIDGE_INNER_HALF=.685;
export function bridgeCurveHeight(t){return -.03+Math.sin(t*Math.PI)*.46;}
export function archSection(t,offset){
  const slope=Math.cos(t*Math.PI)*.46*Math.PI/6.5,l=Math.hypot(1,slope);
  return [bridgeCurveHeight(t)-.24+offset/l,5+t*6.5-offset*slope/l];
}
// Closed curved masonry piece, with smooth positional subdivision and physical
// UVs per face. All six sides, including bearing faces, remain in the export.
export function vaultStone(x0,x1,t0,t1,{inner=-.16,outer=.16,steps=3,bevel=0}={}){
  const position=[],normal=[],uv=[];
  const point=(x,t,r)=>{const [y,z]=archSection(t,r);return [x,y,z];};
  const centre=point((x0+x1)/2,(t0+t1)/2,(inner+outer)/2);
  function tri(a,b,c,axis){
    const u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    if(n.reduce((s,x,i)=>s+x*((a[i]+b[i]+c[i])/3-centre[i]),0)<0){[b,c]=[c,b];n=n.map(x=>-x);}
    const l=Math.hypot(...n);if(l<1e-12)throw Error('Degenerate vault face');n=n.map(x=>x/l);
    for(const p of [a,b,c]){position.push(...p);normal.push(...n);uv.push(p[axis[0]]*1.3,p[axis[1]]*1.3);}
  }
  const quad=(a,b,c,d,axis)=>{tri(a,b,c,axis);tri(a,c,d,axis);};
  if(bevel>0){
    // Dressed 2.4 mm edges: an eight-sided transverse section, with the end
    // ring slightly inset. The t subdivision preserves the existing arch.
    const halfX=(x1-x0)/2,halfR=(outer-inner)/2,cx=(x0+x1)/2,cr=(inner+outer)/2;
    const r=Math.min(bevel,halfX*.2,halfR*.2,(t1-t0)*6.5*.15),dt=r/6.5;
    const profile=(t,inset)=>{
      const a=halfX-inset,b=halfR-inset,k=r*.65;
      return [[-a+k,-b],[a-k,-b],[a,-b+k],[a,b-k],[a-k,b],[-a+k,b],[-a,b-k],[-a,-b+k]].map(([x,y])=>point(cx+x,t,cr+y));
    };
    const rings=[profile(t0,r),...Array.from({length:steps+1},(_,i)=>profile(mix(t0+dt,t1-dt,i/steps),0)),profile(t1,r)];
    for(let j=0;j<rings.length-1;j++)for(let i=0;i<8;i++){
      const k=(i+1)%8,axis=(i===2||i===6)?[2,1]:[0,2];
      quad(rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i],axis);
    }
    for(const ring of [rings[0],rings.at(-1)]){
      const c=ring[0].map((_,i)=>ring.reduce((s,v)=>s+v[i],0)/8);
      for(let i=0;i<8;i++)tri(c,ring[i],ring[(i+1)%8],[0,1]);
    }
    return {position,normal,uv};
  }
  for(let i=0;i<steps;i++){
    const a=mix(t0,t1,i/steps),b=mix(t0,t1,(i+1)/steps);
    for(const r of [inner,outer])quad(point(x0,a,r),point(x1,a,r),point(x1,b,r),point(x0,b,r),[0,2]);
    for(const x of [x0,x1])quad(point(x,a,inner),point(x,a,outer),point(x,b,outer),point(x,b,inner),[2,1]);
  }
  for(const t of [t0,t1])quad(point(x0,t,inner),point(x1,t,inner),point(x1,t,outer),point(x0,t,outer),[0,1]);
  return {position,normal,uv};
}
export function planVault(){
  const rows=3,span=2*BRIDGE_INNER_HALF/rows,stones=[],beds=[];
  for(let row=0;row<rows;row++){
    const a=-BRIDGE_INNER_HALF+row*span,b=a+span,edges=[0];
    for(let j=1;j<=32;j++){const t=(j-(row%2?.5:0))/32;if(t<1)edges.push(t);}edges.push(1);
    for(let i=0;i<edges.length-1;i++){
      const t0=edges[i],t1=edges[i+1],gap=.00027;
      stones.push({x0:a+.0015,x1:b-.0015,t0:t0+(t0>0?gap:0),t1:t1-(t1<1?gap:0),row,bevel:.0024});
    }
  }
  // Recessed continuous bedding behind the joints. Its inner face is 8 mm
  // above the dressed stone face, not a coplanar overlay.
  for(let i=0;i<32;i++)beds.push({x0:-BRIDGE_INNER_HALF,x1:BRIDGE_INNER_HALF,t0:i/32,t1:(i+1)/32,inner:-.152,outer:.15});
  return {stones,beds};
}
// Paper bell has small collars and a gently shouldered silhouette, not poles
// pinched to a point. u=0 and u=1 are the same seam; v=0 is the lower collar.
export function lanternRadius(t){
  const s=Math.sin(Math.PI*Math.max(0,Math.min(1,t)));
  return .073+.137*Math.pow(s,.77)*(1+.026*Math.sin(TAU*t));
}
export const LANTERN_BOTTOM=-.81,LANTERN_TOP=-.25,LANTERN_THICKNESS=.0022;
export function lanternPoint(t,u,inner=false){
  const a=TAU*u;
  const sag=.0045*Math.sin(4*a)**2*Math.sin(Math.PI*t);
  const r=lanternRadius(t)-sag-(inner?LANTERN_THICKNESS:0);
  return [r*Math.cos(a),mix(LANTERN_BOTTOM,LANTERN_TOP,t),r*Math.sin(a)];
}
// Closed thin shell with outward and inward surfaces, plus annular rim faces.
// Duplicate seam UVs, but coincident positions close the actual shell.
export function lanternShell(radial=48,vertical=22){
  const position=[],normal=[],uv=[],index=[];
  function vertex(p,n,u,t){position.push(...p);normal.push(...n);uv.push(u,t);return position.length/3-1;}
  for(const inner of [false,true]){
    const base=position.length/3;
    for(let j=0;j<=vertical;j++){
      const t=j/vertical,dr=(lanternRadius(Math.min(1,t+.0001))-lanternRadius(Math.max(0,t-.0001)))/(Math.min(1,t+.0001)-Math.max(0,t-.0001))/(LANTERN_TOP-LANTERN_BOTTOM),l=Math.hypot(1,dr);
      for(let i=0;i<=radial;i++){const u=i/radial,a=u*TAU,sign=inner?-1:1;vertex(lanternPoint(t,u,inner),[sign*Math.cos(a)/l,-sign*dr/l,sign*Math.sin(a)/l],u,t);}
    }
    for(let j=0;j<vertical;j++)for(let i=0;i<radial;i++){
      const a=base+j*(radial+1)+i,b=a+1,c=a+radial+1,d=c+1;
      if(inner)index.push(a,b,c,b,d,c);else index.push(a,c,b,b,c,d);
    }
  }
  for(const t of [0,1]){
    const base=position.length/3;
    for(let i=0;i<=radial;i++)for(const inner of [false,true])vertex(lanternPoint(t,i/radial,inner),[0,t?1:-1,0],i/radial,t);
    for(let i=0;i<radial;i++){const a=base+i*2,b=a+1,c=a+2,d=a+3;if(t)index.push(a,b,c,b,d,c);else index.push(a,c,b,b,c,d);}
  }
  return {position,normal,uv,index};
}
// Bake a soft paper-transmission map once. Central illuminant at the actual
// point-light centre, rim shading and ribs; no second glow sprite or light.
export function lanternTransmission(u,t){
  const r=lanternRadius(t),y=mix(LANTERN_BOTTOM,LANTERN_TOP,t)+.53;
  const inverse=.054/(r*r+y*y+.018);
  const rim=Math.min(1,t*13,(1-t)*13);
  const rib=Math.pow(.5+.5*Math.cos(TAU*8*u),48);
  const line=TAU*22*t+.33*Math.sin(8*TAU*u)*Math.sin(Math.PI*t);
  const pleat=Math.pow(.5+.5*Math.cos(line),4);
  const fibre=(.973+.027*Math.cos(TAU*(21*u+7*t))*Math.cos(TAU*13*t))*(1-.269*pleat);
  return Math.max(.12,Math.min(1,inverse*(.50+.50*rim)*(1-.26*rib)*fibre));
}
