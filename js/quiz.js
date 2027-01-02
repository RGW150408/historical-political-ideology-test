import { closestCountries, countriesByEra } from './countries.js';
import { periods } from '../data/domains.js';
import { ideologies } from '../data/ideologies.js';
import { computeDomainScores, findClosest, canMatch } from './matching.js';
import { selectQuestionIds, TEST_LENGTHS, DEFAULT_LENGTH } from './selection.js';
import { parseSession } from './session.js';
import { METHOD_VERSION } from './version.js';
import { eraMatches, eraThinkers } from './eras.js';
import { questionFor, DONT_KNOW, offersDontKnow, ideologiesFor, peopleFor } from './bank.js';
import { openCompareWithResults } from './explore.js';
import { closestPeople, people as allPeople } from './people.js';
import { renderResults } from './resultsView.js';
import { renderScale, renderProgress, showReadout, cancelAutoAdvance } from './questionView.js';
import { HELP_DRAFTS } from '../data/help-drafts.js';
import { renderExtras, currentResults, autoSave } from './extras.js';

const STORAGE_KEY = 'ideologyTestSession';

/* The current session: its questions are chosen once, when it starts. */
let length = DEFAULT_LENGTH;
let ids = [];
let current = 0;
let answers = [];
let finished = false;
let method = METHOD_VERSION;

function save() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ method, length, ids, current, answers, finished }));
  } catch { /* storage unavailable: the test still works until the page closes */ }
}

function loadSession() {
  try {
    return parseSession(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function clearSession() {
  try { sessionStorage.removeItem(STORAGE_KEY); } catch { /* nothing stored */ }
}

const mixed = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export function startTest(chosenLength = DEFAULT_LENGTH) {
  length = chosenLength;
  /* Domains are mixed, so similar statements do not come in a row. Scores do not depend on order. */
  ids = mixed(selectQuestionIds(length));
  current = 0;
  answers = new Array(ids.length).fill(null);
  finished = false;
  method = METHOD_VERSION;
  save();
  showQuiz();
}

/* After a page refresh, carry on with the same questions and answers. */
export function resumeTest() {
  const session = loadSession();
  if (!session) return;
  ({ method, length, ids, current, answers, finished } = session);
  if (finished) {
    document.getElementById('intro').classList.add('hidden');
    showResults();
  } else {
    showQuiz();
  }
}

function showQuiz() {
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  renderQuestion();
}

export function renderQuestion() {
  cancelAutoAdvance();
  const q = questionFor(ids[current], method);
  document.getElementById('domainTag').textContent = q.domain;
  document.getElementById('questionText').textContent = q.text;
  renderProgress(current, ids.length, answeredCount());

  const draft = !q.help && method === METHOD_VERSION ? HELP_DRAFTS[ids[current]] : '';
  const help = q.help || (draft || '');
  document.getElementById('helpText').textContent = help;
  document.getElementById('helpText').classList.add('hidden');
  document.getElementById('helpToggle').setAttribute('aria-expanded', 'false');
  document.getElementById('helpToggle').classList.toggle('hidden', !help);

  renderScale(answers[current], offersDontKnow(method));

  document.getElementById('prevBtn').disabled = current === 0;
  document.getElementById('nextBtn').disabled = answers[current] === null;
  document.getElementById('nextBtn').textContent = current === ids.length-1 ? 'See Results' : 'Next →';
  /* Show the page from the top when everything fits; otherwise start at the progress bar. */
  const last = document.querySelector('.dont-know') ?? document.querySelector('.segments');
  const end = last.getBoundingClientRect().bottom + window.scrollY;
  const start = document.querySelector('.progress-wrap').getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: end <= window.innerHeight ? 0 : start, behavior: 'instant' });
}

const answeredCount = () => answers.filter(a => a !== null).length;
export const isLastQuestion = () => current === ids.length - 1;

export function toggleHelp() {
  const open = !document.getElementById('helpText').classList.toggle('hidden');
  document.getElementById('helpToggle').setAttribute('aria-expanded', String(open));
}

export function selectAnswer(val) {
  answers[current] = val;
  save();
  showReadout(val);
  renderProgress(current, ids.length, answeredCount());
  document.getElementById('nextBtn').disabled = false;
}

export function nextQuestion() {
  if (answers[current] === null) return;
  if (current === ids.length-1) { finished = true; save(); showResults(); return; }
  current++;
  save();
  renderQuestion();
}

export function prevQuestion() {
  cancelAutoAdvance();
  if (current === 0) return;
  current--;
  save();
  renderQuestion();
}

export function compareResults() {
  const { scores, method } = currentResults();
  const closest = canMatch(scores) ? findClosest(scores, ideologiesFor(method, ideologies)) : null;
  openCompareWithResults(scores, closest?.id);
}

export function showResults() {
  const unknown = answers.filter(a => a === DONT_KNOW).length;
  const versionLine = `${TEST_LENGTHS[length].name} version · ${ids.length} questions` +
    (unknown ? ` · ${unknown} answered “Don’t know”` : '');
  showScores(computeDomainScores(answers, ids, method), method, versionLine);
  showSavedNote(autoSave());
}

/* The one line that says your results are kept on this device. */
export function showSavedNote(saved) {
  document.getElementById('savedNote').classList.toggle('hidden', !saved);
}

/* Draws the results for a set of domain scores: yours, saved or shared. */
export function showScores(scores, method, versionLine) {
  cancelAutoAdvance();
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');

  const enough = canMatch(scores);
  const candidates = ideologiesFor(method, ideologies);
  const top = enough ? findClosest(scores, candidates, 5) : [];
  renderResults({
    scores, versionLine, enough, top,
    eras: enough ? eraMatches(scores, candidates, periods, method) : [],
    people: closestPeople(scores, 5, peopleFor(method, allPeople)),
    countries: closestCountries(scores, 5), countryEras: enough ? countriesByEra(scores, periods) : [], thinkers: enough ? eraThinkers(scores, periods, peopleFor(method, allPeople)) : []
  });
  renderExtras({ scores, method, enough, candidates, top });
  showSavedNote(false);
  window.scrollTo({top:0, behavior:'smooth'});
}
