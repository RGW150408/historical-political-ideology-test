/* Shared pieces of the ideology and person detail pages. */
import { escapeHTML } from './app.js';

const BASIS = { D: 'Documented position', I: 'Interpretation', E: 'Estimate' };
const CONFIDENCE = { h: 'high', m: 'medium', l: 'low' };

export function noteHTML(note) {
  if (!note) return '';
  const [basis, confidence, reason] = note;
  return `<div class="domain-note">${BASIS[basis]} · ${CONFIDENCE[confidence]} confidence<br>${escapeHTML(reason)}</div>`;
}

export function sourceList(sources) {
  return `<ul class="period-list">${sources.map(s => `<li>${s.url
    ? `<a style="color:var(--accent)" href="${escapeHTML(s.url)}" target="_blank" rel="noopener">${escapeHTML(s.title)}</a>`
    : escapeHTML(s.title)}${s.retrieved ? '' : ' <span class="subtle-note">(not re-checked)</span>'}</li>`).join('')}</ul>`;
}

export function domainRows(domains, profile, notes, { DOMAIN_SCALE_LABELS, scaleLabel, formatScore }) {
  return domains.map(domain => {
    const val = profile[domain];
    const labels = DOMAIN_SCALE_LABELS[domain];
    const ends = `<div class="profile-ends"><span>${escapeHTML(labels[0])}</span><span>${escapeHTML(labels[3])}</span><span>${escapeHTML(labels[6])}</span></div>`;
    if (val === undefined) return `<div class="profile-row"><div class="profile-top"><strong>${escapeHTML(domain)}</strong><span class="profile-missing">No recorded position</span></div>${ends}</div>`;
    return `<div class="profile-row">
      <div class="profile-top"><strong>${escapeHTML(domain)}</strong><strong>${formatScore(val)} / 5</strong></div>
      <div class="profile-label">${escapeHTML(scaleLabel(domain, val))}</div>
      <div class="profile-scale"><div class="profile-fill" style="width:${(val + 5) * 10}%"></div></div>
      ${ends}${noteHTML(notes?.[domain])}
    </div>`;
  }).join('');
}
