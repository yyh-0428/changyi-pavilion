import sys,json,time,re,base64,mimetypes
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]);out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
# Offline test harness: no URL navigation, no network or installed dependencies.
# Bundle JS modules & local texture bytes supplied directly to an about:blank test document.
def dataurl(data,typ):return 'data:'+typ+';base64,'+base64.b64encode(data).decode()
assets={p.name:p for p in (root/'assets').glob('*.js')};main=next(p for p in assets.values() if p.name.startswith('main-'));idx=next(p for p in assets.values() if p.name.startswith('index-'))
textures={p.name:dataurl(p.read_bytes(),mimetypes.guess_type(p)[0]) for p in (root/'textures').iterdir() if p.suffix in ['.png','.jpg']}
modules={}
for p in list(assets.values())+list((root/'assets'/'v41').glob('*.js')):
 s=p.read_text(); rel=p.relative_to(root/'assets').as_posix()
 # Use bare import names mapped to inline data modules. Static module preload
 # is unnecessary for in-memory module bytes.
 for m in assets:s=s.replace('"./'+m+'"','"local/'+m+'"')
 if p.parent.name=='v41':
  s=re.sub(r'(["\'])\./([\w.-]+\.js)\1',r'"local/v41/\2"',s)
 else:s=re.sub(r'(["\'])\./v41/([\w.-]+\.js)\1',r'"local/v41/\2"',s)
 if p==main:
  # Loader substitution only. Preserve exact textures and worker script bytes.
  s=s.replace('`/changyi-pavilion/${P}`','globalThis.__localAssets[P.split("/").pop()]')
  s=s.replace('"/changyi-pavilion/textures/plaque-atlas.png"','globalThis.__localAssets["plaque-atlas.png"]')
  # s2 accepts base and calls ImageLoader on concatenated paths.
  s=s.replace('s2("/changyi-pavilion/")','s2("")')
  s=s.replace('()=>t(`${i}textures/${s}`)','()=>t(globalThis.__localAssets[s])')
  # patch generic image loader path expression in s2, use actual texture bytes
  # inspect exact function before updating below
  s=s.replace('new URL("/changyi-pavilion/assets/fish-worker-Cq0M-bcL.js",import.meta.url)','globalThis.__localWorker')
  s=s.replace('new URL("local/fish-worker-Cq0M-bcL.js",import.meta.url)','globalThis.__localWorker')
  s=s.replace('()=>new md().loadAsync(`${i}textures/${e}`)','()=>new md().loadAsync(globalThis.__localAssets[e])')
 if p==idx:
  # Preload helper uses module CSS and link hrefs, so replace it with direct loading.
  # Find existing Y=function(t,n,r) ... (one function body), do not modify UI logic.
  s=s.replace('Y=function(t,n,r){','Y=function(t,n,r){n=[];')
 modules['local/'+rel]=dataurl(s.encode(),'text/javascript')
html=(root/'index.html').read_text();html=re.sub(r'<script type="module"[^>]*></script>','',html);html=re.sub(r'<link rel="stylesheet"[^>]*>','',html);html=re.sub(r'<link rel="icon"[^>]*>','',html)
css=next((root/'assets').glob('index-*.css')).read_text();css=css.replace('/changyi-pavilion/pavilion-cover.jpg',dataurl((root/'pavilion-cover.jpg').read_bytes(),'image/jpeg'))
worker=dataurl(next(p for p in assets.values() if p.name.startswith('fish-worker')).read_bytes(),'text/javascript')
html=html.replace('</head>',f'<style>{css}</style><script type="importmap">{json.dumps({"imports":modules})}</script><script>globalThis.__localAssets={json.dumps(textures)};globalThis.__localWorker={json.dumps(worker)};</script></head>')
html=html.replace('</body>',f'<script type="module">import "local/{idx.name}";</script></body>')
# Limit only the test harness frame scheduling so the software GPU can drain.
# Actual renderer, scene, controls and all texture bytes remain in use.
html=html.replace('</head>', '<script>const nativeRAF=window.requestAnimationFrame.bind(window);let remaining=3,pending=null;window.requestAnimationFrame=(cb)=>nativeRAF(t=>{if(remaining>0){remaining--;cb(t)}else pending=cb;});window.__stepFrames=(n)=>{remaining+=n;if(pending){const cb=pending;pending=null;window.requestAnimationFrame(cb)}};window.__framesPaused=()=>remaining===0&&!!pending;</script>'+ '</head>')
log=[];results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=False,args=['--no-sandbox','--disable-gpu-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':900,'height':600},device_scale_factor=1,reduced_motion='reduce')
 def report(m):
  if m.type in ['warning','error']:log.append({'level':m.type,'text':m.text});print(m.type,m.text[:900],flush=True)
 page.on('console',report);page.on('pageerror',lambda e:(log.append({'level':'pageerror','text':str(e)}),print('pageerror',str(e)[:900],flush=True)))
 page.set_content(html,wait_until='domcontentloaded',timeout=90000)
 page.wait_for_function('window.__pavilion && window.__pavilion.stats().frames>=3',timeout=240000,polling=500)
 print('ready',flush=True)
 page.wait_for_function('__framesPaused()',timeout=120000,polling=500)
 def shot(name):
  st=page.evaluate('({stats:__pavilion.stats(),perf:__pavilion.performanceStats(),version:__pavilion.version})');results.append({'name':name,**st});print(name,st['stats']['camera'],st['stats']['triangles'],flush=True)
  (out/'results.json').write_text(json.dumps({'results':results,'log':log},ensure_ascii=False,indent=2))
  page.screenshot(path=str(out/(name+'.png')),timeout=90000,animations='disabled')
 def run():
  page.evaluate('__stepFrames(1)');page.wait_for_function('__framesPaused()',timeout=120000,polling=500)
 shot('overview-day')
 page.evaluate("document.querySelector('[data-light=moonlight]').click()")
 run();shot('overview-night')
 page.evaluate("document.querySelector('#view-open').click();document.querySelector('#view-menu [data-view=boat]').click()")
 run();shot('boat-night')
 page.evaluate("document.querySelector('#poem-open').click();document.querySelector('[data-stanza=\"0\"]').click()")
 run();shot('poem')
 browser.close()
