import { DOMAINS, periods, scaleLabel, formatScore } from '../data/domains.js';
import { likert } from '../data/questions.js';
import { ideologies } from '../data/ideologies.js';
import { computeDomainScores, findClosest, canMatch, MIN_DOMAINS } from './matching.js';
import { selectQuestionIds, TEST_LENGTHS, DEFAULT_LENGTH } from './selection.js';
import { parseSession } from './session.js';
import { METHOD_VERSION } from './version.js';
import { eraMatches, eraNote } from './eras.js';
import { questionFor, DONT_KNOW, offersDontKnow, ideologiesFor } from './bank.js';
import { openCompareWithResults } from './explore.js';
import { closestPeople, estimatedCount } from './people.js';
import { eraNames } from './peopleView.js';
import { resolveValuesCard } from './valuesCard.js';
import { valuesCardHTML, valueBreakdownHTML } from './valuesCardView.js';
import { escapeHTML } from './app.js';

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

export function startTest(chosenLength = DEFAULT_LENGTH) {
  length = chosenLength;
  ids = selectQuestionIds(length);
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
  const q = questionFor(ids[current], method);
  document.getElementById('domainTag').textContent = q.domain;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('progressLabel').textContent = `Question ${current+1} of ${ids.length}`;
  document.getElementById('domainLabel').textContent = q.domain;
  document.getElementById('progressFill').style.width = `${(current/ids.length)*100}%`;

  document.getElementById('helpText').textContent = q.help || '';
  document.getElementById('helpText').classList.add('hidden');
  document.getElementById('helpToggle').setAttribute('aria-expanded', 'false');
  document.getElementById('helpToggle').classList.toggle('hidden', !q.help);

  const scale = document.getElementById('scaleOptions');
  scale.innerHTML = '';
  likert.forEach(opt => {
    const checked = answers[current] === opt.value ? 'checked' : '';
    scale.innerHTML += `<label><input type="radio" name="answer" value="${opt.value}" ${checked}><span>${opt.label}</span></label>`;
  });
  if (offersDontKnow(method)) {
    const checked = answers[current] === DONT_KNOW ? 'checked' : '';
    scale.innerHTML += `<label class="dont-know"><input type="radio" name="answer" value="${DONT_KNOW}" ${checked}><span>Don’t know <small>not counted in your scores</small></span></label>`;
  }

  document.getElementById('prevBtn').disabled = current === 0;
  document.getElementById('nextBtn').disabled = answers[current] === null;
  document.getElementById('nextBtn').textContent = current === ids.length-1 ? 'See Results' : 'Next →';
}

export function toggleHelp() {
  const open = !document.getElementById('helpText').classList.toggle('hidden');
  document.getElementById('helpToggle').setAttribute('aria-expanded', String(open));
}

export function selectAnswer(val) {
  answers[current] = val;
  save();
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
  if (current === 0) return;
  current--;
  save();
  renderQuestion();
}

export function compareResults() {
  const scores = computeDomainScores(answers, ids, method);
  const closest = canMatch(scores) ? findClosest(scores, ideologiesFor(method, ideologies)) : null;
  openCompareWithResults(scores, closest?.id);
}

export function showResults() {
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');

  const scores = computeDomainScores(answers, ids, method);
  const unknown = answers.filter(a => a === DONT_KNOW).length;
  document.getElementById('resultsLength').textContent =
    `${TEST_LENGTHS[length].name} version · ${ids.length} questions` +
    (unknown ? ` · ${unknown} answered “Don’t know”` : '');
  const enough = canMatch(scores);

  // Domain scores
  const ds = document.getElementById('domainScores');
  ds.innerHTML = '';
  for (const d of DOMAINS) {
    const val = scores[d];
    const text = val === undefined ? 'Not enough answers' : `<strong>${formatScore(val)}</strong> — ${scaleLabel(d, val)}`;
    ds.innerHTML += `<div class="domain-score"><span>${d}</span>${text}</div>`;
  }

  // Overall top 5
  const top = enough ? findClosest(scores, ideologiesFor(method, ideologies), 5) : [];
  const tm = document.getElementById('topMatches');
  tm.innerHTML = '';
  top.forEach((m,i) => {
    tm.innerHTML += `<div class="match-row"><span class="name">${i+1}. ${m.name}</span><span class="dist">distance ${m.dist.toFixed(2)}</span></div>`;
  });

  if (!enough) {
    tm.innerHTML = `<p class="subtle-note">No matches are shown: only ${Object.keys(scores).length} of ${DOMAINS.length} domains had enough answers, and matching needs at least ${MIN_DOMAINS}.</p>`;
  }

  // Period results
  const pr = document.getElementById('periodResults');
  pr.innerHTML = '';
  const eras = enough ? eraMatches(scores, ideologiesFor(method, ideologies), periods, method) : [];
  const closest = closestPeople(scores, 5);
  document.getElementById('valuesCard').innerHTML = valuesCardHTML(resolveValuesCard(scores, eras), closest);
  document.getElementById('valueBreakdown').innerHTML = valueBreakdownHTML(scores);
  document.getElementById('peopleMatches').innerHTML = closest.length
    ? closest.map((p, i) => `<div class="period-card person-card">
        <div class="ideology-name">${i+1}. ${escapeHTML(p.name)}</div>
        <p class="subtle-note">distance ${p.dist.toFixed(2)} · based on ${Object.keys(p.profile).length} of 20 domains${estimatedCount(p) ? ` (${estimatedCount(p)} estimated)` : ''} · ${escapeHTML(eraNames(p).join(', '))}</p>
        <div class="justification">${escapeHTML(p.desc)}</div>
      </div>`).join('') + '<p class="subtle-note">Similar positions on these scales are not an endorsement of anyone’s actions.</p>'
    : '<p class="subtle-note">No matches are shown, because too few domains had enough answers.</p>';
  eras.forEach(result => {
    const { period, match } = result;
    if (!match) return;
    const note = eraNote(result);
    pr.innerHTML += `
      <div class="period-card">
        <h3>${period.name}</h3>
        <div class="ideology-name">${match.name}</div>
        <div class="justification">${match.desc}</div>
        ${note ? `<p class="era-note">${note}</p>` : ''}
      </div>`;
  });

  window.scrollTo({top:0, behavior:'smooth'});
}
