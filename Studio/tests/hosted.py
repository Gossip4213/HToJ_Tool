"""Disposable local hosted deployment. No production credentials or traffic."""
import csv, json, os, subprocess, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from playback import advance, choose, flip

def check(url, tmp):
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.getenv("CHROME","/usr/bin/chromium"))
        errors=[]
        def client(role=None):
            ctx=b.new_context()
            if role:
                ctx.add_cookies([dict(name="testRole",value=role,url=url)])
            p=ctx.new_page()
            p.on("pageerror",lambda e: errors.append(str(e)))
            p.on("dialog",lambda d:d.accept())
            p.set_default_timeout(9000)
            return p
        home=url+'/Studio/index.html'
        owner=client('alice')
        owner.goto(home)
        owner.evaluate("go('Publish')")
        def publish(mode):
            owner.select_option('#destination',mode)
            if mode=='server':
                for lang in ['EN','ZH']:
                    owner.select_option('#sheetLocale',lang)
                    for field in owner.locator('[data-sheet]').all():
                        field.fill(lang+' synthetic '+field.get_attribute('data-sheet'))
                assert 'DE' in owner.inner_text('#coverage')
                owner.click('#sheetEditor summary')
                assert 'ZH synthetic debrief' in owner.inner_text('#policyPreview')
            with owner.expect_response(lambda r:r.url.endswith('/mine') and r.request.method=='POST') as r:
                owner.click('#createLink')
            assert r.value.ok,r.value.text()
            return r.value.json()['id']
        ids={mode:publish(mode) for mode in ['demo','local','server']}
        owner.context.close()
        def run(mode,coin=False):
            p=client()
            p.goto(home+'?study='+ids[mode])
            if mode!='demo':p.check('#agree')
            p.click('#start')
            p.wait_for_selector('.dialogue')
            advance(p)
            if coin:
                flip(p)
                choose(p,'reject')
            else: choose(p,'a')
            choose(p,'b')
            choose(p,'a')
            p.wait_for_selector('.hero')
            return p
        for mode in ['demo','local']:
            p=run(mode)
            assert not p.locator('#submit').count()
            assert p.evaluate('!!get(slot())')==(mode=='local')
            p.context.close()
        p=client()
        p.goto(home+'?study='+ids['server'])
        p.select_option('#native','ZH')
        assert 'ZH synthetic consent' in p.inner_text('main')
        p.select_option('#native','PL')
        assert 'EN synthetic consent' in p.inner_text('main')
        assert p.is_disabled('#start')
        p.evaluate('decline()')
        assert p.evaluate('!packet&&!get(slot())')
        p.context.close()
        p=run('server')
        assert 'EN synthetic debrief' in p.inner_text('main')
        assert 'set in advance' not in p.inner_text('main')
        p.get_by_text('Discard answers',exact=True).click()
        assert p.evaluate('!packet&&!get(slot())')
        p.context.close()
        p=run('server',True)
        assert 'set in advance' in p.inner_text('main')
        packet=p.evaluate('packet')
        sid=ids['server']
        endpoint=url+'/api/htoj/'+sid
        path=endpoint+'/responses'
        p.route(path,lambda route:route.abort(),times=1)
        p.click('#submit')
        p.wait_for_selector('.receipt')
        retry_code=p.inner_text('.receipt code')
        assert p.evaluate('get(slot()).packet.current_session.session_id')==packet['current_session']['session_id']
        with p.expect_response(path) as res:p.click('#submit')
        assert res.value.ok,res.value.text()
        def post(addr,body):
            return p.request.post(addr,data=body,headers={'Origin':url,'Content-Type':'application/json'})
        p.wait_for_selector('.receipt')
        code=p.inner_text('.receipt code')
        assert code==retry_code
        assert code not in json.dumps(packet)
        assert p.evaluate('!packet&&!get(slot())')
        body={'record':packet,'code':code}
        assert post(path,body).ok
        assert post(path,{'record':{**packet,'changed':1},'code':code}).status==409
        assert p.request.get(path).status==403
        bob=client('bob')
        assert bob.request.get(path).status==403
        bob.context.close()
        owner=client('alice')
        owner.goto(home)
        counts={x['id']:x['total'] for x in owner.request.get(url+'/api/htoj/mine').json()}
        assert counts=={ids['demo']:0,ids['local']:0,sid:1},counts
        assert owner.request.get(path).json()==[packet]
        owner.evaluate("go('Publish')")
        owner.get_by_text('View responses (1)',exact=True).click()
        owner.wait_for_function('data?.sessions.length===1')
        for tab,expected in [('sessions',1),('trials',3),('events',len(packet['current_session']['events']))]:
            owner.evaluate('t=>changeTab(t)',tab)
            with owner.expect_download() as event:owner.get_by_text('Download CSV',exact=True).click()
            out=tmp/(tab+'.csv')
            event.value.save_as(out)
            with out.open(encoding='utf-8-sig') as f: rows=list(csv.DictReader(f))
            assert len(rows)==expected,(tab,len(rows),expected)
            assert all(r['session_id']==packet['current_session']['session_id'] for r in rows)
        with owner.expect_download() as event:owner.get_by_text('JSON',exact=True).click()
        event.value.save_as(tmp/'raw.json')
        assert json.loads((tmp/'raw.json').read_text())==[packet]
        extra=json.loads(json.dumps(packet))
        extra['current_session']['session_id']='3'*32
        assert post(path,{'record':extra,'code':'9'*32}).ok
        owner.get_by_text('Refresh',exact=True).click()
        owner.wait_for_function('data.sessions.length===2')
        owner.locator('summary').filter(has_text='Delete response').click()
        owner.select_option('#removeSid','3'*32)
        owner.get_by_role('button',name='Delete response',exact=True).click()
        owner.wait_for_function('data.sessions.length===1')
        assert owner.request.get(path).json()==[packet]
        owner.evaluate("id=>apiCall(id+'/close',{})",sid)
        assert p.request.get(endpoint).status==410 and post(path,body).status==410
        p.goto(p.locator('.receipt a').get_attribute('href'))
        p.fill('#receiptCode',code)
        p.click('#withdrawForm button')
        p.wait_for_selector('.hero')
        assert owner.request.get(path).json()==[]
        assert post(endpoint+'/withdraw',{'code':code}).status==404
        owner.get_by_text('Refresh',exact=True).click()
        owner.wait_for_function('!data.sessions.length && !data.trials.length && !data.events.length && !visible.length')
        assert not errors,errors
        print('PASS: hosted synthetic round trip, isolated roles, retries, closure, demo/local isolation, 1 session, 3 trials,',len(rows),'events')
        b.close()

with tempfile.TemporaryDirectory() as temp:
    tmp=Path(temp)
    for d in ['lib','db']:(tmp/d).mkdir()
    subprocess.run(['python','host/prepare.py',temp],check=True)
    server=subprocess.Popen(['node','tests/staging.cjs',temp],stdout=subprocess.PIPE,text=True)
    try:
        url=server.stdout.readline().strip()
        assert url.startswith('http://127.0.0.1:'),url
        check(url,tmp)
    finally:
        server.terminate()
        server.wait(timeout=10)
