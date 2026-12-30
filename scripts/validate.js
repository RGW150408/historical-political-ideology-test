#!/usr/bin/env node
// Data, selection and scoring checks. Run from anywhere: node scripts/validate.js
import { createHash } from 'node:crypto';
import { DOMAINS, periods, DOMAIN_SCALE_LABELS, SCALE_POSITIONS, scaleLabel, formatScore } from '../data/domains.js';
import { questions, QUESTION_KEYS, likert } from '../data/questions.js';
import { selectQuestionIds, TEST_LENGTHS, ORIGINAL_BANK_SIZE } from '../js/selection.js';
import { computeDomainScores, findClosest, keyFor } from '../js/matching.js';
import { ideologies } from '../data/ideologies.js';
import { HISTORY } from '../data/history.js';

const errors = [];
const fail = msg => errors.push(msg);
const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// 1. 320 questions: 16 per domain, 8 original then 8 added, each with a key.
if (questions.length !== 320) fail(`${questions.length} questions (expected 320)`);
questions.forEach((q, i) => {
  if (q.id !== i + 1) fail(`Question at position ${i + 1} has id ${q.id}`);
});
const textsSeen = new Set();
for (const q of questions) {
  const text = q.text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  if (textsSeen.has(text)) fail(`Question ${q.id}: duplicate text`);
  textsSeen.add(text);
}
DOMAINS.forEach((domain, d) => {
  const count = questions.filter(q => q.domain === domain).length;
  if (count !== 16) fail(`${domain}: ${count} questions (expected 16)`);
  const keys = QUESTION_KEYS[domain] ?? [];
  if (keys.length !== 16) fail(`${domain}: ${keys.length} entries in QUESTION_KEYS (expected 16)`);
  for (const start of [d * 8, ORIGINAL_BANK_SIZE + d * 8]) {
    if (questions.slice(start, start + 8).some(q => q.domain !== domain)) {
      fail(`${domain}: questions ${start + 1}-${start + 8} must all belong to this domain`);
    }
  }
  const added = keys.slice(8);
  if (added.some(k => k === 0) || added.reduce((a, b) => a + b, 0) !== 0) {
    fail(`${domain}: added questions must all score, half in each direction`);
  }
});

// The original 160 questions, their help text and keys must not change.
const originalHash = createHash('sha256').update(JSON.stringify([
  questions.slice(0, ORIGINAL_BANK_SIZE).map(q => [q.id, q.domain, q.text, q.help ?? '']),
  Object.entries(QUESTION_KEYS).map(([d, k]) => [d, k.slice(0, 8)])
])).digest('hex');
if (originalHash !== '12c9015393b9e01114a8d8a80a07e0ae344053d6606ea5b8eb40213b2c366b51') fail('The original 160 questions or their keys have changed');
for (const q of questions) {
  if (!DOMAINS.includes(q.domain)) fail(`Question ${q.id}: unknown domain "${q.domain}"`);
}
for (const [domain, keys] of Object.entries(QUESTION_KEYS)) {
  if (!DOMAINS.includes(domain)) fail(`QUESTION_KEYS: unknown domain "${domain}"`);
  if (keys.some(k => ![-1, 0, 1].includes(k))) fail(`QUESTION_KEYS["${domain}"]: keys must be -1, 0 or 1`);
}

// 2. Ideologies and HISTORY match one to one.
const names = new Set();
for (const { name } of ideologies) {
  if (names.has(name)) fail(`Duplicate ideology name: ${name}`);
  names.add(name);
  if (!has(HISTORY, name)) fail(`${name}: no HISTORY entry`);
}
for (const name of Object.keys(HISTORY)) {
  if (!names.has(name)) fail(`Orphaned HISTORY key: ${name}`);
}

// 3 and 4. Era keys exist; profile scores are numbers in [-3, 3].
const eraKeys = new Set(periods.map(p => p.key));
for (const { name, eras, profile } of ideologies) {
  for (const era of eras) {
    if (!eraKeys.has(era)) fail(`${name}: unknown era "${era}"`);
  }
  for (const [domain, score] of Object.entries(profile)) {
    if (!DOMAINS.includes(domain)) fail(`${name}: unknown profile domain "${domain}"`);
    if (!Number.isFinite(score) || score < -5 || score > 5) {
      fail(`${name}: ${domain} score ${JSON.stringify(score)} is not a number in [-5, 5]`);
    }
  }
  for (const domain of DOMAINS) {
    if (!has(profile, domain)) fail(`${name}: no score for ${domain}`);
  }
}
// Old-scale data would never go beyond 3.
if (!ideologies.some(i => Object.values(i.profile).some(v => Math.abs(v) === 5))) {
  fail('No ideology reaches 5 or -5: profiles may still be on the old scale');
}

// 5. Seven distinct labels per domain, and nearest-position assignment.
if (SCALE_POSITIONS.join() !== '-5,-2.5,-1.2,0,1.2,2.5,5') fail('Scale positions are wrong');
for (const domain of DOMAINS) {
  const labels = DOMAIN_SCALE_LABELS[domain] ?? [];
  if (labels.length !== 7 || new Set(labels).size !== 7) {
    fail(`${domain}: needs seven different labels`);
    continue;
  }
  SCALE_POSITIONS.forEach((p, i) => {
    if (scaleLabel(domain, p) !== labels[i]) fail(`${domain}: wrong label at ${p}`);
  });
}
// [score, expected position index]. Exact halfway scores go towards zero.
for (const [score, index] of [
  [5, 6], [3.8, 6], [3.75, 5], [2.1, 5], [1.86, 5], [1.85, 4], [1.8, 4], [0.7, 4], [0.61, 4],
  [0.6, 3], [0, 3], [-0.6, 3], [-0.61, 2], [-1.8, 2], [-1.85, 2], [-3.75, 1], [-4.2, 0], [-5, 0]
]) {
  if (scaleLabel('Economics', score) !== DOMAIN_SCALE_LABELS.Economics[index]) {
    fail(`Economics ${score}: wrong label "${scaleLabel('Economics', score)}"`);
  }
}
if (formatScore(1.8) !== '+1.80' || formatScore(-4.2) !== '-4.20' || formatScore(0) !== '0.00') {
  fail('formatScore output is wrong');
}

// 6. Each test length: size, allocation, no duplicates, random where intended.
for (const [length, { total, perDomain }] of Object.entries(TEST_LENGTHS)) {
  const random = length === 'standard' || length === 'short';
  const chosen = new Set();
  const sessions = new Set();
  for (let run = 0; run < 2000; run++) {
    const ids = selectQuestionIds(length);
    ids.forEach(id => chosen.add(id));
    sessions.add(ids.join());
    if (ids.length !== total || new Set(ids).size !== total) {
      fail(`${length}: expected ${total} different questions`);
      break;
    }
    const bad = DOMAINS.filter(domain => {
      const mine = ids.filter(id => questions[id - 1].domain === domain);
      const unscored = mine.filter(id => keyFor(id) === 0).length;
      const allowedUnscored = length === 'standard' && domain === 'Political Economy' ? 1 : 0;
      return mine.length !== perDomain || (random && unscored !== allowedUnscored);
    });
    if (bad.length) { fail(`${length}: wrong allocation in ${bad.join(', ')}`); break; }
    if (random && ids.some(id => id > ORIGINAL_BANK_SIZE)) { fail(`${length}: used an added question`); break; }
  }
  if (random) {
    if (sessions.size < 1900) fail(`${length}: sessions are not independently random`);
    const eligible = questions.slice(0, ORIGINAL_BANK_SIZE).filter(q => keyFor(q.id) !== 0);
    const never = eligible.filter(q => !chosen.has(q.id)).map(q => q.id);
    if (never.length) fail(`${length}: questions never selected: ${never.join(', ')}`);
  } else if (sessions.size !== 1) {
    fail(`${length}: question list should be fixed`);
  }
}
if (selectQuestionIds('long').some((id, i) => id !== i + 1)) fail('long: must be questions 1-160 in order');

// 7. Scoring: every length uses the same -5 to +5 scale.
if (likert.map(o => o.value).join() !== '3,2,1,0,-1,-2,-3') fail('Answer values have changed');
for (const length of Object.keys(TEST_LENGTHS)) {
  const ids = selectQuestionIds(length);
  // Agreeing as strongly as possible with every +1 question and against every
  // -1 question must give +5 in every domain, and the reverse -5. This also
  // shows that direction follows the question, not its place in the list.
  for (const [strength, expected] of [[3, 5], [-3, -5], [0, 0]]) {
    for (const order of [ids, [...ids].reverse()]) {
      const scores = computeDomainScores(order.map(id => strength * keyFor(id) || 0), order);
      const wrong = DOMAINS.filter(d => Math.abs(scores[d] - expected) > 1e-9);
      if (wrong.length) fail(`${length}: expected ${expected} in ${wrong.join(', ')}`);
    }
  }
}
// The same answer in every length gives the same score (reverse keys included).
for (const length of Object.keys(TEST_LENGTHS)) {
  const ids = selectQuestionIds(length);
  const scores = computeDomainScores(ids.map(id => 2 * keyFor(id) || 3), ids);
  if (DOMAINS.some(d => Math.abs(scores[d] - 10 / 3) > 1e-9)) fail(`${length}: scores are not comparable`);
}
// An ideology's own profile is its closest match.
for (const ideology of ideologies) {
  if (findClosest(ideology.profile, ideologies).dist > 0.02) fail(`${ideology.name}: matching failed`);
}

if (errors.length) {
  console.error(`Validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK: ${DOMAINS.length} domains, ${questions.length} questions, ${ideologies.length} ideologies, ${Object.keys(HISTORY).length} history entries, test lengths ${Object.values(TEST_LENGTHS).map(t => t.total).join('/')}.`);
