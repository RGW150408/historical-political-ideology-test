# Changelog

## Four test lengths and a -5 to +5 scale (30 December 2026)

### Added

#### Question bank
- 160 new questions (ids 161-320), 8 per domain, bringing the bank to 320.
- Each new question counts towards a score, with four in each direction per domain.

#### Test versions
- Extended: all 320 questions.
- Standard: 80 questions, 4 per domain, randomly selected from the original 160.
- Short: 40 questions, 2 per domain, randomly selected from the original 160.
- Test-length selector on the start page.
- Questions and answers are kept through a page refresh, for the life of the browser tab.
- "Quit test" button to leave a test and choose again.

#### Results
- A descriptive label next to every domain score, from seven positions written for each domain.
- Labels follow the nearest position (-5, -2.5, -1.2, 0, +1.2, +2.5, +5); exact ties go towards zero.
- Labels never change the calculated score.
- The results page names the version taken.

### Changed

#### Scoring
- Domain scores run from -5 to +5 instead of -3 to +3.
- Answer steps and question directions are unchanged; domain averages are multiplied by 5/3.
- All 3,600 ideology values are multiplied by 5/3 (4 decimal places), not snapped to the seven positions.

#### Interface
- Explore and Compare use the new scale and show labels.
- Compare's difference thresholds are rescaled, so its verdicts are unchanged.
- Economics upper-end label is now "Private-market organisation".

#### Long version
- Same 160 questions, order and match rankings; scores are now shown on the new scale with labels.

### Fixed
- Scoring direction now follows the question itself, not its position in the list (`questionIndex % 8`), so shortened and reordered tests score reverse-scored questions correctly.

### Compatibility
- Standard and Short use only scoring questions, except that Political Economy in Standard includes one unscored question, because the original bank has only three that score.
- Matching is calculated in the original units, so rounding in the new values cannot reorder results.

### Validation
- Checks 320 questions, 16 per domain, no duplicate text, and that the original 160 and their keys are unchanged.
- Checks every test length's size, domain allocation, randomness and lack of duplicates.
- Checks the new range, the seven labels, nearest-position assignment and reverse scoring.
