/* The plain-text results summary. No page code. */
export function summaryText({ card, top, matches, versionLine }) {
  const block = (title, lines) => lines.length ? ['', title, ...lines] : [];
  return ['My results: Historical Political Ideology Test', versionLine,
    ...block('Your values', card.values.map(v => `- ${v.category}: ${v.label}`)),
    ...block('Closest ideologies', top.map((m, i) => `${i + 1}. ${m.name}`)),
    ...block('Across history', card.eras.map(e => `- ${e.era}: ${e.ideology}; thinker: ${e.thinker ?? 'no eligible match'}`)),
    ...block('Closest philosophers and politicians', matches.slice(0, 3).map((p, i) => `${i + 1}. ${p.name} (${p.similarity}% similar)`))
  ].join('\n');
}
