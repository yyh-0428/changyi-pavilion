import * as THREE from 'three';

// The garden rocks are continuous volumes. Subtract slightly tilted, fluted
// water channels from several interlocking lobes before finding the surface.
const minBlend=(a,b,r)=>Math.min(a,b)-Math.max(0,r-Math.abs(a-b))**2/(4*r);
const maxBlend=(a,b,r)=>-minBlend(-a,-b,r);
function field(x,y,z,form){
  const f=form*2.4;
  if(form===1){x+=.38*y-.14;z+=.22*y;}
  if(form===2){x=-x+.21*y;z-=.14*y;}
  x+=.075*Math.sin(3*y+f)+.045*Math.sin(6*z+2*y)-.08*y;
  z+=.107*Math.sin(x*4-.74*y+f)+.05*Math.sin(6*y);
  const bulb=(u,v,w,a,b,c)=>Math.hypot((x-u)/a,(y-v)/b,(z-w)/c)-1;
  let d=bulb(-.04,-.74,.01,.91,.47,.84);
  d=minBlend(d,bulb(-.045,.04,.03,.67,.77,.62),.24);
  d=minBlend(d,bulb(.27,.48,.085,.53,.41,.60),.16);
  d=minBlend(d,bulb(-.34,-.04,-.12,.51,.44,.57),.15);
  if(form!==1)d=minBlend(d,bulb(-.12,.64,-.06,.31,.43,.44),.14);
  if(form!==2)d=minBlend(d,bulb(-.61,.32,-.12,.24,.32,.40),.13);
  const hole=(u,v,a,b,k)=>1-Math.hypot((x-u-k*z+.034*Math.cos(y*19))/a,(y-v-.11*z+.043*Math.sin(x*7))/b);
  d=maxBlend(d,hole(-.23,form===1?.14:-.15,.26,form===1?.34:.26,-.22)*.44,.125);
  if(form!==1)d=maxBlend(d,hole(.34,.38,.168,.224,.31)*.43,.11);
  if(form===1)d=maxBlend(d,hole(.53,-.22,.29,.11,-.07)*.4,.065);
  if(!form)d=maxBlend(d,hole(.52,-.44,.155,.141,.13)*.35,.10);
  // Sedimentary rills run obliquely across both the outer skin and holes.
  d+=.082*Math.sin(x*18+y*5+f+Math.sin(7*z))*Math.cos(z*8-y*3)
    +.043*Math.sin(z*16+x*5)*Math.cos(y*15+f)+.033*Math.cos(x*31+y*20-z*9)
    +.054*Math.sin(y*11+x*3+f);
  return d;
}

// Surface nets. One shared vertex per cut cell, one quad around each
// sign-changing grid edge. The sign of that edge fixes outward winding.
export function limestone(form=0,resolution=23){
  return stoneNet(resolution, (x,y,z)=>field(x,y,z,form),form);
}
// Reuse the same edge winding and non-manifold cell repair on the island.
// The sampler maps the unit domain into the desired metric dimensions.
export function stoneNet(resolution,sample,form=0,custom=false){
  // Leave enough air above a weathered summit. Preserve sample locations
  // in the original grid so the light through the upper bore stays aligned.
  const h=2.8/resolution,pad=custom?4:0;
  resolution+=2*pad;
  const n=resolution+1,stride=[1,n,n*n],size=n**3;
  const values=new Float32Array(size),ids=new Int32Array(size).fill(-1);
  const p=[],idx=[],uv=[],c=[],coordinate=i=>(i-pad)*h-1.4;
  for(let k=0;k<n;k++)for(let j=0;j<n;j++)for(let i=0;i<n;i++)
    values[i+n*j+n*n*k]=sample(coordinate(i),coordinate(j),coordinate(k));
  // Filter features smaller than one cell. A checkerboard of signs on
  // a grid face would make four faces share one edge. Close the thinner
  // bridge of stone there before triangulation, never patch it afterwards.
  for(let pass=0;pass<(custom?1:2);pass++){
    const copy=values.slice();
    for(let k=1;k<n-1;k++)for(let j=1;j<n-1;j++)for(let i=1;i<n-1;i++){
      const a=i+n*j+n*n*k;
      values[a]=.52*copy[a]+.08*(copy[a+1]+copy[a-1]+copy[a+n]+copy[a-n]+copy[a+n*n]+copy[a-n*n]);
    }
  }
  const corners=Array.from({length:8},(_,m)=>(m&1)+((m>>1)&1)*n+(m>>2)*n*n);
  let changed;
  do{
    changed=false;
    for(let k=1;k<n-1;k++)for(let j=1;j<n-1;j++)for(let i=1;i<n-1;i++){
      const a=i+n*j+n*n*k;
      if(Math.abs(values[a])>.6)continue;
      for(let axis=0;axis<3;axis++){
        const b=a+stride[axis],c=a+stride[(axis+1)%3],d=b+c-a;
        if((values[a]<0)===(values[d]<0)&&(values[b]<0)===(values[c]<0)&&(values[a]<0)!==(values[b]<0)){
          const thin=values[a]<0?(values[a]>values[d]?a:d):(values[b]>values[c]?b:c);
          values[thin]=.018;changed=true;
        }
      }
      // Opposite corners may also meet only at a single cell vertex,
      // even with six unambiguous faces. Erode the thinnest stone there.
      if(custom){
        let signMask=0,thin=-1;
        for(let q=0;q<8;q++){
          const t=a+corners[q];
          if(values[t]<0){signMask|=1<<q;if(thin<0||values[t]>values[thin])thin=t;}
        }
        const pair=Math.min(signMask,255-signMask);
        if(pair===0x42||pair===0x24||pair===0x18||pair===0x7e){
          values[thin]=.018;changed=true;
        }
      }
    }
  }while(changed);
  if(custom){
    // Eroded seams may isolate sub-cell flecks. Only keep stone connected
    // to the mass with the deepest interior sample.
    let start=0;
    for(let k=1;k<size;k++)if(values[k]<values[start])start=k;
    const seen=new Uint8Array(size),queue=[start];seen[start]=1;
    for(let q=0;q<queue.length;q++)for(const step of stride)for(const i of [queue[q]-step,queue[q]+step])
      if(!seen[i]&&values[i]<0){seen[i]=1;queue.push(i);}
    for(let k=0;k<size;k++)if(!seen[k]&&values[k]<0)values[k]=.025;
    // Exterior air can flow through the bores. Seal any isolated air
    // bubbles so that a stone only has one connected boundary.
    const air=new Int32Array(size);let end=1;seen[0]=1;
    for(let q=0;q<end;q++){
      const i=air[q];
      for(const delta of stride)for(const j of [i-delta,i+delta])
        if(j>=0&&j<size&&!seen[j]){seen[j]=1;air[end++]=j;}
    }
    for(let k=0;k<size;k++)if(!seen[k])values[k]=-.025;
  }
  const edges=[];
  for(let a=0;a<8;a++)for(let axis=0;axis<3;axis++)
    if(!(a&(1<<axis)))edges.push([a,axis,corners[a],corners[a]+stride[axis]]);
  for(let k=0;k<n-1;k++)for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){
    const at=i+n*j+n*n*k,negative=values[at]<0;
    if(!corners.some(b=>(values[at+b]<0)!==negative))continue;
    let x=0,y=0,z=0,count=0;
    for(const [mask,axis,a,b] of edges){
      const u=values[at+a],v=values[at+b];
      if((u<0)===(v<0))continue;
      const t=u/(u-v);
      x+=(mask&1)+(axis===0?t:0);y+=((mask>>1)&1)+(axis===1?t:0);z+=(mask>>2)+(axis===2?t:0);count++;
    }
    const id=ids[at]=p.length/3;
    x=coordinate(i+x/count);y=coordinate(j+y/count);z=coordinate(k+z/count);
    if(custom)p.push(x,y,z);else{
      p.push(x*.5,(y+1)*.5,z*.5);
      uv.push(x*.87+.34*z+.1*y,y*1.56+.24*z-.13*x);
      const crease=.5+.5*Math.cos(14*x+y*3+Math.sin(z*8));
      const stain=.5+.27*Math.sin(7*x-y*3)+.23*Math.sin(z*14+y*4+form);
      const mineral=.62+.24*stain+.12*crease;
      const moss=THREE.MathUtils.smoothstep(stain-.53*y,.58,1.02);
      const tint=new THREE.Color('#cac6b9').lerp(new THREE.Color('#69733e'),moss).multiplyScalar(mineral);
      c.push(tint.r,tint.g,tint.b);
    }
    for(let a=0;a<3;a++){
      if((values[at+stride[a]]<0)===negative)continue;
      const u=stride[(a+1)%3],v=stride[(a+2)%3],b=ids[at-u],d=ids[at-v],e=ids[at-u-v];
      if(Math.min(b,d,e)<0)throw Error('Open boundary in garden limestone');
      if(negative)idx.push(id,b,e,id,e,d);else idx.push(id,d,e,id,e,b);
    }
  }
  const g=new THREE.BufferGeometry();
  if(custom){
    g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
    g.setIndex(idx);return g;
  }
  for(const [name,array,dim] of [['position',p,3],['uv',uv,2],['color',c,3]])g.setAttribute(name,new THREE.Float32BufferAttribute(array,dim));
  g.setIndex(idx);g.computeVertexNormals();
  // Shape-dependent self occlusion in narrow throats. Sample away from
  // the actual surface normal so the two mouths stay brighter than the bore.
  const {normal,color}=g.attributes;
  for(let i=0;i<normal.count;i++){
    const x=2*p[i*3],y=2*p[i*3+1]-1,z=2*p[i*3+2];
    let occlusion=0;
    for(const s of [.13,.32,.51]){
      const dist=field(x+s*normal.getX(i),y+s*normal.getY(i),z+s*normal.getZ(i),form);
      occlusion+=Math.min(1,Math.max(0,1-dist/(s*1.55)));
    }
    const shade=1-.17*occlusion;
    color.setXYZ(i,color.getX(i)*shade,color.getY(i)*shade,color.getZ(i)*shade);
  }
  return g;
}
