// Pure, closed chamfered rectangular solid. All cuts are inward, so a dressed
// rail or post cannot grow beyond its original dimensions or contact envelope.
export function joineryBevel(w,h,d,kind){
  const size=Math.min(w,h,d);
  if(size<.018||!['wood','stone'].includes(kind))return 0;
  return Math.min(kind==='stone'?.006:.003,size*.12);
}
export function chamferedBoxData(width,height,depth,radius=.003){
  if(![width,height,depth,radius].every(v=>Number.isFinite(v)&&v>0))throw new Error('Invalid bevel dimensions');
  const half=[width/2,height/2,depth/2],r=Math.min(radius,...half.map(v=>v*.25)),inner=half.map(v=>v-r);
  const position=[],normal=[],uv=[],index=[];
  const sub=(a,b)=>a.map((v,k)=>v-b[k]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((sum,v,k)=>sum+v*b[k],0);
  function face(points,direction){
    const length=Math.sqrt(dot(direction,direction)),n=direction.map(v=>v/length);
    if(dot(cross(sub(points[1],points[0]),sub(points[2],points[0])),n)<0)points.reverse();
    const axis=direction.findIndex(v=>Math.abs(v)===Math.max(...direction.map(Math.abs))),a=(axis+1)%3,b=(axis+2)%3,start=position.length/3;
    for(const p of points){position.push(...p);normal.push(...n);uv.push(p[a]/(half[a]*2)+.5,p[b]/(half[b]*2)+.5);}
    for(let i=1;i<points.length-1;i++)index.push(start,start+i,start+i+1);
  }
  for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
    const a=(axis+1)%3,b=(axis+2)%3,direction=[0,0,0];direction[axis]=sign;
    face([[-1,-1],[1,-1],[1,1],[-1,1]].map(([sa,sb])=>{const p=[0,0,0];p[axis]=half[axis]*sign;p[a]=inner[a]*sa;p[b]=inner[b]*sb;return p;}),direction);
    for(const otherSign of [-1,1]){
      const dir=[0,0,0];dir[axis]=sign;dir[a]=otherSign;
      face([[0,-1],[1,-1],[1,1],[0,1]].map(([side,end])=>{const p=[0,0,0];p[axis]=(side?inner[axis]:half[axis])*sign;p[a]=(side?half[a]:inner[a])*otherSign;p[b]=inner[b]*end;return p;}),dir);
    }
  }
  for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
    const sign=[x,y,z];face([0,1,2].map(axis=>inner.map((v,i)=>(i===axis?half[i]:v)*sign[i])),sign);
  }
  return {position,normal,uv,index};
}
