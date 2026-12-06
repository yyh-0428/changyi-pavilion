// Tileable linear foliage coverage. Explicit leaf silhouettes, folds, midribs
// and paired curved needles. Generated once; the GPU handles mip filtering.
export const FOREST_ATLAS_SIZE=256,FOREST_ATLAS_METRES=.75;
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export function makeForestAtlas(pine=false,size=FOREST_ATLAS_SIZE){
  const shade=new Float32Array(size*size).fill(.34),alpha=new Float32Array(size*size);let seed=pine?17301:85721;
  const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const scale=size/FOREST_ATLAS_METRES,wrap=x=>(x%size+size)%size;
  function organ(cx,cy,a,len,width,tone,needle){
    const c=Math.cos(a),s=Math.sin(a),l=len*scale/2,w=width*scale/2,box=Math.ceil(l+w+3),bend=(rnd()-.5)*(needle?.19:.09)*l;
    for(let y=Math.floor(cy)-box;y<=Math.floor(cy)+box;y++)for(let x=Math.floor(cx)-box;x<=Math.floor(cx)+box;x++){
      const dx=x+.5-cx,dy=y+.5-cy,u=(dx*c+dy*s)/l;if(Math.abs(u)>1.04)continue;
      const v=-dx*s+dy*c-bend*(u+1)*(u+1)*.25;
      const outline=needle?Math.pow(Math.max(0,1-u*u),.30)*(.88-.18*u):Math.pow(Math.max(0,1-u*u),.72)*(.96-.19*u);
      const coverage=clamp(.5+Math.min((1-Math.abs(u))*l,outline*w-Math.abs(v)));
      if(coverage<=0)continue;
      const at=wrap(y)*size+wrap(x),rel=Math.abs(v)/Math.max(.6,w*outline),vein=Math.exp(-Math.pow(v/(needle?.43:.78),2))*(1-Math.abs(u));
      const half=v>0?.055:-.07,colour=clamp(tone+half*(1-rel)+vein*.095+(u*.045));
      // Precomposite in linear light, retaining a sensible RGB in transparent texels.
      const old=alpha[at],next=coverage+old*(1-coverage);shade[at]=(colour*coverage+shade[at]*old*(1-coverage))/Math.max(next,1e-6);alpha[at]=next;
    }
  }
  if(pine){
    for(let i=0;i<87;i++){
      const cx=rnd()*size,cy=rnd()*size,start=rnd()*TAU;
      for(let j=0;j<8;j++){const a=start+j*2.399+(rnd()-.5)*.30,len=.12+.07*rnd(),tone=.29+.62*rnd(),d=.023*scale*rnd(),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;
        for(const side of [-1,1]){const b=a+side*(.09+.09*rnd());organ(x+Math.cos(b)*len*scale*.42,y+Math.sin(b)*len*scale*.42,b,len,.0065+.003*rnd(),tone,true);}}
    }
  }else{
    for(let i=0;i<250;i++)organ(rnd()*size,rnd()*size,rnd()*TAU,.075+.065*rnd(),.034+.025*rnd(),.30+.63*rnd(),false);
  }
  const bytes=new Uint8Array(size*size*4);let covered=0,mean=0;
  for(let i=0;i<alpha.length;i++){const v=Math.round(shade[i]*255);bytes.set([v,v,v,Math.round(alpha[i]*255)],i*4);covered+=alpha[i];mean+=shade[i]*alpha[i];}
  return {size,bytes,coverage:covered/alpha.length,mean:mean/covered};
}
