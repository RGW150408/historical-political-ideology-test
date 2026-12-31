/* Draws the results page and its actions: copy, download and section links.
   Everything shown is passed in or derived from the same data as matching. */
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
import { drawCard } from './cardImage.js';

const byId = id => document.getElementById(id);
let shown = null;   // what is on screen, for copy and download

export const meterHTML = percent => `<span class="sim-bar" aria-hidden="true"><i style="width:${percent}%"></i></span>`;

export function renderResults({ scores, versionLine, enough, top, eras, people, thinkers }) {
  const card = resolveValuesCard(scores, eras, thinkers);
  const matches = people.map(p => {
    const comparison = compareProfile(scores, p);
    return { ...p, similarity: similarity(p.dist), comparison, short: shortReason(comparison) };
  });
  shown = { card, scores, top, eras, matches, versionLine };
  byId('actionStatus').textContent = '';

  byId('valuesCard').innerHTML = valuesCardHTML(card, scores, matches);
  byId('valueBreakdown').innerHTML = valueBreakdownHTML(scores);
  byId('resultsLength').textContent = versionLine;

  byId('topMatches').innerHTML = enough
    ? top.map((m, i) => `<div class="match-row"><span class="name">${i + 1}. ${escapeHTML(m.name)}</span>${meterHTML(similarity(m.dist))}<span class="dist">distance ${m.dist.toFixed(2)}</span></div>`).join('')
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
          <div class="ideology-name">${i + 1}. ${escapeHTML(p.name)}</div>
          <div class="sim"><strong>${p.similarity}%</strong> similar</div>
        </div>
        ${meterHTML(p.similarity)}
        <p class="why">${escapeHTML(longReason(p.comparison))}</p>
        <div class="justification">${escapeHTML(p.desc)}</div>
        <p class="subtle-note">distance ${p.dist.toFixed(2)} · based on ${Object.keys(p.profile).length} of 20 domains${estimatedCount(p) ? ` (${estimatedCount(p)} estimated)` : ''} · ${escapeHTML(eraNames(p).join(', '))}</p>
      </div>`).join('') +
      '<p class="subtle-note">Similarity is 100% minus the typical gap between your scores and theirs, as a share of the ten-point scale. Similar positions are not an endorsement of anyone’s actions.</p>'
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

function downloadCard() {
  const status = byId('actionStatus');
  drawCard(shown).toBlob(blob => {
    if (!blob) { status.textContent = 'This browser could not make the image. A screenshot of the card will work.'; return; }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'my-political-values.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    status.textContent = 'Card image downloaded.';
  }, 'image/png');
}

export function initResultsControls({ retake }) {
  byId('copyBtn').addEventListener('click', async () => {
    const ok = await copyText(summaryText(shown));
    byId('actionStatus').textContent = ok ? 'Summary copied.' : 'Copying is blocked in this browser.';
  });
  byId('downloadBtn').addEventListener('click', downloadCard);
  byId('retakeTopBtn').addEventListener('click', retake);
  byId('resultsNav').addEventListener('click', e => {
    const button = e.target.closest('button[data-target]');
    if (button) byId(button.dataset.target).scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

