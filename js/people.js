/* Matching against historical and political figures. No page code, so that
   the validation script can use it too. */
import { PEOPLE } from '../data/people.js';
import { PEOPLE_PROFILES } from '../data/people-profiles.js';
import { distance, canMatch } from './matching.js';

/* A person needs values in at least this many of the 20 domains to be matched.
   The rest are listed in Explore only. */
export const MIN_PERSON_DOMAINS = 15;

export const people = PEOPLE.map(p => ({ ...p, ...PEOPLE_PROFILES[p.id] }));
export const estimatedCount = person => Object.values(person.notes ?? {}).filter(n => n[0] === 'E').length;
export const isMatchable = person => Object.keys(person.profile ?? {}).length >= MIN_PERSON_DOMAINS;

/* The same distance as for ideologies, over the domains both sides have.
   Closest first; equal distances in order of id. */
export function closestPeople(scores, n = 5, list = people) {
  if (!canMatch(scores)) return [];
  return list.filter(isMatchable)
    .map(p => ({ ...p, dist: distance(scores, p.profile) }))
    .sort((a, b) => Math.abs(a.dist - b.dist) > 1e-9 ? a.dist - b.dist : (a.id < b.id ? -1 : 1))
    .slice(0, n);
}
