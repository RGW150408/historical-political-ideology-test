# Changelog

## v0.5.2 (2 January 2027)

Public release, still in development, so changes can occur.

- 25 questions reworded; scoring directions and calculations unchanged. Explanations for 54 more questions.
- Mixed question order, bold question text, labelled coloured answers on phones, "Somewhat" labels, auto-advance on by default.
- A political compass (economic and authority axes) with a cultural scale beside it, also shown small on the "Your values" card, with its own 9:16 image.
- Match reasons, furthest matches, chart, motto, profile links, sharing, friend comparison, saving on the device and 9:16 images.
- Trial name EpochAxis, Inclusive Sans, "How it works", feedback and support links.
- All 124 earlier profiles have been checked against at least two more sources each, with some scores revised.
- 81 philosophers and politicians added, making 205: Aristotle, Hegel, Darwin, Tocqueville, Thomas More, Comte, Proudhon, Bodin, Herder, Franco, Nasser, Tito, Kim Il Sung, Qutb, Perón, Fichte, de Maistre, Napoleon III, Sukarno, Nkrumah, Mises, Pol Pot, Thoreau, Liebknecht, Herzen, Carlyle, Stirner, Humboldt, Cobden, List, Menger, Nozick, Martí, Pinochet, Gaddafi, Blair, Allende, Chávez, Beveridge, Suharto, George W. Bush, Ruskin, Morris, Hooker, Blanqui, Rothbard, Nyerere, Senghor, Malatesta, Zetkin, Orbán, Savarkar, Jabotinsky, Moses Hess, D’Annunzio, Marinetti, Aldo Leopold, Bergson, Tönnies, C. L. R. James, Bordiga, Hoxha, Aflaq, Lippmann, Bolingbroke, Byron, Dorothy Day, Chesterton, Gutiérrez, Lyotard, Reclus, Pannekoek, Öcalan, Evo Morales, Porfirio Díaz, Negri, Crenshaw, Bookchin and Arne Næss. Two of these are second profiles, for Putin and Zelenskyy from 2022 onwards.
- Socialism of the 21st Century added (220 ideologies), with sources. More sources for Fiumanism.
- Sources and uncertainty notes for 15 anarchist and related ideologies. Mutualism Economics changed from -2.5 to -1.2; older saved tests keep the earlier value.
- Sources and uncertainty notes for 15 Marxist ideologies. De Leonism Praxis and Luxemburgism Governance and Democracy revised.
- Sources and uncertainty notes for 15 socialist and related ideologies. Eurocommunism Praxis revised.
- Sources and uncertainty notes for 15 religious socialist, feminist, ecological and related ideologies. No score changes.
- Sources and uncertainty notes for 15 social democratic, liberal and related ideologies. No score changes.
- Sources and uncertainty notes for 15 internationalist, centrist and related ideologies. No score changes.
- Sources and uncertainty notes for 15 conservative, technocratic and nationalist-syncretic ideologies. No score changes.
- Sources and uncertainty notes for 15 nationalist, corporatist and communitarian ideologies. No score changes.
- Sources and uncertainty notes for 15 nationalist and conservative ideologies. No score changes.
- Sources and uncertainty notes for 15 populist, conservative and libertarian ideologies. No score changes.
- Sources and uncertainty notes for 15 monarchist, religious and reactionary ideologies. No score changes.
- Sources and uncertainty notes for the final 15 nationalist and far-right ideologies, completing all 180. No score changes.
- Added Spartacism, Impossibilism (SPGB), Italian Left Communism, the Johnson-Forest Tendency and Cliffite State Capitalism (225 ideologies).
- Added Mao-Spontex, Operaismo, Cybernetic Socialism, Smenovekhovstvo and Russian Cosmism (230 ideologies).
- Added Landian Accelerationism, Neo-Cameralism, Extropianism, Anarcho-Distributism, Personarchy and Post-Civilisation (236 ideologies).
- Added Communist Futurism, Apollonism and America First (Nick Fuentes) (239 ideologies), plus Ingsoc, Neo-Bolshevism and Death-Worship from Nineteen Eighty-Four as browse-only fiction.
- Sessions saved by v0.5.0 or v0.5.1 keep their original wording and scoring.
- Countries: 59 profiles added (145 in total), covering every European country from 2000 onwards. Norway and Switzerland already had profiles.
  - One each: Ireland, France, Germany, Spain, Portugal, the Netherlands, Belgium, Luxembourg, Austria, Czechia, Slovakia, Slovenia, Estonia, Latvia, Lithuania, Finland, Sweden, Denmark, Iceland, Greece, Cyprus, Malta, Andorra, Liechtenstein, Monaco, San Marino, Vatican City, Bosnia and Herzegovina, Croatia, North Macedonia, Albania, Kosovo, Bulgaria and Romania.
  - Split by period: Russia (2000–2021, 2022 onwards), Ukraine (2000–2013, 2014–2021, 2022 onwards), the United Kingdom (2000–2019, 2020 onwards), Italy (2000–2021, 2022 onwards), Türkiye (2000–2015, 2016 onwards), Poland (2000–2014, 2015–2022, 2023 onwards), Hungary (2000–2009, 2010–2025, 2026 onwards), Serbia (2000–2011, 2012–2026), Montenegro (2000–2019, 2020 onwards), Moldova (2000–2008, 2009–2020, 2021 onwards) and Belarus (2000–2019, 2020 onwards).

## v0.5.1 (31 December 2026)

In short: a restructured results page, a "Your values" card, 39 new ideologies, 124 philosophers and politicians with biographies, an eighth era (Age of Empires), a thinker for every era, "Don't know", and all original questions scored. Sections below follow the order of development, so later ones supersede earlier ones.

### Historical countries and images
- "Closest Historical Countries": 86 state-and-period profiles (at least ten per era) with their own data and matching, a card block, a results section and a profile page for each.
- PNG images for ideologies, historical placement, philosophers and politicians, and historical countries. The card image now includes countries.
- One Explore button on the main page, with tabs for ideologies, countries (new page), philosophers and politicians, and values.
- Ideology, era and philosopher matching are unchanged.

### Added
- A permanent id for each of the 180 ideologies, kept separate from its name.
- A version stamp on saved sessions. Sessions saved by v0.5.0, which have no stamp, still load.
- A "matchable" setting, so a profile can be browsed without ever being a result. No existing profile uses it.

### Changed
- Ideology history, Explore and Compare now refer to ideologies by id.

### Validation
- Checks that ids are unique and that none has been changed or removed.
- Checks that old and new sessions load and that non-matchable profiles are never returned.
- Checks that questions, scores and matches are the same as v0.5.0 on 1,000 fixed answer sets.

No scoring, matching or question results change in this stage.

### Stage 2: era repetition limit

#### Changed
- An ideology now appears at most twice across the seven era results. All eras are chosen together, keeping the total distance as small as possible; ties are settled by era order, then ideology id.
- A replaced result names the closer ideology and says why.
- Sessions saved by v0.5.0 keep the earlier rule. New sessions are version 0.5.1.

#### Validation
- Checks the selection against every possible combination on 500 small pools, and checks the limit, eligibility, ties, too few alternatives and v0.5.0 behaviour.
- Matching scores, ideology profiles and the top five are unchanged.

### Stage 3: question set

#### Changed
- All 30 previously unscored questions now score: 26 are rewritten and 4 (83, 84, 95, 160) keep their wording.
- All 160 original questions now score. Ethical Values is balanced 3 up, 5 down; Culture, Nation, Foreign Policy and Individualism vs Communitarianism 5 up, 3 down; Environmental Philosophy 3 up, 5 down; the rest 4 and 4.
- Help text that belonged to the old wording of questions 39, 44, 59, 85, 110, 111, 112, 130, 131, 134 and 141 is removed. Question 105 keeps its help text.
- Standard now uses only scoring questions, including in Political Economy.
- Scores and matches for new sessions differ from v0.5.0 for the same answers.
- Sessions saved by v0.5.0 keep the old wording, scoring and question selection.

#### Validation
- Checks that the v0.5.0 questions are reproduced exactly, that questions 161-320 are unchanged, and the direction of all 30 reviewed questions and each domain's balance.

### Stage 4: "Don't know"

#### Added
- A "Don't know" answer. It counts towards progress and is left out of scoring; Neutral still scores zero.
- A domain needs at least half its questions answered (1, 2, 4 or 8 by test length), otherwise it shows "Not enough answers". Matches are shown only when at least 15 domains are scored.
- Sessions saved by v0.5.0 keep the original seven answers.

#### Validation
- Checks each domain's minimum in all four lengths, that "Don't know" does not dilute averages, the 15-domain rule and session loading.
- Question weighting was compared by simulation and left equal.

### Stage 6: True Centrism and comparison

#### Added
- True Centrism, zero in all 20 domains, to browse and compare. It is never a test result or era match.
- "Compare with your results" on the results page.
- Sessions saved by v0.5.0 are matched only against the original 180 ideologies.

### Stages 6 and 7: new ideologies

#### Added
- 25 ideologies, including Postmodernism and Byronism, bringing matching to 205. Each of their 500 scores has a basis, confidence and reason. Explore shows the reason.

### Stages 7 and 8: philosophers and politicians

#### Added
- 90 historical and political figures with positions across the 20 domains, one record each.
- "Explore Philosophers and Politicians", and the five closest people in the results. A person needs 15 domains to be matched.

### Stage 9: "Your values" card

#### Added
- A compact card at the top of the results: ten values (two domains each, every domain once), the seven era matches and the three closest people.

#### Validation
- Checks the research files against the generated data, the card mapping and every band combination, and people matching order. Adds browser tests in `tests/`.

### Stage 10: labels

#### Changed
- Economics intermediate labels are now "Broad public ownership", "Public services in a mixed economy", "Market economy with public services" and "Lightly regulated markets". Scores are unaffected; the new wording also appears for saved v0.5.0 results.
- The "Begin Test" button now reads "Start Test".

### Public changelog, Explore Values and result breakdown

#### Added
- "View Changelog" button on every screen. It opens over the page and does not touch a test in progress. Its text is in `data/changelog.js`.
- "Explore Values": the ten values, their domains, how the two combine and all 90 outcomes, each with a description.
- "How your values were formed": all 20 domain results under the "Your values" card, grouped by value, with Low, Middle or High.

#### Changed
- Hirohito (11 domains) and Rachel Carson (7) include low-confidence estimates so that they can be matched. All 90 people are matchable.
- A domain with no known position for a person now reads "No recorded position".

#### Fixed
- A long ideology or person name no longer pushes the Close button off a narrow screen.

#### Validation
- Checks that every ideology has a label for all 20 domains, that every value defines all nine outcomes with descriptions, and that the website changelog covers each version.

### Results page, profile research and biographies

#### Changed
- Results order: Your Values, How Your Values Were Formed, Overall Closest Ideologies, Historical Placement, Closest Philosophers and Politicians. Compare with your results is kept. The test-length line moved to the foot of the page.
- Profile pages no longer show basis, confidence or "Document position". This data stays in `research/` and `data/`. Estimates are still marked "Estimate:", and one note says that not every source has been checked.
- Sources added for 21 people. 14 scores revised for 11 of them; one Hirohito estimate became an interpretation.
- No new research was done on ideology profiles in this pass.
- Matching method is unchanged. Revised person scores can change which people are closest.

#### Added
- A six-part biography for each of the 90 people (`research/biographies.txt`, generated into `data/biographies.js`).

#### Removed
- The "Domain Tendencies" grid.

#### Validation
- Checks that every person has a full biography and that profile pages show no basis or confidence labels. Browser tests check the section order and compare v0.5.0 domain labels with the new breakdown.

### Age of Empires (1871–1914) and era thinkers

#### Added
- An eighth era, between the Age of Revolutions and the First World War.
- 14 ideologies and 34 people; 60 ideology and 9 person associations with the new era among existing entries. Each association has a written reason.
- A closest philosopher or political thinker for every era, at most twice each, chosen by the same whole-timeline rule as ideologies and counted separately.
- Era associations for the 12 people previously listed only under Other. They stay on that list too.
- Profile pages open over the results from the timeline.

#### Changed
- "Other Ideologies" no longer holds movements that emerged between 1871 and 1914.
- Sessions saved by v0.5.0 also see the new era; their other seven era results are unchanged.

#### Validation
- Era order, a reason for every Age of Empires entry, thinker eligibility, the two-appearance limit, determinism, and card and summary agreement.
- The exhaustive era-selection check now uses 300 small pools across eight eras.

## v0.5.0: four test lengths and a -5 to +5 scale (30 December 2026)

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
