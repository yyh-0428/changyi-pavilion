// Check the embedded bytes from the produced GLB independently of the loader.
import assert from 'node:assert/strict';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { createHash } from 'node:crypto';

export async function inspectEmbeddedImages(file,doc){
  const binary=28+file.readUInt32LE(12),reports=[];
  assert.ok(doc.images?.length,'No embedded images');
  for(const [i,image] of doc.images.entries()){
    const view=doc.bufferViews[image.bufferView];
    assert.ok(view && view.buffer===0 && !image.uri,'Expected an embedded image');
    const start=binary+(view.byteOffset??0),end=start+view.byteLength;
    assert.ok(start>=binary && end<=file.length && end>start);
    const bytes=file.subarray(start,end), decoded=await loadImage(bytes);
    const {width,height}=decoded;
    assert.ok(width>0 && height>0, 'Empty texture');
    const ctx=createCanvas(64,64).getContext('2d');ctx.drawImage(decoded,0,0,64,64);
    const pixels=ctx.getImageData(0,0,64,64).data;
    let visible=0,lo=255,hi=0;
    for(let p=0;p<pixels.length;p+=4){
      if(!pixels[p+3])continue;
      visible++;lo=Math.min(lo,pixels[p],pixels[p+1],pixels[p+2]);hi=Math.max(hi,pixels[p],pixels[p+1],pixels[p+2]);
    }
    assert.ok(visible>0,'Transparent texture '+i);
    reports.push({i,name:image.name??'',width,height,visible,lo,hi,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')});
  }
  return reports;
}
