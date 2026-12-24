// A two-legged lakeside walk. The long side is open to the water, with
// plaster bays and timber screens backing onto the planted headland.
import {gardenMasonry} from './threshold.js';
import {v,branch,colour,seed,tau,batch,paint,put} from './garden-forms.js';
import * as T from 'three';
import {gridHeight} from './pond-bed.js';
export const landingX=-6.35,shoreZ=15.26,bendX=-18.65,hallZ=-3.8;
export const landingSteps=Array.from({length:7},(_,i)=>[-3.78-.329*i,16.91-.234*i]);
export function waterGallery(root,mats,grid,groundAt,surfaces={}){
  const r=seed(891),body=batch(),clay=batch(),lime=batch(),rock=batch(),lit=batch(),supports=[];
  const beam=0x673b2e,rail=0x7f4833,post=0x92452d,black=0x382a23,cap=0x566675,
    tile=0x3e4c56,base=0x968e7b,paving=0xbab5a3,wall=0xfff8ed;
  const lightMat=(mats.plainLantern??mats.lantern).clone();
  lightMat.name='半廊·绢灯';lightMat.emissiveIntensity=.28;
  const jade=colour(0xf4deac);
  const straight=(a,b,radius,tone,k=6)=>branch(body,[a,b],radius,radius,1,k,tone,1.2,0);
  // Local coordinates run down a bay, then across it. Plumb posts
  // continue to the stone curb, floor joists sit over the piles.
  let origin,axis,across;
  function frame(x,z,yaw){
    origin=v(x,0,z);axis=v(Math.cos(yaw),0,Math.sin(yaw));
    across=v(-Math.sin(yaw),0,Math.cos(yaw));
  }
  function p(u,y,q){return origin.clone().addScaledVector(axis,u).addScaledVector(across,q).add(v(0,y));}
  // The long axis of each cut member follows the fibres. Plaster and stone
  // have a constant world scale, including the narrow ring of the window.
  function panel(B,ps,t){
    const a=ps[0],h=ps[1].distanceTo(a),w=ps[3].distanceTo(a),wood=B===body;
    const axis=h>w;
    const pitch=B===rock?.91:B===lime?1.24:B===clay?.56:1;
    const du=wood?.48:pitch,dv=wood?1.63:pitch;
    const u=(a.x*.36+a.z*.63+a.y*.197)%1,v=(a.x*.455+a.z*.29+a.y*.621)%1;
    const index=ps.map((p,j)=>{
      const x=j===1||j===2?h:0,y=j>=2?w:0;
      if(B===lit)return B.vertex(p,t,x/h,y/w);
      if(B===lime||B===rock){
        const n=ps[1].clone().sub(a).cross(ps[3].clone().sub(a));
        const vertical=Math.abs(n.y)<Math.max(Math.abs(n.x),Math.abs(n.z));
        return B.vertex(p,t,(vertical?p.x+p.z:p.x)/du,(vertical?p.y:p.z)/dv);
      }
      return B.vertex(p,t,u+(axis?y:x)/du,v+(axis?x:y)/dv);
    });
    B.quad(...index);
  }
  function rect(u,y,q,w,h,d,tone,bright=false){
    const B=bright?lit:tone===wall?lime:tone===paving||tone===base?rock:body;
    const t=bright?jade:colour(tone,r(.86,1.04));
    const a=Array.from({length:8},(_,i)=>p(u+(i&1?.5:-.5)*w,y+(i&2?.5:-.5)*h,q+(i&4?.5:-.5)*d));
    for(const ids of [[0,2,3,1],[4,5,7,6],[1,3,7,5],[0,4,6,2],[0,1,5,4],[2,6,7,3]])panel(B,ids.map(k=>a[k]),t);
  }
  function rod(a,b,width,tone=rail,k=5){straight(p(...a),p(...b),width,tone,k);}
  function lantern(u,q,level){
    const h=level;
    rod([u,h+.24,q],[u,h+.68,q],.014,black);
    rect(u,h,q,.244,.408,.244,0,true);
    for(const j of [-1,1]){
      rect(u,h+.21*j,q,.29,.04,.29,black);
      for(const l of [-1,1])rect(u+l*.119,h,q+j*.119,.018,.415,.018,beam);
    }
    for(let row=-2;row<=2;row++)for(const side of [-1,1]){
      rect(u,h+row*.078,q+.123*side,.245,.008,.006,0x945f30);
      rect(u+.123*side,h+row*.078,q,.006,.008,.245,0x945f30);
    }
    rect(u,h-.245,q,.16,.05,.16,rail);rod([u,h-.263,q],[u,h-.44,q],.021,0xb24b35);
  }
  function pier(u,q,wide=.46){
    const pt=p(u,0,q),rock=gridHeight(grid.height,pt.x,pt.z),bot=Math.min(-.35,rock-.16);
    supports.push([pt.x,bot,pt.z]);
    rect(u,(bot-.088)*.5,q,wide,-.088-bot,wide,base);
    rect(u,-.062,q,wide+.13,.142,wide+.13,paving);
  }
  function railBay(u,q,w){
    rect(u,.92,q,w,.086,.107,beam);
    rect(u,.417,q,w,.07,.09,rail);
    for(let i=1;i<6;i++)rect(u-w*.5+i*w/6,.674,q,.053,.52,.053,rail);
    for(let i=0;i<6;i++){
      const x=u-w*.5+(i+.5)*w/6;
      const o=[[x,.457,q],[x+.15,.665,q],[x,.858,q],[x-.15,.665,q]];
      for(let k=0;k<4;k++)rod(o[k],o[(k+1)%4],.019,rail,4);
    }
  }
  // Dark pantiles run down both slopes. Each batten follows the same
  // crowned profile as the adjoining boards, including the kicked-up ends.
  function roof(len,rise,w,y,hip=0){
    const n=Math.ceil(len/.176),heel=Math.min(len*.42,1.56);
    const point=(s,t,face,dh=0)=>{
      const b=Math.abs(s)*2/len;
      const curl=hip?.25:.095;
      const turn=curl*Math.max(0,1-(1-b)*.5*len/heel)**2;
      const q=t*w*face;
      return p(s*(1-hip*(1-t)),y+dh+rise*((1-t)*.63+(1-t)**2*.37)+turn*(.62+.83*t*t),q);
    };
    for(const f of [-1,1]){
      for(let j=0;j<=n;j++){
        const s=len*(j/n-.5),q=s-len/n;
        const palette=colour(tile,r(.7,1.25));
        const knots=[];
        for(let k=0;k<=5;k++){
          const t=k/5,a=(k-1)/5;knots.push(point(s,t,f,.024));
          if(!j||!k)continue;
          const ps=[point(q,a,f),point(q,t,f),point(s,t,f),point(s,a,f)];
          panel(clay,f>0?ps:ps.reverse(),palette);
          const part=ps.map(p=>p.clone().add(v(0,-.109,0))).reverse();
          panel(body,part,colour(beam,.71));
        }
        branch(clay,knots,.043,.043,5,5,cap,j,.01);
        if(!j)continue;
        const a=point(q,1,f),b=point(s,1,f);
        panel(body,[a,b,b.clone().add(v(0,-.114,0)),a.clone().add(v(0,-.114,0))],colour(black));
        const tip=point(s,1,f,.023),end=tip.clone().addScaledVector(across,.036*f);
        branch(clay,[tip,end],.054,.053,1,9,0x777f80);
        branch(clay,[end,end.clone().addScaledVector(across,.008*f)],.029,.024,1,6,0x3a464c);
        straight(point(q,1,f,-.098),point(s,1,f,-.098),.036,0x916149);
        straight(point(s,.75,f,-.135),point(s,1,f,-.135),.036,rail);
      }
      for(const t of [.02,.48,.79,.956]){
        const line=Array.from({length:15},(_,i)=>point(len*(i/14-.5),t,f,-.129));
        branch(body,line,.063,.063,16,6,beam);
      }
      const top=Array.from({length:23},(_,i)=>point(len*(i/22-.5),0,f,.028));
      if(f===1)branch(clay,top,.095,.095,24,8,tile);
      for(const sign of [-1,1]){
        const side=Array.from({length:8},(_,i)=>point(len*sign*.5,i/7,f,.039));
        branch(clay,side,.081,.064,8,7,cap);
        // Use the identical five rows at the mitre, including eave lift.
        const x=len*sign*.5;
        if(hip){
          const end=(k,t,dh=0)=>{
            const full=point(x,t,f,dh);
            return full.addScaledVector(across,(k-1)*w*t*f).addScaledVector(v(0,1,0),-.138*t*t*(1-k*k));
          };
          for(let j=0;j<16;j++){
            const a=j/16,b=(j+1)/16;
            const knots=[end(b,0,.018)];
            const tone=colour(tile,r(.8,1.16));
            for(let row=1;row<=5;row++){
              const t=row/5,z=(row-1)/5;
              const face=[end(a,z),end(a,t),end(b,t),end(b,z)];
              if(row===1){
                const start=clay.vertex(face[0],tone,0,0);
                const h=face[1].distanceTo(face[0])/.56;
                clay.vertex(face[1],tone,0,h);clay.vertex(face[2],tone,face[1].distanceTo(face[2])/.56,h);
                clay.tri(start,start+1,start+2);
              }else panel(clay,face,tone);
              knots.push(end(b,t,.024));
            }
            branch(clay,knots,.019,.04,5,5,cap,1,.01);
            straight(end(b,1,-.037),end(a,1,-.037),.079,black);
          }
        }else{
          const bottom=t=>p(x,y-.12,w*t*f);
          for(let k=0;k<5;k++){
            const a=k/5,b=(k+1)/5;
            panel(body,[point(x,a,f),point(x,b,f),bottom(b),bottom(a)],colour(beam,.79));
            straight(point(x,a,f,-.058),point(x,b,f,-.058),.069,black);
          }
          straight(bottom(0),bottom(1),.078,black);
        }
      }
    }
  }
  // The plaster panels are built around a genuine opening. The thin rails
  // and reciprocal diamonds sit in the recess rather than on a solid wall.
  function window(u,d,q){
    const width=1.24;
    for(let side of [-1,1]){
      rect(u+side*(d+width)*.25,1.567,q,(d-width)*.5,2.696,.142,wall);
      rect(u+side*.64,1.64,q,.091,1.38,.228,black);
    }
    rect(u,.622,q,width,.806,.146,wall);
    rect(u,2.573,q,width,.695,.146,wall);
    for(let sign of [-1,1])rect(u,1.64+sign*.625,q,1.435,.087,.254,black);
    for(let i=-2;i<=2;i++){
      rect(u+i*.225,1.64,q,.026,1.20,.043,beam);
      for(let h=0;h<3;h++){
        const x=u+i*.225,y=.998+(h+.51)*.425;
        for(const a of [-1,1])for(const b of [-1,1])rod([x+.111*a,y,q],[x,y+.193*b,q],.014,beam,4);
      }
    }
    rect(u,.423,q,d,.32,.208,base);
  }
  function walk(x,z,angle,length,bays,exposed){
    frame(x,z,angle);
    const d=length/bays;
    const count=Math.ceil(length/.82);
    for(let j=0;j<count;j++){
      const x=length*((j+.5)/count-.5);
      rect(x,.074,0,length/count-.009,.228,2.34,base);
      for(const sign of [-1,1])rect(x,.158,sign*1.176,length/count-.012,.05,.057,0x736654);
    }
    rect(0,.225,0,length,.095,2.38,paving);
    for(let i=0;i<=bays;i++){
      const u=(i-bays*.5)*d;
      for(const sign of [-1,1]){
        const q=sign*.955;
        pier(u,q);
        rect(u,.335,q,.328,.147,.328,base);
        rect(u,.426,q,.28,.035,.28,paving);
        rect(u,.458,q,.236,.03,.236,base);
        rect(u,.483,q,.202,.028,.202,black);
        rect(u,2.862,q,.324,.086,.227,rail);
        rod([u,.37,q],[u,3.03,q],.088,post,10);
        rect(u,2.991,q,.418,.181,.264,beam);
        if(i<bays){
          rod([u,2.44,q],[u+.49,2.895,q],.054,post,5);
          rod([u+d,2.44,q],[u+d-.49,2.895,q],.054,post,5);
          if(exposed&&sign===-1&&(i===1||i===2||i===5))window(u+d/2,d-.055,q-.013);
          else railBay(u+d/2,q,d-.085);
          for(let f=0;f<9;f++){
            const x=u+(f+.5)*d/9;
            rect(x,2.8,q,.036,.215,.062,rail);
            for(const k of [-1,1]){
              rod([x,2.695,q],[x+k*d/18,2.798,q],.012,0xb37c42,4);
              rod([x,2.905,q],[x+k*d/18,2.798,q],.012,0xb37c42,4);
            }
          }
          for(const end of [-1,1]){
            const baseX=end===1?u:u+d;
            const A=(x,y)=>p(baseX+end*x,y,q);
            branch(body,[A(.048,2.31),A(.187,2.455),A(.37,2.602),A(.627,2.671)],.038,.015,8,5,0x5d3626);
            for(let t=0;t<4;t++){
              const x=.129+.103*t;
              rect(baseX+end*x,2.531+.037*t,q,.043,.256-.068*t,.08,beam);
            }
          }
          rect(u+d*.5,2.644,q,d,.019,.109,0xbc8c54);
          rect(u+d*.5,2.706,q,d,.045,.104,0x364747);
          rect(u+d*.5,2.678,q,d,.057,.089,beam);
        }
      }
      rect(u,2.943,0,.166,.166,2.79,beam);
      if(i<bays&&!(i%2)){rect(u+.5*d,2.932,0,.12,.142,2.14,beam);lantern(u+.5*d,.72,2.203);}
    }
    for(const sign of [-1,1]){
      rect(0,2.946,sign*.955,length+.3,.172,.20,beam);
      rect(0,2.899,sign*1.246,length+.26,.127,.127,black);
    }
    roof(length+.98,.766,1.529,3.071);
  }
  // Westward leg, northward leg and a square hipped corner over their joint.
  walk((landingX+bendX+1.23)/2,shoreZ,Math.PI,landingX-bendX-1.23,4,false);
  const from=shoreZ-1.23,to=hallZ+2.33;
  walk(bendX,(from+to)/2,-Math.PI/2,from-to,6,true);
  frame(bendX,shoreZ,0);
  rect(0,.102,0,2.59,.318,2.59,paving);
  for(const a of [-1,1])for(const b of [-1,1]){
    pier(a*1.075,b*1.075);rod([a*1.075,.246,b*1.075],[a*1.075,3.33,b*1.075],.112,post,10);
    if(a===1)rect(0,3.215,b*1.075,2.67,.18,.21,beam);if(b===1)rect(a*1.075,3.195,0,.212,.187,2.65,beam);
  }
  railBay(0,1.094,2.16);rect(-1.087,.92,0,.10,.086,2.2,beam);rect(-1.087,.416,0,.10,.07,2.2,rail);
  for(let i=-3;i<=3;i++)rect(-1.087,.665,.29*i,.057,.52,.057,rail);
  roof(3.79,1.132,1.885,3.317,.77);
  rect(0,3.239,0,.185,.16,2.37,beam);lantern(0,0,2.58);
  // A small library terminates the long side looking south over the lake.
  frame(bendX,hallZ,-Math.PI/2);
  rect(0,.032,0,4.77,.322,5.66,base);rect(0,.228,0,4.81,.101,5.72,paving);
  for(let i=-1;i<=1;i++)for(const side of [-1,1]){
    pier(i*2.1,side*2.39,.61);
    rod([i*2.1,.204,side*2.36],[i*2.1,3.364,side*2.36],.124,post,12);
    rect(i*2.1,.364,side*2.36,.36,.255,.36,paving);
  }
  for(const s of [-1,1]){
    rect(0,3.285,s*2.36,4.98,.28,.243,beam);
    rect(0,3.016,s*2.36,4.39,.127,.168,beam);
    rect(s*2.1,3.296,0,.212,.251,5.31,beam);
    rect(s*1.054,.962,2.35,2.04,.11,.14,beam);
    rect(s*1.054,.691,2.35,1.98,.444,.077,post);
    window(s*1.032,2.064,-2.36);
    lantern(s*1.09,2.421,2.401);
    for(let i=0;i<7;i++)rect(s*(.126+i*.294),3.155,2.36,.048,.29,.058,rail);
  }
  // Leave a real circular opening onto the pines. Four rectangular fields
  // meet an annulus whose outer edge follows the square reveal.
  const cx=2.086,cy=1.86,R=.762,half=.925;
  for(const s of [-1,1]){
    rect(cx,1.719,s*(2.34+half)*.5,.148,2.94,2.34-half,wall);
    const hi=s>0?3.189:cy-half,lo=s>0?cy+half:.249;
    rect(cx,(hi+lo)*.5,0,.148,hi-lo,2*half,wall);
  }
  rect(cx,.53,0,.219,.52,4.68,base);
  const aperture=(a,x=0,r=R)=>p(cx+x,cy+r*Math.sin(a),r*Math.cos(a));
  for(let i=0;i<48;i++){
    const a=i*tau/48,b=(i+1)*tau/48;
    const edge=t=>half/Math.max(Math.abs(Math.sin(t)),Math.abs(Math.cos(t)));
    for(const x of [-.074,.074]){
      panel(lime,[aperture(a,x),aperture(b,x),aperture(b,x,edge(b)),aperture(a,x,edge(a))],colour(wall));
      straight(aperture(a,x),aperture(b,x),.048,black,6);
    }
    panel(body,[aperture(a,.074),aperture(b,.074),aperture(b,-.074),aperture(a,-.074)],colour(black));
    for(const rr of [.219,.638])straight(aperture(a,0,rr),aperture(b,0,rr),.019,beam,5);
  }
  for(let i=0;i<8;i++){
    const t=i*tau/8;
    straight(aperture(t,0,.64),aperture(t),.025,beam);
    for(const side of [-1,1]){
      const mid=aperture(t+side*.3927,0,.47);
      straight(aperture(t,0,.22),mid,.016,beam);
      straight(mid,aperture(t,0,.64),.016,beam);
    }
  }
  for(const sign of [-1,1]){
    // A built-in seat under the two open bays, with curved back supports.
    const m=sign*1.05;
    rect(m,.729,2.125,1.924,.072,.49,rail);
    rect(m,1.187,2.495,1.98,.072,.091,beam);
    for(let j=0;j<8;j++){
      const u=m+(j-3.5)*.228;
      branch(body,[p(u,.759,2.31),p(u,.83,2.437),p(u,1.063,2.413),p(u,1.172,2.493)],.033,.027,5,5,rail);
    }
    for(const d of [-1,1])rect(m+d*.72,.49,1.956,.071,.42,.084,beam);
  }
  for(const s of [-1,1])rect(-2.08,1.736,s*1.734,.15,2.898,1.232,wall);
  frame(bendX,hallZ,0);roof(6.964,1.53,2.973,3.445,.585);
  frame(landingX,shoreZ,0);
  for(let i=0;i<3;i++)rect(.20+.345*i,.021-i*.046,0,.347,.305-.09*i,2.29,paving);
  const layers=[
    [body,'疏影廊·髹木','wood',1.33,.74,.46],
    [clay,'疏影廊·黛瓦','tile',1.50,.78,.58],
    [lime,'疏影廊·白灰','plaster',1.04,.98,.46],
    [rock,'疏影廊·石作','stone',1.29,1.,.52]
  ];
  for(const [B,name,kind,gain,roughness,relief] of layers){
    const g=B.geometry(true),mat=paint(name,{side:T.DoubleSide,...surfaces[kind],roughness,normalScale:new T.Vector2(relief,relief)});
    const {position:pos,color:c}=g.attributes;
    for(let j=0;j<pos.count;j++){
      const y=pos.getY(j),x=pos.getX(j),z=pos.getZ(j);
      // Slightly more weathering at the sill, drip line and stone toes.
      const stain=.047*Math.sin(x*3.18+z*4.1)+.021*Math.sin(x*16.77-z*13.22);
      const low=1-T.MathUtils.smoothstep(y+stain,B===rock?-.11:.31,B===rock?.18:.79);
      const high=B===lime?T.MathUtils.smoothstep(y+stain,2.23,3.22):0;
      const k=gain*(1-.18*high-.19*low),d=B===rock?.07*low:.0;
      c.setXYZ(j,Math.min(1,c.getX(j)*k*(1-d)),Math.min(1,c.getY(j)*k),Math.min(1,c.getZ(j)*k*(1+d*.34)));
    }
    if(B===lime)gardenMasonry(mat,false,true);
    put(root,g,mat,name);
  }
  put(root,lit.geometry(true),lightMat,'疏影廊·纱灯',false);
  return {bays:10,piers:supports,windows:6,lamps:8,surfaces:layers.map(([,,kind])=>kind)};
}
