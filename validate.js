#!/usr/bin/env node
// Data checks. Run from anywhere: node scripts/validate.js
import { DOMAINS, periods } from '../data/domains.js';
import { questions, QUESTION_KEYS } from '../data/questions.js';
import { ideologies } from '../data/ideologies.js';
import { HISTORY } from '../data/history.js';

const errors = [];
const fail = msg => errors.push(msg);
const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// 1. Exactly 8 questions and 8 keys per domain.
DOMAINS.forEach((domain, d) => {
  const count = questions.filter(q => q.domain === domain).length;
  if (count !== 8) fail(`${domain}: ${count} questions (expected 8)`);
  const keys = QUESTION_KEYS[domain]?.length ?? 0;
  if (keys !== 8) fail(`${domain}: ${keys} entries in QUESTION_KEYS (expected 8)`);
  // Scoring uses (question index % 8), so each domain must be one block of 8, in order.
  if (questions.slice(d * 8, d * 8 + 8).some(q => q.domain !== domain)) {
    fail(`${domain}: questions ${d * 8 + 1}-${d * 8 + 8} must all belong to this domain`);
  }
});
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
    if (!Number.isFinite(score) || score < -3 || score > 3) {
      fail(`${name}: ${domain} score ${JSON.stringify(score)} is not a number in [-3, 3]`);
    }
  }
}

if (errors.length) {
  console.error(`Validation failed (${errors.length}):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK: ${DOMAINS.length} domains, ${questions.length} questions, ${ideologies.length} ideologies, ${Object.keys(HISTORY).length} history entries.`);
