/* Reads a saved session. No page code, so that the validation script can use
   it too. */
import { questions, likert } from '../data/questions.js';
import { TEST_LENGTHS } from './selection.js';
import { UNSTAMPED_VERSION, SUPPORTED_VERSIONS } from './version.js';
import { DONT_KNOW, offersDontKnow } from './bank.js';

const questionIds = new Set(questions.map(q => q.id));
const answerValues = new Set(likert.map(o => o.value));

/* The session, with its method version filled in, or null if the stored text
   is unusable or from a version this code cannot reproduce. */
export function parseSession(raw) {
  try {
    const s = JSON.parse(raw);
    if (!s) return null;
    const method = s.method ?? UNSTAMPED_VERSION;
    const valid = SUPPORTED_VERSIONS.includes(method) &&
      Object.hasOwn(TEST_LENGTHS, s.length) &&
      Array.isArray(s.ids) && s.ids.length === TEST_LENGTHS[s.length].total &&
      new Set(s.ids).size === s.ids.length && s.ids.every(id => questionIds.has(id)) &&
      Array.isArray(s.answers) && s.answers.length === s.ids.length &&
      s.answers.every(a => a === null || answerValues.has(a) || (a === DONT_KNOW && offersDontKnow(method))) &&
      Number.isInteger(s.current) && s.current >= 0 && s.current < s.ids.length &&
      (!s.finished || s.answers.every(a => a !== null));
    return valid ? { ...s, method } : null;
  } catch {
    return null;
  }
}
