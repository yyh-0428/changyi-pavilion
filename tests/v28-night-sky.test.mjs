import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { MOON_DIRECTION,MOON_ANGULAR_RADIUS,overviewComposition,cameraBasis,projectDirection } from '../src/scenic-composition.js';
import { MOON_ATLAS_BASE64,MOON_ATLAS_SIZE } from '../src/moon-atlas-v28.js';
import { MOON_RADIANCE_SCALE,prepareMoonRadiance,nightSkyVertex,nightSkyFragment } from '../src/night-sky-v28.js';
import { waterFresnel,waterTransmission } from '../src/water-optics.js';
const add=(a,b)=>a.map((x,i)=>x+b[i]);const scale=(a,k)=>a.map(x=>x*k);const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);const norm=a=>scale(a,1/Math.hypot(...a));const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];const mirror=a=>[a[0],-a[1],a[2]];const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const read=name=>fs.readFileSync(new URL('../src/'+name,import.meta.url),'utf8');
function ray(x,y,offsetX,offsetY,basis,aspect){const t=Math.tan(39*Math.PI/360);return norm(add(add(basis.forward,scale(basis.right,(x+offsetX)*t*aspect)),scale(basis.up,(y+offsetY)*t)));}
test('the infinite lunar direction remains normalized and independent of camera position',()=>{
  assert.ok(Math.abs(Math.hypot(...MOON_DIRECTION)-1)<1e-12);assert.equal(MOON_ANGULAR_RADIUS,.0145);
  for(const [aspect,mobile] of [[1440/900,false],[390/844,true],[768/1024,true]]){
    const {position,target}=overviewComposition('moonlight',mobile),basis=cameraBasis(position,target),p=projectDirection(MOON_DIRECTION,position,target,aspect,mobile);
    const ox=mobile?0:-.2,oy=mobile?.09:0;
    assert.ok(dist(ray(p[0],p[1],ox,oy,basis,aspect),MOON_DIRECTION)<1e-12);
  }
});
test('mirroring the camera and off-axis x projection reflects every direction about the water plane',()=>{
  for(const mobile of [false,true]){
    const {position,target}=overviewComposition('moonlight',mobile),b=cameraBasis(position,target),f=mirror(b.forward),u=mirror(b.up),r=norm(cross(f,u));
    const br={forward:f,right:r,up:cross(r,f)},aspect=mobile?390/844:1440/900,ox=mobile?0:-.2,oy=mobile?.09:0;
    for(let ix=-10;ix<=10;ix++)for(let iy=-10;iy<=10;iy++){
      const x=ix/10,y=iy/10;
      assert.ok(dist(ray(-x,y,-ox,oy,br,aspect),mirror(ray(x,y,ox,oy,b,aspect)))<1e-12);
    }
  }
  // The runtime shader uses only the projection's X/Y rows: the oblique
  // clipping plane in the mirror replaces the Z row, not these rays.
  assert.match(nightSkyVertex,/projectionMatrix\[2\]\[0\]/);assert.match(nightSkyVertex,/projectionMatrix\[2\]\[1\]/);
});
test('quadratic B-spline subpixel filter has unit integrated energy for every alignment',()=>{
  const b=x=>{x=Math.abs(x);return x<.5?.75-x*x:.5*Math.max(0,1.5-x)**2;};
  for(let i=0;i<=1024;i++){
    const offset=i/1024;let sum=0;for(let j=-3;j<=3;j++)sum+=b(j-offset);
    assert.ok(Math.abs(sum-1)<1e-12);assert.ok(b(offset)>=0);
  }
  assert.match(nightSkyFragment,/starPSF\(k\.x\)\*starPSF\(k\.y\)/);
});
test('moon atlas is finite, local, calibrated once and monotonic before linear mip filtering',()=>{
  const raw=Uint8Array.from(atob(MOON_ATLAS_BASE64),x=>x.charCodeAt(0)),a=prepareMoonRadiance(MOON_ATLAS_BASE64);
  assert.equal(raw.length,MOON_ATLAS_SIZE**2);assert.equal(a.length,raw.length);assert.ok(Math.max(...a)<=255);assert.ok(MOON_RADIANCE_SCALE>=1.1**2.3);
  for(let i=0;i<raw.length;i++)assert.equal(a[i],Math.min(255,Math.round((raw[i]*1.10/255)**2.3*255/MOON_RADIANCE_SCALE)));
  const ramp=prepareMoonRadiance(btoa(String.fromCharCode(...Array.from({length:256},(_,i)=>i))));for(let i=1;i<ramp.length;i++)assert.ok(ramp[i]>=ramp[i-1]);
});
test('cloud compositing preserves the original transmission algebra',()=>{
  for(let i=0;i<=100;i++)for(let j=0;j<=100;j++){
    const tr=i/100,h=j/100,clear=.13,cloud=.08,star=.92;
    const original=(1-h)*(clear+star)+h*((clear+star)*tr+cloud),base=(1-h)*clear+h*(clear*tr+cloud),T=1-h+h*tr;
    assert.ok(Math.abs(original-(base+star*T))<1e-12);
  }
  assert.match(read('cloud-volume.js'),/transmission=mix\(1\.0,tr,horizonFade\)/);
  assert.match(nightSkyFragment,/atmosphere\.rgb\+celestial\*atmosphere\.a/);
});
test('the night sky belongs to the main and reflection passes, not the underwater pass',()=>{
  const a=read('atmosphere.js'),l=read('lake.js'),r=read('render-pipeline.js');
  assert.match(a,/mesh\.layers\.set\(RENDER_LAYERS\.aboveWater\)/);assert.match(a,/depthWrite:false,depthTest:true/);assert.match(a,/mesh\.renderOrder=100000/);assert.match(a,/scene\.background=null/);
  assert.match(l,/reflector\.camera\.layers\.enable\(RENDER_LAYERS\.aboveWater\)/);assert.doesNotMatch(l,/refractor\.camera\.layers\.enable\(RENDER_LAYERS\.aboveWater\)/);assert.match(r,/camera\.layers\.enable\(RENDER_LAYERS\.aboveWater\)/);
  assert.match(a,/nightSky\.geometry\.dispose\(\)/);assert.match(a,/moonAtlas\?\.dispose\(\)/);
});
test('existing water optics are bounded and moon-angle reflectance is greater than normal incidence',()=>{
  const normal=waterFresnel(1),lunar=waterFresnel(MOON_DIRECTION[1]);assert.ok(normal>.019&&normal<.022);assert.ok(lunar>.27&&lunar<.35);
  let prev=1;for(let i=0;i<=1000;i++){const f=waterFresnel(i/1000);assert.ok(f>=0&&f<=1&&f<=prev+1e-12);prev=f;}
  for(let i=0;i<=45;i++){const t=waterTransmission(i);assert.ok(t[0]<=t[1]&&t[1]<=t[2]&&t.every(v=>v>=0&&v<=1));}
});
