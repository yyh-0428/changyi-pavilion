import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createBedGrid,gridHeight} from '../src/pond-bed.js';
import {addWestGarden} from '../src/west-garden.js';
import {addSpringTree} from '../src/spring-peach.js';
import {pavilionClearance} from '../src/plant-layout.js';
import {viewDestination} from '../src/view-destinations-v31.js';
import {springWalk} from '../src/spring-walk.js';
import {VERSES} from '../src/view-state-v31.js';

const west=new T.Group(),east=new T.Group(),grid=createBedGrid();
const bark=new T.MeshStandardMaterial(),lantern=bark.clone(),stoneDark=bark.clone();
const sites=addWestGarden(west,{mats:{bark,lantern,stoneDark},groundAt:()=>0,pondGrid:grid});
const tree=addSpringTree(east,bark);

test('mature peach including every rotated and scaled floret clears the eaves and stairs',()=>{
  const point=new T.Vector3(),matrix=new T.Matrix4();let gap=Infinity;
  assert.equal(tree.twigs,1456);assert.equal(tree.spurs,tree.singles+tree.pairs);
  assert.equal(tree.flowers,tree.singles+2*tree.pairs);
  assert.equal(tree.flowers,tree.open+tree.closed);
  assert.ok(tree.flowers>19000&&tree.singles>1000&&tree.closed>1500&&tree.pairs>8000);
  for(const mesh of east.children){
    const p=mesh.geometry.attributes.position;
    for(let j=0;j<(mesh.isInstancedMesh?mesh.count:1);j++){
      if(mesh.isInstancedMesh)mesh.getMatrixAt(j,matrix);
      for(let i=0;i<p.count;i++){
        point.fromBufferAttribute(p,i).applyMatrix4(matrix);
        gap=Math.min(gap,pavilionClearance(point.x,point.y,point.z));
      }
    }
  }
  assert.ok(gap>.25,gap.toString());
});

test('ten bays, attached piers and planting positions on the west bank',()=>{
  assert.equal(sites.walk.bays,10);
  assert.equal(sites.walk.piers.length,34);
  for(const [x,bottom,z] of sites.walk.piers)assert.ok(bottom<gridHeight(grid.height,x,z)-.15);
  assert.equal(sites.walk.lamps,8);
  assert.notEqual(west.getObjectByName('疏影廊·纱灯').material,lantern);
  const mound=west.getObjectByName('苔丘与听雨汀岸');
  assert.equal(sites.pineRoots.length,11);
  for(const [x,y,z] of sites.pineRoots.slice(0,8)){
    const ray=new T.Raycaster(new T.Vector3(x,2,z),new T.Vector3(0,-1,0));
    const hit=ray.intersectObject(mound)[0];
    assert.ok(hit&&Math.abs(hit.point.y-y)<.015);
  }
  assert.equal(sites.culms,102);
});

test('both banks have unit normals and no collapsed or unreferenced model triangles',()=>{
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
  let triangles=0;
  for(const mesh of [...east.children,...west.children]){
    const {normal:n,position:p}=mesh.geometry.attributes,id=mesh.geometry.index.array;
    for(let i=0;i<n.count;i++)assert.ok(Math.abs(a.fromBufferAttribute(n,i).length()-1)<1e-5,mesh.name);
    for(let i=0;i<id.length;i+=3){
      a.fromBufferAttribute(p,id[i]);b.fromBufferAttribute(p,id[i+1]);c.fromBufferAttribute(p,id[i+2]);
      const area=b.sub(a).cross(c.sub(a)).lengthSq();
      assert.ok(Number.isFinite(area)&&area>1e-19,mesh.name);
    }
    triangles+=id.length/3*(mesh.isInstancedMesh?mesh.count:1);
  }
  assert.ok(triangles<1800000);
});

test('the automatic walk uses available destinations, keeps day and night paired and closes with the fourth verse',()=>{
  assert.equal(springWalk.length,10);
  for(const [view,light,ms,verse] of springWalk){
    for(const [aspect,mobile] of [[1.6,false],[.47,true]]){
      const pose=viewDestination(view,light,aspect,mobile);
      assert.ok([...pose.target,...pose.position].every(Number.isFinite));
    }
    assert.ok(ms>=5000);
    if(verse!==undefined){assert.equal(VERSES[verse].view,view);assert.equal(VERSES[verse].theme,light);}
  }
  assert.deepEqual(springWalk.slice(6,8).map(v=>v.slice(0,2)),[['rockery','sunset'],['rockery','moonlight']]);
  assert.equal(springWalk.at(-1)[3],3);
});
