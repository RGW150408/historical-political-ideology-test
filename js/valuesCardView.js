/* Draws the "Your values" card. */
import { escapeHTML } from './app.js';
import { VALUES, BAND_NAMES, bandOf } from '../data/valuesCard.config.js';
import { scaleLabel } from '../data/domains.js';
import { dates } from './countries.js';
import { miniCompassHTML, hasAxis } from './compass.js';
import { eraName } from './countriesView.js';

/* "The Enlightenment (≈ 1680–1789)" -> name and years. */
export function splitEra(label) {
  const [, name, years = ''] = /^(.*?)(?:\s*\((.*)\))?$/.exec(label);
  return { name, years };
}

/* Short era names for the card's timeline. */
const SHORT = { 'The Enlightenment': 'Enlightenment', 'Industrial Revolution': 'Industry', 'Age of Revolutions': 'Revolutions',
  'Age of Empires': 'Empires',
  'World War I & Interwar Period': 'Interwar', 'World War II': 'WWII', 'Cold War': 'Cold War', 'Contemporary Age': 'Today' };

/* A small track showing where one domain score sits, low to high. */
function marker(domain, score) {
  const label = score === undefined ? `${domain}: not enough answers` : `${domain}: ${scaleLabel(domain, score)}`;
  return `<i class="mark" role="img" aria-label="${escapeHTML(label)}" title="${escapeHTML(label)}">${
    score === undefined ? '' : `<b style="left:${(score + 5) * 10}%"></b>`}</i>`;
}

export function valuesCardHTML({ values, eras }, scores, people, countries = []) {
  const cell = v => `<div class="value-cell"><span>${escapeHTML(v.category)}</span><strong>${escapeHTML(v.label)}</strong>
    <div class="marks">${VALUES.find(c => c.id === v.categoryId).domains.map(d => marker(d, scores[d])).join('')}</div></div>`;
  const era = e => {
    const { name, years } = splitEra(e.era);
    const line = (label, value) => `<span class="era-line"><em>${label}</em><span>${value}</span></span>`;
    return `<li><span class="era-when">${escapeHTML(years)}<small>${escapeHTML(SHORT[name] ?? name)}</small></span><span class="era-what">${
      line('Ideology', `<strong>${escapeHTML(e.ideology)}</strong>`)}${line('Thinker', escapeHTML(e.thinker ?? 'No eligible match'))}</span></li>`;
  };
  const person = p => `<li><div class="vp-line"><span class="vp-name">${escapeHTML(p.name)}</span><span class="vp-score">${p.similarity}%</span></div>
    <span class="sim-bar" aria-hidden="true"><i style="width:${p.similarity}%"></i></span><span class="vp-why">${escapeHTML(p.short)}</span></li>`;
  const country = c => `<li><div class="vp-line"><span class="vp-name">${escapeHTML(c.name)}</span><span class="vp-score">${c.similarity}%</span></div>
    <span class="sim-bar" aria-hidden="true"><i style="width:${c.similarity}%"></i></span><span class="vp-why">${dates(c)} · ${escapeHTML(SHORT[splitEra(eraName(c.era)).name])}${c.short ? ` · ${escapeHTML(c.short)}` : ''}</span></li>`;
  return `<div class="card-title"><h2>Your values</h2></div>
    <div class="value-grid">${values.map(cell).join('')}</div>
    <p class="card-key">Dots: the two scores behind each value, low → high.</p>
    ${hasAxis(scores) ? `<h3 class="card-section">Compass <small>and cultural scale</small></h3>${miniCompassHTML(scores)}` : ''}
    ${eras.length ? `<h3 class="card-section">Across history</h3><ul class="value-eras">${eras.map(era).join('')}</ul>` : ''}
    ${people.length ? `<div class="value-people"><h3 class="card-section">Closest philosophers and politicians <small>% similar</small></h3><ol>${people.slice(0, 3).map(person).join('')}</ol></div>` : ''}
    ${countries.length ? `<div class="value-people value-countries"><h3 class="card-section">Closest historical countries <small>% similar</small></h3><ol>${countries.slice(0, 3).map(country).join('')}</ol></div>` : ''}
    <p class="card-mark">EpochAxis</p>`;
}

/* All 20 domain results, grouped under the value each one feeds. */
export function valueBreakdownHTML(scores) {
  const row = domain => {
    const score = scores[domain];
    const text = score === undefined ? 'Not enough answers'
      : `${escapeHTML(scaleLabel(domain, score))} <em>${BAND_NAMES[bandOf(score)]}</em>`;
    return `<div class="breakdown-row"><span>${escapeHTML(domain)}</span><span>${text}</span>${marker(domain, score)}</div>`;
  };
  return `<h3>How your values were formed</h3>
    <p class="subtle-note">Each value combines the Low, Middle or High result of two domains.</p>
    <div class="breakdown-grid">${VALUES.map(v => `<div class="breakdown-group"><h4>${escapeHTML(v.label)}</h4>${v.domains.map(row).join('')}</div>`).join('')}</div>`;
}
