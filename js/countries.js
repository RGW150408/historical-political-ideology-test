/* Closest historical countries. Its own data set, matched with the same
   distance as ideologies and people. It changes neither of those. No page code. */
import { COUNTRIES } from '../data/countries.js';
import { distance, canMatch } from './matching.js';

export const countries = COUNTRIES;

export const dates = c => c.from === c.to ? String(c.from) : `${c.from}–${c.to === 9999 ? 'present' : c.to}`;

/* Nearest first; equal distances are ordered by id, so results never vary. */
function ranked(scores, list = countries) {
  if (!canMatch(scores)) return [];
  return list.map(c => ({ ...c, dist: distance(scores, c.profile) }))
    .sort((a, b) => a.dist - b.dist || a.id.localeCompare(b.id));
}

/* The best matches overall, showing each state once (its closest period). */
export function closestCountries(scores, n = 5) {
  const seen = new Set();
  return ranked(scores).filter(c => !seen.has(c.polity) && seen.add(c.polity)).slice(0, n);
}

/* The best match inside each era, compared only with that era's entries. */
export function countriesByEra(scores, periods) {
  return periods.map(period => ({ period, match: ranked(scores, countries.filter(c => c.era === period.key))[0] ?? null }));
}

/* Domains scored from little evidence, named on the profile page. */
export const thinDomains = c => Object.keys(c.notes).filter(d => c.notes[d][0] === 'I' && c.notes[d][1] === 'l');
