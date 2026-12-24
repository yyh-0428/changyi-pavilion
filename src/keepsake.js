// One bounded, higher-resolution draw only when the recipient saves a view.
// Never lower an already high-resolution viewport. Protect small phone GPUs.
export function keepsakeRatio(w,h,live){
  const desired=Math.min(2.25,Math.max(1,1024/Math.min(w,h)));
  return Math.max(live,Math.min(desired,Math.sqrt(1500000/(w*h)),2304/Math.max(w,h)));
}

// Copy the freshly rendered view before the WebGL backbuffer is released.
// For the two composed views, place the poem in the open part of the
// picture. For an arbitrary orbit leave the entire viewport untouched.
function albumPage(scene,verse,night,rock){
  const page=document.createElement('canvas'),w=scene.width,h=scene.height;
  const portrait=h>w,H=Math.min(h,w*1.15),pad=Math.round(w*.013),strip=Math.round(H*(portrait?.115:.091));
  page.width=w+2*pad;page.height=h+pad+strip;
  const g=page.getContext('2d'),paper=night?'#11232b':'#faf3e5',ink=night?'#fbead1':'#31463e';
  const face='"Pavilion Song","STKaiti","Kaiti SC",KaiTi,"Songti SC","Noto Serif CJK SC",serif';
  g.fillStyle=paper;g.fillRect(0,0,page.width,page.height);
  g.translate(pad,pad);g.drawImage(scene,0,0);
  const top=h*(portrait?.099:rock?.217:.135),x=H*(portrait?.277:.237);
  const title=H*(rock?.064:.079),body=H*.0236,bright=night||rock;
  g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
  const veil=g.createRadialGradient(x-H*.067,top+H*.146,H*.04,x-H*.067,top+H*.146,H*.294);
  veil.addColorStop(0,bright?'rgba(9,26,30,.59)':'rgba(255,243,220,.83)');
  veil.addColorStop(.52,bright?'rgba(9,26,30,.40)':'rgba(255,245,224,.55)');
  veil.addColorStop(1,bright?'rgba(9,26,30,0)':'rgba(255,245,224,0)');
  g.fillStyle=veil;g.fillRect(0,0,w,h);
  g.fillStyle=bright?'#fff1d2':'#223b34';g.textAlign='center';g.textBaseline='middle';
  function column(text,xx,y,size,gap){
    g.font=size+'px '+(size===title?'"Pavilion Brush",':'')+face;
    for(const c of text){
      if('。，'.includes(c)){
        g.beginPath();g.arc(xx,y+size*.27,size*.073,0,Math.PI*2);
        if(c==='。'){g.lineWidth=size*.044;g.strokeStyle=g.fillStyle;g.stroke();}else g.fill();continue;
      }
      g.fillText(c,xx,y+size*.46);
      y+=size*gap;
    }
  }
  const col=x-title*.5-H*.043;
  column(rock?'相依峰':'长衣亭',x,top,title,1.17);
  verse.forEach((line,i)=>column(line,col-i*body*1.85,top+H*.006,body,1.22));
  const d=H*.035,u=col-body*1.85-d*.5,v=top+H*(rock?.188:.235);
  g.fillStyle='#a03e2b';g.fillRect(u,v,d,d*1.65);
  g.lineWidth=d*.032;g.strokeStyle='#fbd4a8';g.strokeRect(u+.09*d,v+.09*d,.82*d,d*1.47);
  g.fillStyle='#ffe7bc';column('依婷',u+d/2,v+d*.18,d*.643,1.04);
  g.restore();
  const L=H*.042,Y=h+strip*.465;
  g.font=H*(portrait?.032:.023)+'px '+face;g.fillStyle=ink;g.textBaseline='middle';
  const left='予  ·  张依婷',right=(rock?'长衣亭　·　':'一亭一生　·　')+(night?'月夜':'夕照');
  g.textAlign='left';g.fillText(left,L,Y);g.textAlign='right';g.fillText(right,w-L,Y);
  g.strokeStyle=night?'#5b6966':'#c7b99f';g.lineWidth=H*.00084;
  g.beginPath();g.moveTo(L*1.68+g.measureText(left).width,Y);g.lineTo(w-L*1.68-g.measureText(right).width,Y);g.stroke();
  return page;
}
export function keepsakeCanvas(scene, verse, night=false, view='', koi=''){
  if((view==='overview'||view==='rockery')&&scene.width/scene.height>.365)
    return albumPage(scene,verse,night,view==='rockery');
  const canvas=document.createElement('canvas'),portrait=scene.height>scene.width;
  const width=portrait?800:1200,height=portrait?196:210,scale=scene.width/width;
  canvas.width=scene.width;canvas.height=scene.height+Math.round(height*scale);
  const ctx=canvas.getContext('2d');
  ctx.drawImage(scene,0,0);
  ctx.save();ctx.translate(0,scene.height);ctx.scale(scale,scale);
  const ink=night?'#e6e6d9':'#344941',muted=night?'#b6c2bd':'#61736a';
  const face='"Pavilion Song","Songti SC","STSong","Noto Serif CJK SC",serif';
  ctx.fillStyle=night?'#182a32':'#f6f0e3';ctx.fillRect(0,0,width,height+2);
  ctx.strokeStyle=night?'#7f897e':'#c9bda2';ctx.lineWidth=.85;
  ctx.beginPath();ctx.moveTo(0,1);ctx.lineTo(width,1);ctx.stroke();
  ctx.textBaseline='middle';ctx.fillStyle=ink;
  const pad=portrait?43:58,mid=height/2;
  ctx.font='41px '+face;ctx.fillText('长衣亭',pad,mid-37);
  ctx.font='24px '+face;ctx.fillText('予 · 张依婷',pad+2,mid+13);
  ctx.fillStyle=muted;ctx.font='19px '+face;ctx.fillText(koi?'锦鳞相随　·　'+koi:view==='fish'?'临池观鲤　·　荷香':'予你，一处朝暮。',pad+2,mid+53);
  ctx.fillStyle='#9d4c40';ctx.fillRect(pad+143,mid-55,33,37);
  ctx.strokeStyle='#f4e3cf';ctx.strokeRect(pad+146,mid-52,27,31);
  ctx.fillStyle='#f4e3cf';ctx.font='24px '+face;ctx.fillText('依',pad+147,mid-36);
  ctx.fillStyle=ink;ctx.font=(portrait?32:34)+'px '+face;
  verse.forEach((line,i)=>ctx.fillText(line,width-(portrait?354:406),mid-25+i*53,portrait?315:364));
  ctx.restore();return canvas;
}
