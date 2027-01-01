import { DOMAINS, DOMAIN_SCALE_LABELS, scaleLabel, formatScore, periods, PERIOD_YEARS, OTHER_LABEL } from '../data/domains.js';
import { ideologies } from '../data/ideologies.js';
import { HISTORY } from '../data/history.js';
import { escapeHTML } from './app.js';
import { IDEOLOGY_NOTES } from '../data/profile-notes.js';
import { noteHTML, sourceList } from './profileView.js';
import { EMPIRES_NOTES } from '../data/era-notes.js';
import { IDEOLOGY_SOURCES } from '../data/ideology-sources.js';

/* ============================================================
   EXPLORE IDEOLOGIES
   Uses the existing ideology database, period keys and domain profiles.
   Missing profile values remain unscored; this feature does not infer them.
   ============================================================ */

/* No period assigned. */
export const isOther = ideo => !ideo.reference && !ideo.fiction && !ideo.eras.length;

export function precursorPeriods(ideo){
  if (ideo.fiction) return [];
  const x = HISTORY[ideo.id];
  return periods.filter(p => !ideo.eras.includes(p.key) && PERIOD_YEARS[p.key][1] >= x.originYear && PERIOD_YEARS[p.key][0] < x.emergenceYear);
}

let selectedEra = "all";
let selectedIdeologyId = null;

export function openExplore() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("results").classList.add("hidden");
  document.getElementById("explore").classList.remove("hidden");
  selectedEra = "all";
  selectedIdeologyId = null;
  document.getElementById("ideologyDetail").classList.add("hidden");
  renderIdeologyBrowser();
  window.scrollTo({top:0, behavior:"smooth"});
}

export function closeExplore() {
  document.getElementById("explore").classList.add("hidden");
  document.getElementById("intro").classList.remove("hidden");
  window.scrollTo({top:0, behavior:"smooth"});
}

export function renderIdeologyBrowser() {
  const mode = document.getElementById("browseMode").value;
  const query = document.getElementById("ideologySearch").value.trim().toLowerCase();
  const tabs = document.getElementById("eraTabs");
  tabs.innerHTML = "";

  if (mode === "era") {
    const allButton = document.createElement("button");
    allButton.className = "era-tab" + (selectedEra === "all" ? " active" : "");
    allButton.textContent = "All eras";
    allButton.addEventListener("click", () => { selectedEra = "all"; renderIdeologyBrowser(); });
    tabs.appendChild(allButton);
    periods.forEach(period => {
      const b = document.createElement("button");
      b.className = "era-tab" + (selectedEra === period.key ? " active" : "");
      b.textContent = period.name;
      b.addEventListener("click", () => { selectedEra = period.key; renderIdeologyBrowser(); });
      tabs.appendChild(b);
    });
    const other = document.createElement("button");
    other.className = "era-tab" + (selectedEra === "other" ? " active" : "");
    other.textContent = OTHER_LABEL;
    other.addEventListener("click", () => { selectedEra = "other"; renderIdeologyBrowser(); });
    if (ideologies.some(isOther)) tabs.appendChild(other);
  } else {
    tabs.innerHTML = '<span class="subtle-note">Alphabetical listing · A–Z</span>';
  }

  let items = ideologies.filter(ideo => {
    const matchesQuery = ideo.name.toLowerCase().includes(query);
    const matchesEra = mode !== "era" || selectedEra === "all" || (selectedEra === "other" && isOther(ideo)) || (Array.isArray(ideo.eras) && ideo.eras.includes(selectedEra));
    return matchesQuery && matchesEra;
  });
  items.sort((a,b) => a.name.localeCompare(b.name));
  document.getElementById("exploreCount").textContent = `${items.length} of ${ideologies.length} ideologies shown`;

  const list = document.getElementById("ideologyList");
  list.innerHTML = "";
  const roots = document.getElementById("precursorList");
  const early = (mode === "era" && selectedEra !== "all")
    ? ideologies.filter(i => i.name.toLowerCase().includes(query) && precursorPeriods(i).some(p => p.key === selectedEra)) : [];
  roots.innerHTML = early.length ? `<details><summary>${early.length} ideologies with earlier roots only (not yet established in this period)</summary><div class="ideology-grid"></div></details>` : "";
  early.forEach(ideo => {
    const b = document.createElement("button");
    b.className = "ideology-entry";
    b.innerHTML = `${escapeHTML(ideo.name)}<small>Emerged c. ${HISTORY[ideo.id].emergenceYear}</small>`;
    b.addEventListener("click", () => showIdeologyDetail(ideo.id));
    roots.querySelector(".ideology-grid").appendChild(b);
  });
  if (!items.length) {
    list.innerHTML = '<p class="subtle-note">No ideologies match this search in the selected period.</p>';
    return;
  }
  items.forEach(ideo => {
    const button = document.createElement("button");
    button.className = "ideology-entry";
    button.innerHTML = `${escapeHTML(ideo.name)}<small>${ideo.fiction ? "Fiction · never a test result" : `${(ideo.eras || []).length} historical period association(s)`}</small>`;
    button.addEventListener("click", () => showIdeologyDetail(ideo.id));
    list.appendChild(button);
  });
}

export function showIdeologyDetail(id) {
  const html = ideologyDetailHTML(id);
  if (!html) return;
  selectedIdeologyId = id;
  const panel = document.getElementById("ideologyDetail");
  panel.innerHTML = html;
  panel.classList.remove("hidden");
  panel.scrollIntoView({behavior:"smooth", block:"start"});
}

/* One ideology's page, used in Explore and from the results timeline. */
export function ideologyDetailHTML(id) {
  const ideo = ideologies.find(item => item.id === id);
  if (!ideo) return "";
  const eraNames = (ideo.eras || []).map(key => periods.find(p => p.key === key)?.name || key);
  const profile = ideo.profile || {};
  let domainHTML = "";
  DOMAINS.forEach(domain => {
    const val = profile[domain];
    const labels = DOMAIN_SCALE_LABELS[domain];
    if (typeof val !== "number" || !Number.isFinite(val)) {
      domainHTML += `<div class="profile-row"><div class="profile-top"><strong>${escapeHTML(domain)}</strong><span class="profile-missing">Not scored in current database</span></div><div class="profile-ends"><span>${escapeHTML(labels[0])}</span><span>${escapeHTML(labels[6])}</span></div></div>`;
      return;
    }
    const pct = Math.max(0, Math.min(100, ((val + 5) / 10) * 100));
    domainHTML += `<div class="profile-row">
      <div class="profile-top"><strong>${escapeHTML(domain)}</strong><strong>${formatScore(val)} / 5</strong></div>
      <div class="profile-label">${escapeHTML(scaleLabel(domain, val))}</div>
      <div class="profile-scale"><div class="profile-fill" style="width:${pct}%"></div></div>
      <div class="profile-ends"><span>${escapeHTML(labels[0])}</span><span>${escapeHTML(labels[3])}</span><span>${escapeHTML(labels[6])}</span></div>
      ${noteHTML(IDEOLOGY_NOTES[ideo.id]?.notes[domain])}
    </div>`;
  });
  const research = IDEOLOGY_NOTES[ideo.id];
  return `
    <div class="detail-head">
      <h3>${escapeHTML(ideo.name)}</h3>
      ${ideo.fiction ? '<p class="subtle-note"><strong>Fiction.</strong> This doctrine comes from George Orwell’s novel Nineteen Eighty-Four. It can be browsed and compared but is never a test result.</p>' : ""}
      <button class="btn-secondary detail-close" data-action="close-detail">Close</button>
    </div>
    <section class="info-card">
      <h4>Historical Origins and Development</h4>
      ${historyHTML(ideo)}
      <h5>Relevant historical periods</h5>
      <ul class="period-list">${[...eraNames, ...(isOther(ideo) ? [OTHER_LABEL] : []), ...(ideo.fiction ? ["None: a fictional doctrine"] : [])].map(n => `<li>${escapeHTML(n)}</li>`).join("")}</ul>
      ${EMPIRES_NOTES.ideologies[id] ? `<p class="subtle-note"><strong>Why the Age of Empires:</strong> ${escapeHTML(EMPIRES_NOTES.ideologies[id])}</p>` : ""}
    </section>
    <section class="info-card">
      <h4>Ideology Description</h4>
      <p class="detail-desc">${escapeHTML(ideo.desc || "No description is currently stored for this ideology.")}</p>
    </section>
    <section class="info-card">
      <h4>Ideological Domain Profile</h4>
      <p class="subtle-note">All 20 domains, scored from −5 to +5.</p>
      <div class="domain-profile-list">${domainHTML}</div>
      ${research || IDEOLOGY_SOURCES[ideo.id] ? `<h5>Sources</h5>${sourceList((research ?? { sources: IDEOLOGY_SOURCES[ideo.id] }).sources)}` : ""}
    </section>`;
}

export function closeIdeologyDetail() {
  document.getElementById("ideologyDetail").classList.add("hidden");
  selectedIdeologyId = null;
}

export function historyHTML(ideo) {
  if (ideo.reference) return '<p class="subtle-note">A neutral reference point created for this project, not a historical movement.</p>';
  const x = HISTORY[ideo.id];
  if (!x) return '<p class="subtle-note">Not specified.</p>';
  const stage = (label, text) => `<div class="stage"><strong>${label}</strong><div>${escapeHTML(text || "Not specified")}</div></div>`;
  const early = precursorPeriods(ideo).map(p => p.name);
  return stage("Intellectual origins", x.origins) + stage("↓ Formal emergence", x.emergence) +
    stage("↓ Development and popularisation", x.development) +
    (early.length ? `<p class="subtle-note">Roots only, not yet an established ideology: ${early.map(escapeHTML).join(" · ")}</p>` : "") +
    (x.note ? `<p class="subtle-note"><strong>Uncertainty:</strong> ${escapeHTML(x.note)}</p>` : "") +
    (x.source ? `<p class="subtle-note">Further reading: <a style="color:var(--accent)" href="${x.source[1]}" target="_blank" rel="noopener">${escapeHTML(x.source[0])}</a></p>`
              : '<p class="subtle-note">Approximate summary; not individually source-checked.</p>');
}

const COMPARE_MAX = 6;
const COMPARE_COLOURS = ["#3b82f6","#a78bfa","#f59e0b","#10b981","#f472b6","#e5e7eb"];
let compareList = ["classical-liberalism", "social-democracy"];

/* The finished test's scores while comparing from the results page. */
let you = null;
let explorePicks = null;

export function openCompareWithResults(scores, closestId) {
  you = { id: "your-results", name: "Your profile", desc: "Your scores from the test you just finished.", profile: scores };
  explorePicks = compareList;
  compareList = [closestId || "true-centrism"];
  document.getElementById("results").classList.add("hidden");
  document.getElementById("compare").classList.remove("hidden");
  document.getElementById("closeCompareBtn").textContent = "← Back to results";
  renderCompare();
  window.scrollTo({top:0});
}

export function openCompare() {
  document.getElementById("explore").classList.add("hidden");
  document.getElementById("compare").classList.remove("hidden");
  renderCompare();
  window.scrollTo({top:0});
}
export function closeCompare() {
  document.getElementById("compare").classList.add("hidden");
  document.getElementById(you ? "results" : "explore").classList.remove("hidden");
  if (you) {
    you = null;
    compareList = explorePicks;
    document.getElementById("closeCompareBtn").textContent = "← Back to Explore";
  }
  window.scrollTo({top:0});
}
export function addCompare() {
  if (compareList.length >= COMPARE_MAX - (you ? 1 : 0)) return;
  compareList.push("");
  renderCompare();
}
export function removeCompare(i) {
  if (compareList.length <= (you ? 1 : 2)) return;
  compareList.splice(i, 1);
  renderCompare();
}
export function setCompare(i, id) {
  if (id && compareList.some((n, j) => j !== i && n === id)) return renderCompare();
  compareList[i] = id;
  renderCompare();
}

export function renderCompare() {
  const sorted = [...ideologies].sort((a,b) => a.name.localeCompare(b.name));
  const offset = you ? 1 : 0;
  const fixed = you ? `<div class="cmp-pick"><span class="dot" style="background:${COMPARE_COLOURS[0]}"></span><strong>Your profile</strong></div>` : "";
  document.getElementById("compareSelectors").innerHTML = fixed + compareList.map((chosen, i) => `
    <div class="cmp-pick"><span class="dot" style="background:${COMPARE_COLOURS[i + offset]}"></span>
      <select aria-label="Ideology ${i+1}" data-index="${i}">
        <option value="">Choose an ideology…</option>
        ${sorted.map(x => `<option value="${escapeHTML(x.id)}"${x.id === chosen ? " selected" : ""}${x.id !== chosen && compareList.includes(x.id) ? " disabled" : ""}>${escapeHTML(x.name)}</option>`).join("")}
      </select>
      ${compareList.length > 2 - offset ? `<button class="btn-secondary detail-close" data-remove="${i}" aria-label="Remove">✕</button>` : ""}
    </div>`).join("");
  document.getElementById("addCompare").disabled = compareList.length >= COMPARE_MAX - offset;
  renderComparison();
}

export function scoreOf(ideo, domain) {
  const v = ideo.profile?.[domain];
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}
export function scoreText(ideo, domain) {
  const v = scoreOf(ideo, domain);
  if (v === null) return "Not scored";
  return `${formatScore(v)} — ${scaleLabel(domain, v)}`;
}
export function explainDomain(chosen, domain) {
  const scored = chosen.map(x => [x, scoreOf(x, domain)]).filter(p => p[1] !== null).sort((a,b) => a[1] - b[1]);
  if (scored.length < 2) return "Not enough scores to compare.";
  const [low, lv] = scored[0], [high, hv] = scored[scored.length-1];
  /* Thresholds are applied in the original -3 to +3 units, so the verdicts
     match the ones given before the rescale. */
  const gapUnits = Math.round((hv - lv) * 0.6 * 10) / 10;
  const gap = (gapUnits * 5 / 3).toFixed(2);
  const labels = DOMAIN_SCALE_LABELS[domain];
  const neg = labels[0], mid = labels[3], pos = labels[6];
  const lean = v => v <= -1.25 ? `leans “${neg}”` : v >= 1.25 ? `leans “${pos}”` : `sits near “${mid}”`;
  if (gapUnits < 0.75) return `Close agreement (gap ${gap}): ${scored.length > 2 ? "all" : "both"} are similar here.`;
  const size = gapUnits >= 3 ? "Sharp contrast" : gapUnits >= 1.5 ? "Clear difference" : "Modest difference";
  const later = high === you ? "your profile" : high.name;
  return `${size} (gap ${gap}): ${low.name} ${lean(lv)}, while ${later} ${lean(hv)}.`;
}

export function renderComparison() {
  const out = document.getElementById("comparisonResults");
  const picked = [...(you ? [you] : []), ...compareList.map(n => ideologies.find(y => y.id === n))];
  const chosen = picked.map((x, i) => x && {...x, colour: COMPARE_COLOURS[i]}).filter(Boolean);
  if (chosen.length < 2) { out.innerHTML = '<p class="subtle-note" style="margin-top:1rem">Choose at least two ideologies.</p>'; return; }
  const dot = x => `<span class="dot" style="background:${x.colour}"></span>`;
  const intro = chosen.map(x => `<div class="profile-row">${dot(x)} <strong>${escapeHTML(x.name)}</strong>
    <div class="subtle-note">${escapeHTML(x.desc)}</div>
    ${HISTORY[x.id] ? `<div class="subtle-note">Emergence: ${escapeHTML(HISTORY[x.id].emergence)}</div>` : ""}</div>`).join("");
  const table = `<details class="cmp-table"><summary>Show all scores as a table</summary><div style="overflow-x:auto"><table>
    <tr><th>Domain</th>${chosen.map(x => `<th>${dot(x)} ${escapeHTML(x.name)}</th>`).join("")}</tr>
    ${DOMAINS.map(d => `<tr><th>${escapeHTML(d)}</th>${chosen.map(x => `<td>${scoreText(x, d)}</td>`).join("")}</tr>`).join("")}
  </table></div></details>`;
  const domains = DOMAINS.map(d => {
    const [neg, , , , , , pos] = DOMAIN_SCALE_LABELS[d];
    const rows = chosen.map(x => {
      const v = scoreOf(x, d);
      return `<div class="cmp-line"><span class="cmp-name">${dot(x)} ${escapeHTML(x.name)}</span><span>${scoreText(x, d)}</span>
        ${v === null ? '<div class="cmp-track missing"></div>' : `<div class="cmp-track"><i style="left:${(v+5)/10*100}%;background:${x.colour}"></i></div>`}</div>`;
    }).join("");
    return `<div class="profile-row"><strong>${escapeHTML(d)}</strong>${rows}
      <div class="profile-ends"><span>−5 ${escapeHTML(neg)}</span><span style="text-align:right">${escapeHTML(pos)} +5</span></div>
      <p class="cmp-why">${escapeHTML(explainDomain(chosen, d))}</p></div>`;
  }).join("");
  out.innerHTML = `<div class="domain-profile-list">${intro}</div>${table}<div class="domain-profile-list">${domains}</div>`;
}
