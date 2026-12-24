import {paintSpray} from './spring-pattern.js';

export function installLetter({experience,poem,actions,setTheme,setVerse,closeMenus}){
  const el=id=>document.getElementById(id);
  const letter=el('letter'), invitation=el('tea-note'), receipt=el('open-letter');
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=400;
  const ink=canvas.getContext('2d');
  ink.scale(4,4);
  paintSpray(ink,'#674533','#a84439','#df9b8e');
  letter.querySelector('.letter-art').append(canvas);
  let source=null,followSunset=false;
  function read(event){
    if(letter.open)return;
    closeMenus();
    source=event.currentTarget;
    followSunset=false;
    if(poem.open)poem.close();
    el('letter-sunset').hidden=!actions()||!experience.classList.contains('ready');
    letter.showModal();
    letter.scrollTop=0;
  }
  receipt.addEventListener('click',read);
  invitation.addEventListener('click',read);
  el('close-letter').addEventListener('click',()=>letter.close());
  letter.addEventListener('click',event=>{
    if(event.target!==letter)return;
    const r=letter.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)letter.close();
  });
  el('letter-sunset').addEventListener('click',()=>{
    followSunset=true;
    letter.close();
    setTheme('sunset',false);setVerse(2);
    experience.dataset.poemView='false';
    const scene=actions();
    scene?.setTheme('sunset',false,false);scene?.setView('overview');
  });
  letter.addEventListener('close',()=>{
    if(followSunset){document.querySelector('#scene canvas')?.focus({preventScroll:true});return;}
    if(source===receipt&&!poem.open){poem.showModal();receipt.focus({preventScroll:true});}
    else if(!invitation.hidden)invitation.focus({preventScroll:true});
  });
}
