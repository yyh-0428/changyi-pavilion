// Shared, metre-scale builders. Keep every shoot attached to its parent.
import * as T from 'three';
export const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const up=v(0,1,0),tau=Math.PI*2;
export const radial=(a,r,y=0)=>v(Math.cos(a)*r,y,Math.sin(a)*r);
export function seed(s){return (lo=0,hi=1)=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return lo+(hi-lo)*s/4294967296;};}
export const colour=(rgb,k=1)=>new T.Color(rgb).multiplyScalar(k);
export function batch(){
  const xyz=[],col=[],id=[],uv=[];
  function vertex(p,t,u=0,w=0){
    xyz.push(p.x,p.y,p.z);uv.push(u,w);
    col.push(t.r,t.g,t.b);return xyz.length/3-1;
  }
  function tri(a,b,c){id.push(a,b,c);}
  function quad(a,b,c,d){id.push(a,b,d,b,c,d);}
  function geometry(textured=false){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    if(textured)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setAttribute('color',new T.Uint8BufferAttribute(col.map(n=>Math.max(0,Math.min(255,Math.round(255*n)))),3,true));
    g.setIndex(id);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
    return g;
  }
  return {vertex,quad,tri,geometry};
}
export function put(root,g,material,name,shadow=true){
  const m=new T.Mesh(g,material);m.name=name;m.castShadow=shadow;m.receiveShadow=true;root.add(m);return m;
}
export function paint(name,settings={}){
  return new T.MeshStandardMaterial({name,vertexColors:true,roughness:.83,...settings});
}
// Parallel transport the cross-section around each bend. Return the exact
// same sampled polyline for the attachment of all descending branches.
export function branch(b,knots,r0,r1,n,k,rgb,phase=0,grain=.067){
  const curve=new T.CatmullRomCurve3(knots);
  const p=curve.getPoints(n),start=[],tan=v(),guide=v(),right=v(),side=v();
  let dist=0;
  for(let i=0;i<=n;i++){
    tan.subVectors(p[Math.min(n,i+1)],p[Math.max(i-1,0)]).normalize();
    if(!i)guide.set(.13,Math.abs(tan.y)>.8?0:1,.72);
    if(Math.abs(tan.dot(guide.clone().normalize()))>.998)guide.set(1,0,0);
    right.crossVectors(tan,guide).normalize();side.crossVectors(right,tan).normalize();
    guide.copy(side);
    const s=i/n,rad=r0*(1-s)+r1*s;
    if(i)dist+=p[i].distanceTo(p[i-1]);
    const radScale=rad*(1+.052*Math.sin(s*16+phase));
    for(let j=0;j<k;j++){
      const a=tau*j/k+.29*s;
      const f=Math.sin(3*a+phase)+Math.sin(5*a+phase*.62+s*5)*.66;
      const w=radScale*(1+grain*f);
      const t=p[i].clone().addScaledVector(right,w*Math.cos(a)).addScaledVector(side,w*Math.sin(a));
      const ix=b.vertex(t,colour(rgb,(.77+.22*Math.sin(a+phase)+.1*f)*(.86+s*.18)),j/k*Math.max(.35,r0*7),dist/.88);
      if(!j)start.push(ix);
    }
    if(i)for(let j=0;j<k;j++){
      const a=start[i-1]+j,c=start[i-1]+(j+1)%k;
      b.quad(a,a+k,c+k,c);
    }
  }
  for(const i of [0,n]){
    const cap=b.vertex(p[i],colour(rgb,.72));
    for(let j=0;j<k;j++){
      const a=start[i]+j,c=start[i]+(j+1)%k;
      if(i)b.tri(c,a,cap);else b.tri(a,c,cap);
    }
  }
  return t=>{
    const f=T.MathUtils.clamp(t,0,1)*n,i=Math.min(n-1,Math.floor(f));
    return p[i].clone().lerp(p[i+1],f-i);
  };
}
export function instances(root,g,mat,name,items,cast=true){
  if(!items.length)return;
  const m=new T.InstancedMesh(g,mat,items.length);
  const temp=new T.Matrix4(),q=new T.Quaternion();
  items.forEach(({pos,dir,rot,scale,tone},i)=>{
    q.setFromUnitVectors(up,dir).multiply(new T.Quaternion().setFromAxisAngle(up,rot));
    temp.compose(pos,q,scale);m.setMatrixAt(i,temp);m.setColorAt(i,tone);
  });
  const colors=m.instanceColor;
  if(colors&&colors.array.every(x=>x>=0&&x<=1)){
    m.instanceColor=new T.InstancedBufferAttribute(Uint8Array.from(colors.array,x=>Math.round(255*x)),3,true);
    m.getColorAt=function(i,target){return target.fromBufferAttribute(this.instanceColor,i);};
  }
  m.castShadow=cast;m.receiveShadow=true;m.name=name;m.computeBoundingBox();m.computeBoundingSphere();
  root.add(m);return m;
}
