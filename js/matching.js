import { QUESTION_KEYS, questions } from '../data/questions.js';

/* Answers run from -3 to +3; domain scores run from -5 to +5. */
const SCALE = 5 / 3;

/* Scoring direction by question id, taken from the question's position within
   its domain in the full bank. It does not depend on which questions a test
   uses or the order they are shown in. */
const KEY_BY_ID = new Map();
const seen = {};
for (const q of questions) {
  seen[q.domain] = seen[q.domain] ?? 0;
  KEY_BY_ID.set(q.id, QUESTION_KEYS[q.domain][seen[q.domain]++]);
}

export const keyFor = id => KEY_BY_ID.get(id);

/* answers[i] is the answer to the question with id ids[i].
   A domain with no scored question in the test gets no score. */
export function computeDomainScores(answers, ids) {
  const domainOf = new Map(questions.map(q => [q.id, q.domain]));
  const domains = {};
  ids.forEach((id, i) => {
    const key = keyFor(id);
    if (key === 0) return;
    (domains[domainOf.get(id)] ??= []).push(answers[i] * key);
  });
  const scores = {};
  for (const [d, vals] of Object.entries(domains)) {
    scores[d] = vals.reduce((a,b)=>a+b,0) / vals.length * SCALE;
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

export function findClosest(userScores, candidates, n=1) {
  const scored = candidates.map(c => ({ c, base: baseDistance(userScores, c.profile) }));
  scored.sort((a,b) => a.base - b.base);
  const result = scored.slice(0, n).map(({ c, base }) => ({ ...c, dist: base === 999 ? base : base * SCALE }));
  return n === 1 ? result[0] : result;
}
