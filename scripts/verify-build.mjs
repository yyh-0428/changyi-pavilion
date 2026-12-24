import {verifyComparisons} from './compare-pages.mjs';
import assert from 'node:assert/strict';
import {readFile,readdir,stat,realpath} from 'node:fs/promises';
import {resolve,relative,dirname,join,extname,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {normalizeBase,baseFromEntry} from './pages-path.mjs';

import {SURFACE_ASSETS} from '../src/material-assets.js';
const requiredTextures=['plaque-atlas.png',...Object.values(SURFACE_ASSETS)];
const requiredPublic=['pavilion-cover.jpg','seal.svg',...requiredTextures.map(n=>`textures/${n}`),'textures/CREDITS.txt'];
const isExternal=s=>/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(s);
export async function verifyBuild(directory='dist',{expectedBase,requireNoJekyll=false}={}) {
  const root=await realpath(resolve(directory)),index=join(root,'index.html');
  const html=await readFile(index,'utf8');
  const version=html.match(/name="pavilion-version"\s+content="(\d+)"/)?.[1];
  assert.equal(version,'56','Unexpected runtime version');
  const entries=[...html.matchAll(/<script\b[^>]*type="module"[^>]*src="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(entries.length,1,'Expected exactly one module entry');
  const base=baseFromEntry(entries[0]);
  if(expectedBase!==undefined)assert.equal(base,normalizeBase(expectedBase),'Compiled base differs from deployment base');
  // Use URL resolution, just as the browser does. A relative build is tested
  // at a nested prefix too, so an accidental /asset URL cannot pass at root.
  const mount=base==='./'?'/__portable_check__/':base;
  const origin='https://pages-build.invalid', checked=new Set();
  function ref(value,from,{allowExternal=false}={}){
    const raw=value.trim();if(!raw||raw.startsWith('#')||raw.startsWith('data:')||raw.startsWith('blob:'))return null;
    if(isExternal(raw)){assert.ok(allowExternal,`Unexpected external runtime resource: ${raw}`);return null;}
    const source=new URL(relative(root,from).split(sep).join('/'),origin+mount);
    const url=new URL(raw,source);
    assert.equal(url.origin,origin,`External URL: ${raw}`);
    assert.ok(url.pathname.startsWith(mount),`Asset outside Pages base: ${raw} in ${relative(root,from)}`);
    const path=decodeURIComponent(url.pathname.slice(mount.length));
    assert.ok(!path.includes('\\')&&!path.includes('\0'),'Unsafe asset path');
    if(!path||path.endsWith('/'))return null;
    return resolve(root,path);
  }
  async function requireFile(p){if(!p)return;const rel=relative(root,p);assert.ok(rel&&!rel.startsWith('..'+sep)&&rel!=='..',`Path escapes dist: ${p}`);const actual=await realpath(p);assert.equal(actual,p,`Symlinks not allowed: ${p}`);const info=await stat(actual);assert.ok(info.isFile()&&info.size>0,`Missing/empty file: ${rel}`);checked.add(rel);}
  for(const m of html.matchAll(/<(script|link|img|source|video|audio)\b[^>]*>/gi)){
    for(const a of m[0].matchAll(/\b(?:src|href|poster)\s*=\s*["']([^"']+)["']/gi))await requireFile(ref(a[1],index));
  }
  async function walk(dir){
    for(const e of await readdir(dir,{withFileTypes:true})){
      const p=join(dir,e.name);assert.ok(!e.isSymbolicLink(),`Unexpected symlink: ${p}`);
      if(e.isDirectory())await walk(p);
      else if(e.isFile()&&extname(p)==='.css'){
        const css=await readFile(p,'utf8');
        for(const m of css.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)'"\s]+))\s*\)/gi))await requireFile(ref(m[1]??m[2]??m[3],p));
      }else if(e.isFile()&&extname(p)==='.js'){
        const js=await readFile(p,'utf8');
        // Vite/Rollup emits literal chunk imports and literal worker URLs.
        for(const m of js.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)["'](\.\.?\/[^"']+\.js|\/[^"']+\.js)["']/g))await requireFile(ref(m[1],p));
        for(const m of js.matchAll(/new URL\(\s*["'](\.\.?\/[^"']+\.(?:js|png|jpg|svg)|\/[^"']+\.(?:js|png|jpg|svg))["']\s*,\s*import\.meta\.url\)/g))await requireFile(ref(m[1],p));
      }
    }
  }
  await walk(join(root,'assets'));
  const assets=await readdir(join(root,'assets'));assert.ok(assets.some(n=>/^fish-worker-.*\.js$/.test(n)),'Missing compiled fish worker');assert.ok(assets.some(n=>/\.css$/.test(n)),'Missing compiled CSS');
  for(const path of requiredPublic)await requireFile(join(root,path));
  if(requireNoJekyll)assert.ok((await stat(join(root,'.nojekyll'))).isFile(),'Missing .nojekyll');
  const result={base,entry:entries[0],checkedFiles:checked.size,version:Number(version)};
  if(requireNoJekyll&&html.includes('id="experience"'))result.comparisons=await verifyComparisons(join(root,'compare'));
  return result;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const args=process.argv.slice(2);const dir=args.find(a=>!a.startsWith('--'))??'dist';
  const expectedBase=args.find(a=>a.startsWith('--base='))?.slice(7);
  console.log(JSON.stringify(await verifyBuild(dir,{expectedBase,requireNoJekyll:args.includes('--nojekyll')}),null,2));
}
