import * as THREE from 'three';
import {forestSprig,sprigMatrix,selectSprigTiles,FOREST_EXTRA_BUDGET} from './forest-sprigs-v37.js';
import {RENDER_LAYERS} from './render-pipeline.js';
// Each tile uses at most two draw calls, instancing two small shared models.
// Only the detail layer is optional. All original tree solids remain visible.
export function createForestDetail(sprigs,theme){
  const group=new THREE.Group();group.name='近岸树木·真实叶簇细节';
  const material=new THREE.MeshBasicMaterial({name:'林木·叶簇与细枝',vertexColors:true,fog:false,side:THREE.DoubleSide});
  const templates=[false,true].map(pine=>{const d=forestSprig(pine),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.position,3));g.setAttribute('color',new THREE.BufferAttribute(d.color,3));g.setIndex(new THREE.BufferAttribute(d.index,1));g.computeBoundingSphere();return g;});
  const bins=new Map();for(const s of sprigs){const key=`${Math.floor(s.root[0]/12)},${Math.floor(s.root[2]/12)}`;if(!bins.has(key))bins.set(key,[[],[]]);bins.get(key)[s.pine?1:0].push(s);}
  const tiles=[],matrix=new THREE.Matrix4(),color=new THREE.Color();let previous=new Set(),used=0;
  for(const [key,lists] of bins){
    const tile={id:tiles.length,meshes:[],triangles:0};const bounds=new THREE.Box3();
    lists.forEach((list,i)=>{if(!list.length)return;const mesh=new THREE.InstancedMesh(templates[i],material,list.length);mesh.name=`林木叶簇·${key}·${i?'松针':'阔叶'}`;mesh.layers.set(RENDER_LAYERS.aboveWater);mesh.visible=false;mesh.castShadow=false;mesh.receiveShadow=false;
      const palettes={sunset:new Float32Array(list.length*3),moonlight:new Float32Array(list.length*3)};
      list.forEach((s,j)=>{mesh.setMatrixAt(j,matrix.fromArray(sprigMatrix(s)));for(const t of ['sunset','moonlight'])palettes[t].set(s[t],j*3);mesh.setColorAt(j,color.fromArray(s[theme]));});
      mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true;mesh.computeBoundingBox();mesh.computeBoundingSphere();bounds.union(mesh.boundingBox);group.add(mesh);tile.meshes.push({mesh,palettes});tile.triangles+=list.length*templates[i].index.count/3;
    });const sphere=bounds.getBoundingSphere(new THREE.Sphere());tile.center=sphere.center.toArray();tile.radius=sphere.radius;tiles.push(tile);
  }
  return {group,update(camera,height){const next=selectSprigTiles(tiles,height,camera.fov,camera.position.toArray(),previous);let changed=next.chosen.size!==previous.size;for(const tile of tiles){const visible=next.chosen.has(tile.id);if(visible!==previous.has(tile.id)){changed=true;for(const {mesh} of tile.meshes)mesh.visible=visible;}}previous=next.chosen;used=next.used;return changed;},setTheme(value){for(const tile of tiles)for(const {mesh,palettes} of tile.meshes){mesh.instanceColor.array.set(palettes[value]);mesh.instanceColor.needsUpdate=true;}},stats:()=>({sprigs:sprigs.length,tiles:tiles.length,activeTiles:previous.size,extraTriangles:used,budget:FOREST_EXTRA_BUDGET})};
}
