/* "Explore Values": every value, the two domains behind it and all nine
   outcomes. Reads the same definitions as the "Your values" card. */
import { VALUES, THRESHOLD, BAND_NAMES } from '../data/valuesCard.config.js';
import { DOMAIN_SCALE_LABELS } from '../data/domains.js';
import { escapeHTML } from './app.js';

const BANDS = ['low', 'middle', 'high'];
const RANGE = { low: `−${THRESHOLD} or below`, middle: `between −${THRESHOLD} and +${THRESHOLD}`, high: `+${THRESHOLD} or above` };
/* The domain's own wording for each band: its two ends and its midpoint. */
const meaning = (domain, band) => DOMAIN_SCALE_LABELS[domain][{ low: 0, middle: 3, high: 6 }[band]];

function valueHTML(value) {
  const [a, b] = value.domains;
  const outcome = (x, y) => value.outcomes.find(o => o.when[a] === x && o.when[b] === y);
  const domains = value.domains.map(d => `<div class="value-domain"><strong>${escapeHTML(d)}</strong>
    <ul>${BANDS.map(band => `<li><span>${BAND_NAMES[band]} (${RANGE[band]})</span> ${band === 'middle' ? 'around' : 'towards'} “${escapeHTML(meaning(d, band))}”</li>`).join('')}</ul></div>`).join('');
  const grid = `<table class="value-table">
    <caption>${escapeHTML(a)} and ${escapeHTML(b)}: each pair of results gives one outcome.</caption>
    <tr class="value-table-head"><td></td>${BANDS.map(y => `<th scope="col">${BAND_NAMES[y]}</th>`).join('')}</tr>
    ${BANDS.map(x => `<tr><th scope="row"><span class="narrow-only">${escapeHTML(a)}: </span>${BAND_NAMES[x]}</th>${BANDS.map(y => `<td data-column="${escapeHTML(b)}: ${BAND_NAMES[y]}">${escapeHTML(outcome(x, y).label)}</td>`).join('')}</tr>`).join('')}
  </table>`;
  const list = value.outcomes.map(o => `<li><strong>${escapeHTML(o.label)}</strong>
    <span class="subtle-note">${BAND_NAMES[o.when[a]]} ${escapeHTML(a)} + ${BAND_NAMES[o.when[b]]} ${escapeHTML(b)}</span>
    <div>${escapeHTML(o.desc)}</div></li>`).join('');
  return `<article class="info-card" id="value-${value.id}">
    <h3>${escapeHTML(value.label)}</h3>
    <p>${escapeHTML(value.about)}</p>
    <p class="subtle-note">Read from two domains: <strong>${escapeHTML(a)}</strong> and <strong>${escapeHTML(b)}</strong>.</p>
    ${domains}
    <h4>How they combine</h4>
    ${grid}
    <details><summary>All nine outcomes and what they mean</summary><ul class="value-outcomes">${list}</ul></details>
  </article>`;
}

export function openValues() {
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('values').classList.remove('hidden');
  document.getElementById('valuesList').innerHTML = VALUES.map(valueHTML).join('');
  document.getElementById('valuesNav').innerHTML = VALUES.map(v => `<button class="era-tab" data-value="${v.id}">${escapeHTML(v.label)}</button>`).join('');
  window.scrollTo({ top: 0 });
}

export function showValue(id) {
  document.getElementById(`value-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function closeValues() {
  document.getElementById('values').classList.add('hidden');
  document.getElementById('intro').classList.remove('hidden');
  window.scrollTo({ top: 0 });
}
