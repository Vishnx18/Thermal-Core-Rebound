from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={'width':1360,'height':1040})
    assert not ctx.cookies()
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    r=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert r.status==200 and r.body()==file.read_bytes()
    assert '7.755 K' in p.inner_text('#peak'),errors
    assert 'False pass' in p.inner_text('#message')
    assert p.locator('polyline').count()==2
    p.screenshot(path='assets/study.png',full_page=True)
    p.select_option('#mode','shortcut')
    assert '7.345' in p.inner_text('#peak')
    p.locator('#limit').press('End')
    with p.expect_download() as f:p.click('#save')
    data=json.loads(f.value.path().read_text())
    assert data['settings']['limit']==16 and data['pass']
    p.set_viewport_size({'width':390,'height':844})
    p.locator('#G').press('Home')
    p.locator('#gap').press('Home')
    assert '0.1 s' in p.inner_text('#gapOut')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()
