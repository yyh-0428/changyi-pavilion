// Hand-placed flowering shoots in a normalized 100 × 100 area. Used for
// the paper transmittance of the four lamps and the brush on the tea note.
import * as T from 'three';
import {lanternTransmission} from './craft-detail-v19.js';
const tau=Math.PI*2;
export function paintSpray(ctx,ink='#664029',dark='#a64434',blush='#dc8d74'){
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  const stroke=(a,b,d,end,width)=>{
    ctx.strokeStyle=ink;ctx.beginPath();ctx.moveTo(...a);
    ctx.bezierCurveTo(...b,...d,...end);ctx.lineWidth=width;ctx.stroke();
  };
  stroke([2,85],[24,79],[25,63],[38,59],3.15);
  stroke([37,59],[46,54],[46,46],[58,37],2.04);
  stroke([56,39],[63,34],[74,31],[86,19],1.18);
  stroke([25,69],[33,54],[26,43],[38,29],1.28);
  stroke([29,47],[26,46],[22,41],[20,31],.79);
  stroke([43,55],[58,53],[64,62],[78,45],1.38);
  stroke([63,55],[71,52],[79,58],[92,47],.78);
  stroke([52,43],[65,32],[54,27],[63,14],.91);
  function blossom(x,y,w,r,full=true){
    ctx.save();ctx.translate(x,y);ctx.rotate(r);
    if(!full){ctx.fillStyle=dark;ctx.beginPath();ctx.ellipse(0,-w*.34,w*.52,w,0,0,tau);ctx.fill();ctx.restore();return;}
    for(let i=0;i<5;i++){
      ctx.rotate(tau/5);
      ctx.fillStyle=i%3?blush:dark;
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.bezierCurveTo(-w*.92,-w*.42,-w*.38,-w*1.32,0,-w*.96);
      ctx.bezierCurveTo(w*.42,-w*1.13,w*.83,-w*.44,0,0);ctx.fill();
    }
    ctx.fillStyle=ink;
    ctx.beginPath();ctx.arc(0,0,.22*w,0,tau);ctx.fill();
    ctx.strokeStyle=ink;ctx.lineWidth=w*.063;
    for(let j=0;j<7;j++){
      ctx.rotate(tau/7);ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(.15*w,-.46*w);ctx.stroke();
      ctx.beginPath();ctx.arc(.15*w,-.46*w,.067*w,0,tau);ctx.fill();
    }
    ctx.restore();
  }
  for(const p of [[18,73,7.8,1],[29,51,8.1,.1],[37,29,6.2,.2],[20,31,3.3,-.38,0],[38,62,5,.4],
    [47,49,10.3,.9],[66,54,6.5,.77],[78,44,5.7,.5],[92,47,3.4,.92,0],[59,24,5.3,.22],
    [63,14,3.1,.61,0],[66,32,8.4,.27],[86,19,4.6,.9,0],[76,24,5.6,.5]])blossom(...p);
  ctx.restore();
}

export function blossomLamp(source){
  const c=document.createElement('canvas'),w=256,h=128;c.width=w;c.height=h;
  const ctx=c.getContext('2d'),im=ctx.createImageData(w,h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const u=i/(w-1),v=1-j/(h-1);
    const k=lanternTransmission(u,v);
    const g=(1.055*Math.pow(k,1/2.4)-.055)*255;
    im.data.set([g,g*.975,g*.875,255],(j*w+i)*4);
  }
  ctx.putImageData(im,0,0);
  // The flat painting crosses the folded paper. Keep both UV edges identical.
  for(const y of [12,16,111,115]){
    ctx.fillStyle=y===16||y===111?'#89522c':'#a67136';ctx.fillRect(0,y,w,1.8);
  }
  for(let i=0;i<2;i++){
    ctx.save();ctx.translate(4+i*128,16);ctx.scale(1.23,.974);
    paintSpray(ctx,'#422518','#7f2e21','#b55038');ctx.restore();
  }
  const map=new T.CanvasTexture(c);map.name='长衣亭·桃枝透光绢纸';map.wrapS=T.RepeatWrapping;
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const mat=source.clone();mat.name='悬灯·折枝桃花';mat.emissiveMap=map;
  mat.emissive.set('#ffc688');mat.color.set('#eacab0');
  return mat;
}
