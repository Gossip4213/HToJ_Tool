"""Verify the two downloadable builds without a server or network."""
import os
from playback import advance, flip, choose
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path(sys.argv[1]).resolve()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME','/usr/bin/chromium'))
    page=browser.new_page(offline=True,viewport={'width':1360,'height':900})
    page.set_default_timeout(20000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('dialog',lambda d:d.accept())
    page.goto((out/'HToJ-Studio.html').as_uri())
    assert page.locator('.pin').count()==4
    with page.expect_download() as event:
        page.get_by_text('Participant HTML',exact=True).click()
    path=out/'HToJ-Experiment.html'
    event.value.save_as(path)
    p=page.locator('.pin').first
    box=p.bounding_box()
    x,y=box['x']+15,box['y']+15
    page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+40,y+12);page.mouse.up()
    assert abs(p.bounding_box()['x']-box['x'])>20
    page.get_by_text('Run study',exact=True).click()
    page.check('#agree');page.click('#start')
    page.wait_for_selector('.dialogue')
    advance(page)
    for _ in range(3):
        choose(page,'a')
    page.get_by_text('Inspect results').click()
    assert page.evaluate('data.trials.length===3')
    page.goto(path.as_uri())
    for l in ['EN','ZH','JP','KR','DE','PL']:
        page.select_option('#native',l)
        page.check('#agree');page.click('#start')
        page.wait_for_selector('.dialogue')
        advance(page)
        for i in range(3):
            page.wait_for_function("soundtrack.bg && !soundtrack.bg.paused && soundtrack.bg.currentTime>0")
            if l=='ZH':
                page.set_viewport_size({'width':390,'height':844})
            page.wait_for_function("document.querySelector('.landscape img').offsetWidth>300")
            page.locator('.spot').first.click()
            assert page.locator('#info').is_visible()
            assert page.evaluate("document.querySelector('.landscape img').naturalWidth>0")
            advance(page)
            flip(page)
            choose(page,'accept')
        assert page.evaluate("session().status==='complete'")
        assert page.evaluate("session().events.filter(e=>e.final_choice).map(e=>e.final_choice)")==['b','b','a']
        assert page.evaluate("session().assignment.every(a=>a.presented_language===native)")
        page.set_viewport_size({'width':1360,'height':900})
        page.locator('main button').last.click()
    assert not errors,errors
    print("PASS: offline Studio + standalone participant export, marker drag, inspect results, all 6 languages with art and all 3 scripted results")
    browser.close()
