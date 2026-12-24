import './style.css';
import './dedication.css';
import {installWalk} from './spring-walk.js';
import {Mail} from 'lucide';
import {installLetter} from './letter.js';
import { createIcons, Play, Pause, Eye, EyeOff, Bell, Feather, SunMedium, Moon, Rotate3d, ScanEye, Plus, Minus, Download, Maximize, Minimize, Mountain, Landmark, Lamp, Flower2, Fish, Image, Box, X, RotateCw, Ship } from 'lucide';
import {VERSES, VIEW_LABELS, defaultVerse, validTheme, validView} from './view-state-v31.js';
const icons={Play,Pause,Eye,EyeOff,Bell,Feather,SunMedium,Moon,Rotate3d,ScanEye,Plus,Minus,Download,Maximize,Minimize,Mountain,Landmark,Lamp,Flower2,Fish,Image,Box,X,RotateCw,Ship};
const $=selector=>document.querySelector(selector),experience=$('#experience');
let sceneActions, pendingPoemView, toastTimer, selectedVerse=2, menuName=null, poemOpener=null, modelBusy=false,imageBusy=false;
createIcons({icons:{...icons,Mail}});
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').classList.add('visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3500);}
function setVerse(index){if(!VERSES[index])return;selectedVerse=index;const {lines}=VERSES[index];$('#scene-verse').replaceChildren(document.createTextNode(lines[0]),document.createElement('br'),document.createTextNode(lines[1]));document.querySelectorAll('[data-stanza]').forEach(button=>{const active=Number(button.dataset.stanza)===index;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});}
function setTheme(value,changeVerse=true){if(!validTheme(value))return;const changed=experience.dataset.theme!==value;experience.dataset.theme=value;document.querySelectorAll('[data-light]').forEach(button=>{const active=button.dataset.light===value;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});$('#scene-time').textContent=value==='moonlight'?'月夜 · 亥时':'夕照 · 酉时';if(changeVerse&&changed)setVerse(defaultVerse(value));}
function setViewState(name){if(!validView(name))return;experience.dataset.view=name;$('#view-name').textContent=VIEW_LABELS[name];document.querySelectorAll('button[data-view]').forEach(button=>{const active=button.dataset.view===name;if(button.getAttribute('role')==='menuitemradio')button.setAttribute('aria-checked',String(active));else button.setAttribute('aria-pressed',String(active));});}
function requestView(name){if(!validView(name)||!sceneActions)return;experience.dataset.poemView='false';sceneActions.setView(name);}
function closeMenus(restore=false){const opener=menuName&&$(`#${menuName}-open`);for(const name of ['view','download']){$(`#${name}-menu`).hidden=true;$(`#${name}-open`).setAttribute('aria-expanded','false');}menuName=null;if(restore)opener?.focus();}
function menuItems(name){return [...$(`#${name}-menu`).querySelectorAll('button:not(:disabled)')];}
function openMenu(name,last=false){closeMenus();menuName=name;const menu=$(`#${name}-menu`);menu.hidden=false;$(`#${name}-open`).setAttribute('aria-expanded','true');const items=menuItems(name),selected=menu.querySelector('[aria-checked="true"]');(last?items.at(-1):selected||items[0])?.focus();}
for(const name of ['view','download']){const opener=$(`#${name}-open`),menu=$(`#${name}-menu`);opener.addEventListener('click',()=>{if(menuName===name)closeMenus(true);else openMenu(name);});opener.addEventListener('keydown',event=>{if(['ArrowDown','ArrowUp'].includes(event.key)){event.preventDefault();openMenu(name,event.key==='ArrowUp');}});menu.addEventListener('keydown',event=>{const items=menuItems(name),i=items.indexOf(document.activeElement);let next;if(event.key==='ArrowDown')next=items[(i+1)%items.length];else if(event.key==='ArrowUp')next=items[(i+items.length-1)%items.length];else if(event.key==='Home')next=items[0];else if(event.key==='End')next=items.at(-1);else if(event.key==='Escape'){event.preventDefault();closeMenus(true);return;}else if(event.key==='Tab'){closeMenus(true);return;}else return;event.preventDefault();next?.focus();});}
document.addEventListener('click',event=>{if(menuName&&!event.target.closest('.menu-anchor'))closeMenus();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuName)closeMenus(true);});
document.querySelectorAll('button[data-view]').forEach(button=>button.addEventListener('click',()=>{requestView(button.dataset.view);closeMenus(true);}));
const poem=$('#poem-dialog');
installLetter({experience,poem,actions:()=>sceneActions,setTheme,setVerse,closeMenus});
$('.signature').addEventListener('click',event=>{
  event.preventDefault();
  if(sceneActions)requestView('overview');
});
for(const id of ['#poem-open','#poem-open-fallback'])$(id).addEventListener('click',event=>{closeMenus();if(!poem.open){poemOpener=event.currentTarget;poem.showModal();poem.querySelector('[aria-pressed="true"]')?.focus();}});
$('#poem-close').addEventListener('click',()=>poem.close());
poem.addEventListener('close',()=>{if(!$('#letter').open&&poemOpener?.isConnected&&!poemOpener.hidden)poemOpener.focus();});
poem.addEventListener('click',event=>{const r=poem.getBoundingClientRect();if(event.target===poem&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))poem.close();});
document.querySelectorAll('[data-stanza]').forEach(button=>button.addEventListener('click',()=>{const i=Number(button.dataset.stanza),entry=VERSES[i];if(!entry)return;setVerse(i);setTheme(entry.theme,false);experience.dataset.poemView='true';pendingPoemView=entry.view;if(sceneActions){sceneActions.setTheme(entry.theme,false,false);sceneActions.setView(entry.view);pendingPoemView=undefined;}poem.close();}));
document.querySelectorAll('[data-light]').forEach(button=>button.addEventListener('click',()=>{const theme=button.dataset.light;if(experience.dataset.theme===theme)return;setTheme(theme);sceneActions?.setTheme(theme,false);}));
$('#orbit-toggle').addEventListener('click',()=>sceneActions?.toggleOrbit());
$('#zoom-in').addEventListener('click',()=>sceneActions?.zoom(.84));$('#zoom-out').addEventListener('click',()=>sceneActions?.zoom(1.19));
$('#quality-select').addEventListener('change',event=>sceneActions?.setQuality(event.target.value));
$('#save-image').addEventListener('click',async()=>{closeMenus(true);if(imageBusy||!sceneActions)return;imageBusy=true;const button=$('#save-image');button.disabled=true;button.setAttribute('aria-busy','true');try{await sceneActions.saveImage();}catch(error){console.error('Image export failed',error);toast('此景暂未能保存，请再试一次');}finally{imageBusy=false;button.disabled=false;button.removeAttribute('aria-busy');}});
for(const id of ['save-model','save-compatible'])$(`#${id}`).addEventListener('click',async()=>{closeMenus(true);if(modelBusy||!sceneActions)return;modelBusy=true;const buttons=[$('#save-model'),$('#save-compatible')];buttons.forEach(b=>{b.disabled=true;b.setAttribute('aria-busy','true');});try{await sceneActions.saveModel(id==='save-compatible'?'compatible':'compact');}catch(error){console.error('Scene export failed',error);toast('场景暂未能保存，请再试一次');}finally{modelBusy=false;buttons.forEach(b=>{b.disabled=false;b.removeAttribute('aria-busy');});}});
$('#reload').addEventListener('click',()=>location.reload());
$('#fullscreen').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else if(experience.requestFullscreen)await experience.requestFullscreen();else toast('当前浏览器暂不支持全屏');}catch{toast('当前浏览器暂不支持全屏');}});
document.addEventListener('fullscreenchange',()=>{const full=Boolean(document.fullscreenElement),button=$('#fullscreen');button.innerHTML=`<i data-lucide="${full?'minimize':'maximize'}"></i>`;button.dataset.tip=full?'退出全屏':'全屏';button.setAttribute('aria-label',button.dataset.tip);createIcons({icons});});
installWalk({experience,actions:()=>sceneActions,setTheme,setVerse,closeMenus});
setVerse(2);setViewState('overview');
function showRenderError(){sceneActions=undefined;closeMenus();experience.classList.add('fallback');experience.classList.remove('ready');setViewState('overview');$('#render-error').hidden=false;$('#loading').hidden=true;$('.scene-controls').hidden=true;$('.view-shortcuts').hidden=true;$('#scene').querySelector('canvas')?.setAttribute('hidden','');}
const ui={toast,setTheme,setViewState,requestView,closeMenus,showRenderError,verse:()=>experience.dataset.view==='rockery'?(experience.dataset.theme==='moonlight'?['长衣亭里，','为你留一盏灯。']:['两峰相依，','一亭为你。']):[...VERSES[selectedVerse].lines],connectScene(actions){sceneActions=actions;actions.setTheme(experience.dataset.theme,false,false);if(pendingPoemView){actions.setView(pendingPoemView,false);pendingPoemView=undefined;}},markReady(){experience.classList.add('ready');$('#loading').setAttribute('aria-hidden','true');$('.scene-controls').inert=false;$('.view-shortcuts').inert=false;}};
// The complete dedication and poem remain available in the fallback.
const firstPaint=new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
const letterFont=Promise.all(['Pavilion Letter','Pavilion Song','Pavilion Brush'].map(name=>
  document.fonts?.load('24px "'+name+'"','依婷').catch(()=>[])));
Promise.all([firstPaint,letterFont,import('./main.js')]).then(([, ,{start}])=>start(ui)).catch(error=>{console.error('Pavilion initialization failed',error);showRenderError();});
