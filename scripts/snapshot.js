/* A fingerprint of what the app returns for 1,000 fixed answer sets: the
   questions chosen, domain scores, top five matches and seven era matches.
   The code under test is passed in, so the same function can be run against
   the v0.5.0 tag. */
import { createHash } from 'node:crypto';

export function snapshot({ questions, ideologies, periods, selectQuestionIds, keyFor,
                           computeDomainScores, findClosest, idOf, matchEras }, cases = 1000) {
  const independent = scores => periods.map(p => findClosest(scores, ideologies.filter(i => i.eras.includes(p.key))));
  let seed = 20261230;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const lengths = ['extended', 'long', 'standard', 'short'];
  const domainOf = new Map(questions.map(q => [q.id, q.domain]));
  const rows = [];
  for (let n = 0; n < cases; n++) {
    const ids = selectQuestionIds(lengths[n % 4], random);
    /* Half the sets are uniform; half lean towards one ideology. */
    const lean = n % 8 < 4 ? null : ideologies[Math.floor(random() * ideologies.length)].profile;
    const answers = ids.map(id => {
      const base = lean ? lean[domainOf.get(id)] * 0.6 * (keyFor(id) || 1) + (random() - 0.5) * 3
                        : random() * 7 - 3.5;
      return Math.max(-3, Math.min(3, Math.round(base))) || 0;
    });
    const scores = computeDomainScores(answers, ids);
    const match = m => [idOf(m), m.dist.toFixed(9)];
    rows.push([
      ids,
      Object.entries(scores).map(([d, v]) => [d, v.toFixed(9)]),
      findClosest(scores, ideologies, 5).map(match),
      (matchEras ?? independent)(scores).map(match)
    ]);
  }
  return createHash('sha256').update(JSON.stringify(rows)).digest('hex');
}
