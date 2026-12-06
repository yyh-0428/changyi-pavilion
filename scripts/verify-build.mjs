import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,relative,dirname,join,extname} from 'node:path';
const root=resolve(process.argv[2]??'dist');
const html=await readFile(join(root,'index.html'),'utf8');
assert.match(html,/name="pavilion-version"\s+content="41"/);
const entry=[...html.matchAll(/<script\b[^>]*type="module"[^>]*src="([^"]+)"/g)].map(x=>x[1]);
assert.ok(entry.length===1,'Expected one module entry');
const paths=entry[0].split('/assets/');assert.equal(paths.length,2,'Build entry must be in assets/');const base=paths[0]+'/';
const required=new Set();
function local(path,from){if(path=== './'||path===base)return null; if(path.startsWith('http:')||path.startsWith('https:')||path.startsWith('data:')||path.startsWith('#'))return null;
 if(path.startsWith('.'))return resolve(dirname(from),path);if(path.startsWith(base))return join(root,path.slice(base.length));if(path.startsWith('assets/'))return join(root,path);if(path.startsWith('/'))throw Error('unexpected absolute asset '+path);return null;}
async function requireFile(p){if(!p)return;assert.ok(!relative(root,p).startsWith('..'),'path escapes dist');assert.ok((await stat(p)).isFile(),p);required.add(relative(root,p));}
for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g))await requireFile(local(m[1],join(root,'index.html')));
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())await walk(p);else if(e.isFile()&&extname(p)==='.js'){
 const js=await readFile(p,'utf8');for(const m of js.matchAll(/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)["'](\.\.?\/[^"']+\.js)["']/g))await requireFile(local(m[1],p));
 }}}
await walk(join(root,'assets'));
const assetNames=await readdir(join(root,'assets'));assert.ok(assetNames.some(name=>/^fish-worker-.*\.js$/.test(name)),'Missing fish worker');assert.ok(assetNames.some(name=>/\.css$/.test(name)),'Missing compiled CSS');
for(const name of ['plaque-atlas.png','timber-albedo-v6.png','peach-bark-albedo-v6.png','blue-clay-albedo-v6.png','water-normal-1.jpg','water-normal-2.jpg'])await requireFile(join(root,'textures',name));
await requireFile(join(root,'pavilion-cover.jpg'));await requireFile(join(root,'seal.svg'));
console.log(JSON.stringify({base,entry:entry[0],checkedFiles:required.size,version:41},null,2));
