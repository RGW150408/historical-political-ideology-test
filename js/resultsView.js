/* Draws the results page and its actions: copy, download and section links.
   Everything shown is passed in or derived from the same data as matching. */
import { hasAxis } from './compass.js';
import { DOMAINS } from '../data/domains.js';
import { escapeHTML } from './app.js';
import { MIN_DOMAINS } from './matching.js';
import { eraNote, thinkerNote } from './eras.js';
import { estimatedCount } from './people.js';
import { eraNames } from './peopleView.js';
import { resolveValuesCard } from './valuesCard.js';
import { valuesCardHTML, valueBreakdownHTML } from './valuesCardView.js';
import { similarity, compareProfile, longReason, shortReason } from './similarity.js';
import { summaryText } from './summary.js';
import { fontsReady } from './imageKit.js';
import { drawCard, drawIdeologies, drawPlacement, drawPeople, drawCountries, drawCompass } from './cardImage.js';
import { dates } from './countries.js';
import { eraName } from './countriesView.js';
import { periods } from '../data/domains.js';

const byId = id => document.getElementById(id);
let shown = null;   // what is on screen, for copy and download

export const meterHTML = percent => `<span class="sim-bar" aria-hidden="true"><i style="width:${percent}%"></i></span>`;

export function renderResults({ scores, versionLine, enough, top, eras, people, thinkers, countries, countryEras }) {
  const card = resolveValuesCard(scores, eras, thinkers);
  const matches = people.map(p => {
    const comparison = compareProfile(scores, p);
    return { ...p, similarity: similarity(p.dist), comparison, short: shortReason(comparison) };
  });
  const places = countries.map(c => {
    const comparison = compareProfile(scores, c);
    return { ...c, similarity: similarity(c.dist), comparison, short: shortReason(comparison) };
  });
  const placement = eras.filter(r => r.match).map(r => ({ period: r.period, ideology: r.match, thinker: thinkers.find(t => t.period.key === r.period.key)?.match ?? null }));
  shown = { card, scores, top: enough ? top : [], placement, matches, countries: places, countryEras, versionLine };
  for (const [id, list] of [['downloadIdeologiesBtn', shown.top], ['downloadPlacementBtn', placement], ['downloadPeopleBtn', matches], ['downloadCountriesBtn', places], ['downloadCompassBtn', hasAxis(scores) ? [scores] : []]]) {
    byId(id).classList.toggle('hidden', !list.length);
  }
  byId('actionStatus').textContent = '';
  byId('sectionStatus').textContent = '';

  byId('valuesCard').innerHTML = valuesCardHTML(card, scores, matches, places);
  byId('valueBreakdown').innerHTML = valueBreakdownHTML(scores);
  byId('resultsLength').textContent = versionLine;
  document.querySelector('.distance-note').classList.toggle('hidden', !enough);

  byId('topMatches').innerHTML = enough
    ? top.map((m, i) => `<div class="match-row"><span class="name">${i + 1}. <button type="button" class="era-link" data-kind="ideology" data-id="${escapeHTML(m.id)}" aria-haspopup="dialog">${escapeHTML(m.name)}</button></span>${meterHTML(similarity(m.dist))}<span class="dist">distance ${m.dist.toFixed(2)}</span><details class="match-why"><summary>Why this match</summary><p>${escapeHTML(longReason(compareProfile(scores, m), 'it'))}</p></details></div>`).join('')
    : `<p class="subtle-note">No matches are shown: only ${Object.keys(scores).length} of ${DOMAINS.length} domains had enough answers, and matching needs at least ${MIN_DOMAINS}.</p>`;

  const thinkerFor = new Map(thinkers.map(t => [t.period.key, t]));
  const half = (label, kind, match, body, note) => `<div class="era-half">
      <span class="era-label">${label}</span>
      ${match ? `<button type="button" class="era-link" data-kind="${kind}" data-id="${escapeHTML(match.id)}" aria-haspopup="dialog">${escapeHTML(match.name)}</button>` : '<div class="ideology-name">No eligible match</div>'}
      ${body}
      ${note ? `<p class="era-note">${escapeHTML(note)}</p>` : ''}
    </div>`;
  byId('periodResults').innerHTML = eras.filter(r => r.match).map(result => {
    const { period, match } = result;
    const thinker = thinkerFor.get(period.key);
    const person = thinker?.match;
    return `<div class="period-card" data-era="${period.key}">
        <h3>${escapeHTML(period.name)}</h3>
        <div class="era-pair">
          ${half('Closest ideology', 'ideology', match, `<div class="justification">${escapeHTML(match.desc)}</div>`, eraNote(result))}
          ${half('Closest thinker', 'person', person, person ? `<div class="justification"><strong>${similarity(person.dist)}% similar.</strong> ${escapeHTML(person.desc)}</div>` : '', thinker ? thinkerNote(thinker) : '')}
        </div>
      </div>`;
  }).join('');

  byId('peopleMatches').innerHTML = matches.length
    ? matches.map((p, i) => `<div class="period-card person-card">
        <div class="person-head">
          <div class="ideology-name">${i + 1}. <button type="button" class="era-link" data-kind="person" data-id="${escapeHTML(p.id)}" aria-haspopup="dialog">${escapeHTML(p.name)}</button></div>
          <div class="sim"><strong>${p.similarity}%</strong> similar</div>
        </div>
        ${meterHTML(p.similarity)}
        <p class="why">${escapeHTML(longReason(p.comparison))}</p>
        <div class="justification">${escapeHTML(p.desc)}</div>
        <p class="subtle-note">distance ${p.dist.toFixed(2)} · based on ${Object.keys(p.profile).length} of 20 domains${estimatedCount(p) ? ` (${estimatedCount(p)} estimated)` : ''} · ${escapeHTML(eraNames(p).join(', '))}</p>
      </div>`).join('') +
      '<p class="subtle-note">Similarity is 100% minus the typical gap between your scores and theirs, as a share of the ten-point scale. Similar positions are not an endorsement of anyone’s actions.</p>'
    : '<p class="subtle-note">No matches are shown, because too few domains had enough answers.</p>';

  const link = c => `<button type="button" class="era-link" data-kind="country" data-id="${escapeHTML(c.id)}" aria-haspopup="dialog">${escapeHTML(c.name)}</button>`;
  byId('countryMatches').innerHTML = places.length
    ? places.map((c, i) => `<div class="period-card person-card">
        <div class="person-head">
          <div class="country-name">${i + 1}. ${link(c)}</div>
          <div class="sim"><strong>${c.similarity}%</strong> similar</div>
        </div>
        <p class="subtle-note">${escapeHTML(c.type)} · ${dates(c)} · ${escapeHTML(eraName(c.era))}</p>
        ${meterHTML(c.similarity)}
        <p class="why">${escapeHTML(longReason(c.comparison, 'it'))}</p>
        <div class="justification">${escapeHTML(c.desc)}</div>
      </div>`).join('') +
      `<h4 class="era-countries-title">Closest in each era</h4>
      <ul class="era-countries">${countryEras.filter(r => r.match).map(({ period, match }) => `<li data-era="${period.key}"><span class="era-label">${escapeHTML(period.name)}</span>${link(match)}<span class="subtle-note">${dates(match)} · ${similarity(match.dist)}% similar</span></li>`).join('')}</ul>
      <p class="subtle-note">The five above show each state once, across all ${periods.length} eras. A resemblance in policy and institutions is not an endorsement of a state or its actions. Select a name to read its profile and sources.</p>`
    : '<p class="subtle-note">No matches are shown, because too few domains had enough answers.</p>';
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let done = false;
  try { done = document.execCommand('copy'); } catch { /* not allowed */ }
  area.remove();
  return done;
}

async function download(draw, filename, what) {
  const status = byId('actionStatus');
  const say = message => { status.textContent = message; byId('sectionStatus').textContent = message; };
  await fontsReady();
  draw(shown).toBlob(blob => {
    if (!blob) { say('This browser could not make the image. A screenshot will work.'); return; }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    say(`${what} downloaded.`);
  }, 'image/png');
}

export function initResultsControls({ retake }) {
  byId('copyBtn').addEventListener('click', async () => {
    const ok = await copyText(summaryText(shown));
    byId('actionStatus').textContent = ok ? 'Summary copied.' : 'Copying is blocked in this browser.';
  });
  byId('downloadBtn').addEventListener('click', () => download(drawCard, 'my-political-values.png', 'Card image'));
  for (const [id, draw, name, what] of [
    ['downloadCompassBtn', drawCompass, 'my-political-compass.png', 'Compass image'],
    ['downloadIdeologiesBtn', drawIdeologies, 'my-closest-ideologies.png', 'Ideologies image'],
    ['downloadPlacementBtn', drawPlacement, 'my-historical-placement.png', 'Historical placement image'],
    ['downloadPeopleBtn', drawPeople, 'my-closest-philosophers-and-politicians.png', 'Philosophers and politicians image'],
    ['downloadCountriesBtn', drawCountries, 'my-closest-historical-countries.png', 'Historical countries image']
  ]) byId(id).addEventListener('click', e => { e.target.after(byId('sectionStatus')); download(draw, name, what); });
  byId('retakeTopBtn').addEventListener('click', retake);
  byId('resultsNav').addEventListener('click', e => {
    const button = e.target.closest('button[data-target]');
    if (button) byId(button.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

