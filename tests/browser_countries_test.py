#!/usr/bin/env python3
"""Browser checks for Closest Historical Countries and the downloadable images.
Run from the project root: python3 tests/browser_countries_test.py [screenshot-dir]
Needs Python Playwright with Chromium."""
import functools, http.server, json, random, struct, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
BUTTONS = {'downloadBtn': 'card', 'downloadIdeologiesBtn': 'ideologies', 'downloadPlacementBtn': 'placement',
           'downloadPeopleBtn': 'people', 'downloadCountriesBtn': 'countries', 'downloadCompassBtn': 'compass'}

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

def session(seed, answered=True):
    r = random.Random(seed)
    return json.dumps({'method': '0.5.2', 'length': 'long', 'ids': list(range(1, 161)), 'current': 159,
                       'answers': [r.randint(-3, 3) if answered else None for _ in range(160)], 'finished': True})

def open_results(page, data):
    page.goto(URL)
    page.evaluate('s => sessionStorage.setItem("ideologyTestSession", s)', data)
    page.reload()
    page.wait_for_selector('#valuesCard .value-grid')

def shot(target, name, **kw):
    if SHOTS: target.screenshot(path=str(SHOTS / name), **kw)

def no_overflow(page, where):
    wide = page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
    check(wide <= 0, f'{where}: page scrolls sideways by {wide}px')

with sync_playwright() as p:
    browser = p.chromium.launch()
    for label, size in (('desktop', {'width': 1280, 'height': 900}), ('mobile', {'width': 390, 'height': 844})):
        context = browser.new_context(viewport=size, accept_downloads=True, device_scale_factor=2 if label == 'mobile' else 1,
                                      is_mobile=label == 'mobile', has_touch=label == 'mobile')
        context.grant_permissions(['clipboard-read', 'clipboard-write'])
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: m.type == 'error' and 'favicon' not in m.location.get('url', '') and errors.append(m.text))

        # One Explore button on the main page, with four tabs.
        page.goto(URL)
        check(page.locator('#intro button:visible').all_inner_texts() == ['Start Test', 'Explore'], 'main page buttons')
        page.click('#exploreBtn')
        for tab, panel in (('Ideologies', 'explore'), ('Countries', 'countries'), ('Philosophers and Politicians', 'people'), ('Values', 'values')):
            page.click(f'#exploreTabs >> text={tab}')
            shown = [i for i in ('intro', 'explore', 'countries', 'people', 'values', 'compare') if page.locator(f'#{i}').is_visible()]
            check(shown == [panel], f'{tab} tab shows {shown}')
            check(page.locator('#exploreTabs .active').all_inner_texts() == [tab], f'{tab} marked active')
            no_overflow(page, f'{tab} tab')
            shot(page, f'{label}-explore-{panel}.png')
            page.click(f'#{panel} >> button:text-is("Back")')
            check(page.locator('#intro').is_visible() and not page.locator('#exploreTabs').is_visible(), f'{tab}: Back')
            page.click('#exploreBtn')
        page.click('#exploreTabs >> text=Countries')
        check(page.locator('#countryList .ideology-entry').count() == 145, 'all countries listed')
        page.click('#countryTabs >> text=Cold War')
        check(page.locator('#countryList .ideology-entry').count() == 12, 'Cold War countries')
        page.click('#countryTabs >> text=All eras')
        page.fill('#countrySearch', 'sweden')
        check(page.locator('#countryList .ideology-entry').count() == 4, 'search countries')
        page.locator('#countryList .ideology-entry').first.click()
        check(page.locator('#countryDetail .profile-row').count() == 20, 'country page from Explore')
        no_overflow(page, 'country page')
        page.click('#countryDetail [data-action="close-detail"]')
        check(not page.locator('#countryDetail').is_visible(), 'country page closes')
        page.click('#exploreTabs >> text=Ideologies')
        page.click('#openCompareBtn')
        check(not page.locator('#exploreTabs').is_visible(), 'no tabs while comparing')
        page.click('#closeCompareBtn')
        check(page.locator('#exploreTabs').is_visible() and page.locator('#explore').is_visible(), 'tabs return after comparing')

        open_results(page, session(11))
        card = page.locator('#valuesCard .value-countries li')
        check(card.count() == 3, 'three countries on the card')
        for text in card.all_inner_texts():
            check('%' in text and any(ch.isdigit() for ch in text), f'card entry {text!r}')
        rows = page.locator('#countryMatches .person-card')
        check(rows.count() == 5, 'five countries in the section')
        check(page.locator('#countryMatches .era-countries li').count() == 8, 'one country per era')
        names = page.locator('#countryMatches .person-card .era-link').all_inner_texts()
        check([t.split('\n')[0].split('. ', 1)[-1] for t in card.locator('.vp-name').all_inner_texts()] == names[:3], 'card matches section')
        no_overflow(page, 'results')
        shot(page.locator('#valuesCard'), f'{label}-card.png')
        shot(page.locator('#countryMatches'), f'{label}-countries-section.png')

        # Every country profile opens, with 20 domains and sources.
        ids = page.evaluate("async () => (await import('./js/countries.js')).countries.map(c => c.id)")
        for country in ids:
            page.evaluate('''async id => { const m = await import('./js/countriesView.js');
                const d = document.getElementById('profile'); d.innerHTML = m.countryDetailHTML(id); if (!d.open) d.showModal(); }''', country)
            check(page.locator('#profile .profile-row').count() == 20, f'{country}: 20 domains')
            check(page.locator('#profile .period-list li').count() >= 1, f'{country}: sources')
            check(page.evaluate('(() => { const d = document.getElementById("profile"); return d.scrollWidth - d.clientWidth })()') <= 0, f'{country}: profile too wide')
        page.click('#profile [data-action="close-detail"]')
        page.locator('#countryMatches .person-card .era-link').first.click()
        check(page.locator('#profile h3').inner_text() == names[0], 'name opens its profile')
        shot(page, f'{label}-country-profile.png')
        page.click('#profile [data-action="close-detail"]')

        page.click('#copyBtn')
        check('Closest historical countries' in page.evaluate('navigator.clipboard.readText()'), 'summary has countries')

        for button, what in BUTTONS.items():
            with page.expect_download() as got:
                page.click(f'#{button}')
            path = (SHOTS / f'{label}-{what}-export.png') if SHOTS else Path(got.value.path())
            if SHOTS: got.value.save_as(path)
            data = path.read_bytes()
            check(data[:8] == b'\x89PNG\r\n\x1a\n', f'{what}: not a PNG')
            width, height = struct.unpack('>II', data[16:24])
            check(width == 1080 and height == 1920, f'{what}: {width}x{height}')
        no_overflow(page, 'after downloads')
        shot(page, f'{label}-results-full.png', full_page=True)

        # No text in any image runs past its edges, including very long names.
        over = page.evaluate('''async () => {
            const images = await import('./js/cardImage.js');
            const seen = [];
            const real = CanvasRenderingContext2D.prototype.fillText;
            CanvasRenderingContext2D.prototype.fillText = function (t, x, y) {
                // cards are scaled to fit 9:16, so check where the text really lands
                const m = this.getTransform(), w = this.measureText(t).width, from = this.textAlign === 'center' ? x - w / 2 : x;
                const left = m.a * from + m.e, right = left + m.a * w;
                if (left < 0 || right > 1080 - 20 || m.d * y + m.f > this.canvas.height) seen.push(t);
                return real.call(this, t, x, y);
            };
            const long = 'An exceptionally long name of a federated commonwealth and empire ' + 'Unbrokenword'.repeat(12);
            const valueId = (await import('./data/valuesCard.config.js')).VALUES[0].id;
            const c = { id: 'x', name: long, from: 1800, to: 9999, era: 'empires', similarity: 99, short: long, dist: 0.1 };
            const m = { name: long, similarity: 88, short: long, desc: long, dist: 1.2, eras: ['empires'], comparison: { shared: 20, near: 1, alike: [], apart: [] } };
            const card = { values: Array.from({ length: 10 }, () => ({ category: long, label: long, categoryId: valueId })), eras: [{ era: 'Age of Empires (1871–1914)', ideology: long, thinker: long }] };
            const period = { key: 'empires', name: 'Age of Empires (1871–1914)' };
            const data = { card, scores: {}, top: [m], matches: [m], countries: [c], countryEras: [{ period, match: c }], placement: [{ period, ideology: m, thinker: m }] };
            for (const draw of ['drawCard', 'drawIdeologies', 'drawPlacement', 'drawPeople', 'drawCountries', 'drawCompass']) images[draw](data);
            CanvasRenderingContext2D.prototype.fillText = real;
            return seen;
        }''')
        check(not over, f'text outside the image: {over[:3]}')

        # With nothing answered there are no matches and no section buttons.
        open_results(page, json.dumps(dict(json.loads(session(1)), answers=['dk'] * 160)))
        check(page.locator('#valuesCard .value-countries').count() == 0, 'no countries without scores')
        check(page.locator('#countryMatches .person-card').count() == 0, 'no country rows without scores')
        for button in BUTTONS:
            check(page.locator(f'#{button}').is_visible() == (button == 'downloadBtn'), f'{button} visibility without scores')
        check(not errors, f'{label}: {errors}')
        context.close()
    browser.close()
server.shutdown()
print(f'OK: {checks} browser checks passed.')
