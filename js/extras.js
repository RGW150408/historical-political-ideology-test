/* Results features: share and save, a scores chart, a motto,
   furthest matches, friend comparison and your scores on profiles. All of it
   reads the 20 domain scores; none of it changes scoring or matching. */
import { DOMAINS, DOMAIN_SCALE_LABELS, formatScore, scaleLabel } from '../data/domains.js';
import { VALUES } from '../data/valuesCard.config.js';
import { resolveValuesCard } from './valuesCard.js';
import { findClosest } from './matching.js';
import { compareProfile, longReason, similarity } from './similarity.js';
import { SUPPORTED_VERSIONS } from './version.js';
import { escapeHTML } from './app.js';
import { compassHTML } from './compass.js';

const SAVED_KEY = 'epochaxisSavedResults';
const byId = id => document.getElementById(id);
const pct = v => (v + 5) * 10;
let current = null;   // { scores, method }

export const currentResults = () => current;

/* ---- Codes: "method~score_score_…" in DOMAINS order, "x" = not scored --- */
export const encodeResults = ({ scores, method }) =>
  `${method}~${DOMAINS.map(d => scores[d] === undefined ? 'x' : scores[d]).join('_')}`;

export function decodeResults(text) {
  const match = /(?:^|#r=)([\d.]+)~([-\d._x]+)\s*$/.exec(String(text ?? '').trim());
  if (!match || !SUPPORTED_VERSIONS.includes(match[1])) return null;
  const parts = match[2].split('_');
  if (parts.length !== DOMAINS.length) return null;
  const scores = {};
  for (const [i, part] of parts.entries()) {
    if (part === 'x') continue;
    const v = Number(part);
    if (!part || !Number.isFinite(v) || Math.abs(v) > 5.000001) return null;
    scores[DOMAINS[i]] = v;
  }
  return { method: match[1], scores };
}

export const shareLink = () => `${location.origin === 'null' ? location.href.split('#')[0] : location.origin + location.pathname}#r=${encodeResults(current)}`;

/* ---- Saved on this device ------------------------------------------- */
export function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_KEY));
    const results = saved && decodeResults(saved.code);
    return results ? { ...results, date: saved.date } : null;
  } catch { return null; }
}
export function saveResults() {
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify({ code: encodeResults(current), date: new Date().toISOString().slice(0, 10) }));
    return true;
  } catch { return false; }
}
/* Removing also stops this same result being saved again on a reload. */
const REMOVED_KEY = 'epochaxisRemovedResults';
export function forgetSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_KEY));
    const code = saved?.code ?? (current && encodeResults(current));
    if (code) sessionStorage.setItem(REMOVED_KEY, code);
    localStorage.removeItem(SAVED_KEY);
  } catch { /* nothing stored */ }
}
/* Called when you finish your own test. False if nothing was saved. */
export function autoSave() {
  try { if (sessionStorage.getItem(REMOVED_KEY) === encodeResults(current)) return false; } catch { /* carry on */ }
  return saveResults();
}

/* ---- Results extras -------------------------------------------------- */
function motto(scores) {
  const values = resolveValuesCard(scores, []).values;
  const strength = v => VALUES.find(c => c.id === v.categoryId).domains.reduce((sum, d) => sum + Math.abs(scores[d] ?? 0), 0);
  return values.filter(v => v.id !== 'not-enough').sort((a, b) => strength(b) - strength(a)).slice(0, 3).map(v => v.label).join(' · ');
}

function chart(scores, closest) {
  return DOMAINS.map(d => {
    const v = scores[d], labels = DOMAIN_SCALE_LABELS[d], other = closest?.profile?.[d];
    const bar = v === undefined ? '' : `<i class="bar" style="left:${Math.min(50, pct(v))}%;width:${Math.abs(pct(v) - 50)}%"></i>`;
    const dot = other === undefined ? '' : `<i class="other" style="left:${pct(other)}%"></i>`;
    const said = v === undefined ? 'not enough answers' : `${formatScore(v)}, ${scaleLabel(d, v)}`;
    return `<div class="chart-row">
      <div class="chart-name"><strong>${escapeHTML(d)}</strong><span>${v === undefined ? 'No score' : formatScore(v)}</span></div>
      <div class="chart-track" role="img" aria-label="${escapeHTML(`${d}: ${said}`)}">${bar}${dot}</div>
      <div class="chart-ends"><span>${escapeHTML(labels[0])}</span><span>${escapeHTML(labels[6])}</span></div>
    </div>`;
  }).join('');
}

export function renderExtras({ scores, method, enough, candidates, top }) {
  current = { scores, method };
  const line = motto(scores);
  byId('motto').innerHTML = line ? `<span>Your motto</span><strong>${escapeHTML(line)}</strong><small>Your three most strongly held values from the card.</small>` : '';
  byId('compassBody').innerHTML = compassHTML(scores);
  const closest = enough ? top[0] : null;
  byId('chartBody').innerHTML = (closest ? `<p class="subtle-note">Bars show you. The white dot shows your closest ideology, ${escapeHTML(closest.name)}.</p>` : '') + chart(scores, closest);

  const far = enough ? findClosest(scores, candidates, candidates.length).slice(-3).reverse() : [];
  byId('furthest').classList.toggle('hidden', !far.length);
  byId('furthestList').innerHTML = far.map(m => `<div class="match-row"><span class="name"><button type="button" class="era-link" data-kind="ideology" data-id="${escapeHTML(m.id)}" aria-haspopup="dialog">${escapeHTML(m.name)}</button></span><span class="dist">distance ${m.dist.toFixed(2)}</span></div>`).join('');
  byId('friendResult').innerHTML = '';
  byId('friendInput').value = '';
}

/* ---- Friend comparison ----------------------------------------------- */
export function compareFriend(text) {
  const friend = decodeResults(text);
  const out = byId('friendResult');
  if (!friend) { out.innerHTML = '<p class="subtle-note">That does not look like an EpochAxis results link.</p>'; return false; }
  const shared = DOMAINS.filter(d => current.scores[d] !== undefined && friend.scores[d] !== undefined);
  if (!shared.length) { out.innerHTML = '<p class="subtle-note">You have no scored domains in common.</p>'; return false; }
  const distance = Math.sqrt(shared.reduce((s, d) => s + (current.scores[d] - friend.scores[d]) ** 2, 0) / shared.length);
  const reason = longReason(compareProfile(current.scores, { profile: friend.scores }), 'your friend');
  out.innerHTML = `<p class="friend-head"><strong>${similarity(distance)}% similar</strong> · distance ${distance.toFixed(2)}</p><p class="why">${escapeHTML(reason)}</p>` +
    shared.map(d => `<div class="chart-row">
      <div class="chart-name"><strong>${escapeHTML(d)}</strong><span>You ${formatScore(current.scores[d])} · Friend ${formatScore(friend.scores[d])}</span></div>
      <div class="chart-track" aria-hidden="true"><i class="you" style="left:${pct(current.scores[d])}%"></i><i class="other" style="left:${pct(friend.scores[d])}%"></i></div>
      <div class="chart-ends"><span>${escapeHTML(DOMAIN_SCALE_LABELS[d][0])}</span><span>${escapeHTML(DOMAIN_SCALE_LABELS[d][6])}</span></div>
    </div>`).join('') + '<p class="subtle-note">Blue is you, white is your friend.</p>';
  return true;
}

/* ---- Your scores on a profile opened from the results ---------------- */
export function markProfile(dialog) {
  if (!current) return;
  let marked = 0;
  for (const row of dialog.querySelectorAll('.profile-row')) {
    const domain = row.querySelector('.profile-top strong')?.textContent;
    const v = current.scores[domain], track = row.querySelector('.profile-scale');
    if (v === undefined || !track) continue;
    track.insertAdjacentHTML('beforeend', `<i class="you-mark" style="left:${pct(v)}%"></i>`);
    track.insertAdjacentHTML('beforebegin', `<div class="you-label">You: ${formatScore(v)} · ${escapeHTML(scaleLabel(domain, v))}</div>`);
    marked++;
  }
  if (marked) dialog.querySelector('.domain-profile-list')?.insertAdjacentHTML('beforebegin', '<p class="subtle-note">The white marker on each scale is your score.</p>');
}
