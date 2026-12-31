/* The changelog shown on the website, newest first. Add an entry for every
   version; scripts/validate.js checks it against CHANGELOG.md. */
export const CHANGELOG = [
  { version: 'v0.5.1', status: 'In development, not yet released', sections: {
    'Questions': ['All 160 original questions now count towards a score. 26 were rewritten.', 'You can answer “Don’t know”. It counts towards progress and is left out of your scores.'],
    'Scoring': ['A domain needs at least half of its questions answered to be scored.', 'Answer and question weights remain equal.'],
    'Matching': ['Matches need at least 15 scored domains.', 'An ideology now appears at most twice across the seven historical eras.', 'You can see the five closest philosophers and politicians.'],
    'Ideologies': ['25 ideologies added, including Postmodernism and Byronism, making 205 that can be matched.', 'Each of the new scores shows its reason, basis and confidence.', 'True Centrism added as a reference point for browsing and comparing only.'],
    'Philosophers and Politicians': ['90 profiles to browse, based on positions across the 20 domains.', 'Hirohito and Rachel Carson include labelled estimates so that they can be matched.'],
    'Features': ['“Your values” card: ten values, each read from two domains.', 'A breakdown of all 20 domain results under the card.', 'Explore Values page, with every possible outcome.', 'Compare your results with any ideology.', 'This changelog.'],
    'Other improvements': ['Clearer wording for four Economics labels.', 'Long ideology names no longer push buttons off small screens.', 'A test saved in v0.5.0 keeps its original questions and scoring.']
  } },
  { version: 'v0.5.0', status: '30 December 2026', sections: {
    'Questions': ['160 new questions, bringing the bank to 320.', 'Four test lengths: Extended (320), Long (160), Standard (80) and Short (40).'],
    'Scoring': ['Domain scores run from −5 to +5 instead of −3 to +3.', 'Fixed: reverse-worded questions are now scored correctly in shortened tests.'],
    'Matching': ['Match order is unaffected by the new scale.'],
    'Ideologies': ['All ideology profiles moved to the new scale.'],
    'Features': ['A label next to every domain score.', 'Your test is kept if you refresh the page.', 'A “Quit test” button.']
  } }
];
