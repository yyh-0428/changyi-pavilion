import test from 'node:test';
import assert from 'node:assert/strict';
import { FishSimulation } from '../src/fish-simulation.js';
import { createWakeField, wakeAmplitude, wakeSample, WAKE_SIZE, WAKE_HALF, WAKE_SLOPE, WAKE_STRIDE } from '../src/fish-wake.js';
import { QUALITY } from '../src/render-quality.js';
import { WATER_LEVEL } from '../src/water-optics.js';

const neutral=(data)=>data.every((v,i)=>v===[128,128,0,255][i%4]);
const pose=(x,y,z,yaw,speed,size=.6)=>[x,y,z,yaw,speed,size];
function pixel(field,x,z){const i=Math.floor((x+field.half)/(2*field.half)*field.size),j=Math.floor((z+field.half)/(2*field.half)*field.size);return field.data.slice((j*field.size+i)*4,(j*field.size+i)*4+2);}
const energy=(field)=>{let sum=0;for(let i=0;i<field.data.length;i+=4)sum+=(field.data[i]-128)**2+(field.data[i+1]-128)**2;return sum;};

test('fish wake depends on depth and speed, not merely on existence of a fish',()=>{
  assert.equal(wakeAmplitude(.5,0,.6),0);assert.equal(wakeAmplitude(-.1,.4,.6),0);
  assert.ok(wakeAmplitude(.5,.4,.6)>wakeAmplitude(.5,.2,.6)*3.99);
  assert.ok(wakeAmplitude(2.5,.4,.6)<wakeAmplitude(.5,.4,.6)*.002);
  const f=createWakeField({shoreMask:false});assert.ok(neutral(f.data));
  f.update(pose(8,WATER_LEVEL-.6,0,0,.45));const shallow=energy(f);assert.ok(shallow>0);
  f.update(pose(8,WATER_LEVEL-2.6,0,0,.45));assert.ok(energy(f)<shallow*.003);
  f.update(pose(8,WATER_LEVEL-.6,0,0,0));assert.ok(neutral(f.data));
});
test('wake analytic derivatives match finite differences including taper',()=>{
  const a=new Float64Array(3),b=new Float64Array(3),c=new Float64Array(3),e=1e-5;
  for(let s=.1;s<2.4;s+=.1)for(let l=-.5;l<.5;l+=.07){
    wakeSample(s,l,2.5,.003,a);wakeSample(s+e,l,2.5,.003,b);wakeSample(s-e,l,2.5,.003,c);assert.ok(Math.abs(a[1]-(b[0]-c[0])/(2*e))<1e-7);
    wakeSample(s,l+e,2.5,.003,b);wakeSample(s,l-e,2.5,.003,c);assert.ok(Math.abs(a[2]-(b[0]-c[0])/(2*e))<1e-7);
  }
  for(const [s,l] of [[0,0],[2.5,0],[1,10],[-1,0]])assert.deepEqual([...wakeSample(s,l,2.5,.003,a)],[0,0,0]);
});
test('wake is trailing, local, rotates with heading, and never wraps across the map',()=>{
  const f=createWakeField({shoreMask:false});f.update(pose(0,-.72,0,0,.46));
  let behind=0,ahead=0;for(let j=0;j<f.size;j++)for(let i=0;i<f.size;i++){
    const val=(f.data[(j*f.size+i)*4]-128)**2+(f.data[(j*f.size+i)*4+1]-128)**2;
    if(i<f.size/2)behind+=val;else ahead+=val;
  }
  assert.ok(behind>0);assert.equal(ahead,0);const e=energy(f);
  f.update(pose(0,-.72,0,Math.PI/2,.46));assert.ok(Math.abs(energy(f)-e)<e*.005);
  assert.deepEqual([...pixel(f,0,3)],[128,128]);
  f.update(pose(WAKE_HALF-.2,-.72,0,Math.PI,.46));assert.deepEqual([...pixel(f,-WAKE_HALF+.2,0)],[128,128]);
});
test('field uses fixed arrays, limits overlapping disturbances and ignores invalid poses',()=>{
  const f=createWakeField({shoreMask:false}),data=f.data;assert.equal(data.byteLength,WAKE_SIZE**2*4);
  const p=pose(0,-.2,0,0,.7,1),many=Array.from({length:120},()=>p).flat();f.update(many);
  assert.ok(f.stats().maxSlope<=WAKE_SLOPE);assert.ok(f.stats().visited<WAKE_SIZE**2*120*.03);
  assert.ok(f.data.every(Number.isFinite));assert.equal(f.data,data);
  f.update([NaN,0,0,0,.4,.6]);assert.ok(neutral(data));
  for(const q of Object.values(QUALITY))assert.ok(q.wakeHz<=q.refractionHz&&q.wakeHz<=24);
});
test('120-fish independent numerical run preserves conservative nonpenetration for two minutes',()=>{
  const sim=new FishSimulation();let minGap=Infinity,minShore=Infinity,minSurface=Infinity,minBottom=Infinity,maxSpeed=0;
  for(let i=0;i<7200;i++){
    sim.step();const a=sim.audit();minGap=Math.min(minGap,a.minimumGap);minShore=Math.min(minShore,a.minimumShore);minSurface=Math.min(minSurface,a.minimumSurface);minBottom=Math.min(minBottom,a.minimumBottom);maxSpeed=Math.max(maxSpeed,a.maxSpeed);
  }
  assert.ok(minGap>.005&&minShore>0&&minSurface>0&&minBottom>0);assert.ok(maxSpeed<.75);assert.equal(sim.steps,7200);
  console.log('120 fish / 7200 steps',JSON.stringify({minGap,minShore,minSurface,minBottom,maxSpeed}));
});
test('live simulation produces a bounded deterministic wake with no full fish-by-pixel loop',()=>{
  const sim=new FishSimulation(),f=createWakeField(),g=createWakeField(),values=new Float32Array(sim.count*WAKE_STRIDE);
  for(let n=0;n<90;n++){
    sim.step();for(let i=0;i<sim.count;i++)values.set(pose(sim.x[i],sim.y[i],sim.z[i],sim.yaw[i],Math.hypot(sim.vx[i],sim.vz[i]),sim.size[i]),i*WAKE_STRIDE);
    f.update(values);assert.ok(f.stats().maxSlope<=WAKE_SLOPE);assert.ok(f.stats().visited<WAKE_SIZE**2*sim.count*.03);
  }
  g.update(values);assert.deepEqual(f.data,g.data);assert.ok(f.stats().sources>0);assert.ok(energy(f)>0);
});
