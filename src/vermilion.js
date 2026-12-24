import {batch,colour,paint,put,tau,v,branch} from './garden-forms.js';
import * as T from 'three';

// Each raised panel lies on an actual face of the hexagonal ring beam.
// The south centre stays clear of the dedicatory plaque.
export function beamInlay(root,surfaces){
 const paintwork=batch(),gold=batch(),r=3.14;
 const dark=0x234343,ochre=0xcf9b53,highlight=0xeec47d;
 for(let i=0;i<6;i++){
  const a=(i+.5)*tau/6,x=Math.cos(a),z=Math.sin(a);
  function p(u,y,d=0){
   const q=r*Math.cos(Math.PI/6)+.116+d;
   return v(q*x-u*z,y,q*z+u*x);
  }
  function strip(u0,u1,y,h,d,tone){
   const c=colour(tone);
   const j=paintwork.vertex(p(u0,y-h*.5,d),c,y*2,u0);
   paintwork.vertex(p(u1,y-h*.5,d),c,y*2,u1);
   paintwork.vertex(p(u1,y+h*.5,d),c,(y+h)*2,u1);
   paintwork.vertex(p(u0,y+h*.5,d),c,(y+h)*2,u0);
   paintwork.quad(j,j+1,j+2,j+3);
  }
  function goldLine(pts,w=.0052){
   branch(gold,pts.map(([u,y])=>p(u,y,.012)),w,w,pts.length-1,4,ochre);
  }
  for(const k of [-1,1]){
   const left=i===1?.84:.011;
   strip(k*left,k*1.30,4.27,.162,.003,dark);
   for(const t of [-1,1]){
    strip(k*left,k*1.31,4.27+.089*t,.016,.006,0xa46636);
    strip(k*left,k*1.31,4.27+.064*t,.006,.007,highlight);
    goldLine([[k*1.278,4.27],[k*1.278,4.27+.047*t],[k*1.192,4.27+.047*t],[k*1.192,4.27+.018*t],[k*1.229,4.27+.018*t]]);
   }
   const n=i===1?2:6;
   for(let j=0;j<n;j++){
    const u=k*(1.164-(j+.5)*.168);
    goldLine([[u-.084,4.27],[u-.038,4.293],[u,4.319],[u+.038,4.293],[u+.084,4.27]]);
    goldLine([[u-.084,4.27],[u-.038,4.247],[u,4.221],[u+.038,4.247],[u+.084,4.27]]);
   }
  }
 }
 put(root,paintwork.geometry(true),paint('额枋·石绿彩画',{...surfaces.wood,roughness:.84,side:T.DoubleSide}),'六面额枋·石绿底',false);
 put(root,gold.geometry(),paint('额枋·旧金',{roughness:.49,metalness:.43}),'六面额枋·如意回纹',false);
}
