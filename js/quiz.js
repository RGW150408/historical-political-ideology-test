import { DOMAINS, periods, scaleLabel, formatScore } from '../data/domains.js';
import { questions, likert } from '../data/questions.js';
import { ideologies } from '../data/ideologies.js';
import { computeDomainScores, findClosest } from './matching.js';
import { selectQuestionIds, TEST_LENGTHS, DEFAULT_LENGTH } from './selection.js';

const STORAGE_KEY = 'ideologyTestSession';
const byId = new Map(questions.map(q => [q.id, q]));

/* The current session: its questions are chosen once, when it starts. */
let length = DEFAULT_LENGTH;
let ids = [];
let current = 0;
let answers = [];
let finished = false;

function save() {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ length, ids, current, answers, finished }));
  } catch { /* storage unavailable: the test still works until the page closes */ }
}

function loadSession() {
  try {
    const s = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    const values = new Set(likert.map(o => o.value));
    const valid = s && Object.hasOwn(TEST_LENGTHS, s.length) &&
      Array.isArray(s.ids) && s.ids.length === TEST_LENGTHS[s.length].total &&
      new Set(s.ids).size === s.ids.length && s.ids.every(id => byId.has(id)) &&
      Array.isArray(s.answers) && s.answers.length === s.ids.length &&
      s.answers.every(a => a === null || values.has(a)) &&
      Number.isInteger(s.current) && s.current >= 0 && s.current < s.ids.length &&
      (!s.finished || s.answers.every(a => a !== null));
    return valid ? s : null;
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
  save();
  showQuiz();
}

/* After a page refresh, carry on with the same questions and answers. */
export function resumeTest() {
  const session = loadSession();
  if (!session) return;
  ({ length, ids, current, answers, finished } = session);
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
  const q = byId.get(ids[current]);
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

export function showResults() {
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');

  const scores = computeDomainScores(answers, ids);
  document.getElementById('resultsLength').textContent =
    `${TEST_LENGTHS[length].name} version · ${ids.length} questions`;

  // Domain scores
  const ds = document.getElementById('domainScores');
  ds.innerHTML = '';
  for (const d of DOMAINS) {
    const val = scores[d];
    const text = val === undefined ? 'Not scored' : `<strong>${formatScore(val)}</strong> — ${scaleLabel(d, val)}`;
    ds.innerHTML += `<div class="domain-score"><span>${d}</span>${text}</div>`;
  }

  // Overall top 5
  const top = findClosest(scores, ideologies, 5);
  const tm = document.getElementById('topMatches');
  tm.innerHTML = '';
  top.forEach((m,i) => {
    tm.innerHTML += `<div class="match-row"><span class="name">${i+1}. ${m.name}</span><span class="dist">distance ${m.dist.toFixed(2)}</span></div>`;
  });

  // Period results
  const pr = document.getElementById('periodResults');
  pr.innerHTML = '';
  periods.forEach(period => {
    const candidates = ideologies.filter(ideo => ideo.eras.includes(period.key));
    const match = findClosest(scores, candidates);
    pr.innerHTML += `
      <div class="period-card">
        <h3>${period.name}</h3>
        <div class="ideology-name">${match.name}</div>
        <div class="justification">${match.desc}</div>
      </div>`;
  });

  window.scrollTo({top:0, behavior:'smooth'});
}
