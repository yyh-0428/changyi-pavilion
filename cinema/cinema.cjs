const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=path.resolve('..');
const {build}=require(root+'/node_modules/esbuild');
const scenes=require('./shots.cjs'), scout=process.argv[2]==='scout';
fs.writeFileSync('shots.json',JSON.stringify(scenes));
async function create(){
 const t=fs.readFileSync(root+'/scripts/build-gift.mjs','utf8')
  .replace("import { build } from 'esbuild';","const build=globalThis.buildMovie;")
  .replace("fileURLToPath(new URL('../',import.meta.url))",JSON.stringify(root))
  .replace("process.argv[2]??'changyi-yiting.html'",JSON.stringify(path.resolve('capture.html')));
 globalThis.buildMovie=(opts)=>build({...opts,plugins:[...(opts.plugins||[]),{name:'video',setup(b){
   b.onLoad({filter:/[/]src[/]main\.js$/},a=>{
    const js=fs.readFileSync(a.path,'utf8')
      .replace('const raw=clock.getDelta()', 'const raw=1/24')
      .replace('createFishSchool({mobile:', 'createFishSchool({workerEnabled:false,mobile:')
      .replace('  resume();\n}',fs.readFileSync('cinema.txt','utf8'));
    if(!js.includes('window.frameMovie'))throw Error('missing code');
    return {contents:js,loader:'js'};
   });
 }}]});
 fs.writeFileSync('offline.mjs',t);
 await import('./offline.mjs');
}
(async()=>{
 await create();
 const dir=scout?'scout':'frames';fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({headless:true,channel:'chrome'});
 try{
  const page=await browser.newPage({viewport:{width:scout?960:2176,height:scout?540:1224},offline:true,deviceScaleFactor:1});
  await page.addInitScript(()=>localStorage.setItem('pavilion-quality-v15','high'));
  page.on('pageerror',e=>console.log(e.message.slice(0,300)));
  page.on('console',e=>{if(e.type()==='error')console.log(e.text().slice(0,500))});
  await page.goto(pathToFileURL(path.resolve('capture.html')).href);
  await page.waitForFunction(()=>window.frameMovie!==undefined,null,{timeout:160000});
  const t=Date.now();let idx=0;

  for(const [j,s] of scenes.entries()){
   const n=s[1]*24+10,which=scout?[0,Math.floor(n/2),n-1]:Array.from({length:n},(_,i)=>i);
   for(const i of which){
    const data=await page.evaluate(args=>window.frameMovie(...args),[s,i,n]);
    if(data.length<(scout?8000:54000))throw Error('Empty frame '+j+' '+i);
    fs.writeFileSync(dir+'/'+j+'-'+i+'.jpg',Buffer.from(data,'base64'));idx++;
   }
   console.log(s[0],j,idx,Date.now()-t);
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
