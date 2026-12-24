// Create an offline keepsake; no local server, network fetch or CDN required.
// Use the same scene entrypoint, simulation, asset loaders and export code.
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath,pathToFileURL } from 'node:url';
import path from 'node:path';
const root=fileURLToPath(new URL('../',import.meta.url));
const text=name=>readFile(path.join(root,name),'utf8');
async function inline(name){
  const data=await readFile(path.join(root,'public',name));
  const mime={'.jpg':'jpeg','.png':'png','.svg':'svg+xml'}[path.extname(name)];
  if(!mime)throw Error('Unknown image '+name);
  return 'data:image/'+mime+';base64,'+data.toString('base64');
}
// Embed only files explicitly used by the scene, never test shots or old bakes.
const { SURFACE_ASSETS } = await import(new URL('./src/material-assets.js', pathToFileURL(root+'/')));
const assets={};
for(const file of new Set(['plaque-atlas.png',...Object.values(SURFACE_ASSETS)])){
  assets['textures/'+file]=await inline('textures/'+file);
}
const opts={absWorkingDir:root,bundle:true,minify:true,target:'es2022',format:'iife',write:false,charset:'utf8',legalComments:'inline'};
const worker=(await build({...opts,entryPoints:['src/fish-worker.js']})).outputFiles[0].text;
const code=`
  import {DefaultLoadingManager} from 'three';
  const assets=${JSON.stringify(assets)};
  DefaultLoadingManager.setURLModifier(url=>assets[url]??url);
  import './src/gift.js';
`;
const bundle=await build({...opts,stdin:{contents:code,resolveDir:root},define:{'import.meta.env':'{ "BASE_URL": "" }'},
  plugins:[{name:'offline-assets',setup(b){
    b.onLoad({filter:/fish-worker-factory\.js$/},()=>({contents:`
      export function createFishWorker(){
        const u=URL.createObjectURL(new Blob([${JSON.stringify(worker)}],{type:'text/javascript'}));
        try{return new Worker(u);}finally{URL.revokeObjectURL(u);}
      }`}));
    b.onLoad({filter:/(style|dedication)\.css$/},()=>({contents:'',loader:'js'}));
  }}]});
let css=(await text('src/style.css')).replace('/pavilion-cover.jpg',await inline('pavilion-cover.jpg'))+'\n'+await text('src/dedication.css');
const fontNames=['letter','song','brush'];
for(const name of fontNames){
  const data=await readFile(path.join(root,'public','fonts',name+'.woff2'));
  css=css.replaceAll('/fonts/'+name+'.woff2','data:font/woff2;base64,'+data.toString('base64'));
}
const js=bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const notice=(await Promise.all(['LICENSE','NOTICE.md','public/textures/CREDITS.txt','node_modules/three/LICENSE','node_modules/lucide/LICENSE',...fontNames.map(name=>'public/fonts/'+name+'-OFL.txt')].map(text))).join('\n\n').replace(/-->/g,'-- >');
const html=(await text('index.html'))
  .replace(/^.*<meta property="og:(url|image)"[^>]*>\s*$/gm,'')
  .replace('/seal.svg',await inline('seal.svg'))
  .replace('href="./"','href="#overview"')
  .replace('</head>',()=>'<style>'+css+'</style></head>')
  .replace('<script type="module" src="/src/gift.js"></script>',()=>'<script>'+js+'</script>\n<!--\n'+notice+'\n-->');
if(html.includes('src="/src/')||html.includes('/pavilion-cover.jpg"')||html.includes('url("/fonts/'))throw Error('Unresolved offline asset');
const output=path.resolve(root,process.argv[2]??'changyi-yiting.html');
await writeFile(output,html);console.log(output,(Buffer.byteLength(html)/1048576).toFixed(2)+' MiB');
