// Freeze the visible fish population including fish outside the camera.
// The live shader is not portable to glTF. Bake the same coat coordinates,
// tail wave and pectoral pose into ordinary indexed PBR meshes.
import * as T from 'three';
import {fishShape,deformFishPoint} from './fish-shape-v36.js';
import {fishAnalyticNormal} from './fish-normal-v37.js';
import {FISH_STRIDE,FishSimulation} from './fish-simulation.js';
import {coatAtlas,coatFor,koiChoices} from './koi-coats.js';

export function pondSnapshot(time=0){
  const simulation=new FishSimulation();
  // The CLI builds an independent short pose. Live saves pass their actual state.
  const steps=Math.round(Math.min(15,Math.max(time,0))*60);
  for(let i=0;i<steps;i++)simulation.advance(1/60);
  return simulation.writeSnapshot();
}

function frozenCoats(){
  const texture=coatAtlas(),bytes=texture.image.data.slice();
  texture.image.data=bytes;
  for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
    const u=((x%256)-3.5)/248,v=((y%256)-3.5)/248-.5;
    const flank=Math.abs(Math.sin(v*Math.PI*2)),gill=.798-.087*flank**3.6;
    if(u>gill||u<.035)continue;
    const b=(v+.5)*24,row=Math.floor(b),w=b-row-.5;
    const s=((u*44+.5*(row%2))%1)-.16-1.52*w*w;
    const edge=Math.exp(-((u-gill)**2)/.000027)*flank;
    const shadow=1-.105*Math.exp(-((s+.08)**2)*80)+.041*Math.exp(-((s-.07)**2)*44)-.25*edge;
    const id=(y*1024+x)*4;
    for(let c=0;c<3;c++)bytes[id+c]=Math.min(255,bytes[id+c]*shadow);
  }
  return texture;
}

function buffer(){return {p:[],n:[],uv:[],tint:[],i:[]};}
function surface(b,m,name){
  const g=new T.BufferGeometry();
  for(const [key,field,n] of [['position','p',3],['normal','n',3],['uv','uv',2]])if(b[field].length)g.setAttribute(key,new T.Float32BufferAttribute(b[field],n));
  g.setAttribute('color',new T.Uint8BufferAttribute(b.tint,3,true));
  g.setIndex(b.i);
  const mesh=new T.Mesh(g,m);mesh.name=name;return mesh;
}
export function frozenKoi(state){
  const group=new T.Group();group.name='锦鳞·池中鱼群';
  group.userData={fishCount:state.length/FISH_STRIDE,pose:'fixed',patterns:16};
  const skin=buffer(),fins=buffer(),details=buffer(),near=fishShape(),far=fishShape('low');
  for(let id=0;id<group.userData.fishCount;id++){
    const a=id*FISH_STRIDE;
    const [x,y,z,yaw,pitch,phase,speed,turn,size,width,height]=state.subarray(a,a+11);
    const coat=coatFor(id),flip=Math.floor(id/16)%2;
    const cs=Math.cos(yaw),sn=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    const axis=new T.Vector3(cs*cp,sp,sn*cp),side=new T.Vector3(-sn,0,cs);
    const up=new T.Vector3().crossVectors(side,axis);
    const bank=T.MathUtils.clamp(-turn*.075,-.085,.085);
    up.applyAxisAngle(axis,bank);side.applyAxisAngle(axis,bank);
    const frame=new T.Matrix4().makeBasis(axis,up,side).scale(new T.Vector3(size,size*height,size*width)).setPosition(x,y,z);
    const normalMatrix=new T.Matrix3().getNormalMatrix(frame),point=new T.Vector3(),q=[];
    const geom=koiChoices.includes(id)||Math.hypot(x-6.9,z-7)<4.75?near:far;
    const {position:p,normal:n,uv,part,index}=geom;
    // Split only the belly meridian. No triangle interpolates through the
    // atlas from one side of the belly to the opposite side of the back.
    const ids=new Int32Array(part.length*2).fill(-1);
    for(let j=0;j<index.length;j+=3){
      const k=part[index[j]],b=k===0?skin:k<7.5?fins:details;
      const reverse=k===0&&uv[2*index[j]+1]+uv[2*index[j+1]+1]+uv[2*index[j+2]+1]>1.5;
      for(let l=0;l<3;l++){
        const i=index[j+l],key=i+(reverse?part.length:0);
        if(ids[key]!==-1){b.i.push(ids[key]);continue;}
        const pt=[p[3*i],p[3*i+1],p[3*i+2]],norm=[n[3*i],n[3*i+1],n[3*i+2]],u=uv[2*i],w=uv[2*i+1];
        ids[key]=b.p.length/3;b.i.push(ids[key]);
        deformFishPoint(...pt,k,phase,speed,turn,q,w);point.fromArray(q).applyMatrix4(frame);
        b.p.push(point.x,point.y,point.z);
        point.fromArray(fishAnalyticNormal(pt,norm,k,phase,speed,turn,w)).applyNormalMatrix(normalMatrix);
        b.n.push(point.x,point.y,point.z);
        if(k===0){
          const v=.5+(w-(reverse?1:0))*(flip?-1:1);
          b.uv.push(((coat%4)*256+4+u*248)/1024,(Math.floor(coat/4)*256+4+T.MathUtils.clamp(v,0,1)*248)/1024);
          const h=230+22*Math.min(1,pt[1]*6.25);b.tint.push(h,h,h);
        }else if(k<7.5){
          const black=[2,6,10,12].includes(coat)&&[2,3].includes(k)&&w<.43;
          const cream=[3,12].includes(coat)?[246,153,23]:[245,221,188];
          const strip=.88+.11*Math.cos(u*43);
          b.tint.push(...(black?[9,10,13]:cream.map(c=>c*strip)));
        }else{
          const color=k===8?(w<.21?[2,3,4]:w<.34?[167,99,24]:[12,9,6]):k===10||k===13?[26,9,6]:[248,152,98];
          b.tint.push(...color);
        }
      }
    }
  }
  const painted=new T.MeshStandardMaterial({name:'锦鲤·斑纹鳞片',map:frozenCoats(),vertexColors:true,roughness:.32});
  group.add(surface(skin,painted,'锦鳞·躯干'));
  group.add(surface(fins,new T.MeshStandardMaterial({name:'锦鲤·游鳍',vertexColors:true,roughness:.41,transparent:true,opacity:.68,side:T.DoubleSide}),'锦鳞·各鳍'));
  group.add(surface(details,new T.MeshStandardMaterial({name:'锦鲤·眼与口须',vertexColors:true,roughness:.23}),'锦鳞·五官'));
  return group;
}
