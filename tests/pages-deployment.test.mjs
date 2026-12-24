import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {normalizeBase,baseFromEntry} from '../scripts/pages-path.mjs';
import {verifyBuild} from '../scripts/verify-build.mjs';
import {SURFACE_ASSETS} from '../src/material-assets.js';

async function fixture(t,base){
  const dir=await mkdtemp(join(tmpdir(),'pavilion-pages-'));t.after(()=>rm(dir,{recursive:true,force:true}));
  await mkdir(join(dir,'assets'));await mkdir(join(dir,'textures'));
  await writeFile(join(dir,'index.html'),`<meta name="pavilion-version" content="56"><link rel="icon" href="${base}seal.svg"><script type="module" src="${base}assets/index-test.js"></script><link rel="stylesheet" href="${base}assets/index-test.css">`);
  await writeFile(join(dir,'assets/index-test.js'),`import './chunk.js'; new Worker(new URL('./fish-worker-test.js',import.meta.url),{type:'module'});`);
  await writeFile(join(dir,'assets/chunk.js'),'export const x=1');await writeFile(join(dir,'assets/fish-worker-test.js'),'self.onmessage=()=>{}');
  await writeFile(join(dir,'assets/index-test.css'),`#scene{background-image:url(${base==='./'?'../':base}pavilion-cover.jpg)}`);
  for(const name of ['plaque-atlas.png',...Object.values(SURFACE_ASSETS),'CREDITS.txt'])await writeFile(join(dir,'textures',name),'fixture');
  for(const name of ['pavilion-cover.jpg','seal.svg'])await writeFile(join(dir,name),'fixture');
  await writeFile(join(dir,'.nojekyll'),'');return dir;
}
test('Pages base is normalized without relying on the repository name',()=>{
  for(const [from,to] of [['','/'],['/','/'],['/renamed','/renamed/'],['/a/b/','/a/b/'],['./','./']])assert.equal(normalizeBase(from),to);
  for(const from of ['https://example.com','//evil','/../','/x/./','/x?bad','/x\\y'])assert.throws(()=>normalizeBase(from));
  assert.equal(baseFromEntry('/assets/index-a.js'),'/');assert.equal(baseFromEntry('/new-name/assets/index-a.js'),'/new-name/');assert.equal(baseFromEntry('./assets/index-a.js'),'./');
});
for(const base of ['/','/renamed-pavilion/','./'])test(`static asset graph passes at ${base}`,async t=>{
  const dir=await fixture(t,base);const result=await verifyBuild(dir,{expectedBase:base,requireNoJekyll:true});assert.equal(result.base,base);assert.equal(result.checkedFiles,8+Object.keys(SURFACE_ASSETS).length);
});
test('incorrect Pages mount, missing CSS images and missing worker imports are rejected',async t=>{
  const dir=await fixture(t,'/renamed-pavilion/');
  await assert.rejects(verifyBuild(dir,{expectedBase:'/other/'}),/Compiled base differs/);
  await writeFile(join(dir,'assets/index-test.css'),'#scene{background:url(/pavilion-cover.jpg)}');
  await assert.rejects(verifyBuild(dir),/Asset outside Pages base/);
  await writeFile(join(dir,'assets/index-test.css'),'#scene{background:url(../pavilion-cover.jpg)}');
  await rm(join(dir,'pavilion-cover.jpg'));await assert.rejects(verifyBuild(dir),/ENOENT/);
  await writeFile(join(dir,'pavilion-cover.jpg'),'fixture');await writeFile(join(dir,'assets/index-test.js'),`new Worker(new URL('./missing-worker.js',import.meta.url),{type:'module'});`);
  await assert.rejects(verifyBuild(dir),/ENOENT/);
});
test('a relative build rejects an absolute asset that would silently fail on project Pages',async t=>{
  const dir=await fixture(t,'./');await writeFile(join(dir,'assets/index-test.css'),'#scene{background:url(/pavilion-cover.jpg)}');
  await assert.rejects(verifyBuild(dir),/Asset outside Pages base/);
});
