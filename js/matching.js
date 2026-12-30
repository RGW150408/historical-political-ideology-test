import { QUESTION_KEYS, questions } from '../data/questions.js';

export function computeDomainScores(answers) {
  const domains = {};
  questions.forEach((q,i) => {
    if (!domains[q.domain]) domains[q.domain] = [];
    const key = QUESTION_KEYS[q.domain][i % 8];
    if (key !== 0) domains[q.domain].push(answers[i] * key);
  });
  const scores = {};
  for (const [d, vals] of Object.entries(domains)) {
    scores[d] = Math.round((vals.reduce((a,b)=>a+b,0)/vals.length)*100)/100;
  }
  return scores;
}

export function distance(userScores, profile) {
  let sum = 0, count = 0;
  for (const [domain, target] of Object.entries(profile)) {
    if (userScores[domain] !== undefined) {
      const diff = userScores[domain] - target;
      sum += diff * diff;
      count++;
    }
  }
  return count === 0 ? 999 : Math.sqrt(sum / count);
}

export function findClosest(userScores, candidates, n=1) {
  const scored = candidates.map(c => ({...c, dist: distance(userScores, c.profile)}));
  scored.sort((a,b) => a.dist - b.dist);
  return n === 1 ? scored[0] : scored.slice(0, n);
}
