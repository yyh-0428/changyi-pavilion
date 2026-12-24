import * as THREE from 'three';

// Integer wave vectors yield a seamless metre-scaled slope field. Use
// gradients of the same scalar wave, so the two components agree at crests.
export function capillaryField(n=256,seed=159046){
  const count=n*n,x=new Float32Array(count),y=new Float32Array(count);
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const cosine=Float32Array.from({length:n},(_,i)=>Math.cos(Math.PI*2*i/n));
  for(let k=0;k<104;k++){
    const frequency=4+48*random()**2;
    const angle=.87+(random()+random()-1)*1.24;
    const a=Math.round(Math.cos(angle)*frequency),b=Math.round(Math.sin(angle)*frequency);
    const amplitude=(.26+.74*random())*Math.exp(-frequency*.018)/Math.hypot(a,b);
    const phase=Math.floor(random()*n);
    for(let v=0,at=0;v<n;v++){
      let w=phase+b*v+n*n;
      for(let u=0;u<n;u++,at++,w+=a){
        const s=amplitude*cosine[w%n];
        x[at]+=s*a;y[at]+=s*b;
      }
    }
  }
  let energy=0;
  for(let i=0;i<count;i++)energy+=x[i]*x[i]+y[i]*y[i];
  const scale=.332*Math.sqrt(count/energy),pixels=new Uint8Array(4*count);
  for(let j=0;j<count;j++){
    const dx=x[j]*scale,dy=y[j]*scale,q=127.5/Math.sqrt(1+dx*dx+dy*dy);
    pixels[4*j]=Math.round(127.5+dx*q);
    pixels[4*j+1]=Math.round(127.5+dy*q);
    pixels[4*j+2]=Math.round(127.5+q);
    pixels[4*j+3]=255;
  }
  const t=new THREE.DataTexture(pixels,n,n);
  t.name='微风·池面细波';t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.generateMipmaps=true;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;
  t.needsUpdate=true;
  return t;
}
