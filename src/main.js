import {adaptiveMobile,thinLeaves} from './light-work.js';
import {gardenCells} from './garden-lod.js';
import {addSpringAir} from './spring-air.js';
import {installGardenLight} from './garden-light.js';
import {installPondRange,refractionDetail} from './pond-visibility.js';
import {createTwigLOD} from './twig-lod.js';
import { installPassCulling } from './pass-culling.js';
import { createLocalReflection } from './local-reflection.js';
import { installRoofShading } from './roof-light.js';
import * as THREE from 'three';
import {installContactLight} from './contact-light.js';
import {shadowMovement} from './shadow-fit-v25.js';
import {lanternAir} from './lantern-air.js';
import {mirrorDetail} from './water-work.js';
import {createRoofLOD} from './projection-detail.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createAtmosphere } from './atmosphere.js';
import { WATER_LEVEL } from './water-optics.js';
import { createBedGrid } from './pond-bed.js';
import { buildPavilion } from './model.js';
import { loadSurfaceImages, optionalAsset } from './material-assets.js';
import { createLake, createLakebed } from './lake.js';
import { createDistantMountains, createMoonSnapshot } from './scene-context.js';
import { sceneLamp, applyLighting, lightingPreset, configureShadowResolution } from './lighting.js';
import {koiFrame,followYaw} from './koi-camera.js';
import {koiChoices,koiName} from './koi-coats.js';
import { createFishSchool } from './fish-school.js';
import { enableMainSceneLayers,partitionWaterPasses,renderFrame,RENDER_LAYERS } from './render-pipeline.js';
import { QUALITY, pixelRatio, createQualityGovernor, createFrameScheduler } from './render-quality.js';
import { createGrassLOD } from './grass-lod.js';
import {createPlantLOD} from './plant-lod-v33.js';
import { installArchitecturalShading } from './architectural-lighting.js';
import { boatShadowPoints } from './boat-geometry-v30.js';
import {cameraFlight,sampleFlight,validTheme,validView} from './view-state-v31.js';
import {viewDestination,viewLimits,viewOffset} from './view-destinations-v31.js';
import {NOTE} from './tea-craft.js';
import {createLightFinish} from './finish-light.js';

const $ = selector => document.querySelector(selector);
const experience = $('#experience');
const mobileQuery = matchMedia('(max-width: 760px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
export async function start(ui) {
  const { toast } = ui;
  let disposed = false, loop=null;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#cbd9d2');
  const initialLight=lightingPreset('sunset');
  scene.fog = new THREE.Fog(initialLight.fog,initialLight.fogNear,initialLight.fogFar);
  // The image action renders immediately before toBlob, so no retained backbuffer is needed.
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
  let qualityMode='auto';try{const saved=localStorage.getItem('pavilion-quality-v15');if(saved==='auto'||Object.hasOwn(QUALITY,saved))qualityMode=saved;}catch{}
  const phoneBudget=adaptiveMobile();
  const governor=createQualityGovernor(qualityMode==='auto'?(mobileQuery.matches?'low':'balanced'):qualityMode);
  let qualityName=governor.level,profile=QUALITY[qualityName];
  let bufferWidth=0,bufferHeight=0,bufferRatio=0;
  function resizeRenderer(){
    const w=innerWidth,h=innerHeight,ratio=pixelRatio(w,h,devicePixelRatio,profile)*phoneBudget.scale;
    if(w===bufferWidth&&h===bufferHeight&&ratio===bufferRatio)return false;
    renderer.setDrawingBufferSize(w,h,ratio);
    bufferWidth=w;bufferHeight=h;bufferRatio=ratio;return true;
  }
  resizeRenderer();
  renderer.shadowMap.enabled = true;
  // Interpolate comparisons at texel boundaries to avoid stair steps on
  // nearby rails and the tea tray. Same atlas, 16 reads instead of 17.
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // Water has two nested scene renders. Count the complete frame, including shadows.
  renderer.info.autoReset = false;
  $('#scene').appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', '长衣亭三维模型');
  renderer.domElement.setAttribute('tabindex', '0');
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault(); disposed = true; loop?.stop(); ui.showRenderError();
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => location.reload());

  const camera = new THREE.PerspectiveCamera(39, innerWidth / innerHeight, .1, 800);
  const letterButton=$('#tea-note'),notePosition=new THREE.Vector3();
  function projectLetter(){
    if(currentView!=='tea'||transition||!atPreset){letterButton.hidden=true;return;}
    notePosition.set(NOTE.x,NOTE.y+.003,NOTE.z).project(camera);
    const left=(1+notePosition.x)*innerWidth*.5,top=(1-notePosition.y)*innerHeight*.5;
    const width=Math.min(innerWidth*.32,innerHeight*.29);
    if(top<78||top>innerHeight-72||left<32||left>innerWidth-32){letterButton.hidden=true;return;}
    const position=left.toFixed(1)+'px';
    if(!letterButton.hidden&&letterButton.style.left===position&&letterButton.dataset.vp===innerWidth+'x'+innerHeight)return;
    letterButton.dataset.vp=innerWidth+'x'+innerHeight;
    letterButton.style.left=position;
    letterButton.style.top=top.toFixed(1)+'px';
    letterButton.style.width=width+'px';
    letterButton.style.height=Math.max(44,width*.43)+'px';
    letterButton.hidden=false;
  }
  enableMainSceneLayers(camera);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = .055;
  controls.minDistance = 3; controls.maxDistance = 70;
  controls.minPolarAngle = .22; controls.maxPolarAngle = Math.PI / 2 - .05;
  controls.enablePan = false; controls.rotateSpeed = .55; controls.zoomSpeed = .7;
  controls.autoRotateSpeed = .35;
  let currentView='overview',transition=null,theme='sunset',appliedTheme=null,elapsed=0,frames=0,atPreset=true;
  let dirty=true,idleSkips=0;
  controls.addEventListener('change',()=>{dirty=true;});
  let lastMobile=mobileQuery.matches;
  let focusIndex=0,heading=null,school=null;
  function destination(name,dt=0){
    const pose=name==='koi'&&school?.follow(koiChoices[focusIndex]);
    if(pose){
      heading=heading===null?pose.yaw:followYaw(heading,pose.yaw,dt);
      const frame=koiFrame({...pose,yaw:heading},innerWidth/innerHeight);
      return {position:new THREE.Vector3(...frame.position),target:new THREE.Vector3(...frame.target)};
    }
    const view=viewDestination(name,theme,innerWidth/innerHeight,mobileQuery.matches);
    return {position:new THREE.Vector3(...view.position),target:new THREE.Vector3(...view.target)};
  }
  function projection(){
    const w=innerWidth,h=innerHeight,offset=viewOffset(currentView,w,h,mobileQuery.matches,theme);
    camera.aspect=w/h;if(offset)camera.setViewOffset(...offset);else camera.clearViewOffset();camera.updateProjectionMatrix();
  }
  function setOrbit(active){
    controls.autoRotate=active;
    const button=$('#orbit-toggle');button.setAttribute('aria-pressed',String(active));button.dataset.tip=active?'暂停环绕':'自动环绕';button.setAttribute('aria-label',button.dataset.tip);
    if(active){atPreset=false;experience.dataset.free='true';}
  }
  function clearControlMomentum(){
    // OrbitControls stores a residual spherical delta. Drain it without
    // changing the current visible pose, before starting another flight.
    const position=camera.position.clone(),target=controls.target.clone(),damping=controls.enableDamping,orbit=controls.autoRotate;
    controls.enableDamping=false;controls.autoRotate=false;controls.update(0);
    camera.position.copy(position);controls.target.copy(target);camera.lookAt(target);
    controls.enableDamping=damping;controls.autoRotate=orbit;
  }
  function setView(name, animate = true) {
    if(!validView(name))return;
    dirty=true;
    setOrbit(false);clearControlMomentum();atPreset=true;experience.dataset.free='false';
    currentView=name;ui.setViewState(name);heading=null;
    if(name==='koi')$('#koi-name').textContent=koiName(koiChoices[focusIndex]);
    const dest=destination(name);
    Object.assign(controls,viewLimits(name,dest.target.toArray()));
    projection();
    if(animate&&!reducedMotion)transition={start:performance.now(),flight:cameraFlight(camera.position.toArray(),controls.target.toArray(),dest.position.toArray(),dest.target.toArray())};
    else{transition=null;camera.position.copy(dest.position);controls.target.copy(dest.target);camera.lookAt(controls.target);}
  }
  const requestedView=location.hash.slice(1);
  setView(validView(requestedView)?requestedView:'overview',false);

  const hemisphere = new THREE.HemisphereLight(); scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(); sun.name = '主光';
  sun.castShadow = true;
  sun.shadow.mapSize.set(profile.shadow,profile.shadow);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 16, bottom: -12, near: 1, far: 55 });
  sun.shadow.normalBias = .008; sun.shadow.bias = -.000035; sun.shadow.radius = 1.8;
  enableMainSceneLayers(sun.shadow.camera);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(); fill.name = '补光'; scene.add(fill);
  applyLighting(theme, { sun, fill, hemisphere, scene, renderer });

  const atmosphere=createAtmosphere(renderer,scene,{mobile:mobileQuery.matches});

  // Reuse the original model's lettering so every phone gets the same calligraphy.
  const [plaqueMap, surfaceImages] = await Promise.all([
    optionalAsset(() => new THREE.TextureLoader().loadAsync(`${import.meta.env.BASE_URL}textures/plaque-atlas.png`), () => undefined),
    loadSurfaceImages(import.meta.env.BASE_URL),
  ]);
  if (plaqueMap) {
    plaqueMap.flipY = false; plaqueMap.colorSpace = THREE.SRGBColorSpace;
    plaqueMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  }
  const pondGrid=createBedGrid();
  const model = buildPavilion({ plaqueMap, surfaceImages,pondGrid }); scene.add(model.root,model.boatRoot,model.outerRoot);
  const refinedMaterials=installArchitecturalShading(model.root);
  const contactLight=installContactLight(model);
  installRoofShading(model.root);
  const gardenLight=installGardenLight(model);
  const reflection=createLocalReflection(renderer,model.root,atmosphere,mobileQuery.matches);
  const lampLights = model.lightPositions.map(position => {
    const light = sceneLamp(position,model.islandLight);
    scene.add(light);return light;
  });

  const air=addSpringAir(scene,model);
  const glow=lanternAir(model.lightPositions);scene.add(glow.mesh);
  const shadowPose=shadowMovement(sun,model.boatRoot.children[0],model.lightPositions);
  const finish=createLightFinish(renderer,camera,mobileQuery.matches,sun,controls);
  const lake = await createLake({ renderer, mobile: mobileQuery.matches, reducedMotion, sun });
  const lakebed = createLakebed({detail:true,surfaces:model.pondSurfaces,refractionOnly:true,grid:pondGrid}), terrain = model.terrain;
  const mountains=createDistantMountains(theme);
  // Shore and mountain children already carry their own water-pass layers.
  scene.add(lake.water, lakebed, terrain, mountains.mesh);
  const fish=createFishSchool({mobile:mobileQuery.matches,onReady(){dirty=true;lake.invalidate();}});scene.add(fish.root);
  school=fish;
  if(currentView==='koi')setView('koi',false);
  $('#koi-next').addEventListener('click',()=>{
    focusIndex=(focusIndex+1)%koiChoices.length;
    setView('koi',false);
  });
  $('#koi-return').addEventListener('click',()=>setView('koi',false));
  lake.setSubmergedObjects([fish.root]);
  lake.setFishSurfaceSource(camera=>fish.renderPose(camera,{cull:true}));
  // The muddy shelf sits below the lowest wave. Like the main bed it
  // only needs shading in refraction. Export restores ordinary layers.
  model.root.traverse(o=>{if(o.isMesh&&o.material.name==='浅滩·砂泥与砾石')o.layers.set(RENDER_LAYERS.pondFloor);});
  const lightPrograms=thinLeaves([model.root,model.outerRoot,terrain]);
  const gardenLOD=gardenCells(terrain,model.outerRoot);
  const renderPartition=partitionWaterPasses([model.root,model.boatRoot,model.outerRoot,lakebed,terrain]);
  lake.setRefractionDetail(refractionDetail(renderPartition.records));
  installPondRange(lake.water);
  installPondRange(lakebed);
  const twigLOD=createTwigLOD(model.root);
  const roofLOD=createRoofLOD(model.root),grassLOD=createGrassLOD(model.root,model.outerRoot),plantLOD=createPlantLOD(model.root);
  const culling=installPassCulling(scene,[mountains.mesh,model.root,model.boatRoot,model.outerRoot,terrain,lakebed]);
  const drawScene=()=>{
    try{finish.draw(()=>renderFrame(renderer,scene,camera),atPreset&&!transition?currentView:null);}finally{culling.restore();}
  };
  const filteredMirror=mirrorDetail([...gardenLOD.mirrorEntries,...roofLOD.mirrorEntries,...plantLOD.mirrorEntries,...twigLOD.mirrorEntries],grassLOD.mirrorEntries,mountains.twigs);
  lake.setMirrorDetail(filteredMirror);
  let shadowAt=-Infinity,shadowPasses=0,frameMs=0,lastTick=0,displayMs=0,lastPerfPrint=0,resizePending=false;
  const debug=new URLSearchParams(location.search).get('debug')==='1'?document.createElement('pre'):null;
  if(debug){debug.id='perf-debug';debug.setAttribute('aria-label','渲染诊断');experience.appendChild(debug);}
  function applyQuality(name){
    phoneBudget.reset();
    dirty=true;qualityName=name;profile=QUALITY[name];
    resizeRenderer();lastTick=0;
    configureShadowResolution(sun,profile.shadow,renderer.capabilities.maxTextureSize);
    renderer.shadowMap.needsUpdate=true;shadowAt=-Infinity;
    finish.setQuality?.(qualityName);lake.setQuality(profile);
    if(name==='high'&&appliedTheme)atmosphere.setTheme(theme,true);
    $('#quality-select').title=`当前画质：${profile.label}；可手动选择`;
  }
  $('#quality-select').value=qualityMode;
  function setQuality(value){
    if(value!=='auto'&&!Object.hasOwn(QUALITY,value))return;
    if(qualityMode===value)return;
    phoneBudget.reset();qualityMode=value;try{localStorage.setItem('pavilion-quality-v15',qualityMode);}catch{}
    const next=qualityMode==='auto'?(mobileQuery.matches?'low':'balanced'):qualityMode;
    governor.reset(next);applyQuality(next);
    toast(`画质：${qualityMode==='auto'?'自动 · ':''}${profile.label}`);
  }
  applyQuality(qualityName);

  const moon=createMoonSnapshot();moon.visible=false;scene.add(moon);
  const starPositions = [];
  for (let i = 0; i < 1150; i++) {
    const azimuth = i * 2.399963, elevation = .1 + ((i * 83) % 997) / 997 * 1.45;
    const radius = 650;
    starPositions.push(Math.cos(azimuth) * Math.cos(elevation) * radius, Math.sin(elevation) * radius, Math.sin(azimuth) * Math.cos(elevation) * radius);
  }
  const starGeometry = new THREE.BufferGeometry(); starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: '#e1eada', size: .75, sizeAttenuation: true, transparent: true, opacity: .65, fog: false, depthWrite: false }));
  stars.visible = false; scene.add(stars);

  function setTheme(value, changeVerse = true, reframe=true) {
    if(!validTheme(value))return;
    const changed=theme!==value;
    theme = value; const night = value === 'moonlight';
    ui.setTheme(value, changeVerse);
    if(appliedTheme===value)return;
    dirty=true;const skyReady=atmosphere.setTheme(value,qualityName==='high');
    mountains.setTheme(value);
    if(changed&&reframe&&atPreset&&['overview','rockery'].includes(currentView))setView(currentView);
    else if(changed&&currentView==='overview')projection();
    // Avoid a duplicate celestial disk when the HDR sky is ready. If the
    // environment bake failed, retain a real 3D fallback moon and stars.
    moon.visible=stars.visible=night&&!skyReady;
    applyLighting(value, { sun, fill, hemisphere, lamps: lampLights, silkLamp:model.silkLamp, lanternMaterial: model.lanternMaterial, scene, renderer, extraShadowPoints:boatShadowPoints(lightingPreset(value).keyPosition) });
    // The first lamps come on while the setting sun still lights the eaves.
    model.outerRoot.getObjectByName('疏影廊·纱灯').material.emissiveIntensity=night?3.45:1.72;
    gardenLight.setTheme(value);reflection.setTheme(value);finish.setTheme(value);
    glow.setTheme(value);
    renderer.shadowMap.needsUpdate=true;shadowAt=-Infinity;
    configureShadowResolution(sun,profile.shadow,renderer.capabilities.maxTextureSize);
    lake.setTheme(night);
    fish.setTheme(night);
    // A one-time shader/environment bake is not evidence of sustained GPU pressure.
    lastTick=0;displayMs=0;governor.reset(qualityName);appliedTheme=value;
  }
  setTheme(experience.dataset.theme, false, false);

  function toggleOrbit(){setOrbit(!controls.autoRotate);}
  controls.addEventListener('start',()=>{transition=null;atPreset=false;experience.dataset.free='true';setOrbit(false);});
  function zoom(factor){
    transition=null;atPreset=false;experience.dataset.free='true';setOrbit(false);clearControlMomentum();
    const offset=camera.position.clone().sub(controls.target);offset.setLength(THREE.MathUtils.clamp(offset.length()*factor,controls.minDistance,controls.maxDistance));
    camera.position.copy(controls.target).add(offset);controls.update(0);
    camera.position.y=Math.max(WATER_LEVEL+.22,camera.position.y);camera.lookAt(controls.target);
  }
  renderer.domElement.addEventListener('keydown',event=>{
    if(event.key==='+'||event.key==='='){zoom(.9);event.preventDefault();}
    if(event.key==='-'){zoom(1.1);event.preventDefault();}
    if(event.key.toLowerCase()==='r'){ui.requestView('overview');event.preventDefault();}
  });

  function download(blob, filename) {
    const url = URL.createObjectURL(blob); const link = document.createElement('a');
    link.href = url; link.download = filename; link.click(); setTimeout(() => URL.revokeObjectURL(url), 15000);
  }
  async function saveImage(){
    const {keepsakeCanvas,keepsakeRatio}=await import('./keepsake.js');
    if(disposed)throw new Error('Renderer is unavailable');
    applyPendingResize();
    const savedTheme=theme,scale=keepsakeRatio(bufferWidth,bufferHeight,bufferRatio);
    let canvas;
    try{
      if(scale>bufferRatio){
        renderer.setDrawingBufferSize(bufferWidth,bufferHeight,scale);
        lake.resize(bufferWidth,bufferHeight,mobileQuery.matches,scale);
      }
      lake.invalidate();renderer.shadowMap.needsUpdate=true;renderer.info.reset();
      drawScene();
      canvas=keepsakeCanvas(renderer.domElement,ui.verse(),savedTheme==='moonlight',atPreset&&!transition?currentView:'',
        atPreset&&!transition&&currentView==='koi'?koiName(koiChoices[focusIndex]):'');
    }finally{
      if(scale>bufferRatio){
        renderer.setDrawingBufferSize(bufferWidth,bufferHeight,bufferRatio);
        lake.resize(bufferWidth,bufferHeight,mobileQuery.matches,bufferRatio);
      }
      dirty=true;lastTick=0;clock.getDelta();
    }
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob)throw new Error('PNG encoding failed');
    download(blob,`长衣亭-予张依婷-${savedTheme==='sunset'?'夕照':'月夜'}.png`);toast('此景与诗，已一同留存');
  }
  async function saveModel(profile){
    toast(profile==='compatible'?'正在导出兼容场景，文件较大，请稍候':'正在收好此刻的亭与庭园');
    const {captureScene,exportScene}=await import('./export-scene.js');
    if(disposed)throw new Error('Renderer is unavailable');
    const savedTheme=theme;
    const exportMoon=moon.clone(),exportStars=stars.clone();exportMoon.visible=exportStars.visible=savedTheme==='moonlight';
    const snapshot=gardenLOD.fullDetail(()=>grassLOD.fullDetail(()=>captureScene(model.root,{
      time:reducedMotion?0:elapsed,waterTime:lake.stats().time,theme:savedTheme,camera,
      fishState:fish.snapshot(),objects: [terrain, mountains.mesh,lakebed,sun,fill,...lampLights,exportMoon,exportStars],
      modelObjects:[model.boatRoot,model.outerRoot],normalMap:lake.water.material.uniforms.normalMap0.value,exposure:renderer.toneMappingExposure,
    })));
    const result=await exportScene(snapshot,{profile,yieldControl:()=>new Promise(resolve=>setTimeout(resolve,0))});
    download(new Blob([result],{type:'model/gltf-binary'}),`长衣亭-${savedTheme==='sunset'?'夕照':'月夜'}-${profile==='compatible'?'兼容场景':'轻量场景'}.glb`);
    toast('此刻场景已保存；水面为静态近似');
  }

  // Coalesce browser resize storms; allocate each final buffer size once per frame.
  addEventListener('resize',()=>{resizePending=true;});
  function applyPendingResize(){
    if(!resizePending)return;
    dirty=true;resizePending=false;
    if(lastMobile!==mobileQuery.matches){
      phoneBudget.reset();
      if(qualityMode==='auto')applyQuality(mobileQuery.matches?'low':'balanced');
    }
    resizeRenderer();projection();lake.resize(innerWidth,innerHeight,mobileQuery.matches,bufferRatio);
    const breakpointChanged=lastMobile!==mobileQuery.matches;lastMobile=mobileQuery.matches;
    // Do not reset a manually composed camera when the browser is resized.
    if(atPreset&&(['boat','tea','overview','fish','rockery','garden','gallery','bell','koi','clouds','waterline','meadow','pineCove','moonPath','fern','pineGrove'].includes(currentView)||breakpointChanged))setView(currentView,Boolean(transition));
    lastTick=0;displayMs=0;governor.reset(qualityName);
  }
  // Resolve shader variants while the existing loading screen is still present.
  // Runtime cadence and resolution are selected independently after warmup.
  scene.updateMatrixWorld(true);
  const warmupStart=performance.now();
  if(typeof renderer.compileAsync==='function') {
    await finish.prepare(()=>renderer.compileAsync(scene,camera));
    await lake.prepare(renderer,scene);
  }
  const shaderWarmupMs=performance.now()-warmupStart;
  const clock = new THREE.Clock();
  renderer.shadowMap.needsUpdate=true;

  function animate() {
    if (disposed||document.hidden) return;
    applyPendingResize();
    const raw=clock.getDelta(),dt=Math.min(raw,.05),now=performance.now();
    // In reduced motion an unchanged static scene needs no GPU submission.
    // Poll a delayed worker only until its first valid snapshot arrives.
    if(reducedMotion && frames>=3 && !dirty && !transition && !controls.autoRotate){
      controls.update(dt);
      if(!dirty){if(!fish.ready()||fish.waiting())fish.update(0,camera,{deferRender:true});lastTick=0;idleSkips++;return;}
    }
    if(lastTick&&frames>10){
      frameMs=now-lastTick;displayMs=displayMs?displayMs*.92+frameMs*.08:frameMs;
      if(qualityMode==='auto'){
        const next=governor.sample(frameMs);
        if(next&&(!mobileQuery.matches||phoneBudget.scale===1))applyQuality(next);
        else if(next)governor.reset(qualityName);
      }
    }
    if(qualityMode==='auto'&&mobileQuery.matches&&qualityName==='low'&&frames>14&&phoneBudget.sample(frameMs,controls.autoRotate||!!transition||dirty)){
      resizeRenderer();lake.resize(innerWidth,innerHeight,true,bufferRatio);
    }
    lastTick=now;
    elapsed += dt;
    fish.update(reducedMotion?0:dt,camera,{deferRender:true});
    if(currentView==='koi'&&atPreset){
      const frame=destination('koi',dt);
      if(transition){
        const old=transition.flight;
        transition.flight=cameraFlight(old.from,old.fromTarget,frame.position.toArray(),frame.target.toArray());
      }else{
        controls.target.copy(frame.target);camera.position.copy(frame.position);camera.lookAt(controls.target);
      }
    }
    if(transition){
      const t=Math.min((now-transition.start)/1800,1),pose=sampleFlight(transition.flight,t,WATER_LEVEL+.22);
      camera.position.fromArray(pose.position);controls.target.fromArray(pose.target);camera.lookAt(controls.target);
      if(t===1)transition=null;
    }else controls.update(dt);
    camera.position.y=Math.max(WATER_LEVEL+.22,camera.position.y);camera.lookAt(controls.target);camera.updateMatrixWorld();
    projectLetter();
    dirty=false;
    if (!reducedMotion) {
      model.update(elapsed);
      glow.sync();lampLights.forEach((light,i)=>light.position.copy(model.lightPositions[i]));
    }
    lake.inspectKoi(currentView==='fish'||currentView==='koi');
    air.update(reducedMotion?0:elapsed,theme==='moonlight',camera,renderer.domElement.height);
    atmosphere.update(reducedMotion?0:elapsed);
    lake.update(elapsed);
    const groundChanged=gardenLOD.update(camera,qualityName);
    const grassChanged=grassLOD.update(camera,profile,renderer.domElement.height),forestChanged=mountains.update(camera,renderer.domElement.height,reducedMotion?0:elapsed),plantChanged=plantLOD.update(camera,renderer.domElement.height,qualityName==='high');
    // Non-casting grass and distant trees only invalidate the water caches.
    const twigChanged=twigLOD.update(camera,renderer.domElement.height,qualityName==='high');
    const roofChanged=roofLOD.update(camera,renderer.domElement.height,qualityName==='high');
    if(groundChanged||grassChanged||forestChanged||plantChanged||twigChanged||roofChanged)lake.invalidate();
    if(roofChanged||plantChanged||twigChanged)renderer.shadowMap.needsUpdate=true;
    if(!reducedMotion&&elapsed-shadowAt>=1/profile.shadowHz&&(elapsed-shadowAt>=.85||shadowPose.visible()))renderer.shadowMap.needsUpdate=true;
    if(renderer.shadowMap.needsUpdate){shadowPose.snapshot();shadowAt=elapsed;shadowPasses++;}
    renderer.info.reset();fish.duringRender(drawScene);frames++;
    if(debug&&now-lastPerfPrint>500){
      lastPerfPrint=now;const w=lake.stats(),g=grassLOD.stats();
      debug.textContent=`${profile.label} · ${displayMs?(1000/displayMs).toFixed(1):'–'} fps / ${displayMs.toFixed(1)} ms\n`+
        `整帧 ${renderer.info.render.calls} calls · ${renderer.info.render.triangles.toLocaleString()} tris\n`+
        `DPR ${renderer.getPixelRatio().toFixed(2)} · 阴影 ${sun.shadow.mapSize.x}×${sun.shadow.mapSize.y}\n`+
        `倒影 ${w.reflectionSize.join('×')} · 折射 ${w.refractionSize.join('×')}\n`+
        `累计反射 ${w.reflectionPasses} / 折射 ${w.refractionPasses} / 阴影调度 ${shadowPasses}\n`+
        `草丛 ${g.visibleInstances.toLocaleString()} / ${g.total.toLocaleString()} · 水面阴影 ${w.directShadow?'ON':'OFF'}\n`+
        `鱼群 GPU 姿态更新 ${fish.stats().poseUploads} · 尾流 ${w.fishWake.sources} 源 / ${w.fishWake.ms.toFixed(2)} ms\n`+
        `水底 ${lakebed.userData.pondBed.stones} 块石体 · 仅折射通道`;
    }
    if(frames===1)ui.markReady();
  }
  window.__pavilion = {
    stats: () => ({ frames, theme, view: currentView, transitioning: Boolean(transition), camera: camera.position.toArray(), triangles: renderer.info.render.triangles, calls: renderer.info.render.calls, renderScope: 'complete-frame-including-water-and-shadows', geometries: renderer.info.memory.geometries, geometryMetrics: model.root.userData.geometryMetrics, waterPhase: lake.stats().time, water: lake.stats(), detailCounts: model.root.userData.detailCounts, pondBed:lakebed.userData.pondBed, modelBounds: new THREE.Box3().setFromObject(model.root).getSize(new THREE.Vector3()).toArray() }),
    model: model.root, finishStats:finish.stats,
    boat: model.boatRoot, boatStats:()=>model.boatStats,
    fishStats: ()=>({...fish.stats(),following:currentView==='koi'&&atPreset?koiChoices[focusIndex]:null}),
    performanceStats:()=>({...renderPartition.stats(),twigTrianglesSaved:twigLOD.saved(),idleSkips,shaderWarmupMs,sceneMatrixUpdatesPerFrame:1,qualityMode,quality:qualityName,contactLight,refinedMaterials,frameMs,smoothedFrameMs:governor.frameMs,pixelRatio:renderer.getPixelRatio(),shadowSize:[sun.shadow.mapSize.x,sun.shadow.mapSize.y],shadowPasses,waterPassesPerFrame:lake.stats().lastPasses,water:lake.stats(),grass:grassLOD.stats(),garden:gardenLOD.stats(),lightPrograms,mobileScale:phoneBudget.scale,plants:plantLOD.stats(),roofs:roofLOD.stats(),forest:mountains.stats(),culling:culling.stats(),interior:reflection.stats(),atmosphere:atmosphere.stats()}),
    version: '56',
  };
  ui.connectScene({setTheme,setView,toggleOrbit,zoom,setQuality,saveImage,saveModel});
  loop=createFrameScheduler(callback=>requestAnimationFrame(callback),id=>cancelAnimationFrame(id),animate);
  function resume(){
    if(disposed||document.hidden)return;
    clock.getDelta();lastTick=0;displayMs=0;governor.reset(qualityName);
    dirty=true;lake.invalidate();renderer.shadowMap.needsUpdate=true;loop.start();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)loop.stop();else resume();});
  addEventListener('pagehide',event=>{disposed=true;loop.stop();if(!event.persisted){gardenLOD.dispose();grassLOD.dispose();air.dispose();fish.dispose();lake.dispose();mountains.dispose();culling.dispose();reflection.dispose();atmosphere.dispose();finish.dispose();renderer.dispose();}});
  addEventListener('pageshow',event=>{if(event.persisted){disposed=false;resume();}});
  resume();
}
