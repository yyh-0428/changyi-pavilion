const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5,reducedMotion:'reduce',acceptDownloads:true,offline:true});
 const errors=[];
 fs.mkdirSync('overlays',{recursive:true});
 page.on('pageerror',e=>errors.push(e.message.slice(0,350)));
 page.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,300))});
 page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url().slice(0,72))});
 await page.addInitScript(()=>localStorage.setItem('pavilion-quality-v15','high'));
 await page.goto(pathToFileURL(path.resolve('release/changyi-yiting-v56.html')).href);
 await page.waitForSelector('#experience.ready',{timeout:160000});
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('#scene canvas')).opacity==='1');
 await page.evaluate(()=>document.fonts.ready);
 async function wait(){await page.evaluate(async()=>{for(let i=0;i<4;i++)await new Promise(requestAnimationFrame)})}
 async function click(id){await page.locator('#'+id).click();await page.mouse.move(2,2);await wait()}
 async function view(name){await click('view-open');await page.locator('#view-menu [data-view='+name+']').click();await page.mouse.move(2,2);await wait()}
 const mask=await page.addStyleTag({content:'html,body,#experience,#scene{background:transparent!important}#scene canvas{opacity:0!important}#scene::before,#toast,.inscription,.peak-note,.masthead::before{visibility:hidden!important}*{animation:none!important;transition:none!important}'});
 async function snap(key){await page.screenshot({path:'overlays/'+key+'.png',omitBackground:true,animations:'disabled'});}
 await click('walk');await page.waitForFunction(()=>document.querySelector('#walk-count').innerText.startsWith('01'));await snap('walk');await click('walk');
 await view('moonGate');await click('view-open');await snap('menu');await page.keyboard.press('Escape');
 await view('gallery');await snap('gallery');
 await view('slate');await snap('zoom');
 await view('pineCove');await click('orbit-toggle');await snap('orbit');await click('orbit-toggle');
 await view('blossom');await click('poem-open');await snap('poem');await page.locator('[data-stanza="1"]').click();await wait();assert.equal(await page.evaluate(()=>__pavilion.stats().view),'blossom');
 await view('koi');await snap('koi');await click('koi-next');await snap('next');
 await page.mouse.move(600,400);await page.mouse.down();await page.mouse.move(650,408,{steps:6});await page.mouse.up();await wait();await snap('return');await click('koi-return');assert.ok(await page.evaluate(()=>__pavilion.fishStats().following!==null));
 await view('tea');await snap('tea');await click('tea-note');await snap('letter');await click('letter-sunset');
 await view('rockery');await page.locator('button[data-light=moonlight]').click();await wait();await snap('rockery');
 await view('gallery');await click('download-open');await snap('save');await page.keyboard.press('Escape');
 await view('pineCove');await click('download-open');await snap('model');await page.keyboard.press('Escape');
 await view('overview');await click('quiet');await snap('quiet');await click('restore');await click('fullscreen');await snap('full');if(await page.evaluate(()=>!!document.fullscreenElement))await click('fullscreen');
 await mask.evaluate(e=>e.remove());await page.locator('button[data-light=sunset]').click();await wait();
 for(const name of ['clouds','waterline','koi','overview']){
  await view(name);
  for(const amount of [-3500,4000,-2800]){
   await page.mouse.move(685,396);await page.mouse.wheel(0,amount);await wait();
   await page.mouse.down();await page.mouse.move(595,673,{steps:9});await page.mouse.up();await wait();
   const state=await page.evaluate(()=>{let s=__pavilion.stats();return [s.camera,s.water.time,s.water.lastPasses,document.querySelector('#scene canvas').getContext('webgl2').getError()]});
   assert.ok(state[0].every(Number.isFinite)&&state[0][1]>.065&&state[3]===0);console.log(name,amount,state);
   await page.screenshot({path:'overlays/'+name+amount+'.jpg',quality:88});
  }
 }
 for(const value of ['low','balanced','high','auto']){await page.selectOption('#quality-select',value);await wait();assert.equal(await page.evaluate(()=>__pavilion.performanceStats().qualityMode),value);}
 await view('slate');await click('download-open');
 const download=page.waitForEvent('download',{timeout:180000});await page.locator('#save-model').click();await (await download).saveAs('browser.glb');
 console.log('issues',errors);assert.equal(errors.length,0);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
