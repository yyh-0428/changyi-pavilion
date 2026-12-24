// The low waterside lamp sits in front of the peach, below the secondary
// summit. Share masonry, wood and luminous paper with the existing lanterns.
import * as THREE from 'three';
import { turnedSurface } from './tea-surfaces.js';

export const bankLamp=Object.freeze({x:5.75,z:-.57,h:.56});
export function addPeakLamp({mesh,box,garden,mats}){
  const {x,z,h}=bankLamp,pi=Math.PI;
  const lamp=new THREE.Group();lamp.name='石畔·六角小灯';lamp.position.set(x,0,z);lamp.rotation.y=1.26;
  garden.add(lamp);
  const post=(points,material=mats.stoneDark,n=6)=>{
    const m=mesh(turnedSurface(points,n),material,null,lamp);m.rotation.y=pi/6;
    return m;
  };
  post([[0,-.245],[.259,-.245],[.248,.137],[.238,.157],[.203,.161],
    [.185,.19],[.178,.228],[.165,.24],[.166,.312],[.192,.335],[.197,.356],[0,.356]]);
  post([[0,.353],[.231,.353],[.237,.375],[.231,.394],[.19,.398],[0,.398]],mats.stone);
  post([[0,.397],[.17,.397],[.17,.717],[0,.717]],mats.lantern);
  const piece=(theta,r,span,y,height,depth,mat)=>{
    const m=box(span,height,depth,r*Math.sin(theta),y,r*Math.cos(theta),mat,lamp);
    m.rotation.y=theta;return m;
  };
  for(let i=0;i<6;i++){
    const a=i*pi/3;
    piece(a+pi/6,.17,.023,.553,.324,.023,mats.darkWood);
    for(const t of [-1,1])piece(a,.150,.17,.556+.121*t,.01,.009,mats.darkWood);
    // Open lozenges on thin wooden braces.
    for(const j of [-1,1])for(const k of [-1,1]){
      const m=piece(a,.151,.007,.556+j*.051,.119,.007,mats.darkWood);
      m.position.x+=.029*k*Math.cos(a);m.position.z-=.029*k*Math.sin(a);
      m.rotateZ(j*k*.514);
    }
  }
  post([[0,.699],[.202,.699],[.212,.724],[.214,.738],[0,.738]],mats.darkWood);
  const hood=post([[0,.73],[.213,.730],[.303,.741],[.304,.762],[.264,.768],
    [.185,.784],[.114,.815],[.048,.853],[0,.857]]);
  const p=hood.geometry.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+.026*(Math.hypot(p.getX(i),p.getZ(i))/.304)**4);
  hood.geometry.computeVertexNormals();
  // A lathed pole has duplicate UVs along the seam. A zero-radius
  // endpoint without incident triangles still needs a unit normal in GLB.
  const n=hood.geometry.attributes.normal;
  for(let i=0;i<n.count;i++)if(p.getX(i)===0&&p.getZ(i)===0)n.setXYZ(i,0,p.getY(i)>.8?1:-1,0);
  post([[0,.851],[.061,.851],[.062,.867],[.033,.873],[.038,.9],[.028,.923],[0,.952]],mats.stoneDark,10);
  return new THREE.Vector3(x,h,z);
}
