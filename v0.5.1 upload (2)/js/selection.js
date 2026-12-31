/* Chooses the questions for each test length. No page code, so that the
   validation script can use it too. */
import { DOMAINS } from '../data/domains.js';
import { questions } from '../data/questions.js';
import { keyFor } from './bank.js';
import { METHOD_VERSION } from './version.js';

export const ORIGINAL_BANK_SIZE = 160;

export const TEST_LENGTHS = {
  extended: { name: 'Extended', total: 320, perDomain: 16 },
  long:     { name: 'Long',     total: 160, perDomain: 8 },
  standard: { name: 'Standard', total: 80,  perDomain: 4 },
  short:    { name: 'Short',    total: 40,  perDomain: 2 }
};
export const DEFAULT_LENGTH = 'long';

function shuffle(items, random) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Question ids for a new session, grouped by domain and in bank order within
   each domain. Extended and Long are fixed; Long is ids 1-160 as before.
   Standard and Short draw at random from the original 160, using questions
   that count towards a score. In v0.5.0 Political Economy had only three of
   those, so Standard added one of its unscored questions to make four. */
export function selectQuestionIds(length, random = Math.random, method = METHOD_VERSION) {
  if (!Object.hasOwn(TEST_LENGTHS, length)) throw new Error(`Unknown test length: ${length}`);
  const { perDomain } = TEST_LENGTHS[length];
  const original = questions.filter(q => q.id <= ORIGINAL_BANK_SIZE);
  if (length === 'long') return original.map(q => q.id);

  return DOMAINS.flatMap(domain => {
    if (length === 'extended') {
      return questions.filter(q => q.domain === domain).map(q => q.id);
    }
    const pool = original.filter(q => q.domain === domain).map(q => q.id);
    const scored = shuffle(pool.filter(id => keyFor(id, method) !== 0), random);
    const unscored = shuffle(pool.filter(id => keyFor(id, method) === 0), random);
    return [...scored, ...unscored].slice(0, perDomain).sort((a, b) => a - b);
  });
}
