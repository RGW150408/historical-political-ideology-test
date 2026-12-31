/* The "Explore Countries" page and the profile page of one historical country. */
import { escapeHTML } from './app.js';
import { DOMAINS, DOMAIN_SCALE_LABELS, scaleLabel, formatScore, periods } from '../data/domains.js';
import { countries, dates, thinDomains } from './countries.js';
import { domainRows } from './profileView.js';

export const eraName = key => periods.find(p => p.key === key).name;

export function countryDetailHTML(id) {
  const c = countries.find(x => x.id === id);
  const thin = thinDomains(c);
  const sources = c.sources.map(s => `<li>${s.url
    ? `<a style="color:var(--accent)" href="${escapeHTML(s.url)}" target="_blank" rel="noopener">${escapeHTML(s.title)}</a>`
    : escapeHTML(s.title)}${s.retrieved ? ' <span class="subtle-note">(consulted)</span>' : ''}</li>`).join('');
  const part = (title, text) => `<h5>${title}</h5><p class="bio-text">${escapeHTML(text)}</p>`;
  return `
    <div class="detail-head">
      <h3>${escapeHTML(c.name)}</h3>
      <button class="btn-secondary detail-close" data-action="close-detail">Close</button>
    </div>
    <section class="info-card">
      <p class="subtle-note">${escapeHTML(c.type)} · ${dates(c)} · ${escapeHTML(eraName(c.era))}</p>
      <p class="detail-desc">${escapeHTML(c.desc)}</p>
      ${part('Government', c.government)}
      ${part('Economy and society', c.economy)}
      ${part('Political and philosophical character', c.principles)}
      ${part('Uncertainty and debate', c.uncertainty + (thin.length ? ` Evidence is thin for: ${thin.join(', ')}.` : ''))}
      <h5>Sources</h5>
      <ul class="period-list">${sources}</ul>
      <p class="subtle-note">${c.sources.some(s => s.retrieved)
        ? 'A source marked “consulted” was read at least as a search extract. That does not check every score.'
        : 'This profile is drawn from established scholarship and was not checked against these works while it was written.'}</p>
    </section>
    <section class="info-card">
      <h4>Positions across the 20 domains</h4>
      <p class="subtle-note">The scores describe the state’s institutions and policies in this period, not the views of the people who lived under it. Every number is a judgement, awaiting review.</p>
      <div class="domain-profile-list">${domainRows(DOMAINS, c.profile, c.notes, { DOMAIN_SCALE_LABELS, scaleLabel, formatScore })}</div>
    </section>`;
}

let era = 'all';
const byId = id => document.getElementById(id);

export function openCountries() {
  byId('intro').classList.add('hidden');
  byId('countries').classList.remove('hidden');
  byId('countryDetail').classList.add('hidden');
  era = 'all';
  renderCountries();
  window.scrollTo({ top: 0 });
}

export function renderCountries() {
  const query = byId('countrySearch').value.trim().toLowerCase();
  const tabs = byId('countryTabs');
  tabs.innerHTML = '';
  for (const [key, name] of [['all', 'All eras'], ...periods.map(p => [p.key, p.name])]) {
    const b = document.createElement('button');
    b.className = 'era-tab' + (era === key ? ' active' : '');
    b.textContent = name;
    b.addEventListener('click', () => { era = key; renderCountries(); });
    tabs.appendChild(b);
  }
  const items = countries
    .filter(c => c.name.toLowerCase().includes(query) && (era === 'all' || c.era === era))
    .sort((a, b) => a.name.localeCompare(b.name) || a.from - b.from);
  byId('countryCount').textContent = `${items.length} of ${countries.length} profiles shown`;
  const list = byId('countryList');
  list.innerHTML = items.length ? '' : '<p class="subtle-note">No country matches this search.</p>';
  for (const c of items) {
    const b = document.createElement('button');
    b.className = 'ideology-entry';
    b.innerHTML = `${escapeHTML(c.name)}<small>${dates(c)} · ${escapeHTML(eraName(c.era))}</small>`;
    b.addEventListener('click', () => showCountry(c.id));
    list.appendChild(b);
  }
}

function showCountry(id) {
  const panel = byId('countryDetail');
  panel.innerHTML = countryDetailHTML(id);
  panel.classList.remove('hidden');
  panel.scrollIntoView({ block: 'start' });
}

export function closeCountry() {
  byId('countryDetail').classList.add('hidden');
}

export function closeCountries() {
  byId('countries').classList.add('hidden');
  byId('intro').classList.remove('hidden');
  window.scrollTo({ top: 0 });
}
