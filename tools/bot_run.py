import sys,json
from playwright.sync_api import sync_playwright
assist=sys.argv[1]=='1'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':320,'height':180});errs=[]
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto('file:///home/claude/sky-hop/index.html');pg.wait_for_timeout(1500)
    pg.add_script_tag(path='./tools/bot_test.js')
    r=pg.evaluate("window.__botRun([%s],%s)"%(','.join(str(i) for i in range(4,30)),'true' if assist else 'false'))
    tot=0
    for x in r:
        tot+=len(x['fails']);print(x['lvl'],x['platforms'],'FALHAS' if x['fails'] else 'ok',x['fails'][:3])
    print('total falhas',tot,errs[:3]);b.close()
