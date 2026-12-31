/* The "Explore Philosophers and Politicians" page. */
import { DOMAINS, DOMAIN_SCALE_LABELS, scaleLabel, formatScore, periods, OTHER_LABEL } from '../data/domains.js';
import { people, isMatchable, estimatedCount, MIN_PERSON_DOMAINS } from './people.js';
import { escapeHTML } from './app.js';
import { domainRows, sourceList } from './profileView.js';
import { BIOGRAPHIES } from '../data/biographies.js';
import { EMPIRES_NOTES } from '../data/era-notes.js';

const BIO_HEADINGS = ['Background', 'Main ideas', 'Works and contributions', 'Political life and influence', 'How their views developed', 'Behind the scores'];

let era = 'all';
const byId = id => document.getElementById(id);
export const eraNames = person => [...person.eras.map(k => periods.find(p => p.key === k).name), ...(person.other ? [OTHER_LABEL] : [])];

export function openPeople() {
  byId('intro').classList.add('hidden');
  byId('people').classList.remove('hidden');
  byId('personDetail').classList.add('hidden');
  era = 'all';
  renderPeople();
  window.scrollTo({ top: 0 });
}

export function closePeople() {
  byId('people').classList.add('hidden');
  byId('intro').classList.remove('hidden');
  window.scrollTo({ top: 0 });
}

export function renderPeople() {
  const query = byId('personSearch').value.trim().toLowerCase();
  const tabs = byId('personTabs');
  tabs.innerHTML = '';
  for (const [key, name] of [['all', 'All'], ...periods.map(p => [p.key, p.name]), ['other', OTHER_LABEL]]) {
    const b = document.createElement('button');
    b.className = 'era-tab' + (era === key ? ' active' : '');
    b.textContent = name;
    b.addEventListener('click', () => { era = key; renderPeople(); });
    tabs.appendChild(b);
  }
  const items = people
    .filter(p => p.name.toLowerCase().includes(query) && (era === 'all' || (era === 'other' ? p.other : p.eras.includes(era))))
    .sort((a, b) => a.name.localeCompare(b.name));
  byId('personCount').textContent = `${items.length} of ${people.length} people shown`;
  const list = byId('personList');
  list.innerHTML = items.length ? '' : '<p class="subtle-note">No one matches this search.</p>';
  for (const p of items) {
    const b = document.createElement('button');
    b.className = 'ideology-entry';
    b.innerHTML = `${escapeHTML(p.name)}<small>${escapeHTML(eraNames(p).join(' · '))}</small>`;
    b.addEventListener('click', () => showPerson(p.id));
    list.appendChild(b);
  }
}

export function showPerson(id) {
  const panel = byId('personDetail');
  panel.innerHTML = personDetailHTML(id);
  panel.classList.remove('hidden');
  panel.scrollIntoView({ block: 'start' });
}

/* One person's page, used in Explore and from the results timeline. */
export function personDetailHTML(id) {
  const p = people.find(x => x.id === id);
  const count = Object.keys(p.profile).length;
  return `
    <div class="detail-head">
      <h3>${escapeHTML(p.name)}</h3>
      <button class="btn-secondary detail-close" data-action="close-detail">Close</button>
    </div>
    <section class="info-card">
      <p class="detail-desc">${escapeHTML(p.desc)}</p>
      ${(BIOGRAPHIES[p.id] ?? []).map((text, i) => `<h5>${BIO_HEADINGS[i]}</h5><p class="bio-text">${escapeHTML(text)}</p>`).join('')}
      <p class="subtle-note">${escapeHTML(p.roles.join(', '))}${p.lived ? ` · Lived: ${escapeHTML(p.lived)} · Main period of influence: ${escapeHTML(p.influence)}` : ''} · Period assessed: ${escapeHTML(p.period)}</p>
      <h5>Historical periods</h5>
      <ul class="period-list">${eraNames(p).map(n => `<li>${escapeHTML(n)}</li>`).join('')}</ul>
      ${EMPIRES_NOTES.people[id] ? `<p class="subtle-note"><strong>Why the Age of Empires:</strong> ${escapeHTML(EMPIRES_NOTES.people[id])}</p>` : ''}
      <h5>Sources</h5>
      ${sourceList(p.sources)}
    </section>
    <section class="info-card">
      <h4>Positions across the 20 domains</h4>
      <p class="subtle-note">${count} of 20 domains have a score.${estimatedCount(p) ? ` ${estimatedCount(p)} of them are estimates with no direct basis, marked “Estimate”.` : ''}${isMatchable(p) ? '' : ` At least ${MIN_PERSON_DOMAINS} are needed to appear in your matches, so this profile is for browsing only.`}
      Every number is a judgement, and these profiles are awaiting review.</p>
      <div class="domain-profile-list">${domainRows(DOMAINS, p.profile, p.notes, { DOMAIN_SCALE_LABELS, scaleLabel, formatScore })}</div>
    </section>`;
}

export function closePerson() {
  byId('personDetail').classList.add('hidden');
}
