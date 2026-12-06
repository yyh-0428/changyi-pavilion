// Dependency-free preview for a compiled static artifact. Does not serve source,
// repository files, credentials or arbitrary directory contents.
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {createReadStream} from 'node:fs';
import {stat,realpath} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.wasm':'application/wasm','.woff2':'font/woff2'};
const args=process.argv.slice(2),directory=args.find(a=>!a.startsWith('--'))??fileURLToPath(new URL('../dist/',import.meta.url));
const root=await realpath(directory);await stat(resolve(root,'index.html'));
const port=Number(process.env.PORT||4173),base='/changyi-pavilion/';
if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid PORT');
const server=createServer(async(req,res)=>{
 try{
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
  const url=new URL(req.url,'http://localhost'),path=decodeURIComponent(url.pathname);
  if(path==='/'||path===base.slice(0,-1)){res.writeHead(302,{Location:base});res.end();return;}
  if(!path.startsWith(base)||path.includes('\\')||path.includes('\0')){res.writeHead(404);res.end();return;}
  const rel=path.slice(base.length)||'index.html';if(rel.split('/').some(s=>s==='..'||s.startsWith('.'))){res.writeHead(404);res.end();return;}
  const file=await realpath(resolve(root,rel));if(!file.startsWith(root+sep)){res.writeHead(404);res.end();return;}
  const info=await stat(file);if(!info.isFile()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':types[extname(file)]??'application/octet-stream','Content-Length':info.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
 }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
server.on('error',error=>{console.error(error.message);process.exitCode=1;});server.listen(port,'127.0.0.1',()=>{const url=`http://127.0.0.1:${port}${base}`;console.log(`长衣亭静态预览：${url}\n按 Ctrl+C 停止。`);if(args.includes('--open')&&process.platform==='darwin'){const child=spawn('/usr/bin/open',[url],{stdio:'ignore'});child.on('error',()=>{});}});
