import {copyComparisons} from './compare-pages.mjs';
import {spawnSync} from 'node:child_process';
import {readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {normalizeBase,DEFAULT_BASE} from './pages-path.mjs';
import {verifyBuild} from './verify-build.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const explicit=process.argv.slice(2).find(a=>a.startsWith('--base='))?.slice(7);
const configured=process.env.PAGES_BASE_PATH;
if(explicit===undefined&&configured===undefined&&process.env.GITHUB_ACTIONS==='true')throw new Error('Pages base was not provided by configure-pages');
const base=normalizeBase(explicit??configured??DEFAULT_BASE);
const build=spawnSync(process.execPath,['node_modules/vite/bin/vite.js','build','--base',base],{cwd:root,stdio:'inherit'});
if(build.error)throw build.error;
if(build.status!==0)process.exit(build.status??1);
const out=new URL('../dist/',import.meta.url),htmlFile=new URL('index.html',out);
if(process.env.PAGES_BASE_URL){
  const site=new URL(process.env.PAGES_BASE_URL);
  if(site.protocol!=='https:'&&site.protocol!=='http:')throw new Error('Invalid Pages URL');
  site.pathname=normalizeBase(site.pathname);site.search='';site.hash='';
  if(base!=='./'&&site.pathname!==base)throw new Error('Pages URL and base path disagree');
  const escape=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  let html=await readFile(htmlFile,'utf8');
  html=html.replace(/(<meta property="og:url" content=")[^"]*(")/,(_,a,b)=>a+escape(site.href)+b).replace(/(<meta property="og:image" content=")[^"]*(")/,(_,a,b)=>a+escape(new URL('pavilion-cover.jpg',site).href)+b);
  await writeFile(htmlFile,html);
}
await copyComparisons(fileURLToPath(new URL('../docs/compare/',import.meta.url)),fileURLToPath(new URL('compare/',out)));
await writeFile(new URL('.nojekyll',out),'');
console.log(JSON.stringify(await verifyBuild(fileURLToPath(out),{expectedBase:base,requireNoJekyll:true}),null,2));
