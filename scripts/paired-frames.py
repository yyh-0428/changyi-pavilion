"""Compare two unmodified local sites in alternating order, using one browser.
Usage: python scripts/paired-frames.py ../old/docs docs > paired.json
Append --match-fish to isolate the camera change. That mode substitutes only
the V46 target in a local V45 response, without changing either build on disk.
Set SOFTWARE=1 for Chromium SwiftShader. Optional BROWSER_EXECUTABLE.
"""
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json, os, sys, statistics
from playwright.sync_api import sync_playwright
from frame_gate import gate


match_fish = '--match-fish' in sys.argv
start_view = 'fish' if match_fish else 'garden'
old_target='fish:{position:[9.6,3.85,9.7],target:[7.2,-.73,5.6]}'
new_target='fish:{position:[9.6,3.85,9.7],target:[6.55,-.31,5.42]}'


def site_router(root, first):
    def route(r):
        u = urlsplit(r.request.url)
        file = (root / unquote(u.path).lstrip('/')).resolve()
        if file == root:
            file = root / 'index.html'
        if u.netloc == 'localhost' and file.is_relative_to(root) and file.is_file():
            if match_fish and file.name.startswith('main-') and file.suffix=='.js':
                body=file.read_text()
                assert body.count(old_target if first else new_target)==1
                r.fulfill(content_type='text/javascript',body=body.replace(old_target,new_target) if first else body)
            else:
                r.fulfill(path=file)
        else:
            r.abort()
    return route


def wait(page):
    page.wait_for_function('window.__pavilion && rest()', polling=100, timeout=300000)
    if errors:
        raise RuntimeError(str(errors))


def advance(page):
    page.evaluate('step()')
    wait(page)
    return page.evaluate('trials.at(-1)')


def note(*args):
    print(*args, file=sys.stderr, flush=True)


def javascript_error(e):
    note('ERROR', str(e))
    errors.append(str(e))


def setup(browser, root, first):
    assert (root/'index.html').is_file()
    page = browser.new_page(viewport={'width':960, 'height':600}, device_scale_factor=1, reduced_motion='no-preference')
    page.on('pageerror', javascript_error)
    page.on('console', lambda m: javascript_error(m.text) if m.type=='error' else None)
    page.context.route('**/*', site_router(root, first))
    # Jump through the built-in camera transition without timing the flight.
    # The real simulation dt remains capped at 50 ms by each build.
    page.add_init_script(gate+"""
window.inspectPond=()=>{
 const clock=performance.now;
 performance.now=()=>tick;
 try {document.querySelector('#view-menu [data-view=fish]').click()}
 finally {performance.now=clock}
 tick+=1850;
};
""")
    page.goto('http://localhost/#'+start_view,wait_until='domcontentloaded',timeout=90000)
    return page


assert len(sys.argv)==3+int(match_fish)
errors=[]
with sync_playwright() as driver:
    flags=['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'] if os.getenv('SOFTWARE') else []
    b=driver.chromium.launch(executable_path=os.getenv('BROWSER_EXECUTABLE'),args=flags)
    pages=[setup(b,Path(root).resolve(),i==0) for i,root in enumerate(sys.argv[1:3])]
    for p in pages:
        wait(p)
        assert p.evaluate('document.visibilityState')=='visible'
    versions=[p.evaluate('String(__pavilion.version)') for p in pages]
    assert versions[0]!=versions[1]
    info=dict(browser=b.version,versions=versions,width=960,height=600,quality='balanced',
              software=bool(flags),order='AB, BA, repeated',frameStepMs=50,
              gardenCameraMatched=not match_fish,fishPresetPerVersion=not match_fish,
              fishTarget=[6.55,-.31,5.42] if match_fish else None)
    note('Ready',versions)
    for view in (['fish'] if match_fish else ['garden','fish']):
        rows={v:[] for v in versions}
        for page in pages:
            if view=='fish' and not match_fish:
                page.evaluate('inspectPond()')
                advance(page)
                assert page.evaluate('!__pavilion.stats().transitioning && __pavilion.stats().view==="fish"')
            page.evaluate("document.querySelector('#orbit-toggle').click()")
            advance(page)
        for i in range(8):
            for j in ((0,1) if i%2==0 else (1,0)):
                frame=advance(pages[j])
                assert frame['water']==2
                rows[versions[j]].append(frame)
            if view=='garden' or match_fish:
                x,y=[rows[v][-1]['camera'] for v in versions]
                assert max(abs(a-b) for a,b in zip(x,y))<.00001
            note(view,i+1,*[round(rows[v][-1]['ms']) for v in versions])
        info[view]={v:dict(moving=a,medians={k:statistics.median(f[k] for f in a) for k in ['ms','calls','triangles']}) for v,a in rows.items()}
        note(view,*[info[view][v]['medians'] for v in versions])
        for page in pages:
            assert page.evaluate('__pavilion.fishStats().worker')
    assert not errors,errors
    print(json.dumps(info,indent=2))
    b.close()
