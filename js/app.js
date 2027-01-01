import { startTest, resumeTest, showScores, showSavedNote, compareResults, clearSession, toggleHelp, selectAnswer, nextQuestion, prevQuestion, isLastQuestion } from './quiz.js';
import { initQuestionControls, cancelAutoAdvance } from './questionView.js';
import { initResultsControls } from './resultsView.js';
import {
  closeExplore, renderIdeologyBrowser, closeIdeologyDetail,
  openCompare, closeCompare, addCompare, removeCompare, setCompare, ideologyDetailHTML
} from './explore.js';
import { closePeople, renderPeople, closePerson, personDetailHTML } from './peopleView.js';
import { countryDetailHTML, renderCountries, closeCountry, closeCountries } from './countriesView.js';
import { openTab, showExploreTabs } from './exploreTabs.js';
import { closeValues, showValue } from './valuesView.js';
import { openChangelog, closeChangelog } from './changelogView.js';
import { showSupportLinks } from './support.js';
import { decodeResults, shareLink, loadSaved, forgetSaved, compareFriend, markProfile } from './extras.js';

/* Shared helpers */
export function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
}

/* Event wiring. Module scripts run after the HTML is parsed, so elements exist. */
const on = (id, event, handler) => document.getElementById(id).addEventListener(event, handler);

on('beginBtn', 'click', () => startTest(document.querySelector('input[name="testLength"]:checked').value));
on('exploreBtn', 'click', () => openTab('explore'));
on('exploreTabs', 'click', e => {
  const button = e.target.closest('button[data-tab]');
  if (button) openTab(button.dataset.tab);
});
/* Every page's Back button returns to the main page and puts the tabs away. */
const back = (id, close) => on(id, 'click', () => { showExploreTabs(false); close(); });
back('closeExploreBtn', closeExplore);
back('closeCountriesBtn', closeCountries);
back('closePeopleBtn', closePeople);
back('closeValuesBtn', closeValues);
on('countrySearch', 'input', () => renderCountries());
on('countryDetail', 'click', e => {
  if (e.target.closest('[data-action="close-detail"]')) closeCountry();
});
on('personSearch', 'input', () => renderPeople());
on('personDetail', 'click', e => {
  if (e.target.closest('[data-action="close-detail"]')) closePerson();
});
on('valuesNav', 'click', e => {
  const button = e.target.closest('button[data-value]');
  if (button) showValue(button.dataset.value);
});
on('changelogBtn', 'click', () => openChangelog());
on('closeChangelogBtn', 'click', () => closeChangelog());
/* A click on the dimmed backdrop (the dialog element itself) closes it. */
on('changelog', 'click', e => { if (e.target.id === 'changelog') closeChangelog(); });
/* Profiles opened from the results timeline or country list appear over them, so results are not lost. */
const openProfile = e => {
  const link = e.target.closest('button.era-link');
  if (!link) return;
  const dialog = document.getElementById('profile');
  dialog.innerHTML = ({ person: personDetailHTML, ideology: ideologyDetailHTML, country: countryDetailHTML })[link.dataset.kind](link.dataset.id);
  markProfile(dialog);
  dialog.showModal();
  dialog.scrollTop = 0;
};
on('periodResults', 'click', openProfile);
on('countryMatches', 'click', openProfile);
on('topMatches', 'click', openProfile);
on('furthestList', 'click', openProfile);
on('peopleMatches', 'click', openProfile);
on('profile', 'click', e => {
  if (e.target.id === 'profile' || e.target.closest('[data-action="close-detail"]')) e.currentTarget.close();
});
on('ideologySearch', 'input', () => renderIdeologyBrowser());
on('browseMode', 'change', () => renderIdeologyBrowser());

on('openCompareBtn', 'click', () => { showExploreTabs(false); openCompare(); });
on('closeCompareBtn', 'click', () => {
  closeCompare();
  showExploreTabs(!document.getElementById('explore').classList.contains('hidden'));
});
on('addCompare', 'click', () => addCompare());

on('helpToggle', 'click', () => toggleHelp());
on('prevBtn', 'click', () => prevQuestion());
on('nextBtn', 'click', () => nextQuestion());
const restart = () => { clearSession(); location.reload(); };
const retake = () => {
  if (confirm('Start again? Your current results will be cleared.')) restart();
};
on('restartBtn', 'click', retake);
initResultsControls({ retake });
on('compareResultsBtn', 'click', () => compareResults());
on('compareTopBtn', 'click', () => compareResults());
on('resultsNav', 'click', e => {
  if (e.target.closest('button[data-action="compare"]')) compareResults();
});
const method = document.getElementById('method');
const openMethod = () => { cancelAutoAdvance(); method.showModal(); method.scrollTop = 0; };
on('methodBtn', 'click', openMethod);
on('distanceHelpBtn', 'click', openMethod);
on('closeMethodBtn', 'click', () => method.close());
on('method', 'click', e => { if (e.target === method) method.close(); });
on('quitBtn', 'click', () => {
  if (confirm('Leave this test? Your answers will be cleared.')) restart();
});

/* Delegated listeners for elements that are re-rendered */
initQuestionControls({ select: selectAnswer, next: nextQuestion, prev: prevQuestion, isLast: isLastQuestion });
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

/* Share, save and friend comparison (experimental). */
const say = text => { document.getElementById('actionStatus').textContent = text; };
on('shareBtn', 'click', async () => {
  const link = shareLink();
  const field = document.getElementById('shareField');
  field.value = link;
  field.classList.remove('hidden');
  const local = location.protocol === 'file:' ? ' This copy is a local file, so the link only works here until the site is online.' : '';
  try { await navigator.clipboard.writeText(link); say(`Link copied. Anyone with it can see your 20 scores.${local}`); }
  catch { field.select(); say(`Copy the link below. Anyone with it can see your 20 scores.${local}`); }
});
const showSavedBox = () => {
  const saved = loadSaved();
  document.getElementById('savedBox').classList.toggle('hidden', !saved);
  if (saved) document.getElementById('savedDate').textContent = saved.date;
};
on('removeSavedBtn', 'click', () => { forgetSaved(); showSavedNote(false); showSavedBox(); say('Removed from this device.'); });
on('viewSavedBtn', 'click', () => {
  const saved = loadSaved();
  if (saved) showScores(saved.scores, saved.method, `Saved results · ${saved.date}`);
});
on('forgetSavedBtn', 'click', () => { forgetSaved(); showSavedBox(); });
on('friendBtn', 'click', () => compareFriend(document.getElementById('friendInput').value));
on('ownTestBtn', 'click', () => { history.replaceState(null, '', location.pathname + location.search); location.reload(); });
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#r=')) location.reload(); });

showSupportLinks();
showSavedBox();
const shared = location.hash.startsWith('#r=') ? decodeResults(location.hash) : null;
if (shared) {
  /* Someone else's results. Nothing of the visitor's is overwritten. */
  document.body.classList.add('shared-view');
  showScores(shared.scores, shared.method, 'Shared results');
  const mine = loadSaved();
  document.getElementById('sharedMine').classList.toggle('hidden', !mine);
  on('sharedMine', 'click', () => {
    showScores(mine.scores, mine.method, `Saved results · ${mine.date}`);
    document.body.classList.remove('shared-view');
    compareFriend(location.hash);
    document.getElementById('friendSection').scrollIntoView({ block: 'start' });
  });
} else resumeTest();
