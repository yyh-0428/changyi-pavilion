// node scripts/benchmark.cjs page.html output-prefix desktop|mobile 3500
// Requires Playwright and Google Chrome on the measurement machine.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const {pathToFileURL}=require('node:url'),{resolve}=require('node:path'),fs=require('node:fs');
(async()=>{
const [file,tag,mode='desktop',duration='3300']=process.argv.slice(2);
const mobile=mode==='mobile',quality=mobile?'low':'balanced';
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
 const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1440,height:900},deviceScaleFactor:mobile?2:1,hasTouch:mobile,isMobile:mobile,offline:true,reducedMotion:'no-preference'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message.slice(0,800)));page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,800))});
 await page.addInitScript(q=>localStorage.setItem('pavilion-quality-v15',q),quality);
 const start=Date.now();await page.goto(pathToFileURL(resolve(file)).href);await page.waitForSelector('#experience.ready',{timeout:100000});
 const metrics=await page.evaluate(()=>{let gl=document.querySelector('#scene canvas').getContext('webgl2'),info=gl.getExtension('WEBGL_debug_renderer_info');return [gl.getParameter(info.UNMASKED_RENDERER_WEBGL),__pavilion.version,__pavilion.finishStats(),__pavilion.performanceStats().quality]});
 const out={version:metrics[1],mode,quality,device:metrics[0],browser:browser.version(),display:metrics[2],msToReady:Date.now()-start,results:[],errors};
 console.log(tag,mode,metrics,out.msToReady);
 for(const view of ['overview','moonPath','gallery','fish','koi','tea','orbit']){
  const record=await page.evaluate(async([view,duration])=>{
   const tick=()=>new Promise(requestAnimationFrame);
   document.querySelector('#view-menu [data-view='+(view==='orbit'?'overview':view)+']').click();
   while(__pavilion.stats().transitioning)await tick();
   if(view==='orbit')document.querySelector('#orbit-toggle').click();
   for(let j=0;j<16;j++)await tick();
   const data=__pavilion.performanceStats(),t0=performance.now();
   let prev=t0,now=prev,frames=[],triangles=0,calls=0;
   while(now-t0<duration||frames.length<45){
     await tick();now=performance.now();frames.push(now-prev);prev=now;
     const s=__pavilion.stats();triangles+=s.triangles;calls+=s.calls;
   }
   const next=__pavilion.performanceStats(),n=frames.length;
   frames.sort((x,y)=>x-y);
   const r=x=>Math.round(x*100)/100;
   return {view,n,ms:r(now-t0),fps:r(1000*n/(now-t0)),mean:r((now-t0)/n),p95:r(frames[Math.floor(n*.95)]),triangles:Math.round(triangles/n),calls:Math.round(calls/n),shadows:next.shadowPasses-data.shadowPasses,mirror:next.water.reflectionPasses-data.water.reflectionPasses,under:next.water.refractionPasses-data.water.refractionPasses};
  },[view,+duration]);
  console.log(view,record.fps,record.triangles,record.calls,record.mirror,record.under,record.shadows);
  out.results.push(record);
  fs.writeFileSync(tag+'-'+mode+'.json',JSON.stringify(out,null,2));
 }
 if(errors.length)throw Error(errors.join(' | '));
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
