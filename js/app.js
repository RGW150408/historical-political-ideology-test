import { startTest, resumeTest, clearSession, toggleHelp, selectAnswer, nextQuestion, prevQuestion } from './quiz.js';
import {
  openExplore, closeExplore, renderIdeologyBrowser, closeIdeologyDetail,
  openCompare, closeCompare, addCompare, removeCompare, setCompare
} from './explore.js';

/* Shared helpers */
export function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
}

/* Event wiring. Module scripts run after the HTML is parsed, so elements exist. */
const on = (id, event, handler) => document.getElementById(id).addEventListener(event, handler);

on('beginBtn', 'click', () => startTest(document.querySelector('input[name="testLength"]:checked').value));
on('exploreBtn', 'click', () => openExplore());
on('closeExploreBtn', 'click', () => closeExplore());
on('ideologySearch', 'input', () => renderIdeologyBrowser());
on('browseMode', 'change', () => renderIdeologyBrowser());

on('openCompareBtn', 'click', () => openCompare());
on('closeCompareBtn', 'click', () => closeCompare());
on('addCompare', 'click', () => addCompare());

on('helpToggle', 'click', () => toggleHelp());
on('prevBtn', 'click', () => prevQuestion());
on('nextBtn', 'click', () => nextQuestion());
const restart = () => { clearSession(); location.reload(); };
on('restartBtn', 'click', restart);
on('quitBtn', 'click', () => {
  if (confirm('Leave this test? Your answers will be cleared.')) restart();
});

/* Delegated listeners for elements that are re-rendered */
on('scaleOptions', 'change', e => selectAnswer(Number(e.target.value)));
on('ideologyDetail', 'click', e => {
  if (e.target.closest('[data-action="close-detail"]')) closeIdeologyDetail();
});
on('compareSelectors', 'change', e => {
  const select = e.target.closest('select[data-index]');
  if (select) setCompare(Number(select.dataset.index), select.value);
});
on('compareSelectors', 'click', e => {
  const button = e.target.closest('button[data-remove]');
  if (button) removeCompare(Number(button.dataset.remove));
});

resumeTest();
