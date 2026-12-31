/* The changelog opens in a dialog over the current screen, so nothing
   underneath is changed: a test in progress stays exactly as it was. */
import { CHANGELOG } from '../data/changelog.js';
import { escapeHTML } from './app.js';

export function openChangelog() {
  document.getElementById('changelogBody').innerHTML = CHANGELOG.map((entry, i) => `
    <details${i === 0 ? ' open' : ''}>
      <summary><strong>${escapeHTML(entry.version)}</strong> <span class="subtle-note">${escapeHTML(entry.status)}</span></summary>
      ${Object.entries(entry.sections).map(([title, items]) => `<h3>${escapeHTML(title)}</h3><ul>${items.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul>`).join('')}
    </details>`).join('') + '<p class="subtle-note">Changes before v0.5.0 were not recorded.</p>';
  document.getElementById('changelog').showModal();
}

export const closeChangelog = () => document.getElementById('changelog').close();
