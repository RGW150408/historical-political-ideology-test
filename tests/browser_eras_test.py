#!/usr/bin/env python3
"""Browser checks for the eight eras and era thinkers.
Run from the project root: python3 tests/browser_eras_test.py [screenshot-dir]
Needs Python Playwright with Chromium."""
import collections, functools, http.server, json, random, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
ERAS = ['The Enlightenment', 'Industrial Revolution', 'Age of Revolutions', 'Age of Empires',
        'World War I & Interwar Period', 'World War II', 'Cold War', 'Contemporary Age']

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/'
checks = 0

def check(ok, what):
    global checks
    checks += 1
    if not ok: raise AssertionError(what)

def session(seed, method='0.5.2'):
    r = random.Random(seed)
    return json.dumps({'method': method, 'length': 'long', 'ids': list(range(1, 161)), 'current': 159,
                       'answers': [r.randint(-3, 3) for _ in range(160)], 'finished': True})

def shot(target, name, **kw):
    if SHOTS: target.screenshot(path=str(SHOTS / name), **kw)

def open_results(page, seed, method='0.5.2'):
    page.goto(URL)
    page.evaluate('s => sessionStorage.setItem("ideologyTestSession", s)', session(seed, method))
    page.reload()
    page.wait_for_selector('#periodResults .period-card')

def read_results(page):
    card = page.eval_on_selector_all('#valuesCard .value-eras li', '''els => els.map(li => ({
        ideology: li.querySelectorAll('.era-line > span')[0].textContent,
        thinker: li.querySelectorAll('.era-line > span')[1].textContent }))''')
    line = page.eval_on_selector_all('#periodResults .period-card', '''els => els.map(c => ({
        era: c.querySelector('h3').textContent,
        ideology: c.querySelector('[data-kind=ideology]')?.textContent,
        thinker: c.querySelector('[data-kind=person]')?.textContent }))''')
    return card, line

def check_results(page):
    card, line = read_results(page)
    check(len(card) == 8 and len(line) == 8, 'eight eras on card and timeline')
    check([x['era'].split(' (')[0] for x in line] == ERAS, f'era order {[x["era"] for x in line]}')
    check(all(x['ideology'] and x['thinker'] for x in line), 'every era has ideology and thinker')
    check([(c['ideology'], c['thinker']) for c in card] == [(x['ideology'], x['thinker']) for x in line], 'card equals timeline')
    for key in ('ideology', 'thinker'):
        check(max(collections.Counter(x[key] for x in line).values()) <= 2, f'{key} more than twice')
    return line

def no_overflow(page, where):
    wide = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
    check(wide <= 0, f'{where}: page scrolls sideways by {wide}px')

with sync_playwright() as p:
    browser = p.chromium.launch()
    for label, size in (('desktop', {'width': 1280, 'height': 900}), ('mobile', {'width': 390, 'height': 844})):
        context = browser.new_context(viewport=size, accept_downloads=True, device_scale_factor=2 if label == 'mobile' else 1)
        context.grant_permissions(['clipboard-read', 'clipboard-write'])
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: m.type == 'error' and 'favicon' not in m.location.get('url', '') and errors.append(m.text))

        page.goto(URL)
        check('239 ideologies · 8 historical eras' in page.inner_text('header'), 'header counts')

        # Explore Ideologies
        page.click('#exploreBtn')
        tabs = page.locator('#eraTabs .era-tab').all_inner_texts()
        check([t.split(' (')[0] for t in tabs] == ['All eras'] + ERAS, f'ideology tabs {tabs}')
        page.click('#eraTabs >> text=Age of Empires')
        count = page.locator('#ideologyList .ideology-entry').count()
        check(count >= 70, f'{count} empires ideologies')
        no_overflow(page, 'explore ideologies')
        page.evaluate('scrollTo({top: 0, behavior: "instant"})')
        shot(page, f'{label}-explore-ideologies.png')
        page.fill('#ideologySearch', 'pan-')
        names = page.locator('#ideologyList .ideology-entry').all_inner_texts()
        check(3 <= len(names) <= 6 and all('pan-' in n.lower() for n in names), f'search within era {names}')
        page.click('#ideologyList >> text=Pan-Africanism')
        detail = page.inner_text('#ideologyDetail')
        check('Age of Empires (1871–1914)' in detail and 'Why the Age of Empires' in detail and 'Contemporary Age' in detail, 'multi-era ideology page')
        page.fill('#ideologySearch', '')
        page.select_option('#browseMode', 'alpha')
        check(page.locator('#ideologyList .ideology-entry').count() == 243, 'alphabetical list')
        page.click('#closeExploreBtn')

        # Explore Philosophers and Politicians
        page.click('#exploreBtn'); page.click('#exploreTabs >> text=Philosophers and Politicians')
        tabs = page.locator('#personTabs .era-tab').all_inner_texts()
        check([t.split(' (')[0] for t in tabs][1:9] == ERAS, f'people tabs {tabs}')
        page.click('#personTabs >> text=Age of Empires')
        check(page.locator('#personList .ideology-entry').count() == 47, 'empires people')
        no_overflow(page, 'explore people')
        page.evaluate('scrollTo({top: 0, behavior: "instant"})')
        shot(page, f'{label}-explore-people.png')
        page.click('#personList >> text=W. E. B. Du Bois')
        detail = page.inner_text('#personDetail')
        for era in ('Age of Empires', 'Interwar', 'World War II', 'Cold War'):
            check(era in detail, f'Du Bois profile lacks {era}')
        check('Main period of influence: 1897–1963' in detail, 'influence dates')
        page.fill('#personSearch', 'marx')
        check(page.locator('#personList .ideology-entry').all_inner_texts()[0].startswith('Karl Marx'), 'people search')
        page.click('#closePeopleBtn')

        # Results: several answer sets, then one in detail
        for seed in range(12):
            open_results(page, seed)
            check_results(page)
        open_results(page, 7)
        first = check_results(page)
        page.reload(); page.wait_for_selector('#periodResults .period-card')
        check(check_results(page) == first, 'same answers give the same results')
        no_overflow(page, 'results')
        shot(page.locator('#valuesCard'), f'{label}-card.png')
        page.add_style_tag(content='.results-nav{display:none}')
        b = page.evaluate('() => { const r = document.getElementById("periodResults").getBoundingClientRect(); return {x: r.x, y: r.y + scrollY, width: r.width, height: r.height} }')
        shot(page, f'{label}-timeline.png', full_page=True,   # 10px margin keeps the timeline dots in frame
             clip={'x': b['x'] - 10, 'y': b['y'], 'width': b['width'] + 14, 'height': b['height']})

        for kind in ('ideology', 'person'):
            link = page.locator(f'#periodResults .period-card[data-era=empires] [data-kind={kind}]')
            name = link.inner_text()
            link.click()
            check(page.locator('#profile').evaluate('d => d.open'), f'{kind} dialog opens')
            text = page.inner_text('#profile')
            check(name in text and 'Age of Empires' in text, f'{kind} profile content')
            box = page.locator('#profile').bounding_box()
            check(box['width'] <= size['width'], 'dialog fits')
            page.click('#profile [data-action=close-detail]')
            check(not page.locator('#profile').evaluate('d => d.open'), 'dialog closes')
        check(check_results(page) == first, 'results kept after profiles')

        page.click('#copyBtn')
        page.wait_for_function('document.getElementById("actionStatus").textContent')
        copied = page.evaluate('navigator.clipboard.readText()')
        check(all(f"{x['ideology']}; thinker: {x['thinker']}" in copied for x in first), 'copied summary')
        with page.expect_download() as d:
            page.click('#downloadBtn')
        if SHOTS: d.value.save_as(str(SHOTS / f'{label}-download.png'))

        # A session saved by v0.5.0 keeps working and also gets the eighth era.
        open_results(page, 3, '0.5.0')
        check(page.locator('#periodResults .period-card').count() == 8, 'v0.5.0 session')
        check(not errors, f'{label} console errors: {errors}')
        context.close()
    browser.close()
server.shutdown()
print(f'OK: {checks} browser checks passed (desktop 1280px and mobile 390px).')
