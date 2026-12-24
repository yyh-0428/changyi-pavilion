// Body atlas in intrinsic coordinates. u runs from peduncle to nose,
// v is signed arc around the back. Both shoulders share the same pattern.
// Each spot is a freehand oval (centre, axes, lean) in these coordinates.
import * as T from 'three';
const dorsal=[
  [[.21,-.01,.102,.139,.09],[.472,.07,.123,.155,.155],[.566,-.035,.09,.12,-.08],[.792,.011,.116,.16,-.212],[.866,.014,.059,.074,-.07]],
  [[.244,.035,.133,.17,.23],[.48,-.034,.119,.178,-.09],[.739,.055,.103,.165,.19],[.827,-.024,.086,.148,-.19]],
  [[.18,-.015,.075,.17,.02],[.378,.073,.145,.147,.046],[.61,-.015,.119,.195,-.1],[.813,-.012,.115,.11,-.06]],
  [],
  [[.857,0,.075,.122,0]],
  [],
  [],
  [[.235,.085,.099,.112,.034],[.425,-.087,.125,.136,.16],[.59,-.011,.129,.102,-.15],[.714,.103,.095,.118,.28],[.805,-.048,.098,.151,-.1]],
  [[.212,-.075,.093,.114,.18],[.284,.045,.138,.14,.18],[.453,.006,.11,.123,-.31],[.551,-.103,.079,.071,.09],[.712,-.034,.096,.114,.33],[.817,.055,.123,.119,.01]],
  [[.135,.015,.071,.179,-.018],[.337,-.045,.093,.128,.1],[.539,.013,.1,.14,-.26],[.794,-.016,.123,.159,.1]],
  [[.184,-.026,.137,.135,.19],[.433,.02,.143,.146,-.27],[.543,.045,.074,.082,.07],[.767,-.019,.134,.147,.195]],
  [],
  [],
  [[.148,.046,.068,.123,.21],[.35,-.077,.145,.13,-.2],[.596,.07,.148,.137,.13],[.78,-.026,.113,.161,-.28]],
  [[.185,-.036,.083,.159,.1],[.49,.012,.163,.172,.2],[.701,-.065,.08,.117,-.095],[.811,.017,.114,.131,-.17]],
  [[.221,-.035,.134,.23,.13],[.433,-.021,.133,.153,.15],[.598,.084,.105,.135,-.195],[.778,-.031,.131,.17,-.183]]
];
const lacquer={
  1:[[.144,-.032,.057,.059,-.03],[.383,-.076,.072,.096,-.176],[.56,.045,.061,.104,.1],[.683,-.097,.048,.083,.156]],
  2:[[.161,.084,.083,.19,-.195],[.318,-.106,.11,.174,-.13],[.477,.111,.096,.19,.19],[.616,-.12,.102,.158,.12],[.744,.087,.098,.135,.065],[.84,-.044,.039,.14,-.46]],
  6:[[.144,-.011,.091,.214,.155],[.363,-.13,.109,.205,.08],[.472,.119,.083,.157,-.46],[.684,-.08,.102,.197,-.395],[.84,.126,.095,.197,.155]],
  8:[[.202,.081,.061,.09,.05],[.349,-.121,.057,.115,-.12],[.425,.07,.062,.095,-.16],[.614,-.03,.06,.082,.13]],
  10:[[.14,-.065,.085,.169,.083],[.33,.041,.145,.16,-.166],[.518,-.1,.134,.191,.259],[.696,.076,.108,.219,.16],[.835,-.079,.067,.168,-.128]],
  12:[[.21,-.024,.123,.19,-.16],[.416,.106,.107,.192,.17],[.541,-.148,.15,.142,-.02],[.72,-.02,.12,.142,-.37],[.83,.159,.083,.117,.08]],
  15:[[.287,-.069,.059,.086,.12],[.235,.073,.053,.069,-.1],[.535,.02,.078,.082,-.16],[.628,-.091,.068,.093,.133]]
};
const names=['红白','大正三色','昭和三色','黄金','丹顶','浅黄','白写','红白','大正三色','红白','昭和三色','白金','黄写','红白','红白','大正三色'];
export const koiChoices=[43,7,13,67,1,31,19,49];
const featured=[0,2,1,3,4,5,6,11];
export function coatFor(id){
  const special=koiChoices.indexOf(id);
  return special<0?(id*7+3)%16:featured[special];
}
export const koiName=id=>names[coatFor(id)];
const mix=(a,b,k)=>a+(b-a)*k;
function mask(group,x,y){
  let r=0;
  for(let k=0;k<group.length;k++){
    const p=group[k],u=(x-p[0]-p[4]*(y-p[1]))/p[2],v=(y-p[1])/p[3];
    r=Math.max(r,Math.min(1,(1.055-u*u-v*v)*8.9));
  }
  return r;
}
const n=256;
let pixels;
export function coatPixels(){
  if(pixels)return pixels;
  const data=new Uint8Array(1024*1024*4),noise=new Float32Array(256*256);
  let seed=7343;
  for(let i=0;i<noise.length;i++){seed=(Math.imul(1664525,seed)+1013904223)>>>0;noise[i]=seed/4294967296-.5;}
  function grain(x,y){
    const a=Math.floor(x),b=Math.floor(y);
    const p=((b&255)<<8),q=(((b+1)&255)<<8),s=a&255,t=(a+1)&255;
    return mix(mix(noise[p+s],noise[p+t],x-a),mix(noise[q+s],noise[q+t],x-a),y-b);
  }
  const white=[255,245,227],red=[255,63,21],sumi=[22,23,32],gold=[255,177,35],blue=[100,137,159];
  for(let id=0;id<16;id++){
    const solid=id===3||id===12,base=solid?gold:white,black=lacquerFor(id);
    const shift=id*6.241;
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const u=(i-3.5)/248,v=(j-3.5)/248-.5,y=Math.abs(v);
      const a=u*17+shift,b=v*14+shift;
      const g=grain(a,b),fine=grain(a*6,b*6);
      const dx=g*.043+grain(a*3,b*3)*.02+fine*.018;
      const dy=grain(b,a)*.049+grain(b*4,a*4)*.02+grain(b*9,a*8)*.012;
      const x=u+(id===4?.175:1)*dx,z=v+(id===4?.175:1)*dy;
      let scarlet=mask(dorsal[id],x,z),ink=mask(black,x,z);
      const clear=Math.min(1,Math.max(0,(.96-u)*21),Math.max(0,(.41-y)*9));
      let indigo=0;
      if(id===5){
        indigo=Math.max(0,Math.min(1,(.79-x)*26,(.247-Math.abs(z))*18));
        scarlet=Math.max(0,Math.min(1,(Math.abs(z)-.218)*32,(.389-Math.abs(z))*29,(x-.09)*15));
      }
      const light=1-.11*y+.044*g+.021*fine+.019*grain(a*.32,b*.4);
      const at=(((id>>2)*256+j)*1024+(id&3)*256+i)*4;
      for(let k=0;k<3;k++){
        let channel=mix(base[k],white[k],1-clear);
        channel=mix(channel,red[k],scarlet*clear);
        channel=mix(channel,blue[k],indigo);
        channel=mix(channel,sumi[k],ink*clear);
        data[at+k]=Math.max(0,Math.min(255,Math.round(channel*light)));
      }
      data[at+3]=255;
    }
  }
  pixels=data;return pixels;
}
function lacquerFor(id){return lacquer[id]??[];}
export function coatAtlas(){
  const map=new T.DataTexture(coatPixels(),1024,1024,T.RGBAFormat);
  map.name='锦鳞·十六幅绯墨纹';map.colorSpace=T.SRGBColorSpace;
  map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
  map.anisotropy=4;map.needsUpdate=true;return map;
}
