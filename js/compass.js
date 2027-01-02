/* Political compass and cultural scale. A picture of scores you already have:
   each axis is the plain average of a few domains. It does not change
   scoring or matching. */
export const AXES = {
  economic: { domains: ['Economics', 'Resource Management', 'Political Economy'], need: 2, low: 'Left', high: 'Right' },
  authority: { domains: ['Authority', 'Social Control', 'Territorial Organization', 'Governance and Democracy'], flip: ['Governance and Democracy'], need: 3, low: 'Libertarian', high: 'Authoritarian' },
  cultural: { domains: ['Culture', 'Nation', 'Foreign Policy'], need: 2, low: 'Progressive', high: 'Traditional' }
};

/* From −5 to +5, or null when too few of the axis's domains are scored. */
export function axisScore(scores, { domains, need, flip = [] }) {
  const values = domains.filter(d => scores[d] !== undefined).map(d => (flip.includes(d) ? -scores[d] : scores[d]));
  return values.length < need ? null : values.reduce((a, b) => a + b, 0) / values.length;
}

export const hasAxis = scores => Object.values(AXES).some(axis => axisScore(scores, axis) !== null);

export const words = (v, axis) => v === null ? 'Not enough answers' : Math.abs(v) < 0.5 ? 'Centre' : `${v < 0 ? axis.low : axis.high} ${Math.abs(v).toFixed(1)}`;
const at = v => 100 + v * 20;   // −5..5 onto 0..200

export function compassHTML(scores) {
  const x = axisScore(scores, AXES.economic), y = axisScore(scores, AXES.authority), c = axisScore(scores, AXES.cultural);
  const dot = x === null || y === null ? '' : `<circle class="compass-dot" cx="${at(x)}" cy="${at(-y)}" r="7"/>`;
  const mark = c === null ? '' : `<i class="culture-dot" style="top:${50 - c * 10}%"></i>`;
  const list = axis => axis.domains.join(', ').replace(/, ([^,]+)$/, ' and $1');
  return `<h3>Your compass</h3>
    <div class="compass-wrap">
      <figure class="compass">
        <span class="axis-end">Authoritarian</span>
        <div class="compass-row">
          <span class="axis-side">Left</span>
          <svg viewBox="0 0 200 200" role="img" aria-label="${`Political compass: ${words(x, AXES.economic)}, ${words(y, AXES.authority)}`}">
            <rect class="q q1" width="100" height="100"/><rect class="q q2" x="100" width="100" height="100"/>
            <rect class="q q3" y="100" width="100" height="100"/><rect class="q q4" x="100" y="100" width="100" height="100"/>
            <path class="grid" d="M20 0V200M40 0V200M60 0V200M80 0V200M120 0V200M140 0V200M160 0V200M180 0V200M0 20H200M0 40H200M0 60H200M0 80H200M0 120H200M0 140H200M0 160H200M0 180H200"/>
            <path class="axis" d="M100 0V200M0 100H200"/>${dot}
          </svg>
          <span class="axis-side">Right</span>
        </div>
        <span class="axis-end">Libertarian</span>
      </figure>
      <figure class="culture">
        <span class="axis-end">Traditional</span>
        <div class="culture-track" role="img" aria-label="Cultural scale: ${words(c, AXES.cultural)}">${mark}</div>
        <span class="axis-end">Progressive</span>
      </figure>
    </div>
    <dl class="compass-read">
      <div><dt>Economic</dt><dd>${words(x, AXES.economic)}</dd></div>
      <div><dt>Authority</dt><dd>${words(y, AXES.authority)}</dd></div>
      <div><dt>Cultural</dt><dd>${words(c, AXES.cultural)}</dd></div>
    </dl>
    <details><summary>What goes into each</summary>
      <p class="subtle-note">Economic: ${list(AXES.economic)}.</p>
      <p class="subtle-note">Authority: ${list(AXES.authority)} (reversed).</p>
      <p class="subtle-note">Cultural: ${list(AXES.cultural)}.</p>
    </details>`;
}

/* The small version on the “Your values” card. */
export function miniCompassHTML(scores) {
  const x = axisScore(scores, AXES.economic), y = axisScore(scores, AXES.authority), c = axisScore(scores, AXES.cultural);
  const said = [x, y, c].map((v, i) => words(v, [AXES.economic, AXES.authority, AXES.cultural][i]));
  const dot = x === null || y === null ? '' : `<circle class="compass-dot" cx="${at(x)}" cy="${at(-y)}" r="11"/>`;
  return `<div class="card-compass">
    <svg viewBox="0 0 200 200" role="img" aria-label="Political compass: ${said[0]}, ${said[1]}. Top is authoritarian, right is right.">
      <rect class="q q1" width="100" height="100"/><rect class="q q2" x="100" width="100" height="100"/>
      <rect class="q q3" y="100" width="100" height="100"/><rect class="q q4" x="100" y="100" width="100" height="100"/>
      <path class="axis" d="M100 0V200M0 100H200"/>${dot}
    </svg>
    <div class="culture-track" role="img" aria-label="Cultural scale: ${said[2]}. Top is traditional.">${c === null ? '' : `<i class="culture-dot" style="top:${50 - c * 10}%"></i>`}</div>
    <dl><div><dt>Economic</dt><dd>${said[0]}</dd></div><div><dt>Authority</dt><dd>${said[1]}</dd></div><div><dt>Cultural</dt><dd>${said[2]}</dd></div></dl>
  </div>`;
}
