import {farEaveGeometry} from './eaves.js';
// Additional sub-pixel geometry for the live renderer. All poses, colours,
// material instances and original high detail meshes stay available for GLB.
import * as THREE from 'three';

export function distantOrgan(slot) {
  const p=[],colors=[],indices=[];
  function v(x,y,z,color){
    p.push(x,y,z);
    const c=new THREE.Color(color);colors.push(c.r,c.g,c.b);
    return p.length/3-1;
  }
  const ring=(r,y,a,c)=>v(r*Math.sin(a),y,r*Math.cos(a),c);
  if(slot===6||slot===3){
    const closed=slot===6,h=closed?.017:.009,r=closed?.0054:.002;
    const a=v(0,0,0,'#865142'),b=v(0,h,0,closed?'#ffc1d0':'#959c62');
    for(let i=0;i<4;i++)ring(r,h*.55,i*Math.PI/2,closed?'#ce647a':'#916247');
    for(let i=0;i<4;i++){const l=2+i,r=2+(i+1)%4;indices.push(a,r,l,b,l,r);}
  }else if(slot>=4){
    // Five separated, folded petal tips and one cupped throat. The centre
    // and shoulders catch light even in silhouette, without using billboards.
    const opening=slot===5,r=opening?.014:.0182,rise=opening?.010:.004;
    // Join neighbouring petals at a low throat with a shared boundary.
    // Five inner shoulder vertices replace the incomplete triangle fans.
    const center=v(0,.001,0,'#a94252'),base=[];
    for(let k=0;k<5;k++)base.push(ring(r*.45,.0056+rise*.34,(k-.5)*Math.PI*.4,'#e8859e'));
    for(let k=0;k<5;k++){
      const a=k*Math.PI*.4+.028*Math.sin(2*k),y=.0055+rise+.00075*Math.cos(4*k);
      const l=ring(.962*r,y+.00052,a-.32,'#ffc2cb'),h=ring(.995*r,y,a+.30,'#ffe1da');
      indices.push(center,base[k],l,center,l,h,center,h,base[(k+1)%5]);
    }
  }else{
    const l=[.08,.056,.035][slot],w=l*.115,green=['#7f984e','#92a663','#a0ad68'][slot];
    const a=v(0,0,0,'#946646'),b=v(-w,l*.55,w*.44,green),c=v(.001,l*.62,w*.18,'#b5bf80'),
      d=v(w,l*.55,w*.44,green),e=v(.001,l*1.14,l*.15,green);
    indices.push(a,c,b,a,d,c,b,c,e,c,d,e);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('color',new THREE.Uint8BufferAttribute(Uint8Array.from(colors,x=>Math.round(x*255)),3,true));
  g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();return g;
}

// Each tile is a closed shell in the source. Reuse its actual crown vertices,
// normals and UVs at distance. Keep the entire outermost course, and every
// exposed leading lip. The inner undersides sit on an opaque roof deck.
export function roofIndexLOD(source,spec,pan){
  const nx=pan?4:6, columns=spec.lanes-(pan?0:1);
  const top=nx*2*6, stride=2*top+2*(nx+2)*6, count=columns*spec.rows;
  if(source.index.count!==count*stride)throw Error('Unexpected roof topology');
  const ids=source.index.array, out=[];
  // A two-sample chord misses the pan by <=4.25 mm and a barrel at
  // the shoulder by <=4.07 mm. Keep edges, apex and the full eave course.
  // The top and the rolled front lip must traverse the same breakpoints.
  const span=pan?[0,2,4]:[0,1,3,5,6];
  for(let k=0;k<count;k++){
    const i=k*stride;
    if(k>=count-columns){for(let j=i;j<i+stride;j++)out.push(ids[j]);continue;}
    const start=ids[i],w=nx+1;
    for(let row=0;row<2;row++){
      for(let n=1;n<span.length;n++){
        const left=start+row*w+span[n-1],right=start+row*w+span[n];
        out.push(left,right,left+w,left+w,right,right+w);
      }
    }
    const lip=i+2*top+(nx+2)*6;
    for(let j=lip-12;j<lip;j++)out.push(ids[j]);
    for(let n=1;n<span.length;n++){
      const a=ids[lip+span[n-1]*6],b=ids[lip+(span[n]-1)*6+2];
      out.push(a,a+2,b,b,a+2,b+2);
    }
    for(let j=lip+nx*6;j<lip+nx*6+12;j++)out.push(ids[j]);
  }
  const g=new THREE.BufferGeometry();
  for(const [name,attr] of Object.entries(source.attributes))g.setAttribute(name,attr);
  g.setIndex(out);g.boundingSphere=source.boundingSphere;g.boundingBox=source.boundingBox;
  return g;
}

const originals=new WeakMap();
export const fullRoofGeometry=mesh=>originals.get(mesh);
export function createRoofLOD(root){
  const roofs=[];
  root.traverse(m=>{
    if(m.userData.eaveEnds){
      const full=m.geometry;
      originals.set(m,full);
      roofs.push({m,full,reduced:farEaveGeometry(full),middle:farEaveGeometry(full,true),
        spec:{outer:4.73,base:4.35,height:2.6},far:false});
      return;
    }
    const spec=m.userData.roofSpec;if(!spec)return;
    const full=m.geometry, reduced=roofIndexLOD(full,spec,m.material.name==='tile');
    originals.set(m,full);roofs.push({m,full,reduced,spec,far:false});
  });
  return {
    update(camera,height,fine=false){
      const focal=height/(2*Math.tan(camera.fov*Math.PI/360));
      const {x,y,z}=camera.position;
      let changed=false;
      for(const r of roofs){
        const {outer,base,height:h}=r.spec;
        const distance=Math.hypot(Math.max(0,Math.hypot(x,z)-outer),Math.max(0,base-y,y-base-h));
        let next;
        if(r.middle){
          // An eye inside the pavilion is several metres from either rim.
          // Use two annuli instead of treating the entire roof as one solid.
          const radial=Math.hypot(x,z);
          const d=Math.min(Math.hypot(Math.max(0,3.95-radial,radial-4.73),Math.max(0,4.5-y,y-5.03)),
            Math.hypot(Math.max(0,2.09-radial,radial-2.55),Math.max(0,6.12-y,y-6.7)));
          const reliefPx=.0075*focal/Math.max(.1,d);
          r.far=reliefPx<(fine?(r.far?.84:.65):(r.far?1.37:1.13));
          const threshold=(fine?.69:1)*(r.m.geometry===r.full?2.48:3.04);
          next=r.far?r.reduced:reliefPx<threshold?r.middle:r.full;
        }else{
          const lipPx=.013*focal/Math.max(.1,distance);
          r.far=lipPx<(fine?(r.far?.83:.64):(r.far?1.25:.98));
          next=r.far?r.reduced:r.full;
        }
        if(next!==r.m.geometry){r.m.geometry=next;changed=true;}
      }
      return changed;
    },
    mirrorEntries:roofs.map(r=>({mesh:r.m,simple:r.reduced})),
    stats:()=>({reduced:roofs.filter(r=>r.m.geometry!==r.full).length,saved:roofs.reduce((n,r)=>n+(r.full.index.count-r.m.geometry.index.count)*r.m.count/3,0)})
  };
}
