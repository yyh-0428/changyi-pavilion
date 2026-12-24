"""Run one local production build, with no network. Requires Playwright Chromium.
Usage: python scripts/compare-frames.py docs [--animated | --tea | --fish] > run.json
Compare equal camera paths and water passes. Report shadow updates separately.
"""
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json, os, sys, statistics
from playwright.sync_api import sync_playwright

animated = '--animated' in sys.argv
tea = '--tea' in sys.argv
fish = '--fish' in sys.argv
if sum([tea,animated,fish])>1:
    raise SystemExit('Choose a single camera path.')
start_view = 'fish' if fish else 'tea' if tea else 'garden' if animated else 'architecture'
animated = animated or fish
site = Path(sys.argv[1]).resolve()
assert (site/"index.html").is_file()
def serve(route):
    u = urlsplit(route.request.url)
    path = (site/unquote(u.path).lstrip("/")).resolve()
    if path == site:
        path = site/"index.html"
    if u.netloc=="localhost" and path.is_relative_to(site) and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

# The roof path freezes the other animations. The garden path keeps them on.
# Advance OrbitControls by an identical 50 ms per step. Time real work using
# the original performance clock and one synchronous readback before present.
from frame_gate import gate
with sync_playwright() as driver:
    args = ['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'] if os.getenv('SOFTWARE') else []
    b = driver.chromium.launch(executable_path=os.getenv('BROWSER_EXECUTABLE'),args=args)
    page = b.new_page(viewport={'width':960,'height':600},device_scale_factor=1,reduced_motion='no-preference' if animated else 'reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
    page.add_init_script(gate)
    page.on('worker',lambda w: print('Simulation loaded',w.url,file=sys.stderr,flush=True))
    page.context.route('**/*',serve)
    page.goto('http://localhost/#'+start_view,wait_until='domcontentloaded')
    def wait():
        page.wait_for_function('window.__pavilion && rest()',polling=100,timeout=180000)
    wait()
    if animated:
        print('Warmup',page.evaluate('({ready:__pavilion.fishStats(),time:__pavilion.stats().water.time,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches})'),file=sys.stderr,flush=True)
    page.evaluate('document.querySelector("#orbit-toggle").click()')
    for i in range(8):
        page.evaluate('step()')
        wait()
    samples=page.evaluate('trials')
    assert not errors,errors
    assert len(samples)==11
    moving=samples[-7:]
    status=page.evaluate('({fish:__pavilion.fishStats(),time:__pavilion.stats().water.time,reduce:matchMedia("(prefers-reduced-motion: reduce)").matches})')
    print(status,file=sys.stderr,flush=True)
    assert all(s['water']==2 for s in moving)
    if animated:
        assert status["time"]>0 and status["fish"]["steps"]>0 and not status["reduce"]
    print(json.dumps(dict(status=status,view=start_view,version=page.evaluate("__pavilion.version"),animated=animated,browser=b.version,software=bool(args),width=960,height=600,quality='balanced',
        settled=samples[2],moving=moving,medians={k:statistics.median(s[k] for s in moving) for k in ['ms','triangles','calls']}),indent=2))
    b.close()
