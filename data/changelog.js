/* The changelog shown on the website, newest first. Add an entry for every
   version; scripts/validate.js checks it against CHANGELOG.md. */
export const CHANGELOG = [
  { version: 'v0.5.2', status: '1 January 2027 · Public release, still in development, so changes can occur', sections: {
    'In development': ['This version is public but is still being developed. Questions, features and results may change.'],
    'Questions': ['25 questions reworded to be clearer and more neutral. Scoring directions and calculations are unchanged.', 'Explanations for 54 more questions.', 'Questions now appear in a mixed order and in bold.'],
    'Ideologies': ['Socialism of the 21st Century, Spartacism, Impossibilism, Italian Left Communism, the Johnson-Forest Tendency Cliffite State Capitalism, Mao-Spontex, Operaismo, Cybernetic Socialism, Smenovekhovstvo, Russian Cosmism, Landian Accelerationism, Neo-Cameralism, Extropianism, Anarcho-Distributism, Personarchy, Post-Civilisation, Communist Futurism, Apollonism and America First (Nick Fuentes) added, making 239 that can be matched. Three fictional doctrines from Nineteen Eighty-Four can be browsed and compared only.', 'More sources for Fiumanism, and fuller uncertainty notes for both.', 'Sources and uncertainty notes added for all 180 ideologies that had none. Four scores changed: Mutualism (Economics), De Leonism (Praxis), Luxemburgism (Governance and Democracy) and Eurocommunism (Praxis).'],
    'People': ['81 philosophers and politicians added, making 205: Aristotle, Hegel, Darwin, Tocqueville, Thomas More, Comte, Proudhon, Bodin, Herder, Franco, Nasser, Tito, Kim Il Sung, Qutb, Perón, Fichte, de Maistre, Napoleon III, Sukarno, Nkrumah, Mises, Pol Pot, Thoreau, Liebknecht, Herzen, Carlyle, Stirner, Humboldt, Cobden, List, Menger, Nozick, Martí, Pinochet, Gaddafi, Blair, Allende, Chávez, Beveridge, Suharto, George W. Bush, Ruskin, Morris, Hooker, Blanqui, Rothbard, Nyerere, Senghor, Malatesta, Zetkin, Orbán, Savarkar, Jabotinsky, Moses Hess, D’Annunzio, Marinetti, Aldo Leopold, Bergson, Tönnies, C. L. R. James, Bordiga, Hoxha, Aflaq, Lippmann, Bolingbroke, Byron, Dorothy Day, Chesterton, Gutiérrez, Lyotard, Reclus, Pannekoek, Öcalan, Evo Morales, Porfirio Díaz, Negri, Crenshaw, Bookchin and Arne Næss. Two of these are second profiles, for Putin and Zelenskyy from 2022 onwards.'],
    'Answering': ['Labelled, coloured answers on phones, with agreement first.', '“Slightly” is now “Somewhat”.', 'Auto-advance is on unless you turn it off.'],
    'Results': ['Why each match fits, your furthest matches, a chart and a motto.', 'Open profiles from matches, and jump to each section.', 'Share a link, compare with a friend, and results saved on your device.', 'Downloadable images are now 9:16, with an EpochAxis watermark.'],
    'Design and support': ['New trial name, EpochAxis.', 'Inclusive Sans font.', 'A “How it works” page.', 'Links for feedback, bug reports and voluntary support.'],
    'Saved tests': ['A test saved in v0.5.0 or v0.5.1 keeps its original wording and scoring.']
  } },
  { version: 'v0.5.1', status: '31 December 2026', sections: {
    'Age of Empires (1871–1914)': ['A new era between the Age of Revolutions and the First World War, in both Explore pages, the “Your values” card and Historical Placement.', '14 ideologies and 34 people added, and existing entries linked to the era where there is a specific reason.', 'Timeline names open the ideology or person’s profile.'],
    'Historical countries': ['New “Closest Historical Countries” results on the “Your values” card and in their own section: the five closest states, and the closest in each era.', '86 state-and-period profiles, at least ten in every era, each with all 20 domains, reasons and sources. Most were not checked against their sources while being drafted.'],
    'Explore': ['The main page has one Explore button, with tabs for Ideologies, Countries, Philosophers and Politicians, and Values.', 'New Explore Countries page with every profile, by era or name.'],
    'Downloadable images': ['Separate PNG images for ideologies, historical placement, philosophers and politicians, and historical countries, as well as the whole card.'],
    'Results page': ['Now in five parts: Your Values, How Your Values Were Formed, Overall Closest Ideologies, Historical Placement, and Closest Philosophers and Politicians.', 'The “Domain Tendencies” section is removed. The same 20 results appear, with their labels, under How Your Values Were Formed. Numbers can still be seen in Compare with Your Results.'],
    'Questions': ['All 160 original questions now count towards a score. 26 were rewritten.', 'You can answer “Don’t know”. It counts towards progress and is left out of your scores.'],
    'Scoring': ['A domain needs at least half of its questions answered to be scored.', 'Answer and question weights remain equal.'],
    'Matching': ['Matches need at least 15 scored domains.', 'An ideology now appears at most twice across the eight historical eras.', 'You can see the five closest philosophers and politicians.', 'Every era also shows your closest philosopher or political thinker, matched on that person’s own profile. No thinker appears more than twice.'],
    'Ideologies': ['39 ideologies added, including Postmodernism and Byronism, making 219 that can be matched.', 'Each of the new scores has a written reason.', 'True Centrism added as a reference point for browsing and comparing only.'],
    'Philosophers and Politicians': ['124 profiles to browse, based on positions across the 20 domains.', 'Each now has a biography: background, ideas, works, political life, how their views developed, and why they score as they do.', 'More sources added for 21 people, and some of their scores revised.', 'Hirohito and Rachel Carson include labelled estimates so that they can be matched.'],
    'Profile pages': ['Basis and confidence labels removed. The reasons, sources and period assessed remain, and estimates are still marked.'],
    'Features': ['“Your values” card: ten values, each read from two domains.', 'Explore Values page, with every possible outcome.', 'Compare your results with any ideology.', 'This changelog.'],
    'Other improvements': ['Clearer wording for four Economics labels.', '“Begin Test” is now “Start Test”.', 'Long ideology names no longer push buttons off small screens.', 'A test saved in v0.5.0 keeps its original questions and scoring.']
  } },
  { version: 'v0.5.0', status: '30 December 2026', sections: {
    'Questions': ['160 new questions, bringing the bank to 320.', 'Four test lengths: Extended (320), Long (160), Standard (80) and Short (40).'],
    'Scoring': ['Domain scores run from −5 to +5 instead of −3 to +3.', 'Fixed: reverse-worded questions are now scored correctly in shortened tests.'],
    'Matching': ['Match order is unaffected by the new scale.'],
    'Ideologies': ['All ideology profiles moved to the new scale.'],
    'Features': ['A label next to every domain score.', 'Your test is kept if you refresh the page.', 'A “Quit test” button.']
  } }
];
