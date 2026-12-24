// Independent pixel budgets and stable frame-time governor. No geometry is removed.
export const QUALITY = Object.freeze({
  low: Object.freeze({ label:'流畅', dpr:1.65, pixels:1536000, shadow:1024, reflection:.58, refraction:.72, waterMax:768, reflectionHz:8, refractionHz:18, wakeHz:15, shadowHz:3, nearBlades:2.9, grassNear:9, grassFar:20, reflectionTaps:1 }),
  balanced: Object.freeze({ label:'均衡', dpr:1.8, pixels:2520000, shadow:1536, reflection:.60, refraction:.74, waterMax:1280, reflectionHz:12, refractionHz:30, wakeHz:20, shadowHz:5, nearBlades:4.6, grassNear:15, grassFar:32, reflectionTaps:3 }),
  high: Object.freeze({ label:'精细', dpr:2, pixels:4800000, shadow:3072, reflection:.85, refraction:1, waterMax:2048, reflectionHz:24, refractionHz:60, wakeHz:24, shadowHz:10, nearBlades:6.9, grassNear:26, grassFar:48, reflectionTaps:5 }),
});
export function pixelRatio(width,height,dpr,profile){return Math.min(Math.max(.1,dpr),profile.dpr,Math.sqrt(profile.pixels/Math.max(1,width*height)));}
export function targetSize(width,height,ratio,scale,maxSide){
  const r=Math.min(ratio*scale,maxSide/Math.max(1,width,height));
  return [Math.max(1,Math.round(width*r)),Math.max(1,Math.round(height*r))];
}
export function createQualityGovernor(initial='balanced'){
  let level=initial,slow=0,fast=0,mean=0,age=0;
  return {get level(){return level;},get frameMs(){return mean;},reset(next=level){level=next;slow=fast=mean=age=0;},
    sample(ms){
      if(!Number.isFinite(ms)||ms<=0||ms>5000)return null;
      ms=Math.min(ms,1000);
      mean=mean?mean*.94+ms*.06:ms;age+=ms;
      if(age<1800)return null;
      slow=mean>32?slow+ms:Math.max(0,slow-ms*2);
      fast=mean<18.5?fast+ms:0;
      const levels=['low','balanced','high'];let n=levels.indexOf(level);
      if(slow>=2200&&n>0){level=levels[n-1];slow=fast=age=0;return level;}
      // Recover to balanced automatically; high remains a deliberate user choice.
      if(fast>=14000&&n===0){level='balanced';slow=fast=age=0;return level;}
      return null;
    }};
}
// Water cache is valid only for the EXACT same camera pose/projection. No stale
// screen-space texture is projected into a moving camera. Time is in seconds.
export function createPassCache(){
  let key=null,last=-Infinity;
  return {invalidate(){key=null;last=-Infinity;},
    shouldRender(next,now,hz){return !key||key.length!==next.length||next.some((v,i)=>Math.abs(v-key[i])>1e-8)||(hz>0&&now-last>=1/hz-1e-8);},
    commit(next,now){if(!key||key.length!==next.length)key=new Float64Array(next.length);key.set(next);last=now;}};
}
export function grassFraction(distance,profile,previous=1){
  // hysteresis avoids rapid toggling at a boundary
  const near=profile.grassNear+(previous===1?2:-2),far=profile.grassFar+(previous===.25?-3:3);
  return distance<=near?1:distance<=far ? .5 : .25;
}

// Idempotent RAF ownership. A stale callback left in the browser's queue after
// a history-cache restore must not create a second rendering loop.
export function createFrameScheduler(request,cancel,step){
  let active=false,pending=null,generation=0;
  function queue(){
    const token=generation;
    pending=request(now=>{
      if(!active||token!==generation)return;
      pending=null;
      try{step(now);}catch(error){active=false;generation++;throw error;}
      if(active&&token===generation&&pending===null)queue();
    });
  }
  return {start(){if(active)return;active=true;generation++;queue();},
    stop(){active=false;generation++;if(pending!==null)cancel(pending);pending=null;},
    get running(){return active;}};
}
