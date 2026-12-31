/* Draws the "Your values" card. */
import { escapeHTML } from './app.js';
import { VALUES, BAND_NAMES, bandOf } from '../data/valuesCard.config.js';
import { scaleLabel } from '../data/domains.js';

export function valuesCardHTML({ values, eras }, people) {
  const cell = v => `<div class="value-cell"><span>${escapeHTML(v.category)}</span><strong>${escapeHTML(v.label)}</strong></div>`;
  return `<h2>Your values</h2>
    <div class="value-grid">${values.map(cell).join('')}</div>
    ${eras.length ? `<ul class="value-eras">${eras.map(e => `<li><span>${escapeHTML(e.era)}</span> — ${escapeHTML(e.ideology)}</li>`).join('')}</ul>` : ''}
    ${people.length ? `<div class="value-people"><span>Closest philosophers and politicians</span><ol>${people.slice(0, 3).map(p => `<li>${escapeHTML(p.name)}</li>`).join('')}</ol></div>` : ''}`;
}

/* All 20 domain results, grouped under the value each one feeds. */
export function valueBreakdownHTML(scores) {
  const row = domain => {
    const score = scores[domain];
    const text = score === undefined ? 'Not enough answers'
      : `${escapeHTML(scaleLabel(domain, score))} <em>${BAND_NAMES[bandOf(score)]}</em>`;
    return `<div class="breakdown-row"><span>${escapeHTML(domain)}</span><span>${text}</span></div>`;
  };
  return `<h3>How your values were formed</h3>
    <p class="subtle-note">Each value combines the Low, Middle or High result of two domains.</p>
    ${VALUES.map(v => `<div class="breakdown-group"><h4>${escapeHTML(v.label)}</h4>${v.domains.map(row).join('')}</div>`).join('')}`;
}
