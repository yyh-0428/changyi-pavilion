// A private walk through the garden. A brief fade between distant places
// avoids flying the camera through walls. Start dwell time after the frame.
export const springWalk=Object.freeze([
  ['garden','sunset',5900],['moonGate','sunset',5450],['gallery','sunset',6700],
  ['overview','sunset',7000,2],['koi','sunset',7100],['tea','sunset',6400],
  ['rockery','sunset',5850],['rockery','moonlight',8080],['overview','moonlight',7000,0],
  ['starlight','moonlight',9200,3],
]);
export function installWalk({experience,actions,setTheme,setVerse,closeMenus}){
  const $=s=>document.querySelector(s),button=$('#walk'),counter=$('#walk-count');
  const header=$('.masthead'),foot=$('.scene-controls'),restore=$('#restore');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer,walking=false,generation=0;
  const schedule=(callback,ms)=>{clearTimeout(timer);timer=setTimeout(callback,ms);};
  function stop(){
    generation++;clearTimeout(timer);walking=false;
    experience.classList.remove('passing','walking');
    counter.textContent='';button.setAttribute('aria-pressed','false');
    button.setAttribute('aria-label','自动游园');button.querySelector('span').textContent='游园';
  }
  function visit(i){
    if(i>=springWalk.length||!actions()||!experience.classList.contains('ready')){stop();return;}
    const token=generation,[name,light,ms,verse]=springWalk[i];
    experience.classList.add('passing');
    schedule(()=>{
      if(!walking||generation!==token)return;
      experience.dataset.poemView=String(verse!==undefined);
      setTheme(light,true);actions().setTheme(light,false,false);
      if(verse!==undefined)setVerse(verse);
      actions().setView(name,false);
      counter.textContent=String(i+1).padStart(2,'0')+' / '+springWalk.length;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(generation!==token||!walking)return;
        experience.classList.remove('passing');
        schedule(()=>visit(i+1),ms);
      }));
    },reduce?0:425);
  }
  button.addEventListener('click',()=>{
    if(walking){stop();return;}
    if(!actions())return;
    walking=true;experience.classList.add('walking');closeMenus();
    button.setAttribute('aria-pressed','true');button.setAttribute('aria-label','停止游园');
    button.querySelector('span').textContent='停驻';visit(0);
  });
  function clean(on){
    closeMenus();stop();experience.classList.toggle('quiet',on);
    restore.hidden=!on;header.inert=foot.inert=on;
    if(on)restore.focus({preventScroll:true});else $('#quiet').focus({preventScroll:true});
  }
  $('#quiet').addEventListener('click',()=>clean(true));
  restore.addEventListener('click',()=>clean(false));
  document.addEventListener('click',e=>{
    if(walking&&!e.target.closest('#walk')&&e.target.closest('button,a,select'))stop();
  },true);
  for(const event of ['pointerdown','wheel','keydown'])$('#scene').addEventListener(event,()=>{if(walking)stop();},{passive:true});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){if(!restore.hidden)clean(false);else if(walking)stop();}
    if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()==='h'&&experience.classList.contains('ready')&&
      !document.querySelector('dialog[open]')&&!e.target.closest('input,select,textarea'))clean(restore.hidden);
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&walking)stop();});
}
