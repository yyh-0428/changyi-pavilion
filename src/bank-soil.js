// V18: clip the existing bank triangles at the real turf/soil boundary.
// Intersections stay on the original surface; no changes to the bank outline,
// root locations, bridge connections or actual height.
export const TURF_EDGE_Y=-.119;
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function splitBankFaces({position,normal,uv,color,index},offsetY,edge=TURF_EDGE_Y){
 const turf={position:[],normal:[],uv:[],color:[]},earth={position:[],normal:[],uv:[],color:[]};
 function vertex(i){return [...position.slice(i*3,i*3+3),...normal.slice(i*3,i*3+3),...uv.slice(i*2,i*2+2),...color.slice(i*3,i*3+3)];}
 const h=v=>v[1]+offsetY-edge;
 function clip(poly,upper){const result=[];for(let i=0;i<poly.length;i++){
   const a=poly[i],b=poly[(i+1)%poly.length],ha=h(a),hb=h(b),ina=upper?ha>=0:ha<0,inb=upper?hb>=0:hb<0;
   if(ina)result.push(a);if(ina!==inb){const t=ha/(ha-hb);result.push(a.map((v,j)=>mix(v,b[j],t)));}
 }return result;}
 function emit(out,poly,soil){for(let i=1;i+1<poly.length;i++){
  const tri=[poly[0],poly[i],poly[i+1]],a=tri[0],b=tri[1],c=tri[2];
  const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],v=c[1]-a[1],w=c[2]-a[2];
  const cross=[y*w-z*v,z*u-x*w,x*v-y*u],length=Math.hypot(...cross);if(length<1e-11)continue;
  const side=Math.abs(cross[0])>Math.abs(cross[2]);
  for(const p of tri){out.position.push(...p.slice(0,3));const l=Math.hypot(...p.slice(3,6))||1;out.normal.push(p[3]/l,p[4]/l,p[5]/l);
   if(soil){const wy=p[1]+offsetY,wet=1-smooth(-.42,-.13,wy),strata=.94+.06*Math.sin(wy*47+Math.sin(p[0]*1.8+p[2]*2.3));
    const tint=[.235,.170,.108].map((q,k)=>q*strata*mix(1,k===2?.85:.68,wet));out.color.push(...tint);
    // Map vertical faces along the actual bank tangent, not a stretched lawn.
    if(Math.abs(cross[1])/length>.84)out.uv.push(p[0]/.95,-p[2]/.95);else out.uv.push((side?p[2]:p[0])/.95,wy/.95);
   }else{out.uv.push(...p.slice(6,8));out.color.push(...p.slice(8,11));}
  }
 }}
 const count=index?.length??position.length/3;
 for(let i=0;i<count;i+=3){const tri=[vertex(index?index[i]:i),vertex(index?index[i+1]:i+1),vertex(index?index[i+2]:i+2)];emit(turf,clip(tri,true),false);emit(earth,clip(tri,false),true);}
 return {turf,earth};
}

// Connect the actual bottom perimeter to the basin, including the invisible
// underside. No horizontal expansion: the original fish exclusion envelope
// already contains this footprint. The original bank cap closes the top.
export function bankFoundation(position,offsetY,cx,cz,bedBounds){
 let bottom=Infinity;for(let i=1;i<position.length;i+=3)bottom=Math.min(bottom,position[i]);
 const unique=new Map();for(let i=0;i<position.length;i+=3){const x=position[i],y=position[i+1],z=position[i+2];if(Math.abs(y-bottom)>1e-5||Math.hypot(x-cx,z-cz)<.02)continue;unique.set(`${x.toFixed(5)},${z.toFixed(5)}`,[x,z]);}
 const rim=[...unique.values()].sort((a,b)=>Math.atan2(a[1]-cz,a[0]-cx)-Math.atan2(b[1]-cz,b[0]-cx));
 if(rim.length<3)throw new Error('No complete bank foundation perimeter');
 const top=bottom+offsetY,lower=Array(rim.length).fill(top-.035),out={position:[],normal:[],uv:[],color:[]};
 for(let i=0;i<rim.length;i++){const j=(i+1)%rim.length,a=rim[i],b=rim[j],r=Math.hypot(a[0]-b[0],a[1]-b[1])*.5+.025;const depth=bedBounds((a[0]+b[0])*.5,(a[1]+b[1])*.5,r).min-.08;lower[i]=Math.min(lower[i],depth);lower[j]=Math.min(lower[j],depth);}
 const emit=(a,b,c,uvA,uvB,uvC)=>{const p=b.map((v,i)=>v-a[i]),q=c.map((v,i)=>v-a[i]),n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l=Math.hypot(...n);if(l<1e-10)return;for(const [v,uv] of [[a,uvA],[b,uvB],[c,uvC]]){out.position.push(...v);out.normal.push(...n.map(w=>w/l));out.uv.push(...uv);out.color.push(.14,.105,.078);}};
 let arc=0;const centre=[cx,Math.min(...lower)-.02,cz];
 for(let i=0;i<rim.length;i++){
  const j=(i+1)%rim.length,a=rim[i],b=rim[j],length=Math.hypot(a[0]-b[0],a[1]-b[1]);
  const A=[a[0],top,a[1]],B=[b[0],top,b[1]],C=[a[0],lower[i],a[1]],D=[b[0],lower[j],b[1]],u=arc/.95,v=(arc+length)/.95;
  emit(C,A,D,[u,lower[i]/.95],[u,top/.95],[v,lower[j]/.95]);emit(D,A,B,[v,lower[j]/.95],[u,top/.95],[v,top/.95]);
  emit(centre,C,D,[cx/.95,-cz/.95],[a[0]/.95,-a[1]/.95],[b[0]/.95,-b[1]/.95]);arc+=length;
 }
 return {...out,rim,lower,top};
}
