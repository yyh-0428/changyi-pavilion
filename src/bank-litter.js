// Small relief on the walk margins and in exposed patches. Every seed is
// a validated meadow anchor. Use the real cap height at both ends of a leaf.
import * as T from 'three';
import {v,seed,batch,put,colour,radial,up,tau,paint} from './garden-forms.js';
import {meadowPatch} from './detail-geometry.js';

export function dressGround(root,placements,groundAt,forest=false){
 const rnd=seed(54072),b=batch();
 let stones=0,fallen=0,herbs=0;
 const rockColors=[0x958578,0x71695d,0x867663,0x655744,0xa69b80];
 for(const site of placements){
  if(site.edge<.27||rnd()>.184)continue;
  const {x,y,z,wear}=site;
  const {earth,wet}=meadowPatch(x,z);
  const scale=rnd(.63,1.21),angle=rnd(0,tau);
  const forward=radial(angle,1),side=radial(angle+1.571,1);
  const at=(u,w,h)=>{
    const p=v(x,0,z).addScaledVector(forward,u*scale).addScaledVector(side,w*scale);
    p.y=groundAt(p.z,p.x)+h*scale;
    return p;
  };
  if(forest&&rnd()<.55){
    // Paired pine needles lie against the slope even on the downhill side.
    const c=colour(rnd()<.5?0xaf7e47:0x95723e,rnd(.61,1.13));
    const len=rnd(.043,.11);
    for(const d of [-1,1]){
      const k=b.vertex(at(0,0,.002),c);
      b.vertex(at(len*.51,len*.056*d,.003),c);
      b.vertex(at(len*.51,len*.056*d+.0017,.003),c);
      b.vertex(at(len,len*.18*d,.001),c);
      b.tri(k,k+1,k+2);b.tri(k+1,k+3,k+2);
    }
    fallen++;
  }else if((earth>.24||wear>.06||site.height<.098)&&rnd()<.63){
    const w=rnd(.004,.022),h=w*rnd(.42,.74);
    const tint=colour(rockColors[Math.floor(rnd(0,rockColors.length))],rnd(.58,1.03));
    const tip=b.vertex(at(w*.13,-w*.07,h),tint);
    for(let j=0;j<6;j++){
      const a=tau*j/6,t=w*rnd(.82,1.22);
      b.vertex(at(t*Math.cos(a),.68*t*Math.sin(a),.16*h),tint.clone().multiplyScalar(rnd(.41,.84)));
      b.vertex(at(t*.87*Math.cos(a),.59*t*Math.sin(a),-.52*h),tint.clone().multiplyScalar(.24));
    }
    for(let j=0;j<6;j++){
      const l=tip+1+j*2,r=tip+1+((j+1)%6)*2;
      b.tri(tip,r,l);b.quad(l,r,r+1,l+1);
    }
    stones++;
  }else if(rnd()<.18+.26*wear && site.height<.31){
    const h=rnd(.001,.004),len=rnd(.025,.071),width=len*rnd(.10,.22);
    const tone=colour(rnd()<.66?0x926637:0xb49050,rnd(.5,1.18));
    let last;
    for(let i=0;i<=5;i++){
      const t=i/5,a=t*len,w=.0005+Math.sin(Math.PI*t)*width;
      const curl=h+.0032*Math.sin(t*6.1)**2;
      const q=b.vertex(at(a,-w,curl+.0017),tone);
      b.vertex(at(a,0,curl),tone.clone().multiplyScalar(1.28));
      b.vertex(at(a,w,curl+.0031*t),tone.clone().multiplyScalar(.81));
      if(i){b.quad(last,q,q+1,last+1);b.quad(last+1,q+1,q+2,last+2)}
      last=q;
    }
    fallen++;
  }else if(wet>.43&&site.height>.105&&rnd()<.093){
    // Low sorrel in groups. Each stem bears three folded heart-shaped leaves.
    const p=v(x,y,z),dir=radial(angle,.03,rnd(.052,.113));
    const q=p.clone().add(dir),t=colour(0x749c43,rnd(.56,.94)),s=b.vertex(p,t);
    b.vertex(p.clone().addScaledVector(side,.002),t);b.vertex(q,t);b.tri(s,s+1,s+2);
    for(let j=0;j<3;j++){
      const axis=radial(angle+j*tau/3,1,.16),tangent=radial(angle+j*tau/3+1.57,1);
      const k=b.vertex(q,t.clone().multiplyScalar(.49));
      for(const [u,d] of [[.014,-.009],[.022,-.007],[.019,0],[.022,.007],[.014,.009]]){
        b.vertex(q.clone().addScaledVector(axis,u*scale).addScaledVector(tangent,d*scale)
         .addScaledVector(up,Math.abs(d)*.48),t.clone().multiplyScalar(1.14+14*d));
      }
      for(let c=1;c<=4;c++)b.tri(k,k+c,k+c+1);
    }
    herbs++;
  }
 }
 const geo=b.geometry();
 const m=put(root,geo,paint('岸土·碎石草木',{roughness:.97,side:T.DoubleSide}),forest?'松汀·落针与苔草':'庭岸·砂砾与落叶',false);
 m.receiveShadow=true;
 return {stones,fallen,herbs};
}
