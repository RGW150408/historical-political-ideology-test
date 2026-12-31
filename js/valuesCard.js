/* Turns domain scores and era matches into the "Your values" card. Pure. */
import { VALUES, bandOf, NOT_ENOUGH } from '../data/valuesCard.config.js';

export function resolveValuesCard(domainScores, eraMatches) {
  const values = VALUES.map(category => {
    const [a, b] = category.domains;
    const x = domainScores[a], y = domainScores[b];
    const outcome = x === undefined || y === undefined ? NOT_ENOUGH
      : category.outcomes.find(o => o.when[a] === bandOf(x) && o.when[b] === bandOf(y));
    return { categoryId: category.id, category: category.label, id: outcome.id, label: outcome.label };
  });
  const eras = eraMatches.filter(r => r.match).map(r => ({ era: r.period.name, ideology: r.match.name }));
  return { values, eras };
}
