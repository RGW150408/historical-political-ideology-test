# Research notes

- `ideology-profiles.txt`: the 39 ideologies added in v0.5.1. Sources, and a value, basis, confidence and reason for each of the 20 domains.
- `people-profiles.txt`: the 124 historical and political figures, in the same form.
- `biographies.txt`: a six-part biography for each person.
- `era-empires.md`: the Age of Empires additions, sources read and judgement calls.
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
| 39 ideologies | 780 | 419 | 361 | 138 | 386 | 256 |
| 124 people | 2403 | 1582 | 803 | 738 | 1145 | 520 |

The people figures include 18 estimates (basis E): 11 for Hirohito, 7 for Rachel Carson.

## Limits of the sourcing

- "R" (ideologies) or "(retrieved)" (people) means a page or a search extract of it was read while drafting. That is often not the full text, and it does not mean every domain entry was checked against it.
- Everything else is a named work or the drafter's own knowledge and **has not been checked**. This includes the descriptions and biographies of the 124 people.
- Web lookups were limited, so treat "documented" as "a position I understand them to have taken", to be verified before publication.
- Scores for some figures (for example living politicians) will date.

Hirohito (11 domains) and Rachel Carson (7) include low-confidence estimates so that they can be matched. All 124 people are matchable.

## Latest research pass (31 December 2026)

Search extracts, not full texts, were read and sources added for: Netanyahu, Eisenhower, Truman, Wilberforce, Peel, Hamilton, Catherine, Frederick, Churchill, de Gaulle, Toussaint, Bismarck, Mandela, Modi, Merkel, Hirohito, Ricardo, Mill, Rousseau, Burke and Carson. Scores were changed only where the evidence disagreed. The other 69 people and the first 25 ideologies were not researched again. For the later Age of Empires pass see `era-empires.md`. Many of the added sources are secondary.

## Historical countries (`countries.txt`)

145 profiles of a state in one period, used only for "Closest Historical Countries". Same format of value, basis, confidence and reason as above, for all 20 domains. Scores describe institutions and policy in the period, not professed ideals or the views of the population.

- Basis: 229 entries marked D, 2,671 marked I. Confidence: 731 high, 1,509 medium, 660 low. These are the drafter's own ratings, not a review.
- 78 profiles have a source marked "(retrieved)": a search extract was read, usually not the full text, and it does not cover every score.
- The other 67 rest on the drafter's knowledge and named works that were **not** consulted. All need review before publication.
- A domain marked I, low is listed on the profile page as thinly evidenced.
- Matching: the same root-mean-square distance as ideologies and people; each state (`polity`) appears once in the overall list; the per-era list compares within one era.
- Profiles that are moderate on most domains match more often than extreme ones.
