/* The Explore area: one set of tabs over the four browsing pages. */
import { openExplore } from './explore.js';
import { openCountries } from './countriesView.js';
import { openPeople } from './peopleView.js';
import { openValues } from './valuesView.js';

const PAGES = { explore: openExplore, countries: openCountries, people: openPeople, values: openValues };
const byId = id => document.getElementById(id);

export function showExploreTabs(visible) {
  byId('exploreTabs').classList.toggle('hidden', !visible);
}

export function openTab(key) {
  for (const id of Object.keys(PAGES)) byId(id).classList.add('hidden');
  for (const button of byId('exploreTabs').querySelectorAll('button')) {
    const active = button.dataset.tab === key;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
  showExploreTabs(true);
  PAGES[key]();
}
