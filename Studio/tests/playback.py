def advance(page):
    for _ in range(60):
        if page.locator('.outcome').count():
            page.wait_for_selector('.dialogue',timeout=9000)
        if not page.locator('.dialogue').count():
            return
        page.keyboard.press('Space')
    raise AssertionError("Dialogue failed to advance")


def flip(page):
    page.locator('.answer[data-id=coin]').click()
    advance(page)
    page.wait_for_selector('.toss')
    assert not page.locator('.answer').count()
    page.wait_for_selector('.dialogue')
    advance(page)
    assert page.locator('.answer').count() == 2


def choose(page, code):
    page.locator(f'.answer[data-id={code}]').click()
    advance(page)
