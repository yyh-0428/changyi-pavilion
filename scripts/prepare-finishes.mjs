// Optional asset rebuild from the named 1k Poly Haven maps (CC0). The shipped
// textures are final, and do not need the originals or a network at runtime.
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const sources=process.argv[2];
if(!sources)throw Error('Pass a directory of <asset>_{diff,nor_gl,rough}_1k.jpg triplets.');
const output=fileURLToPath(new URL('../public/textures/',import.meta.url));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const n=1024;
async function read(id,type){
  const img=await loadImage(join(resolve(sources),id+'_'+type+'_1k.jpg'));
  const c=createCanvas(n,n).getContext('2d');
  c.drawImage(img,0,0,n,n);
  const data=c.getImageData(0,0,n,n).data;
  const avg=[0,0,0];
  for(let i=0;i<data.length;i+=4)for(let a=0;a<3;a++)avg[a]+=data[i+a]/(n*n);
  return {data,avg};
}
async function sample(id){
  const [base,normal,rough]=await Promise.all(['diff','nor_gl','rough'].map(type=>read(id,type)));
  return {base,normal,rough};
}
const datasets={
  wood:{a:'lacquered_cherry_wood',b:'rosewood_veneer_02',mix:.44,mid:194,contrast:.86,rough:.718,relief:1.45},
  bark:{a:'sakura_bark',mid:189,contrast:.94,rough:.864,relief:.71},
  facing:{a:'rock_surface',b:'rock_boulder_dry',mix:.19,mid:205,contrast:.96,rough:.787,relief:.69},
  crag:{a:'rock_boulder_dry',b:'rock_face_03',mix:.32,mid:191,contrast:1.15,rough:.822,relief:.99},
};
for(const [name,recipe] of Object.entries(datasets)){
  const a=await sample(recipe.a),b=recipe.b?await sample(recipe.b):a;
  const w=recipe.mix||0,wood=name==='wood';
  const diffuse=createCanvas(n,n),fields=createCanvas(n,n);
  const c=diffuse.getContext('2d'),g=fields.getContext('2d');
  const col=c.createImageData(n,n),field=g.createImageData(n,n);
  const channel=(src,k,h)=>src.base.data[k+h]/src.base.avg[h]-1;
  const slope=(src,k,axis)=>(src.normal.data[k+axis]-127.5)/Math.max(80,src.normal.data[k+2]-127.5);
  const jitter=(src,k)=>(src.rough.data[k+1]-src.rough.avg[1])/255;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=4*(y*n+x);
    // Rotate the scan in UV space so the long grain runs in local +V.
    const j=wood?4*(x*n+n-1-y):i;
    const k=wood?4*(((x+351)%n)*n+(n*2-1-y-139)%n):4*(((y+285)%n)*n+(x+135)%n);
    const d0=channel(a,j,0)*(1-w)+channel(b,k,0)*w;
    const d1=channel(a,j,1)*(1-w)+channel(b,k,1)*w;
    const d2=channel(a,j,2)*(1-w)+channel(b,k,2)*w;
    const luma=d0*.23+d1*.70+d2*.07,sat=wood?.15:name==='bark'?.38:.28;
    const v=recipe.mid*(1+recipe.contrast*luma);
    col.data[i]=v+sat*130*(d0-luma);col.data[i+1]=v+sat*130*(d1-luma);col.data[i+2]=v+sat*130*(d2-luma);
    col.data[i+3]=255;
    const dx=((1-w)*slope(a,j,0)+w*slope(b,k,0))*recipe.relief;
    const dy=((1-w)*slope(a,j,1)+w*slope(b,k,1))*recipe.relief;
    const rough=clamp(recipe.rough+1.48*((1-w)*jitter(a,j)+w*jitter(b,k))-.16*luma,.592,.988);
    // Signed slopes in RG, independent roughness in B. Offset and amplify
    // polished timber's shallow grain before encoding to preserve precision.
    const gain=wood?690:155;
    field.data[i]=127.5+gain*(wood?-dy:dx);
    field.data[i+1]=127.5+gain*(wood?dx:dy);
    field.data[i+2]=(rough-.58)*590;
    field.data[i+3]=255;
  }
  c.putImageData(col,0,0);g.putImageData(field,0,0);
  function save(canvas,slot,size,q){
    execFileSync('magick',['png:-','-strip','-resize',size+'!','-sampling-factor','4:4:4','-quality',String(q),join(output,name+'-'+slot+'-52.jpg')],{input:canvas.toBuffer('image/png')});
  }
  save(diffuse,'color',wood?'768x1024':'512x512',91);
  save(fields,'detail','512x512',95);
  console.log(name,'prepared');
}
