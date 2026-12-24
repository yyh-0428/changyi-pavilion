import test from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {mkdtemp, rm, writeFile, readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {copyComparisons,verifyComparisons} from '../scripts/compare-pages.mjs';

const archive=fileURLToPath(new URL('../docs/compare/',import.meta.url));
test('Pages keeps the five comparison editions, 36 pairs and their shared images',async()=>{
 const {pages,pairs,images}=await verifyComparisons(archive);
 assert.ok(pages>=5&&pairs>=36&&images<=pairs*2);
});
test('a comparison cannot be published with an altered or unreferenced image',async t=>{
 const dir=await mkdtemp(join(tmpdir(),'changyi-archive-'));
 t.after(()=>rm(dir,{recursive:true,force:true}));
 await copyComparisons(archive,dir);
 const index=await readFile(join(dir,'index.html'),'utf8');
 const file=join(dir,index.match(/images\/[0-9a-f]{20}\.webp/)[0]);
 const data=await readFile(file);data[data.length-1]^=1;
 await writeFile(file,data);
 await assert.rejects(verifyComparisons(dir),assert.AssertionError);
 await writeFile(join(dir,'images','unused.webp'),data);
 await assert.rejects(verifyComparisons(dir),/unused comparison/);
});
