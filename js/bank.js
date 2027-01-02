/* The questions and scoring directions of each method version. */
import { questions, QUESTION_KEYS } from '../data/questions.js';
import { V050_UNSCORED, V050_WORDING } from '../data/questions-v050.js';
import { V051_WORDING } from '../data/questions-v051.js';
import { EARLIER_SCORES } from '../data/scores-v051.js';
import { METHOD_VERSION } from './version.js';

/* Scoring direction by question id, taken from the question's position within
   its domain in the full bank. It does not depend on which questions a test
   uses or the order they are shown in. */
const current = new Map();
const seen = {};
for (const q of questions) {
  seen[q.domain] = seen[q.domain] ?? 0;
  current.set(q.id, { question: q, key: QUESTION_KEYS[q.domain][seen[q.domain]++] });
}

const v051 = new Map(current);
for (const [id, wording] of Object.entries(V051_WORDING)) {
  const { question, key } = current.get(Number(id));
  v051.set(Number(id), { question: { id: question.id, domain: question.domain, ...wording }, key });
}
const v050 = new Map(v051);
for (const id of V050_UNSCORED) {
  const { question } = v051.get(id);
  const { text, help } = V050_WORDING[id] ?? question;
  v050.set(id, { question: { id, domain: question.domain, text, ...(help && { help }) }, key: 0 });
}

/* "Don't know" is stored in place of a number. It is not an answer value: it
   is left out of scoring altogether, unlike Neutral, which scores zero. */
export const DONT_KNOW = 'dk';
export const offersDontKnow = method => method !== '0.5.0';

/* Saved v0.5.0 sessions are matched only against the entries of that time. */
export const ideologiesFor = (method, list) => {
  if (method === '0.5.2') return list;
  return list.filter(i => method === '0.5.0' ? !i.since : i.since !== '0.5.2')
    .map(i => EARLIER_SCORES[i.id] ? { ...i, profile: { ...i.profile, ...EARLIER_SCORES[i.id] } } : i);
};

/* People added in 0.5.2 are left out of results saved under earlier methods. */
export const peopleFor = (method, list) => method === '0.5.2' ? list : list.filter(p => p.since !== '0.5.2');

const banks = { '0.5.0': v050, '0.5.1': v051, '0.5.2': current };

export const questionFor = (id, method = METHOD_VERSION) => banks[method].get(id)?.question;
export const keyFor = (id, method = METHOD_VERSION) => banks[method].get(id)?.key;
