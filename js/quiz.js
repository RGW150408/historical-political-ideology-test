import { DOMAINS, periods } from '../data/domains.js';
import { questions, likert } from '../data/questions.js';
import { ideologies } from '../data/ideologies.js';
import { computeDomainScores, findClosest } from './matching.js';

let current = 0;
let answers = new Array(questions.length).fill(null);

export function startTest() {
  document.getElementById('intro').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');
  renderQuestion();
}

export function renderQuestion() {
  const q = questions[current];
  document.getElementById('domainTag').textContent = q.domain;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('progressLabel').textContent = `Question ${current+1} of ${questions.length}`;
  document.getElementById('domainLabel').textContent = q.domain;
  document.getElementById('progressFill').style.width = `${(current/questions.length)*100}%`;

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
  document.getElementById('nextBtn').textContent = current === questions.length-1 ? 'See Results' : 'Next →';
}

export function toggleHelp() {
  const open = !document.getElementById('helpText').classList.toggle('hidden');
  document.getElementById('helpToggle').setAttribute('aria-expanded', String(open));
}

export function selectAnswer(val) {
  answers[current] = val;
  document.getElementById('nextBtn').disabled = false;
}

export function nextQuestion() {
  if (answers[current] === null) return;
  if (current === questions.length-1) { showResults(); return; }
  current++;
  renderQuestion();
}

export function prevQuestion() {
  if (current === 0) return;
  current--;
  renderQuestion();
}

export function showResults() {
  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('results').classList.remove('hidden');

  const scores = computeDomainScores(answers);

  // Domain scores
  const ds = document.getElementById('domainScores');
  ds.innerHTML = '';
  for (const d of DOMAINS) {
    const val = scores[d] ?? 0;
    const sign = val > 0 ? '+' : '';
    ds.innerHTML += `<div class="domain-score"><span>${d}</span>${sign}${val.toFixed(2)}</div>`;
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
