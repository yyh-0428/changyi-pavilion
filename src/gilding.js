import * as THREE from 'three';

// Trace half-coverage contours of the supplied inscription. Segment endpoints
// are shared by pixel-edge id. Retain sharp hooks, simplify raster stair steps.
function simplify(points,start,end,out){
  const a=points[start],b=points[end],ab=b.clone().sub(a);
  let best=.52**2,split=-1;
  for(let i=start+1;i<end;i++){
    const ap=points[i].clone().sub(a);
    const t=THREE.MathUtils.clamp(ap.dot(ab)/(ab.lengthSq()||1),0,1);
    const d=ap.addScaledVector(ab,-t).lengthSq();
    if(d>best){best=d;split=i;}
  }
  if(split<0){out.push(a);return;}
  simplify(points,start,split,out);simplify(points,split,end,out);
}
export function traceGilding(map){
  const {width:w,height:h}=map.image,canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const context=canvas.getContext('2d');
  context.drawImage(map.image,0,0);
  const pixels=context.getImageData(0,0,w,h).data;
  const points=new Map(),edges=new Map();
  function link(a,b){
    if(!edges.has(a))edges.set(a,[]);
    edges.get(a).push(b);
  }
  for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){
    // Exclude the two ruled borders. These are dressed separately in wood.
    if(x<w*.11||x>w*.89||y<h*.11||y>h*.89)continue;
    const i=y*w+x;
    const a=pixels[4*i],b=pixels[4*i+4],c=pixels[4*(i+w+1)],d=pixels[4*(i+w)];
    if(Math.max(a,b,c,d)<128||Math.min(a,b,c,d)>=128)continue;
    const hits=[];
    function cut(id,u,v,dx,dy,left,right){
      if((left<128)===(right<128))return;
      const t=(127.5-left)/(right-left);
      if(!points.has(id))points.set(id,new THREE.Vector2(u+t*dx+.5,v+t*dy+.5));
      hits.push(id);
    }
    cut(i*2,x,y,1,0,a,b);cut(i*2+3,x+1,y,0,1,b,c);
    cut((i+w)*2,x,y+1,1,0,d,c);cut(i*2+1,x,y,0,1,a,d);
    if(hits.length===4&&((a<128)!==(a+b+c+d<510)))hits.unshift(hits.pop());
    for(let j=0;j<hits.length;j+=2){link(hits[j],hits[j+1]);link(hits[j+1],hits[j]);}
  }
  const loops=[],seen=new Set();
  for(const first of edges.keys()){
    if(seen.has(first))continue;
    let id=first,previous;
    const p=[];
    while(id!=null&&!seen.has(id)){
      p.push(points.get(id));seen.add(id);
      const next=edges.get(id).find(x=>x!==previous);
      previous=id;id=next;
    }
    if(id!==first||p.length<6)continue;
    p.push(p[0]);const loop=[];
    simplify(p,0,p.length-1,loop);
    if(loop.length<3||Math.abs(THREE.ShapeUtils.area(loop))<2)continue;
    loops.push(loop.map(v=>new THREE.Vector2((v.x/w-.5)*1.55,(v.y/h-.5)*(map.flipY?-.48:.48))));
  }
  return loops;
}
function contains(loop,p){
  let inside=false;
  for(let i=0,j=loop.length-1;i<loop.length;j=i++){
    const a=loop[i],b=loop[j];
    if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)inside=!inside;
  }
  return inside;
}
export function inscription(map){
  const loops=traceGilding(map).sort((a,b)=>Math.abs(THREE.ShapeUtils.area(b))-Math.abs(THREE.ShapeUtils.area(a)));
  const shapes=[];
  for(const loop of loops){
    const parent=shapes.find(s=>contains(s.loop,loop[0]));
    // ExtrudeGeometry only fixes the hole winding when it also has to
    // reverse the outer path. Set both explicitly, including the 口 of 亭.
    if(THREE.ShapeUtils.isClockWise(loop)===!!parent)loop.reverse();
    if(parent)parent.shape.holes.push(new THREE.Path(loop));
    else shapes.push({loop,shape:new THREE.Shape(loop)});
  }
  if(!shapes.length)return null;
  // Bevel the gold leaf into a shallow, sloping edge. Sink the base into the lacquer.
  return new THREE.ExtrudeGeometry(shapes.map(s=>s.shape),{
    steps:1,depth:.0062,bevelThickness:.0011,bevelSize:.00067,bevelSegments:1
  });
}
