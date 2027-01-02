/* The question screen: seven-point scale, keyboard control, optional
   auto-advance and progress milestones. Presentation only: the answer values
   and their scoring are unchanged. */
import { likert } from '../data/questions.js';
import { DONT_KNOW } from './bank.js';

/* Keys 1–7 run from disagreement to agreement. Wide screens show the same
   order left to right; phones stack the answers with agreement at the top. */
export const SCALE_ORDER = [...likert].reverse();
const STACKED = window.matchMedia('(max-width: 620px)');

export const AUTO_DELAY = 500;
const AUTO_KEY = 'ideologyTestAutoAdvance';
const PARTS = 4;
const byId = id => document.getElementById(id);
let timer = null;

export function cancelAutoAdvance() { clearTimeout(timer); timer = null; }

function autoEnabled() {
  /* On unless the person has turned it off. */
  try { return localStorage.getItem(AUTO_KEY) !== 'off'; } catch { return byId('autoAdvance').checked; }
}

export function renderScale(answer, dontKnow) {
  const option = (value, inner, cls) => `<label class="${cls}"><input type="radio" name="answer" value="${value}"${answer === value ? ' checked' : ''}>${inner}</label>`;
  byId('scaleOptions').innerHTML =
    `<div class="segments" role="radiogroup" aria-label="How far do you agree?">${(STACKED.matches ? likert : SCALE_ORDER).map(o =>
      option(o.value, `<kbd aria-hidden="true">${o.value + 4}</kbd><span>${o.label}</span>`, `segment s${o.value + 4}`)).join('')}</div>
    <div class="scale-ends" aria-hidden="true"><span>Strongly disagree</span><span>Neutral</span><span>Strongly agree</span></div>
    <p class="answer-readout" id="answerReadout" aria-live="polite"></p>` +
    (dontKnow ? option(DONT_KNOW, '<kbd aria-hidden="true">0</kbd><span>Don’t know <small>not counted in your scores</small></span>', 'dont-know') : '');
  showReadout(answer);
}

export function showReadout(answer) {
  const label = answer === DONT_KNOW ? 'Don’t know' : likert.find(o => o.value === answer)?.label;
  byId('answerReadout').textContent = label ? `Your answer: ${label}` : 'Choose an answer';
}

/* Sections are quarters of the test, whatever its length. */
export function renderProgress(current, total, answered) {
  byId('progressLabel').textContent = `Question ${current + 1} of ${total}`;
  byId('progressFill').style.width = `${(answered / total) * 100}%`;
  const size = total / PARTS;
  const part = Math.floor(current / size) + 1;
  byId('domainLabel').textContent = `Section ${part} of ${PARTS} · ${Math.round((answered / total) * 100)}% answered`;
  const starts = current > 0 && current === Math.ceil((part - 1) * size);
  byId('milestone').textContent = starts
    ? ['', 'One quarter done.', 'Halfway there.', 'Last section.'][part - 1] : '';
}

/* Call once. "api" gives the current state and moves between questions. */
export function initQuestionControls(api) {
  const toggle = byId('autoAdvance');
  toggle.checked = autoEnabled();
  toggle.addEventListener('change', () => {
    try { localStorage.setItem(AUTO_KEY, toggle.checked ? 'on' : 'off'); } catch { /* not remembered */ }
    cancelAutoAdvance();
  });

  const schedule = () => {
    cancelAutoAdvance();
    /* The last question never submits itself. */
    if (!toggle.checked || api.isLast()) return;
    timer = setTimeout(() => {
      if (!byId('quiz').classList.contains('hidden') && !document.querySelector('dialog[open]')) api.next();
    }, AUTO_DELAY);
  };
  const choose = input => {
    input.checked = true;
    api.select(input.value === DONT_KNOW ? DONT_KNOW : Number(input.value));
  };

  byId('scaleOptions').addEventListener('change', e => choose(e.target));
  /* Crossing the breakpoint (say, turning a tablet) swaps the order to match. */
  STACKED.addEventListener('change', () => {
    const group = byId('scaleOptions').querySelector('.segments');
    if (group) group.append(...[...group.children].reverse());
  });
  /* "click" also fires when the chosen answer is picked again while revising. */
  byId('scaleOptions').addEventListener('click', e => { if (e.target.matches('input')) schedule(); });
  byId('changelogBtn').addEventListener('click', cancelAutoAdvance);

  document.addEventListener('keydown', e => {
    if (byId('quiz').classList.contains('hidden') || document.querySelector('dialog[open]')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    /* By value, not by position, so keys mean the same in either layout. */
    const inputs = [...byId('scaleOptions').querySelectorAll('.segment input')].sort((a, b) => a.value - b.value);
    const dontKnow = byId('scaleOptions').querySelector('.dont-know input');
    const onButton = e.target.closest?.('button, a, summary, #autoAdvance');

    if (/^[1-7]$/.test(e.key)) { e.preventDefault(); choose(inputs[e.key - 1]); schedule(); }
    else if (e.key === '0' && dontKnow) { e.preventDefault(); choose(dontKnow); schedule(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      /* Arrows move the selection and never advance. */
      e.preventDefault();
      cancelAutoAdvance();
      const at = inputs.findIndex(i => i.checked);
      const step = e.key === 'ArrowRight' ? 1 : -1;
      const next = inputs[at < 0 ? 3 : Math.min(6, Math.max(0, at + step))];
      choose(next);
      next.focus({ preventScroll: true });
    }
    else if (e.key === 'Enter' && !onButton) { e.preventDefault(); api.next(); }
    else if (e.key === 'Backspace' && !onButton) { e.preventDefault(); api.prev(); }
  });
}
