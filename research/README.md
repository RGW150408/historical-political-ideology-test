# Research notes

- `ideology-profiles.txt`: the 25 ideologies added in v0.5.1. Sources, and a value, basis, confidence and reason for each of the 20 domains.
- `people-profiles.txt`: the 90 historical and political figures, in the same form.
- `biographies.txt`: a six-part biography for each person.
- `weighting/`: the question-weighting comparison and its script.

After editing a .txt file, run `node scripts/build-profiles.js`, then `node scripts/validate.js`.

## How the scores were made

Each value is a judgement on the -5 to +5 scale by the drafter (Claude, an AI model).

- **D, documented position:** the ideology's texts or the person's own works, speeches or record take a position. The number is still a judgement.
- **I, interpretation:** inferred from stated principles or conduct.
- **Confidence:** high, medium or low.
- For ideologies all 20 domains have a value; where there is no position it sits at or near 0 and is marked I, low.
- For people a domain with no basis is left empty.

| | Scores | Documented | Interpretation | High | Medium | Low |
| --- | --- | --- | --- | --- | --- | --- |
| 25 ideologies | 500 | 280 | 220 | 84 | 267 | 149 |
| 90 people | 1728 | 1061 | 649 | 512 | 837 | 379 |

The people figures include 18 estimates (basis E): 11 for Hirohito, 7 for Rachel Carson.

## Limits of the sourcing

- "R" (ideologies) or "(retrieved)" (people) means a page or a search extract of it was read while drafting. That is often not the full text, and it does not mean every domain entry was checked against it.
- Everything else is a named work or the drafter's own knowledge and **has not been checked**. This includes the descriptions and biographies of the 90 people.
- Web lookups were limited, so treat "documented" as "a position I understand them to have taken", to be verified before publication.
- Scores for some figures (for example living politicians) will date.

Hirohito (11 domains) and Rachel Carson (7) include low-confidence estimates so that they can be matched. All 90 people are matchable.

## Latest research pass (31 December 2026)

Search extracts, not full texts, were read and sources added for: Netanyahu, Eisenhower, Truman, Wilberforce, Peel, Hamilton, Catherine, Frederick, Churchill, de Gaulle, Toussaint, Bismarck, Mandela, Modi, Merkel, Hirohito, Ricardo, Mill, Rousseau, Burke and Carson. Scores were changed only where the evidence disagreed. The other 69 people and the 25 ideologies were not researched again. Many of the added sources are secondary.
