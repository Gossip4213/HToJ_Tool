"""Run against an empty pilot inbox. See README. Local traffic only."""
import json
import os
from playback import advance, flip, choose
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

base=os.environ.get('STUDIO_URL','http://127.0.0.1:8765/Studio/')
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'),args=['--no-sandbox'])
    p=b.new_page(viewport={'width':1350,'height':860})
    p.set_default_timeout(20000)
    errors=[]
    p.on('pageerror',lambda e:(errors.append(str(e)),print(e)))
    p.on('dialog',lambda d:d.accept())
    p.on('console',lambda msg:print(msg.text[:150]) if msg.type=='error' else None)
    p.goto(base)
    def click(s):
        p.get_by_role('button',name=s,exact=True).click()
    def dl(s,f):
        with p.expect_download() as event:
            click(s)
        path=Path(tmp)/f
        event.value.save_as(path)
        return path
    if os.getenv('SHOTS'):p.screenshot(path='/tmp/designer.png')
    p.locator('.direction > summary').click()
    p.locator('.cue > summary').first.click()
    p.locator('.cue').first.get_by_label('Speaker', exact=True).select_option('participant')
    p.locator('.cue').first.get_by_label('Position', exact=True).select_option('left')
    p.locator('.cue').first.get_by_text('▶ Preview line',exact=True).click()
    assert p.locator('.cast.present.left').count()==1
    advance(p)
    assert p.locator('.cue').first.get_attribute('open') is not None
    click('▶ Play case')
    assert p.locator('.cast.present.left').count()==1
    assert p.inner_text('.lineHead b').lower()=='participant'
    assert not p.locator('.answer, .inspect').count()
    click('History')
    p.keyboard.press('Escape')
    p.wait_for_selector('dialog',state='detached')
    click('Exit preview')
    assert not p.evaluate('get(slot())')
    p.fill('[data-key=title]','Test <script> & "quote"')
    package=dl('Export .htoj','study.htoj')
    html=dl('Participant HTML','study.html')
    p.goto(html.as_uri())
    p.check('#agree');p.click('#start')
    p.wait_for_selector('.interlude')
    while p.locator('.interlude').count():p.keyboard.press('Space')
    p.wait_for_selector('.cast.present.left')
    assert 'Test <script>' in p.inner_text('h1')
    assert not errors,errors
    p.goto(base+'?run&collect')
    p.set_input_files('input[type=file]',package)
    p.select_option('#native','ZH')
    p.get_by_role('checkbox',name='Deutsch').check()
    p.check('#dynamic')
    p.locator('.info input').last.check()
    p.check('#agree');p.click('#start')
    p.wait_for_selector('.dialogue')
    advance(p)
    assert p.locator('h1').inner_text()=='Die Weiche'
    if os.getenv('SHOTS'):p.screenshot(path='/tmp/run.png')
    p.locator('.inspect').first.hover()
    p.locator('.inspect').first.click()
    assert p.locator('.dialogue').count() and not p.locator('.answer').count()
    advance(p)
    flip(p)
    p.reload()
    p.set_input_files("input[type=file]",package)
    p.locator('.notice button').first.click()
    p.wait_for_selector('.answer')
    assert p.locator('.answer').count()==2
    choose(p,'accept')
    choose(p,'a')
    flip(p)
    choose(p,'reject')
    packet=json.loads(dl('保存结果','result.json').read_text())
    s=packet['current_session']
    assert [e['final_choice'] for e in s['events'] if e.get('final_choice')]==['b','a','b']
    assert {'info_visible','hover','coin_toss','coin_presented','resume_session','text_visible'} <= {e['event_type'] for e in s['events']}
    assert len(s['route'])==3
    assert any(e['event_type']=='hover' for e in s['events'])
    assert all(a['presented_language']=='DE' for a in s['assignment'])
    with p.expect_response('**/responses') as r:
        p.click('#submit')
    assert r.value.ok
    assert p.evaluate("async p=>(await fetch('./responses',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})).status",packet)==200
    p.goto(base)
    click('Analysis');click('Sync local inbox')
    p.wait_for_function('data.sessions.length>0')
    assert p.evaluate('data.trials.length')==3
    click('Try simulated data')
    assert p.evaluate('data.trials.length')==300
    if os.getenv('SHOTS'):p.screenshot(path='/tmp/analysis.png')
    click('Trials')
    assert len(dl('Download CSV','data.csv').read_text().splitlines())==301
    p.set_input_files('input[type=file]',str(Path(tmp)/'result.json'))
    p.wait_for_function('data.trials.length===3')
    p.set_viewport_size({'width':390,'height':844})
    click('Designer')
    assert p.evaluate('document.body.scrollWidth')<=390
    # Simulate the Forms API and OAuth callback locally. No Google connection.
    click('Analysis')
    p.locator('summary').first.click()
    p.fill('[data-key=googleClient]','test.apps.googleusercontent.com')
    p.fill('[data-key=formId]','test-form')
    p.evaluate("""window.google={accounts:{oauth2:{initTokenClient:({callback})=>({
        requestAccessToken:()=>callback({access_token:'mock'})
    })}}}""")
    seen=[]
    def mock(route):
        seen.append(route.request.url)
        body={'responses':[{'answers':{'a':{'textAnswers':{'answers':[{'value':json.dumps(packet)}]}}}}]}
        if len(seen)==1:
            body['nextPageToken']='page2'
        route.fulfill(json=body,headers={'Access-Control-Allow-Origin':'*'})
    p.route('https://forms.googleapis.com/**',mock)
    click('Authorize & refresh')
    p.wait_for_function('data.issues.length===2')
    assert len(seen)==2 and 'pageToken=page2' in seen[-1]
    assert any('Duplicate' in i for i in p.evaluate('data.issues.map(x=>x.issue)'))
    p.set_viewport_size({'width':1280,'height':720})
    click('Designer')
    p.get_by_text('Outcome dialogue & routing',exact=True).click()
    p.get_by_label('Route A',exact=True).select_option('@end')
    click('Run study')
    p.check('#agree');p.click('#start')
    p.wait_for_selector('.dialogue')
    advance(p)
    choose(p,'a')
    assert p.evaluate("session().route.length===1 && session().status==='complete'")
    click('Inspect results')
    assert p.evaluate('data.trials.length===1 && !data.issues.length')
    assert not errors,errors
    print('PASS: preview, participant export, forward routing, absence of preview data')
    print('PASS: mock Forms read-only import with pagination and duplicate detection')
    print('PASS: edit, export, offline, package import, dynamic DE, hover, coin, resume, submit, replay, inbox, 300 trial simulation, CSV, JSON, mobile layout')
    b.close()
