// A mirrored pair of openwork timber screens on each of the five side bays.
// The south bay stays open below the inscription. The lantern axis and its
// swing envelope are kept clear of the lattice.
import * as T from 'three';
import {timberUV} from './surface-finishing.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function addSpandrels({mesh,mats,corners}){
  const stats={bays:0,panels:0,pendants:0,lanternSeats:0,openings:[]};
  for(let i=0;i<6;i++){
    const p=corners[i],q=corners[(i+1)%6],t=q.clone().sub(p).normalize();
    const outward=V(t.z,0,-t.x),length=p.distanceTo(q);
    function pt(x,y,z=0){return p.clone().addScaledVector(t,x).addScaledVector(outward,z).add(V(0,y,0));}
    function stock(a,b,w,d,mat=mats.darkWood,name='挂落·小木作'){
      const start=pt(...a),end=pt(...b),u=end.clone().sub(start),span=u.length();u.normalize();
      const shape=new T.BoxGeometry(span,w,d);
      if(mat!==mats.brass)timberUV(shape,'x');
      const side=new T.Vector3().crossVectors(outward,u).normalize();
      const piece=mesh(shape,mat,start.lerp(end,.5));
      piece.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u,side,outward));
      piece.name=name;
    }
    // The rebate bridges the joint between the two ring beams and is
    // shadowed by a slimmer projecting rail on either face.
    stock([.132,4.066],[length-.132,4.066],.126,.098,mats.wood,'额垫板');
    for(const side of [-1,1])stock([.096,4.028,side*.057],[length-.096,4.028,side*.057],.024,.032,mats.darkWood,'压口线');
    if([0,1,2,4].includes(i)){
      const at=length*.5+(i===1?1.02:0);
      stock([at,4.147,-.057],[at,4.147,.171],.077,.088,mats.wood,'悬灯·出挑榫座');
      stock([at,4.116,.066],[at,4.116,.149],.031,.054,mats.brass,'悬灯·承托铜片');
      stats.lanternSeats++;
    }
    if(i===1)continue;
    stats.bays++;stats.openings.push(length-2*1.173);
    for(const side of [-1,1]){
      const x=val=>side===1?val:length-val;
      const at=(s,y,z=0)=>[x(s),y,z];
      const rail=(a,b,h,w,d,mat)=>stock(at(a,h),at(b,h),w,d,mat);
      const bar=(s,a,b,w,d,mat)=>stock(at(s,a),at(s,b),w,d,mat);
      // Stagger the joints so the return is mortised against a continuous rail.
      rail(.344,1.172,3.755,.038,.062,mats.wood);
      rail(.358,1.161,3.727,.019,.046);
      rail(.344,1.174,3.906,.029,.062);
      bar(1.147,3.718,3.912,.048,.076,mats.wood);
      bar(1.147,3.663,3.719,.028,.032);
      bar(1.147,3.654,3.684,.045,.045,mats.brass);
      for(const pos of [.59,.866]){
        bar(pos,3.772,3.897,.025,.043);
        rail(pos+.006,pos+.136,3.827,.023,.037,mats.wood);
        bar(pos+.136,3.816,3.891,.023,.038,mats.wood);
      }
      bar(.459,3.775,3.894,.027,.047,mats.wood);
      stats.panels++;stats.pendants++;
    }
  }
  return stats;
}
