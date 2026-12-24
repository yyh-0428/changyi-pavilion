// A stone balustrade follows the actual arch rise. For the pavilion, a
// pierced octagonal frame has four short tenons meeting the surrounding stiles.
import * as T from 'three';
import {bridgeHeight} from './architecture-geometry.js';
import {lotusCap} from './metalwork.js';
import {v} from './garden-forms.js';
function frame(outer,inner,thickness){
 const front=outer.map(([x,y])=>new T.Vector2(x,y));
 const shape=new T.Shape(front);
 shape.holes.push(new T.Path(inner.map(([x,y])=>new T.Vector2(x,y))));
 const g=new T.ExtrudeGeometry(shape,{depth:thickness,steps:1,bevelEnabled:false});
 g.translate(0,0,-thickness/2);
 const {position:p,uv}=g.attributes;
 for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)*3.2,p.getY(i)*1.8+p.getZ(i));
 return g;
}
const polygon=(width,height,chamfer)=>{
 const a=width/2,b=height/2,d=chamfer;
 return [[a-d,b],[-a+d,b],[-a,b-d],[-a,-b+d],[-a+d,-b],[a-d,-b],[a,-b+d],[a,b-d]];
};
export function latticePanel(){
 return frame(polygon(.301,.303,.082),polygon(.244,.246,.065),.048);
}
export function carveBay({p,q,beam,mesh,mats}){
 const yaw=-Math.atan2(q.z-p.z,q.x-p.x);
 const cell=latticePanel();
 for(let i=0;i<6;i++){
  const at=(x,y)=>p.clone().lerp(q,(i+.5+x/.45)/6).setY(y);
  const center=at(0,1.295);
  const o=mesh(cell,mats.darkWood,center);o.rotation.y=yaw;o.name='花窗·八角海棠心';
  for(const sign of [-1,1]){
   beam(at(sign*.139,1.295),at(sign*.207,1.295),.033,.036,mats.darkWood);
   const x=at(0,1.295+sign*.143),y=at(0,1.295+sign*.239);
   const stem=mesh(new T.BoxGeometry(.035,.099,.034),mats.darkWood,x.lerp(y,.5));
   stem.rotation.y=yaw;
  }
 }
}
export function bridgeRails({garden,box,beam,mesh,mats},sign){
 const x=sign*.94;
 const curve=(t,h)=>v(x,bridgeHeight(t)+h,5+t*6.5);
 const rim=frame(polygon(.372,.324,.087),polygon(.281,.234,.071),.071);
 const cap=lotusCap();
 for(let i=0;i<=10;i++){
  const t=i*.1,p=curve(t,0);
  box(.125,.736,.126,x,p.y+.338,p.z,mats.stone,garden);
  box(.189,.151,.19,x,p.y+.057,p.z,mats.stone,garden);
  box(.16,.039,.155,x,p.y+.154,p.z,mats.stoneDark,garden);
  box(.158,.048,.158,x,p.y+.666,p.z,mats.stone,garden);
  mesh(cap,mats.stone,curve(t,.687),garden).name='白石桥·覆莲望柱头';
  if(i===10)continue;
  const start=t+.008,stop=t+.092;
  for(const [y,w,h,mat] of [[.115,.111,.14,mats.stone],[.187,.123,.033,mats.stoneDark],[.559,.083,.065,mats.stone],[.62,.133,.067,mats.stone]]){
   beam(curve(start,y),curve(stop,y),w,h,mat,garden).name='白石桥·地栿与寻杖';
  }
  const g=rim.clone(),a=g.attributes.position;
  for(let j=0;j<a.count;j++)a.setY(j,a.getY(j)+bridgeHeight(t+.05+a.getX(j)/6.5));
  g.computeVertexNormals();
  const o=mesh(g,mats.stone,v(x,.364,p.z+.325),garden);
  o.name='石桥·八方透心';o.rotation.y=-Math.PI/2;
  for(const offset of [.014,.086])beam(curve(t+offset-.006,.364),curve(t+offset+.006,.364),.059,.064,mats.stone,garden);
 }
 rim.dispose();
}
