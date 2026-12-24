import { Uint8BufferAttribute } from 'three';
// Tile-local measures are derived from the original topology before any index
// LOD. Two bytes per shared vertex. No extra texture sample per fragment.
export function tileShading(pan,vertex,first){
  const width=pan?5:7,shell=width*6;
  if(vertex>=shell)return [.94,.34];
  const across=(vertex%width)/(width-1);
  const along=Math.floor(vertex/width)%3;
  const side=Math.abs(2*across-1);
  if(vertex>=shell/2)return [.38,.04];
  const crown=pan?1-side**2:Math.sin(across*Math.PI);
  const base=pan?.62+.33*crown:.68+.32*crown;
  const lap=(first||along>0)?1:.48;
  return [base*lap, (pan?.42:.90)*crown*lap];
}

export function installRoofShading(root){
  root.traverse(o=>{
    const spec=o.userData.roofSpec;
    if(!spec)return;
    const mat=o.material,pan=mat.name==='tile',cols=spec.lanes-(pan?0:1),n=o.geometry.attributes.position.count;
    const stride=n/(cols*spec.rows),data=new Uint8Array(2*n);
    for(let j=0;j<n;j++){
      const [visibility,glaze]=tileShading(pan,j%stride,j<stride*cols);
      data[j*2]=Math.round(255*visibility);data[j*2+1]=Math.round(255*glaze);
    }
    o.geometry.setAttribute('kiln',new Uint8BufferAttribute(data,2,true));
    const old=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.onBeforeCompile=function(shader,...args){
      old.call(this,shader,...args);
      shader.vertexShader='attribute vec2 kiln; varying vec2 vKilnLap;\n'+shader.vertexShader
        .replace('#include <begin_vertex>','#include <begin_vertex>\nvKilnLap=kiln;');
      shader.fragmentShader='varying vec2 vKilnLap;\n'+shader.fragmentShader
        .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+.094-.166*vKilnLap.y,.27,.88);`)
        .replace('#include <aomap_fragment>',`#include <aomap_fragment>
          reflectedLight.indirectDiffuse*=vKilnLap.x;
          reflectedLight.indirectSpecular*=mix(.31,1.,vKilnLap.x);`);
    };
    mat.customProgramCacheKey=()=>key+'|laid-tile-v44';
  });
}
