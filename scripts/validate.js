#!/usr/bin/env node
// Data, selection and scoring checks. Run from anywhere: node scripts/validate.js
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DOMAINS, periods, DOMAIN_SCALE_LABELS, SCALE_POSITIONS, scaleLabel, formatScore } from '../data/domains.js';
import { questions, QUESTION_KEYS, likert } from '../data/questions.js';
import { selectQuestionIds, TEST_LENGTHS, ORIGINAL_BANK_SIZE } from '../js/selection.js';
import { computeDomainScores, findClosest, keyFor, canMatch, MIN_DOMAINS } from '../js/matching.js';
import { ideologies } from '../data/ideologies.js';
import { HISTORY } from '../data/history.js';
import { parseSession } from '../js/session.js';
import { METHOD_VERSION, UNSTAMPED_VERSION, SUPPORTED_VERSIONS } from '../js/version.js';
import { snapshot } from './snapshot.js';
import { PEOPLE } from '../data/people.js';
import { PEOPLE_PROFILES } from '../data/people-profiles.js';
import { IDEOLOGY_NOTES } from '../data/profile-notes.js';
import { VALUES } from '../data/valuesCard.config.js';
import { CHANGELOG } from '../data/changelog.js';
import { resolveValuesCard } from '../js/valuesCard.js';
import { people, isMatchable, closestPeople } from '../js/people.js';
import { generate } from './build-profiles.js';
import { BIOGRAPHIES } from '../data/biographies.js';
import { similarity, compareProfile } from '../js/similarity.js';
import { questionFor, DONT_KNOW, ideologiesFor } from '../js/bank.js';
import { V050_UNSCORED } from '../data/questions-v050.js';
import { eraMatches, eraNote, selectWithCap, ERA_CAP, eraThinkers, isEraThinker, thinkerNote } from '../js/eras.js';
import { EMPIRES_NOTES } from '../data/era-notes.js';
import { distance } from '../js/matching.js';
import { summaryText } from '../js/summary.js';
import { countries, closestCountries } from '../js/countries.js';
import { PERIOD_YEARS } from '../data/domains.js';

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

// The v0.5.0 questions, help text and keys must still be reproducible exactly.
const original = questions.slice(0, ORIGINAL_BANK_SIZE);
const originalHash = createHash('sha256').update(JSON.stringify([
  original.map(q => questionFor(q.id, '0.5.0')).map(q => [q.id, q.domain, q.text, q.help ?? '']),
  Object.keys(QUESTION_KEYS).map((d, i) => [d, original.slice(i * 8, i * 8 + 8).map(q => keyFor(q.id, '0.5.0'))])
])).digest('hex');
if (originalHash !== '12c9015393b9e01114a8d8a80a07e0ae344053d6606ea5b8eb40213b2c366b51') fail('The v0.5.0 questions or keys are no longer reproduced');
// The questions added for Extended are the same in both versions.
// Hash is of the v0.5.2 wording; keys did not change.
const addedHash = createHash('sha256').update(JSON.stringify([
  questions.slice(ORIGINAL_BANK_SIZE).map(q => [q.id, q.domain, q.text, q.help ?? '']),
  Object.entries(QUESTION_KEYS).map(([d, k]) => [d, k.slice(8)])
])).digest('hex');
if (addedHash !== 'daeecebbc0bb3adf1a8089298761b25eaacdf358dfb1c4fb109f95e8274745ab') fail('Questions 161-320 or their keys have changed');

// v0.5.1 sessions keep the wording they started with.
const v051Hash = createHash('sha256').update(JSON.stringify(
  questions.map(q => questionFor(q.id, '0.5.1')).map(q => [q.id, q.domain, q.text, q.help ?? '']))).digest('hex');
if (v051Hash !== '827d408e0ba46c703ddef5c2a5aaa30b5f60621a3dafd9385cea698e22277226') fail('The v0.5.1 questions are no longer reproduced');

// The approved directions of the 30 questions that were unscored in v0.5.0.
const PLUS = [47, 68, 76, 84, 95, 105, 110, 111, 131, 144, 150, 158, 159];
const MINUS = [1, 13, 31, 39, 44, 59, 79, 83, 85, 108, 112, 130, 134, 139, 141, 155, 160];
if (V050_UNSCORED.join() !== [...PLUS, ...MINUS].sort((a, b) => a - b).join()) fail('The 30 reviewed questions do not match the unscored v0.5.0 questions');
for (const [list, key] of [[PLUS, 1], [MINUS, -1]]) {
  for (const id of list) if (keyFor(id) !== key) fail(`Question ${id}: expected direction ${key}`);
}
// Balance of the original eight, [higher, lower].
const UNEVEN = { Culture: [5, 3], Nation: [5, 3], 'Foreign Policy': [5, 3], 'Individualism vs Communitarianism': [5, 3],
                 'Ethical Values': [3, 5], 'Environmental Philosophy': [3, 5] };
for (const domain of DOMAINS) {
  const keys = QUESTION_KEYS[domain].slice(0, 8);
  const got = [keys.filter(k => k === 1).length, keys.filter(k => k === -1).length];
  const want = UNEVEN[domain] ?? [4, 4];
  if (got.join() !== want.join()) fail(`${domain}: balance ${got.join('/')}, expected ${want.join('/')}`);
}
for (const q of questions) {
  if (!DOMAINS.includes(q.domain)) fail(`Question ${q.id}: unknown domain "${q.domain}"`);
}
for (const [domain, keys] of Object.entries(QUESTION_KEYS)) {
  if (!DOMAINS.includes(domain)) fail(`QUESTION_KEYS: unknown domain "${domain}"`);
  if (keys.some(k => ![-1, 0, 1].includes(k))) fail(`QUESTION_KEYS["${domain}"]: keys must be -1, 0 or 1`);
}

// 2. Ideology ids are permanent, and HISTORY matches them one to one.
const issuedIds = JSON.parse(readFileSync(new URL('./ideology-ids.json', import.meta.url)));
const names = new Set();
const ids = new Set();
for (const { id, name, matchable } of ideologies) {
  if (names.has(name)) fail(`Duplicate ideology name: ${name}`);
  names.add(name);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id ?? '')) { fail(`${name}: missing or badly formed id`); continue; }
  if (ids.has(id)) fail(`Duplicate ideology id: ${id}`);
  ids.add(id);
  if (!issuedIds.includes(id)) fail(`${name}: id "${id}" is not listed in scripts/ideology-ids.json`);
  if (!has(HISTORY, id)) fail(`${name}: no HISTORY entry`);
  if (matchable !== undefined && typeof matchable !== 'boolean') fail(`${name}: matchable must be true or false`);
}
if (new Set(issuedIds).size !== issuedIds.length) fail('ideology-ids.json lists an id twice');
for (const id of issuedIds) {
  if (!ids.has(id)) fail(`Issued id "${id}" is no longer used: ids must not be changed or removed`);
}
for (const id of Object.keys(HISTORY)) {
  if (!ids.has(id)) fail(`Orphaned HISTORY key: ${id}`);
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
      return mine.length !== perDomain || (random && unscored !== 0);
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

// Saved v0.5.0 sessions could only contain what that version would draw.
for (let run = 0; run < 500; run++) {
  const ids = selectQuestionIds('standard', Math.random, '0.5.0');
  const unscored = ids.filter(id => keyFor(id, '0.5.0') === 0);
  if (unscored.length !== 1 || questions[unscored[0] - 1].domain !== 'Political Economy') { fail('v0.5.0 Standard selection changed'); break; }
}
// Agreeing with everything no longer cancels out in the uneven domains.
{
  const long = selectQuestionIds('long');
  const agree = computeDomainScores(long.map(() => 3), long);
  if (Math.abs(agree['Ethical Values'] + 1.25) > 1e-9) fail(`Agree-all Ethical Values is ${agree['Ethical Values']}, expected -1.25`);
}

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
  if (ideology.matchable === false) continue;
  if (findClosest(ideology.profile, ideologies).dist > 0.02) fail(`${ideology.name}: matching failed`);
}

// 8. A non-matchable profile is never returned, even when it fits exactly.
const zero = Object.fromEntries(DOMAINS.map(d => [d, 0]));
const reference = { id: 'test-reference', name: 'Test reference', matchable: false, eras: periods.map(p => p.key), profile: zero };
const pool = [reference, ...ideologies];
if (findClosest(zero, pool).id === reference.id) fail('Non-matchable profile returned as closest');
if (findClosest(zero, pool, 5).some(m => m.id === reference.id)) fail('Non-matchable profile returned in top five');
if (findClosest(zero, pool, pool.length).length !== ideologies.filter(i => i.matchable !== false).length) {
  fail('Matching did not return exactly the matchable profiles');
}
if (findClosest(zero, [reference]) !== undefined) fail('A pool with no matchable profile should give no match');

// 9. Saved sessions, including those saved by v0.5.0 with no version stamp.
if (!SUPPORTED_VERSIONS.includes(UNSTAMPED_VERSION)) fail('v0.5.0 sessions are no longer supported');
if (!SUPPORTED_VERSIONS.includes(METHOD_VERSION)) fail('New sessions could not be reloaded');
for (const length of Object.keys(TEST_LENGTHS)) {
  const qids = selectQuestionIds(length);
  const partial = { length, ids: qids, current: 3, answers: qids.map((_, i) => i < 3 ? i - 1 : null), finished: false };
  const done = { length, ids: qids, current: qids.length - 1, answers: qids.map((_, i) => (i % 7) - 3), finished: true };
  for (const old of [partial, done]) {
    const loaded = parseSession(JSON.stringify(old));
    if (JSON.stringify(loaded) !== JSON.stringify({ ...old, method: UNSTAMPED_VERSION })) {
      fail(`${length}: a v0.5.0 session did not load unchanged`);
    }
    if (!parseSession(JSON.stringify({ ...old, method: METHOD_VERSION }))) fail(`${length}: a stamped session did not load`);
    if (parseSession(JSON.stringify({ ...old, method: '99.0.0' }))) fail(`${length}: an unknown version was accepted`);
  }
}
for (const bad of [null, '', 'null', '{', '{}', '{"length":"long"}']) {
  if (parseSession(bad) !== null) fail(`Unusable session accepted: ${bad}`);
}

// The Age of Empires did not exist in v0.5.0; its seven era results must not move.
const v050Periods = periods.filter(p => p.key !== 'empires');

// 10. Same results as the v0.5.0 tag on 1,000 fixed answer sets. The expected
// value was produced by running snapshot.js against the tag's own code.
const V050 = '1f6019a4874311a7c275b61eb8674cd592854dddeab867b57ed1f65d7c1c564f';
if (snapshot({ questions, ideologies: ideologiesFor('0.5.0', ideologies), periods: v050Periods,
               selectQuestionIds: (length, random) => selectQuestionIds(length, random, '0.5.0'),
               keyFor: id => keyFor(id, '0.5.0'),
               computeDomainScores: (answers, ids) => computeDomainScores(answers, ids, '0.5.0'), findClosest, idOf: m => m.id,
               matchEras: scores => eraMatches(scores, ideologiesFor('0.5.0', ideologies), v050Periods, '0.5.0').map(r => r.match) }) !== V050) {
  fail('Results differ from v0.5.0');
}

// 11. Era results: no ideology more than twice, only eligible ideologies, the
// smallest possible total distance, and the same answer every time.
{
  let seed = 4242;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const most = list => Math.max(0, ...Object.values(list.reduce((c, m) => (c[m.id] = (c[m.id] ?? 0) + 1, c), {})));
  const sorted = list => [...list].sort((a, b) => a.dist - b.dist || (a.id < b.id ? -1 : 1));

  // Against every possible combination, on small random pools with many ties.
  for (let n = 0; n < 300 && !errors.length; n++) {
    const ranked = periods.map(() => {
      const pool = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id, k: random() })).sort((a, b) => a.k - b.k);
      return sorted(pool.slice(0, 1 + Math.floor(random() * 4)).map(({ id }) => ({ id, dist: Math.round(random() * 8) / 4 })));
    });
    let best = null;
    (function walk(i, picks, ranks) {
      if (i === ranked.length) {
        const counts = {};
        let excess = 0;
        for (const p of picks) if ((counts[p.id] = (counts[p.id] ?? 0) + 1) > ERA_CAP) excess++;
        const total = picks.reduce((a, p) => a + p.dist, 0);
        const key = [excess, total, ...ranks];
        const at = best ? key.findIndex((v, k) => Math.abs(v - best.key[k]) > 1e-9) : 0;
        if (!best || (at >= 0 && key[at] < best.key[at])) best = { key, ids: picks.map(p => p.id).join() };
        return;
      }
      ranked[i].forEach((m, r) => walk(i + 1, [...picks, m], [...ranks, r]));
    })(0, [], []);
    const got = selectWithCap(ranked).picks.map(p => p.id).join();
    if (got !== best.ids) fail(`Era selection is not the best combination (case ${n}): ${got}, expected ${best.ids}`);
  }

  // Too few alternatives: as few extra appearances as possible, and reported.
  const only = periods.map(() => [{ id: 'x', dist: 1 }]);
  if (selectWithCap(only).excess !== periods.length - ERA_CAP) fail('Limited alternatives: wrong excess');
  const lone = { id: 'lone', name: 'Lone', profile: zero, eras: periods.map(p => p.key) };
  if (!eraMatches(zero, [lone], periods, METHOD_VERSION).every(r => r.match.id === 'lone' && r.overCap && /no other eligible/.test(eraNote(r)))) {
    fail('Limited alternatives: the exception is not explained');
  }
  // Exact ties: ids decide, whatever order the database is in.
  const twins = ['delta', 'bravo', 'alpha', 'charlie'].map(id => ({ id, name: id, profile: zero, eras: periods.map(p => p.key) }));
  const order = pool => eraMatches(zero, pool, periods, METHOD_VERSION).map(r => r.match.id).join();
  if (order(twins) !== 'alpha,alpha,bravo,bravo,charlie,charlie,delta,delta' || order([...twins].reverse()) !== order(twins)) {
    fail(`Ties are not resolved by id: ${order(twins)}`);
  }

  // The real database, including answers that sit exactly on each ideology.
  const inputs = ideologies.map(i => i.profile);
  for (let n = 0; n < 2000; n++) {
    inputs.push(Object.fromEntries(DOMAINS.map(d => [d, random() * 10 - 5])));
  }
  for (const scores of inputs) {
    const results = eraMatches(scores, ideologies, periods, METHOD_VERSION);
    const free = eraMatches(scores, ideologies, periods, '0.5.0');
    if (most(results.map(r => r.match)) > ERA_CAP) { fail('An ideology appears more than twice'); break; }
    if (results.some(r => !r.match.eras.includes(r.period.key))) { fail('An ineligible ideology was chosen'); break; }
    if (results.some((r, i) => Math.abs(r.closest.dist - free[i].match.dist) > 1e-9)) { fail('Unrestricted closest match not preserved'); break; }
    // Anything passed over must really be used twice elsewhere.
    const shown = results.map(r => r.match.id);
    if (results.some(r => r.replaced.some(m => shown.filter(id => id === m.id).length !== ERA_CAP))) {
      fail('A note names an ideology that does not appear twice'); break;
    }
    // Nothing changes when the cap was never reached.
    if (most(free.map(r => r.match)) <= ERA_CAP && results.some((r, i) => r.match.dist - free[i].match.dist > 1e-9)) {
      fail('Results changed although the cap was not needed'); break;
    }
  }
  const theocracy = ideologies.find(i => i.id === 'theocracy').profile;
  const t = eraMatches(theocracy, ideologies, periods, METHOD_VERSION);
  if (t.filter(r => r.match.id === 'theocracy').length !== 2) fail('Theocracy example: expected exactly two appearances');
  if (!t.some(r => /Shown instead of Theocracy/.test(eraNote(r)))) fail('Theocracy example: replacement not explained');
}

// 12. "Don't know" is left out of scores, and each domain needs half answered.
{
  for (const [length, { perDomain }] of Object.entries(TEST_LENGTHS)) {
    const list = selectQuestionIds(length);
    const need = Math.ceil(perDomain / 2);
    const inDomain = list.map(id => questions[id - 1].domain === 'Economics' ? id : null);
    const answersWith = answered => {
      let n = 0;
      return list.map((id, i) => !inDomain[i] ? 3 * keyFor(id) : n++ < answered ? 3 * keyFor(id) : DONT_KNOW);
    };
    const enough = computeDomainScores(answersWith(need), list);
    if (Math.abs(enough.Economics - 5) > 1e-9) fail(`${length}: "Don't know" must not dilute the average`);
    const short = computeDomainScores(answersWith(need - 1), list);
    if ('Economics' in short || Object.keys(short).length !== 19) fail(`${length}: a domain with too few answers must have no score`);
    const neutral = computeDomainScores(list.map(() => 0), list);
    if (Object.keys(neutral).length !== 20) fail(`${length}: Neutral must still count as an answer`);
    if (canMatch(computeDomainScores(list.map(() => DONT_KNOW), list))) fail(`${length}: all "Don't know" must not match`);
  }
  const some = n => Object.fromEntries(DOMAINS.slice(0, n).map(d => [d, 1]));
  if (!canMatch(some(MIN_DOMAINS)) || canMatch(some(MIN_DOMAINS - 1)) || MIN_DOMAINS !== 15) fail('Matching needs exactly 15 scored domains');
  const list = selectQuestionIds('short');
  const stored = { method: METHOD_VERSION, length: 'short', ids: list, current: 0, finished: true, answers: list.map((_, i) => i % 3 ? 1 : DONT_KNOW) };
  if (!parseSession(JSON.stringify(stored))) fail('A session containing "Don\'t know" must load');
  if (parseSession(JSON.stringify({ ...stored, method: '0.5.0' }))) fail('A v0.5.0 session cannot contain "Don\'t know"');
}

// 13. True Centrism is exactly central and never a result; old sessions see only the original 180.
{
  const tc = ideologies.find(i => i.id === 'true-centrism');
  if (!tc || tc.matchable !== false || DOMAINS.some(d => tc.profile[d] !== 0) || tc.eras.length) fail('True Centrism must be all zeros, non-matchable and in no era');
  const zeroScores = Object.fromEntries(DOMAINS.map(d => [d, 0]));
  if (findClosest(zeroScores, ideologies, ideologies.length).some(m => m.id === 'true-centrism')) fail('True Centrism was returned as a result');
  if (ideologiesFor('0.5.0', ideologies).length !== 180) fail(`v0.5.0 sessions must see 180 ideologies, not ${ideologiesFor('0.5.0', ideologies).length}`);
}

// 14. People: one record each, known eras; sample philosopher profiles are well formed.
{
  const eraCount = {};
  const ids = new Set(), names = new Set();
  for (const p of PEOPLE) {
    if (ids.has(p.id) || names.has(p.name)) fail(`Duplicate person: ${p.name}`);
    ids.add(p.id); names.add(p.name);
    if (!p.desc || !p.roles.length) fail(`${p.name}: incomplete record`);
    if (!p.eras.length && !p.other) fail(`${p.name}: in no era or list`);
    for (const e of p.eras) { if (!eraKeys.has(e)) fail(`${p.name}: unknown era ${e}`); eraCount[e] = (eraCount[e] ?? 0) + 1; }
  }
  if (PEOPLE.length !== 205) fail(`${PEOPLE.length} people (expected 205)`);
  if (PEOPLE.filter(p => p.other).length !== 16) fail('The Other list needs its sixteen people');
  // Enough individually profiled thinkers in every era for the cap to be met.
  for (const period of periods) {
    const n = people.filter(p => isEraThinker(p) && p.eras.includes(period.key)).length;
    if (n < Math.floor((periods.length - 1) / ERA_CAP) + 1) fail(`${period.key}: only ${n} eligible thinkers`);
  }
  // One canonical record per person, however the name is spelled.
  const plain = new Set(PEOPLE.map(p => p.name.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase()));
  if (plain.size !== PEOPLE.length) fail('A person is listed twice under different spellings');
}

// 15. Research files and generated data agree; every profile is well formed.
{
  for (const [path, text] of Object.entries(generate())) {
    if (readFileSync(new URL(path, import.meta.url), 'utf8') !== text) fail(`${path} is out of date: run node scripts/build-profiles.js`);
  }
  if (Object.keys(PEOPLE_PROFILES).join() === '' || Object.keys(PEOPLE_PROFILES).length !== PEOPLE.length) fail('Every person needs one profile');
  for (const p of PEOPLE) if (!PEOPLE_PROFILES[p.id]) fail(`${p.name}: no profile`);
  const added = ideologies.filter(i => i.since === '0.5.1' && !i.reference);
  if (added.length !== 39 || added.some(i => !IDEOLOGY_NOTES[i.id] || Object.keys(IDEOLOGY_NOTES[i.id].notes).length !== 20)) fail('The 39 new ideologies each need 20 justified scores');
}

// 16. The values card uses each domain once and always gives a label.
{
  const used = VALUES.flatMap(v => v.domains);
  if (VALUES.length !== 10 || used.length !== 20 || DOMAINS.some(d => used.filter(u => u === d).length !== 1)) fail('Values card: ten values, each domain exactly once');
  const labels = VALUES.flatMap(v => v.outcomes.map(o => o.label));
  if (labels.length !== 90 || new Set(labels).size !== 90) fail('Values card: 90 distinct labels expected');
  const tried = [-5, -1.25, -1.24, 0, 1.24, 1.25, 5, undefined];
  for (const v of VALUES) for (const x of tried) for (const y of tried) {
    const scores = {};
    if (x !== undefined) scores[v.domains[0]] = x;
    if (y !== undefined) scores[v.domains[1]] = y;
    const out = resolveValuesCard(scores, []).values.find(o => o.categoryId === v.id);
    if (!out.label || (out.id === 'not-enough') !== (x === undefined || y === undefined)) fail(`Values card: ${v.id} wrong for ${x}, ${y}`);
  }
}

// 17. People matching: ordered, deterministic, only profiles with enough domains.
{
  const scores = Object.fromEntries(DOMAINS.map((d, i) => [d, (i % 5) - 2]));
  const five = closestPeople(scores, 5);
  if (five.length !== 5 || five.some((p, i) => i && p.dist < five[i - 1].dist) || five.some(p => !isMatchable(p))) fail('People matching order or eligibility');
  if (closestPeople(scores, 3).map(p => p.id).join() !== five.slice(0, 3).map(p => p.id).join()) fail('Top three must be the first three of five');
  if (closestPeople(scores, 5, [...people].reverse()).map(p => p.id).join() !== five.map(p => p.id).join()) fail('People matching depends on input order');
  if (closestPeople({ Economics: 1 }, 5).length) fail('People matched with too few domains');
}

// 21. Eras are in date order, and every Age of Empires association is explained.
{
  if (periods.map(p => p.key).join() !== 'enlightenment,industrial,revolutions,empires,interwar,ww2,coldwar,contemporary') fail('Eras are out of order');
  for (const [kind, list] of [['ideologies', ideologies], ['people', PEOPLE]]) {
    const tagged = list.filter(x => x.eras.includes('empires')).map(x => x.id).sort();
    if (tagged.join() !== Object.keys(EMPIRES_NOTES[kind]).sort().join()) fail(`Age of Empires ${kind}: every entry needs a reason, and only those entries`);
  }
  for (const x of [...ideologies, ...PEOPLE]) {
    const order = x.eras.map(e => periods.findIndex(p => p.key === e));
    if (order.some((n, i) => i && n <= order[i - 1])) fail(`${x.name}: eras repeated or out of order`);
  }
}

// 22. Era thinkers: individual profiles, eligible, at most twice, best combination.
{
  let seed = 99;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const inputs = people.map(p => ({ ...Object.fromEntries(DOMAINS.map(d => [d, 0])), ...p.profile }));
  for (let n = 0; n < 500; n++) inputs.push(Object.fromEntries(DOMAINS.map(d => [d, random() * 10 - 5])));
  const byId = new Map(people.map(p => [p.id, p]));
  for (const [n, scores] of inputs.entries()) {
    const before = JSON.stringify(scores);
    const found = eraThinkers(scores, periods);
    const shown = found.map(r => r.match?.id);
    if (shown.some(id => !id)) { fail('An era has no thinker'); break; }
    if (shown.some(id => shown.filter(x => x === id).length > ERA_CAP)) { fail('A thinker appears more than twice'); break; }
    if (found.some(r => !r.match.eras.includes(r.period.key) || r.match.philosopher !== 'proposed' || !isMatchable(r.match))) { fail('An ineligible thinker was chosen'); break; }
    if (found.some(r => Math.abs(r.match.dist - distance(scores, byId.get(r.match.id).profile)) > 1e-9)) { fail('A thinker was not scored on their own profile'); break; }
    if (found.some(r => r.replaced.some(p => shown.filter(id => id === p.id).length !== ERA_CAP))) { fail('A note names a thinker not shown twice'); break; }
    if (found.some(r => r.replaced.length && !/Each thinker is shown at most twice/.test(thinkerNote(r)))) { fail('A thinker replacement is not explained'); break; }
    if (JSON.stringify(scores) !== before) { fail('Scores were altered by matching'); break; }
    if (n % 25 === 0 && eraThinkers(scores, periods, [...people].reverse()).map(r => r.match.id).join() !== shown.join()) { fail('Thinker matching depends on input order'); break; }
    // The total is no worse than taking each era in turn (the greedy choice).
    const used = {};
    let greedy = 0;
    for (const period of periods) {
      const pick = closestPeople(scores, people.length, people.filter(p => isEraThinker(p) && p.eras.includes(period.key))).find(p => (used[p.id] ?? 0) < ERA_CAP);
      used[pick.id] = (used[pick.id] ?? 0) + 1;
      greedy += pick.dist;
    }
    if (found.reduce((a, r) => a + r.match.dist, 0) > greedy + 1e-9) { fail('Thinker selection is worse than a greedy choice'); break; }
  }
  // Too few people: an era is left empty rather than repeating anyone a third time.
  const zeros = Object.fromEntries(DOMAINS.map(d => [d, 0]));
  const sole = [{ id: 'sole', name: 'Sole', philosopher: 'proposed', profile: zeros, eras: periods.map(p => p.key) }];
  const lonely = eraThinkers(zeros, periods, sole);
  if (lonely.filter(r => r.match).length !== ERA_CAP || !lonely.some(r => !r.match && /No thinker is shown/.test(thinkerNote(r)))) fail('The thinker cap must never be exceeded');

  // Card and summary carry the same pair for every era as the matching.
  const eras = eraMatches(zeros, ideologies, periods, METHOD_VERSION);
  const thinkers = eraThinkers(zeros, periods);
  const card = resolveValuesCard(zeros, eras, thinkers);
  if (card.eras.length !== periods.length || card.eras.some((e, i) => e.ideology !== eras[i].match.name || e.thinker !== thinkers[i].match.name)) fail('Values card eras differ from the matching');
  const text = summaryText({ card, top: [], matches: [], versionLine: '' });
  if (card.eras.some(e => !text.includes(`- ${e.era}: ${e.ideology}; thinker: ${e.thinker}`))) fail('Summary differs from the card');
}

// Estimates are always low confidence, and are used only where listed.
for (const p of people) {
  const estimates = Object.values(p.notes).filter(n => n[0] === 'E');
  if (estimates.some(n => n[1] !== 'l')) fail(`${p.name}: estimates must be low confidence`);
  if (estimates.length && !['hirohito-emperor-showa', 'rachel-carson'].includes(p.id)) fail(`${p.name}: unapproved estimate`);
  if (!isMatchable(p)) fail(`${p.name}: not matchable`);
}

// Every person has a full biography, and no profile label shows basis or confidence.
for (const p of people) if (BIOGRAPHIES[p.id]?.length !== 6) fail(`${p.name}: biography missing`);
if (Object.keys(BIOGRAPHIES).length !== people.length) fail('Biographies must match the people list');
if (/confidence|Documented position|Interpretation/.test(readFileSync(new URL('../js/profileView.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''))) fail('Profile pages must not show basis or confidence labels');

// Similarity and its explanation come from the same numbers as matching.
{
  const me = { profile: { Authority: 2, Nation: -3, Culture: 0 }, notes: { Culture: ['E'] } };
  const c = compareProfile({ Authority: 2, Nation: 2, Culture: 0 }, me);
  if (similarity(0) !== 100 || similarity(10) !== 0 || similarity(2) !== 80) fail('Similarity scale');
  if (c.shared !== 3 || c.near !== 2 || c.alike.map(s => s.domain).join() !== 'Authority' || c.apart.map(s => s.domain).join() !== 'Nation') fail('Profile comparison');
}

// 18. Every ideology shows a label for every domain, and the scale labels are complete.
for (const domain of DOMAINS) {
  const labels = DOMAIN_SCALE_LABELS[domain];
  if (labels?.length !== SCALE_POSITIONS.length || labels.some(l => typeof l !== 'string' || !l.trim())) fail(`${domain}: seven non-empty scale labels needed`);
}
for (const ideo of ideologies) {
  const extra = Object.keys(ideo.profile).filter(k => !DOMAINS.includes(k));
  if (extra.length) fail(`${ideo.name}: unknown domain ${extra.join(', ')}`);
  for (const domain of DOMAINS) {
    const v = ideo.profile[domain];
    if (!Number.isFinite(v) || v < -5 || v > 5 || !scaleLabel(domain, v)) fail(`${ideo.name}: no label for ${domain}`);
  }
}

// 19. Value definitions are complete: every band pair once, all text present.
for (const value of VALUES) {
  if (!value.about?.trim() || value.outcomes.length !== 9) fail(`${value.id}: needs a description and nine outcomes`);
  const [a, b] = value.domains;
  for (const x of ['low', 'middle', 'high']) for (const y of ['low', 'middle', 'high']) {
    if (value.outcomes.filter(o => o.when[a] === x && o.when[b] === y && o.label?.trim() && o.desc?.trim()).length !== 1) fail(`${value.id}: ${x}/${y} is not defined exactly once`);
  }
}

// 20. The website changelog covers every version in CHANGELOG.md.
{
  const text = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
  for (const version of new Set([...text.matchAll(/^## (v[\d.]+)/gm)].map(m => m[1]).concat(`v${METHOD_VERSION}`))) {
    if (!CHANGELOG.some(e => e.version === version && Object.values(e.sections).every(items => items.length))) fail(`${version}: missing from data/changelog.js`);
  }
}

// 21. Historical countries: their own data, at least ten per era, all 20 domains.
{
  const ids = new Set();
  const keys = new Set(periods.map(p => p.key));
  for (const c of countries) {
    if (ids.has(c.id)) fail(`${c.id}: repeated country id`);
    ids.add(c.id);
    if (!keys.has(c.era)) fail(`${c.id}: unknown era ${c.era}`);
    const [start, end] = PERIOD_YEARS[c.era] ?? [];
    if (!(c.from <= c.to && c.from <= end && c.to >= start)) fail(`${c.id}: dates ${c.from}-${c.to} do not fall in its era`);
    for (const d of DOMAINS) {
      if (!(Math.abs(c.profile[d]) <= 5)) fail(`${c.id}: no score for ${d}`);
      if (!c.notes[d]?.[2]) fail(`${c.id}: no reason for ${d}`);
    }
    for (const field of ['name', 'polity', 'type', 'desc', 'government', 'economy', 'principles', 'uncertainty']) if (!c[field]) fail(`${c.id}: missing ${field}`);
    if (!c.sources.length) fail(`${c.id}: no source`);
    if (c.sources.some(x => x.retrieved && !x.url)) fail(`${c.id}: consulted source without a link`);
  }
  for (const p of periods) {
    const n = countries.filter(c => c.era === p.key).length;
    if (n < 10) fail(`${p.name}: only ${n} countries`);
  }
  for (const c of countries) {
    const top = closestCountries(c.profile, 5);
    if (top[0]?.dist !== 0) fail(`${c.id}: its own profile does not match it`);
    if (new Set(top.map(x => x.polity)).size !== top.length) fail(`${c.id}: a state appears twice in the top five`);
    if (JSON.stringify(top) !== JSON.stringify(closestCountries({ ...c.profile }, 5))) fail(`${c.id}: country matching is not deterministic`);
  }
  if (closestCountries({}, 5).length) fail('Countries must not be matched without enough scores');
}

if (errors.length) {
  console.error(`Validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK (method ${METHOD_VERSION}): ${DOMAINS.length} domains, ${questions.length} questions, ${ideologies.length} ideologies, ${Object.keys(HISTORY).length} history entries, test lengths ${Object.values(TEST_LENGTHS).map(t => t.total).join('/')}.`);
