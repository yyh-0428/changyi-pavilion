// Rebuild the tracked branch-publishing site only after all asset checks pass.
// Technical documentation lives in documentation/, never in the swap target.
import {spawnSync} from 'node:child_process';
import {cp,copyFile,lstat,mkdtemp,rename,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {verifyBuild} from './verify-build.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const site=join(root,'docs'),dist=join(root,'dist');
const args=process.argv.slice(2);
if(args.length)throw Error('Use PAGES_BASE_URL to set the optional canonical URL; the site always uses relative assets.');
const build=spawnSync(process.execPath,['scripts/build-pages.mjs','--base=./'],{cwd:root,stdio:'inherit'});
if(build.error)throw build.error;
if(build.status!==0)process.exit(build.status??1);
await verifyBuild(dist,{expectedBase:'./',requireNoJekyll:true});
const stage=await mkdtemp(join(root,'.pages-stage-'));
let backup, moved=false, committed=false;
try {
  await cp(dist,stage,{recursive:true});
  for(const name of ['LICENSE','NOTICE.md'])await copyFile(join(root,name),join(stage,name));
  let hasSite=false;
  try {const info=await lstat(site);if(!info.isDirectory()||info.isSymbolicLink())throw Error('docs must be a real directory');hasSite=true;}catch(e){if(e.code!=='ENOENT')throw e;}
  // Preserve an existing custom domain unless the new public assets specify one.
  if(hasSite){
    try {const target=join(stage,'CNAME');try{await lstat(target);}catch(e){if(e.code!=='ENOENT')throw e;const source=join(site,'CNAME'),info=await lstat(source);if(!info.isFile()||info.isSymbolicLink())throw Error('CNAME must be a real file');await copyFile(source,target);}}catch(e){if(e.code!=='ENOENT')throw e;}
  }
  await verifyBuild(stage,{expectedBase:'./',requireNoJekyll:true});
  if(hasSite){backup=await mkdtemp(join(root,'.pages-backup-'));await rename(site,join(backup,'site'));moved=true;}
  await rename(stage,site);committed=true;
  console.log('docs/ updated. Review and commit source plus docs/ together.');
} catch(e){
  if(moved&&!committed)try{await rename(join(backup,'site'),site);moved=false;}catch(restore){console.error('Restore failed; original site preserved at '+join(backup,'site'),restore);}
  throw e;
} finally {
  await rm(stage,{recursive:true,force:true});
  if(backup&&(!moved||committed))await rm(backup,{recursive:true,force:true});
}
