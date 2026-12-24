// The comparison archive is an independent static site. Preserve it when
// rebuilding docs/ and when publishing an Actions artifact from dist/.
import {createHash} from 'node:crypto';
import {cp, readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import assert from 'node:assert/strict';

export async function verifyComparisons(dir) {
  const entries=await readdir(dir,{withFileTypes:true});
  const pages=entries.filter(e=>e.isFile()&&/^(index|v\d+-v\d+)\.html$/.test(e.name)).map(e=>e.name);
  assert.ok(pages.includes('index.html')&&pages.length===entries.length-1,'Unexpected comparison archive layout');
  assert.ok(entries.some(e=>e.isDirectory()&&e.name==='images'));
  const images=new Set();
  let pairs=0;
  for(const page of pages){
    const html=await readFile(join(dir,page),'utf8');
    const files=Array.from(html.matchAll(/href="([^"]+)"/g),m=>m[1]);
    assert.ok(files.includes('../index.html')&&pages.every(p=>files.includes(p)),page+' navigation');
    const scenes=JSON.parse(html.match(/const scenes=([\s\S]+?);\nconst q=/)[1]);
    assert.ok(scenes.length>0);
    for(const [name,note,first,last] of scenes){
      assert.ok(name&&note&&first!==last,'Missing comparison pair in '+page);
      for(const src of [first,last]){
        assert.match(src,/^images\/[0-9a-f]{20}\.webp$/);
        images.add(src.slice(7));
      }
      pairs++;
    }
  }
  const assets=await readdir(join(dir,'images'),{withFileTypes:true});
  assert.equal(assets.length,images.size,'Missing or unused comparison image');
  for(const asset of assets){
    assert.ok(asset.isFile()&&images.has(asset.name));
    const data=await readFile(join(dir,'images',asset.name));
    assert.equal(data.toString('ascii',8,12),'WEBP');
    assert.equal(asset.name,createHash('sha256').update(data).digest('hex').slice(0,20)+'.webp');
  }
  return {pages:pages.length,pairs,images:images.size};
}

export async function copyComparisons(from,to){
  const counts=await verifyComparisons(from);
  await cp(from,to,{recursive:true});
  console.log('Comparison archive',counts);
}
