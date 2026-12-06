// Relocate the V41 tested static adapter, without re-minifying or changing
// render code. This is deliberately version-specific; normal releases should
// use npm run build:pages instead. Exact-match guards prevent silent patching
// of a different bundle.
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
const root=resolve(process.argv[2]??'dist');
const assets=await readdir(join(root,'assets'));
const find=prefix=>{const names=assets.filter(n=>n.startsWith(prefix));if(names.length!==1)throw Error(`Unexpected bundle count: ${prefix}`);return names[0];};
async function patch(file,pairs){const p=join(root,file);let s=await readFile(p,'utf8');for(const [a,b] of pairs){if(s.split(a).length!==2)throw Error(`Expected exactly one match in ${file}: ${a}`);s=s.replace(a,b);}await writeFile(p,s);}
const main=find('main-v41-'),entry=find('index-v41-'),css=find('index-Cbvc-'),worker=find('fish-worker-');
await patch('index.html',[
 ['href="/changyi-pavilion/seal.svg"','href="./seal.svg"'],
 [`src="/changyi-pavilion/assets/${entry}"`,`src="./assets/${entry}"`],
 [`href="/changyi-pavilion/assets/${css}"`,`href="./assets/${css}"`],
]);
await patch('assets/'+main,[
 ['`/changyi-pavilion/${P}`','new URL("../"+P,import.meta.url).href'],
 [`new URL("/changyi-pavilion/assets/${worker}",import.meta.url)`,`new URL("./${worker}",import.meta.url)`],
 ['"/changyi-pavilion/textures/plaque-atlas.png"','new URL("../textures/plaque-atlas.png",import.meta.url).href'],
 ['s2("/changyi-pavilion/")','s2(new URL("../",import.meta.url).href)'],
]);
await patch('assets/'+entry,[['return"/changyi-pavilion/"+e','return new URL("../"+e,import.meta.url).href']]);
await patch('assets/'+css,[['url(/changyi-pavilion/pavilion-cover.jpg)','url(../pavilion-cover.jpg)']]);
await writeFile(join(root,'.nojekyll'),'');
console.log('V41 static adapter relocated to relative module/asset URLs');
