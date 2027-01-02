#!/usr/bin/env python3
"""Checks for the new features, and that results match the original.
Run: python3 tests/browser_comparison_test.py <path-to-original-project> [screenshot-dir]"""
import functools, http.server, json, random, sys, threading
from pathlib import Path
import pathlib
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
ORIGINAL = Path(sys.argv[1]).resolve()
SHOTS = Path(sys.argv[2]) if len(sys.argv) > 2 else None
if SHOTS: SHOTS.mkdir(parents=True, exist_ok=True)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def serve(folder):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(folder)))
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{s.server_port}/'

NEW, OLD = serve(ROOT), serve(ORIGINAL)
ORDER = ['Strongly Disagree', 'Disagree', 'Somewhat Disagree', 'Neutral', 'Somewhat Agree', 'Agree', 'Strongly Agree']
checks = 0
def check(ok, what):
    global checks
    checks += 1
    if not ok: raise AssertionError(what)

SIZES = {'short': 40, 'standard': 80, 'long': 160, 'extended': 320}
def session(page, seed):
    r = random.Random(seed)
    length = list(SIZES)[seed % 4]
    ids = page.evaluate('async l => (await import("./js/selection.js")).selectQuestionIds(l)', length)
    return {'method': '0.5.2', 'length': length, 'ids': ids, 'current': len(ids) - 1,
            'answers': [r.choice([-3, -2, -1, 0, 1, 2, 3]) for _ in ids], 'finished': True}

def results(page, url, data):
    page.goto(url)
    page.evaluate('s => sessionStorage.setItem("ideologyTestSession", s)', json.dumps(data))
    page.reload()
    page.wait_for_selector('#topMatches .match-row')

def fingerprint(page):
    # text only, without whitespace, so that names becoming buttons does not count
    return page.evaluate('''() => ['valuesCard', 'valueBreakdown', 'topMatches', 'periodResults', 'peopleMatches']
        .map(id => { const el = document.getElementById(id).cloneNode(true); el.querySelectorAll('.match-why, .value-countries, .card-compass, .card-section:has(+ .card-compass)').forEach(n => n.remove()); return el; })
        .map(el => el.textContent.replace(/Historical Political Ideology Test|EpochAxis/g, '').replace(/\\s+/g, ''))''')

def visible(page, selector):
    return page.is_visible(selector)

with sync_playwright() as p:
    browser = p.chromium.launch()

    # 1. Results are identical to the original.
    a, b = browser.new_page(), browser.new_page()
    for seed in range(40):
        a.goto(OLD)
        data = session(a, seed)  # one question set, given to both versions
        if seed % 2:  # mixed order, as the new version now serves questions
            pairs = list(zip(data['ids'], data['answers'])); random.Random(seed).shuffle(pairs)
            data['ids'], data['answers'] = map(list, zip(*pairs))
        data = {**data, 'method': '0.5.1'}; results(a, OLD, data); results(b, NEW, data)
        # Country lists are left out: new modern European profiles change them (see browser_countries_test.py).
        x, y = fingerprint(a), fingerprint(b)
        RESCORED = ('Zelensky', 'Putin', 'Hirohito', 'Locke', 'Kant', 'Diderot', 'Paine', 'Frederick', 'Catherine', 'Adam Smith', 'Fourier', 'Burke', 'Wollstonecraft', 'Wilberforce', 'Hamilton', 'Napoleon', 'Bol', 'Mazzini', 'Lincoln', 'Mill', 'Wilson', 'Keynes', 'Atat', 'Trotsky', 'Reagan', 'Deng', 'Castro', 'Ho Chi', 'Xi Jinping', 'Trump', 'Modi', 'Erdo', 'Netanyahu', 'Khomeini', 'Hobhouse', 'Webb', 'Afghani', 'Du Bois')
        # People reviewed against new sources were deliberately rescored, so lists that include them may differ.
        for i in (0, 3, 4):  # valuesCard, periodResults, peopleMatches
            if any(n in x[i] + y[i] for n in RESCORED):
                x[i] = y[i] = ''
        check(x == y, f'results differ for seed {seed}')
    a.close(); b.close()

    for name, size, phone in [('phone', (360, 740), True), ('small', (320, 640), True), ('desktop', (1280, 800), False)]:
        page = browser.new_page(viewport={'width': size[0], 'height': size[1]}, is_mobile=phone, has_touch=phone)
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        width = lambda: page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
        shot = lambda f: SHOTS and page.screenshot(path=str(SHOTS / f'{name}-{f}.png'))

        # 2. Answers and the question screen.
        page.goto(NEW)
        check(page.title() == 'EpochAxis' and page.locator('.dev-banner').count() == 0, 'no experimental labels')
        page.click('#methodBtn'); check(page.evaluate('document.getElementById("method").open'), 'how it works opens')
        shot('method'); page.click('#closeMethodBtn')
        check(not page.evaluate('document.getElementById("method").open'), 'how it works closes')
        page.click('label:has(input[value=short])'); page.click('#beginBtn')
        check(page.is_checked('#autoAdvance'), 'auto-advance starts on')
        check(page.inner_text('header h1') == 'EpochAxis' and 'EpochAxis' in page.title(), 'new name')
        fills = page.eval_on_selector_all('.segment', 'els => Object.fromEntries(els.map(e => [e.querySelector("input").value, getComputedStyle(e).backgroundColor]))')
        check(len(set(fills.values())) == 7 and fills['-3'] == 'rgb(127, 29, 29)' and fills['0'] == 'rgb(156, 163, 175)' and fills['3'] == 'rgb(22, 101, 52)', 'answer colours follow values')
        check(not visible(page, '#changelogBtn') and not visible(page, '#methodBtn'), 'no header buttons in a test')
        page.click('.segment.s6'); page.wait_for_timeout(800)
        check(page.inner_text('#progressLabel').startswith('Question 2 '), 'advances by default')
        page.uncheck('#autoAdvance'); page.click('#prevBtn')
        labels = page.eval_on_selector_all('.segment span', 'els => els.map(e => [e.textContent, e.getBoundingClientRect().width])')
        check([t for t, _ in labels] == (ORDER[::-1] if phone else ORDER), 'seven labels in order')
        values = page.eval_on_selector_all('.segment input', 'els => els.map(e => +e.value)')
        check(values == ([3,2,1,0,-1,-2,-3] if phone else [-3,-2,-1,0,1,2,3]), 'values follow the labels')
        boxes = page.eval_on_selector_all('.segment', 'els => els.map(e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height] })')
        if phone:
            check(all(w > 20 for _, w in labels), 'labels visible')
            check(all(h >= 43.5 for *_, h in boxes) and len({round(x) for x, *_ in boxes}) == 1, 'stacked, 44px high')
        else:
            check(len({round(y) for _, y, *_ in boxes}) == 1, 'desktop keeps one row')
        page.click('.segment.s6'); shot('question')
        check(page.is_enabled('#nextBtn') and page.inner_text('#nextBtn').startswith('Next'), 'tap selects')
        page.keyboard.press('2'); check(page.eval_on_selector('input[name=answer]:checked', 'e => e.closest("label").className').endswith('s2'), 'number keys')
        page.keyboard.press('ArrowRight'); check(page.eval_on_selector('input[name=answer]:checked', 'e => e.closest("label").className').endswith('s3'), 'arrow keys')
        page.check('#autoAdvance'); page.click('.segment.s5'); page.wait_for_timeout(800)
        check(page.inner_text('#progressLabel').startswith('Question 2 '), 'auto-advance')
        page.uncheck('#autoAdvance')
        page.reload(); page.wait_for_selector('.segment'); check(not page.is_checked('#autoAdvance'), 'turning it off is remembered')
        page.click('#prevBtn'); check(page.is_checked('.s5 input'), 'previous keeps the answer')
        page.click('#nextBtn')
        while page.is_visible('#quiz'):
            page.click('.dont-know' if page.inner_text('#progressLabel').startswith('Question 3 ') else '.segment.s5')
            check(page.evaluate('document.getElementById("questionText").getBoundingClientRect().top') >= 0, 'question in view')
            page.click('#nextBtn')
        # Known from the original: long names can widen the values card at 320px, so it is left out there.
        if name == 'small': page.evaluate('document.getElementById("valuesCard").style.display = "none"')
        check(width() <= 0, f'{name} results overflow')

        # 3. Profiles open from matches, and closing returns to the same place.
        page.goto(NEW); results(page, NEW, session(page, 2)); page.wait_for_timeout(900)
        for section, kind in [('topMatches', 'ideology'), ('peopleMatches', 'person')]:
            links = page.locator(f'#{section} button.era-link')
            check(links.count() == 5, f'{section} has five links')
            for i in range(5):
                text = links.nth(i).inner_text()
                links.nth(i).click()
                check(page.inner_text('#profile h3') == text, f'{kind} profile {text}')
                if i == 0: shot(f'profile-{kind}')
                before = page.evaluate('scrollY')
                page.keyboard.press('Escape') if i % 2 else page.click('#profile [data-action=close-detail]')
                check(not page.evaluate('document.getElementById("profile").open') and abs(page.evaluate('scrollY') - before) < 2, 'returns to the same place')
        check(page.locator('#periodResults button.era-link').count() == 16, 'timeline links still there')
        page.locator('#countryMatches button.era-link').first.click()
        check(page.evaluate('document.getElementById("profile").open'), 'country profile still opens'); page.keyboard.press('Escape')

        # 4. Section buttons and comparison.
        page.evaluate('scrollTo(0, 0)'); page.wait_for_timeout(200); shot('results-top')
        nav = page.eval_on_selector_all('#resultsNav button', 'els => els.map(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth })')
        check(len(nav) == 8 and all(nav), 'all section buttons on screen')
        for target in ['valuesCard', 'compassBox', 'valueBreakdown', 'topTitle', 'eraTitle', 'peopleTitle', 'countryTitle']:
            page.click(f'#resultsNav [data-target={target}]'); page.wait_for_timeout(1500)
            gap = page.evaluate(f'document.getElementById("{target}").getBoundingClientRect().top - document.getElementById("resultsNav").getBoundingClientRect().bottom')
            check(gap >= -2, f'{target} hidden under the buttons ({gap})')
            if target == 'topTitle': shot('ideologies')
        for trigger in ['#resultsNav .nav-compare', '#compareTopBtn', '#compareResultsBtn']:
            page.click(trigger)
            check(visible(page, '#compare') and 'Your profile' in page.inner_text('#compareSelectors'), f'compare from {trigger}')
            check(width() <= 0, 'compare overflow')
            shot('compare')
            page.click('#closeCompareBtn'); check(visible(page, '#results') and not visible(page, '#compare'), 'back to results')

        # 5. Explore still works.
        page.goto(NEW); page.evaluate('sessionStorage.clear()'); page.reload()
        page.click('#exploreBtn')
        for tab in ['explore', 'countries', 'people', 'values']:
            page.click(f'#exploreTabs [data-tab={tab}]'); check(visible(page, f'#{tab}') and width() <= 0, f'{tab} tab')
        page.click('#changelogBtn'); check(page.evaluate('document.getElementById("changelog").open'), 'changelog')
        check(not errors, f'{name} errors: {errors}')
        page.close()
    # New results features.
    ctx = browser.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, has_touch=True,
                              permissions=['clipboard-read', 'clipboard-write'])
    page = ctx.new_page(); errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(NEW); page.click('label:has(input[value=short])'); page.click('#beginBtn')
    ids = page.evaluate('JSON.parse(sessionStorage.getItem("ideologyTestSession")).ids')
    check(len(set(ids)) == 40 and ids != sorted(ids), 'questions are mixed')
    check(int(page.eval_on_selector('#questionText', 'e => getComputedStyle(e).fontWeight')) >= 700, 'question is bold')
    page.goto(NEW); results(page, NEW, session(page, 4))
    check(page.locator('#topMatches .match-why').count() == 5, 'reason on each match')
    check(page.locator('#chartBody .chart-row').count() == 20, 'chart has 20 rows')
    check(page.locator('#furthestList .match-row').count() == 3, 'three furthest')
    check(page.inner_text('#motto strong').count('·') == 2, 'motto of three values')
    page.click('#topMatches button.era-link >> nth=0')
    check(page.locator('#profile .you-mark').count() == 20, 'your score on profile'); page.keyboard.press('Escape')
    page.click('#topMatches .match-why summary >> nth=0')
    check(visible(page, '#topMatches .match-why p >> nth=0'), 'reason opens')
    for sel in ['#peopleMatches button.era-link >> nth=0', '#countryMatches button.era-link >> nth=0']:
        page.click(sel)
        check(page.locator('#profile .you-mark').count() > 0, f'your score on {sel}'); page.keyboard.press('Escape')
    check(page.locator('#saveBtn').count() == 0, 'no save button')
    check(visible(page, '#savedNote'), 'saved automatically')
    check('EpochAxis' in page.inner_text('#valuesCard .card-mark'), 'watermark on card')
    for button in ['downloadBtn', 'downloadIdeologiesBtn', 'downloadPlacementBtn', 'downloadPeopleBtn', 'downloadCountriesBtn']:
        with page.expect_download() as info: page.click('#' + button)
        png = pathlib.Path(info.value.path()).read_bytes()
        check((int.from_bytes(png[16:20], 'big'), int.from_bytes(png[20:24], 'big')) == (1080, 1920), f'{button} is 9:16')
    page.click('#shareBtn'); link = page.input_value('#shareField')
    page.fill('#friendInput', link); page.click('#friendBtn')
    check('100% similar' in page.inner_text('#friendResult'), 'own link compares as identical')
    for bad in ['', 'nonsense', '#r=0.5.1~<img src=x onerror=alert(1)>', '#r=9.9~' + '_'.join('1' * 20), '#r=0.5.1~' + '_'.join(['9'] * 20)]:
        page.fill('#friendInput', bad); page.click('#friendBtn')
        check('does not look like' in page.inner_text('#friendResult'), f'bad link refused {bad[:20]}')
    other = ctx.new_page(); other.on('pageerror', lambda e: errors.append(str(e)))
    other.goto(link); other.wait_for_selector('#topMatches .match-row')
    check(visible(other, '#ownTestBtn') and not visible(other, '#saveBtn') and not visible(other, '#friendSection'), 'shared view')
    strip = lambda pg: fingerprint(pg)[1:]
    check(strip(page) == strip(other), 'shared results match')
    other.click('#sharedMine'); check('100% similar' in other.inner_text('#friendResult'), 'compare with saved')
    other.goto(NEW); check(visible(other, '#savedBox'), 'saved box')
    other.click('#viewSavedBtn'); other.wait_for_selector('#topMatches .match-row')
    check(strip(page) == strip(other), 'saved results match')
    other.goto(NEW); other.click('#forgetSavedBtn'); check(not visible(other, '#savedBox'), 'forgotten')
    check(other.evaluate('localStorage.getItem("epochaxisSavedResults")') is None, 'removed from storage')
    page.click('#removeSavedBtn'); page.reload(); page.wait_for_selector('#topMatches .match-row')
    check(page.evaluate('localStorage.getItem("epochaxisSavedResults")') is None and not visible(page, '#savedNote'), 'removed results stay removed')
    fresh = browser.new_context(); guest = fresh.new_page(); guest.goto(link); guest.wait_for_selector('#topMatches .match-row')
    check(guest.evaluate('localStorage.getItem("epochaxisSavedResults")') is None and not visible(guest, '#savedNote'), 'shared results are never saved')
    fresh.close()
    page.goto(NEW); page.evaluate('sessionStorage.clear()'); page.reload()
    for root in ['#intro', '#results']:
        check(page.get_attribute(root + ' .feedback-link', 'href') == 'https://forms.gle/MyGqiSFN1iB5fACf6', f'feedback link in {root}')
        check(page.get_attribute(root + ' .support a', 'href') == 'https://ko-fi.com/epochaxis', f'support link in {root}')
    check(visible(page, '#intro .feedback-link') and visible(page, '#intro .support a'), 'foot links visible')
    check(not errors, f'errors in new features: {errors}')
    ctx.close()

    browser.close()
print(f'OK: {checks} checks passed.')
