"""Build and exercise a bilingual, offline walkthrough. Synthetic responses only."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from playback import advance, choose, flip

out = Path(sys.argv[1]).resolve()
sheets = {
    'EN': [
        'Explore how a choice unfolds across three short stories.',
        'Look around, then choose what you would do.',
        'Some scenes involve injury or loss.',
        'This offline walkthrough saves progress on this device. Anyone using this browser may see it.',
        'Xinbo Gao · simplegao4213@gmail.com',
        'Stop at any time. Discard the session and delete any files you saved.',
        'I understand this is a practice run.',
        'Each story leaves something unresolved. There is no score.',
    ],
    'ZH': [
        '三个短故事，邀请你看看自己会如何选择。',
        '你可以先查看现场，再作决定。',
        '部分情境涉及伤亡或离别，可能引起不适。',
        '离线体验会在本机暂存进度。共用浏览器的人可能看到这些记录。',
        'Xinbo Gao · simplegao4213@gmail.com',
        '随时可以停止。放弃存档后，请另行删除已下载的文件。',
        '我知道这是一次体验。',
        '每个故事都有未尽之处。你的选择没有分数。',
    ]
}
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME', '/usr/bin/chromium'))
    p = browser.new_page(offline=True)
    p.set_default_timeout(12000)
    errors = []
    p.on('dialog',lambda d:d.accept())
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto((out/'HToJ-Studio.html').as_uri())
    p.get_by_text('Publish',exact=True).click()
    p.check('#usePolicy')
    p.fill('#sheetVersion','offline-preview-1')
    for lang,text in sheets.items():
        p.select_option('#sheetLocale',lang)
        for field,value in zip(p.locator('[data-sheet]').all(),text,strict=True):
            field.fill(value)
    p.get_by_text('Designer',exact=True).click()
    path=out/'HToJ-Experiment.html'
    with p.expect_download() as download:
        p.get_by_text('Participant HTML',exact=True).click()
    download.value.save_as(path)
    p.goto(path.as_uri())
    p.select_option('#native','DE')
    assert sheets['EN'][0] in p.inner_text('main')
    p.select_option('#native','ZH')
    assert sheets['ZH'][0] in p.inner_text('main')
    assert p.is_disabled('#start') and p.evaluate('!packet && !get(slot())')
    p.get_by_text('不参加',exact=True).click()
    assert p.evaluate('!packet && !get(slot())')
    p.reload()
    p.select_option('#native','ZH')
    p.check('#agree')
    p.click('#start')
    p.wait_for_selector('.dialogue')
    advance(p)
    flip(p)
    choose(p,'accept')
    choose(p,'a')
    choose(p,'b')
    assert sheets['ZH'][-1] in p.inner_text('main')
    assert '已预先设定' in p.inner_text('main')
    assert not p.locator('#submit').count()
    assert p.evaluate("session().sheet_language==='ZH' && session().sheet_version==='offline-preview-1'")
    p.reload()
    p.locator('.notice button').first.click()
    p.get_by_text('放弃并清除回答',exact=True).click()
    p.evaluate("submitRun()")
    assert p.evaluate('!packet && !get(slot())')
    assert not errors,errors
    print('PASS: offline bilingual sheet, fallback, decline, consent, coin, debrief, restore and discard')
    browser.close()
