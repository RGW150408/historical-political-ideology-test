import { keyFor, questionFor, DONT_KNOW } from './bank.js';

/* Answers run from -3 to +3; domain scores run from -5 to +5. */
const SCALE = 5 / 3;

export { keyFor };

/* Matching needs scores in at least this many of the 20 domains. */
export const MIN_DOMAINS = 15;
export const canMatch = scores => Object.keys(scores).length >= MIN_DOMAINS;

/* answers[i] is the answer to the question with id ids[i]. "Don't know" is
   left out. A domain gets a score only if at least half of its scoring
   questions in this test were answered; otherwise it has none (not zero). */
export function computeDomainScores(answers, ids, method) {
  const domains = {};
  ids.forEach((id, i) => {
    const key = keyFor(id, method);
    if (key === 0) return;
    const d = (domains[questionFor(id, method).domain] ??= { asked: 0, values: [] });
    d.asked++;
    if (answers[i] !== DONT_KNOW) d.values.push(answers[i] * key);
  });
  const scores = {};
  for (const [name, { asked, values }] of Object.entries(domains)) {
    if (values.length < Math.ceil(asked / 2)) continue;
    scores[name] = values.reduce((a,b)=>a+b,0) / values.length * SCALE;
  }
  return scores;
}

/* Matching is calculated in the original -3 to +3 units (user averages to 2
   decimals), so rankings and ties are exactly as before; the result is then
   expressed on the -5 to +5 scale. */
const round = (v, places) => Math.round(v * 10 ** places) / 10 ** places;
const userUnits = score => Math.round(round(score / SCALE, 9) * 100) / 100;
const profileUnits = value => round(value / SCALE, 3);

function baseDistance(userScores, profile) {
  let sum = 0, count = 0;
  for (const [domain, target] of Object.entries(profile)) {
    if (userScores[domain] !== undefined) {
      const diff = userUnits(userScores[domain]) - profileUnits(target);
      sum += diff * diff;
      count++;
    }
  }
  return count === 0 ? 999 : Math.sqrt(sum / count);
}

export function distance(userScores, profile) {
  const base = baseDistance(userScores, profile);
  return base === 999 ? base : base * SCALE;
}

/* Profiles marked "matchable: false" are never returned. */
export function findClosest(userScores, candidates, n=1) {
  const scored = candidates.filter(c => c.matchable !== false).map(c => ({ c, base: baseDistance(userScores, c.profile) }));
  scored.sort((a,b) => a.base - b.base);
  const result = scored.slice(0, n).map(({ c, base }) => ({ ...c, dist: base === 999 ? base : base * SCALE }));
  return n === 1 ? result[0] : result;
}
