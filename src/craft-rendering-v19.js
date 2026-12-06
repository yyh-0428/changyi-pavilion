import * as THREE from 'three';
import { planVault,vaultStone,lanternShell,lanternTransmission } from './craft-detail-v19.js';
export function craftGeometry(data){
  const g=new THREE.BufferGeometry();
  for(const [name,size] of [['position',3],['normal',3],['uv',2]])g.setAttribute(name,new THREE.Float32BufferAttribute(data[name],size));
  if(data.index)g.setIndex(data.index);g.computeBoundingBox();g.computeBoundingSphere();return g;
}
export function addBridgeVault({mesh,mats,garden}){
  const {stones,beds}=planVault();let i=0;
  for(const s of stones){const o=mesh(craftGeometry(vaultStone(s.x0,s.x1,s.t0,s.t1,s)),mats.stone,null,garden);o.name='石桥·通宽错缝拱腹券石';o.userData.surfaceSeed=190000+i++;}
  for(const s of beds){const o=mesh(craftGeometry(vaultStone(s.x0,s.x1,s.t0,s.t1,s)),mats.stoneDark,null,garden);o.name='石桥·退缝承托灰床';o.userData.surfaceSeed=190000+i++;}
  return {vaultStones:stones.length,vaultBeds:beds.length};
}
export function paperShellGeometry(){return craftGeometry(lanternShell());}
export function createLanternEmission(){
  const size=128,canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(size,size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const light=lanternTransmission(x/(size-1),1-y/(size-1));
    // Convert linear luminance to sRGB for the ordinary glTF emissive map.
    const encoded=Math.round(255*(light<=.0031308?light*12.92:1.055*Math.pow(light,1/2.4)-.055));
    const i=(y*size+x)*4;image.data.set([encoded,encoded,encoded,255],i);
  }
  ctx.putImageData(image,0,0);const tex=new THREE.CanvasTexture(canvas);tex.name='悬灯·纸罩透光分布';tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=THREE.RepeatWrapping;return tex;
}
