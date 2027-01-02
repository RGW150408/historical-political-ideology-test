/* The downloadable images: the whole results card and one per results section.
   Everything drawn comes from the results already on screen. */
import { VALUES } from '../data/valuesCard.config.js';
import { splitEra } from './valuesCardView.js';
import { render, PAD, INNER, WIDTH, INK, MUTED, LINE, ACCENT } from './imageKit.js';
import { similarity, longReason } from './similarity.js';
import { eraNames } from './peopleView.js';
import { dates } from './countries.js';
import { eraName } from './countriesView.js';
import { AXES, axisScore, words, hasAxis } from './compass.js';

const NOTE = 'Similarity is 100% minus the typical gap in scores, as a share of the ten-point scale.';

function valueGrid(p, values, scores) {
  const column = (INNER - 40) / 2;
  for (let i = 0; i < values.length; i += 2) {
    p.flex();
    const top = p.y;
    let bottom = top;
    values.slice(i, i + 2).forEach((v, k) => {
      const x = PAD + k * (column + 40);
      p.y = top;
      p.add(v.category, 22, MUTED, 400, 0, x, column);
      p.add(v.label, 32, INK, 700, 8, x, column);
      VALUES.find(c => c.id === v.categoryId).domains.forEach((domain, n) => {
        const score = scores[domain], tx = x + n * 150;
        p.box(tx, p.y + 6, 130, 6, LINE);
        p.box(tx + 64, p.y + 2, 2, 14, MUTED);
        if (score !== undefined) p.dot(tx + (score + 5) * 13, p.y + 9, 9, ACCENT);
      });
      bottom = Math.max(bottom, p.y + 36);
    });
    p.y = bottom;
  }
}

const axisValues = scores => [['Economic', AXES.economic], ['Authority', AXES.authority], ['Cultural', AXES.cultural]]
  .map(([name, axis]) => { const v = axisScore(scores, axis); return { name, v, said: words(v, axis) }; });

/* The compass square and the cultural scale beside it, drawn from p.y. */
function compassPlot(p, x, size, gap, scores, grid) {
  const [economic, authority, cultural] = axisValues(scores);
  const top = p.y, half = size / 2, step = size / 10;
  for (const [qx, qy, colour] of [[0, 0, '#16213a'], [1, 0, '#1d2b47'], [0, 1, '#1d2b47'], [1, 1, '#16213a']]) p.box(x + qx * half, top + qy * half, half, half, colour);
  if (grid) for (let i = 0; i <= 10; i++) { p.box(x + i * step, top, 1, size, LINE); p.box(x, top + i * step, size, 1, LINE); }
  p.box(x + half - 1, top, 2, size, MUTED);
  p.box(x, top + half - 1, size, 2, MUTED);
  const r = Math.max(10, size / 30);
  if (economic.v !== null && authority.v !== null) {
    const cx = x + half + economic.v * step, cy = top + half - authority.v * step;
    p.dot(cx, cy, r + 4, INK);
    p.dot(cx, cy, r, ACCENT);
  }
  const sx = x + size + gap;
  p.box(sx - 7, top, 14, size, LINE);
  p.box(sx - 20, top + half - 1, 40, 2, MUTED);
  if (cultural.v !== null) {
    const cy = top + half - cultural.v * step;
    p.dot(sx, cy, r + 4, INK);
    p.dot(sx, cy, r, ACCENT);
  }
}

function miniCompass(p, scores) {
  p.flex();
  const top = p.y += 30, size = 200, x = PAD + 44;
  compassPlot(p, x, size, 64, scores, false);
  p.centre('Left', PAD + 16, top + size / 2, 19, MUTED, 400, -Math.PI / 2);
  p.centre('Right', x + size + 20, top + size / 2, 19, MUTED, 400, Math.PI / 2);
  p.centre('Authoritarian', x + size / 2, top - 16, 17, MUTED);
  p.centre('Libertarian', x + size / 2, top + size + 18, 19, MUTED);
  p.centre('Traditional', x + size + 64, top - 16, 17, MUTED);
  p.centre('Progressive', x + size + 64, top + size + 18, 19, MUTED);
  const tx = PAD + 440;
  p.y = top + 10;
  for (const { name, said } of axisValues(scores)) {
    p.add(name.toUpperCase(), 19, ACCENT, 700, 0, tx, INNER - 440);
    p.add(said, 30, INK, 700, 10, tx, INNER - 440);
  }
  p.y = top + size + 40;
}

export function drawCompass({ scores }) {
  return render(p => {
    p.title('Your compass');
    const size = 640, x = PAD + 70;
    p.y += 40;
    const top = p.y;
    compassPlot(p, x, size, 150, scores, true);
    p.centre('Left', PAD + 28, top + size / 2, 28, MUTED, 400, -Math.PI / 2);
    p.centre('Right', x + size + 36, top + size / 2, 28, MUTED, 400, Math.PI / 2);
    p.centre('Authoritarian', x + size / 2, top - 22, 28, MUTED);
    p.centre('Libertarian', x + size / 2, top + size + 34, 28, MUTED);
    p.centre('Traditional', x + size + 150, top - 22, 26, MUTED);
    p.centre('Progressive', x + size + 150, top + size + 34, 26, MUTED);
    p.y = top + size + 100;
    const width = INNER / 3;
    axisValues(scores).forEach(({ name, said }, i) => {
      const cx = PAD + width * (i + 0.5);
      p.centre(name.toUpperCase(), cx, p.y, 24, ACCENT, 700);
      p.centre(said, cx, p.y + 52, 34, INK, 700);
    });
    p.y += 110;
    p.rule();
    for (const [name, axis] of [['Economic', AXES.economic], ['Authority', AXES.authority], ['Cultural', AXES.cultural]]) {
      p.add(`${name}: ${axis.domains.join(', ')}.`, 23, MUTED, 400, 10);
    }
  });
}

/* One era per entry on a vertical line: [year line, ...[size, colour, weight, text]] */
function timeline(p, entries) {
  entries.forEach(([when, lines], i) => {
    p.flex();
    const top = p.y;
    p.add(when, 21, MUTED, 400, 0, PAD + 36);
    lines.forEach(([text, size, colour, weight]) => p.add(text, size, colour, weight, 0, PAD + 36));
    p.y += 14;
    if (i < entries.length - 1) p.box(PAD + 7, top + 18, 3, p.y - top + 30, LINE);
    p.dot(PAD + 8.5, top + 18, 8, ACCENT);
  });
}

const eraWhen = label => { const { name, years } = splitEra(label); return `${years} · ${name}`; };

/* Two columns, filled row by row. Each cell draws from the same height. */
function columns(p, items, draw) {
  const width = (INNER - 40) / 2;
  for (let i = 0; i < items.length; i += 2) {
    p.flex();
    const top = p.y;
    let bottom = top;
    items.slice(i, i + 2).forEach((item, k) => {
      p.y = top;
      draw(item, PAD + k * (width + 40), width);
      bottom = Math.max(bottom, p.y);
    });
    p.y = bottom + 12;
  }
}

/* A name and its similarity on one line, with a bar underneath. */
function compactRank(p, title, percent) {
  p.text(`${percent}%`, WIDTH - PAD - 90, 28, ACCENT, 700, 90);
  p.add(title, 28, INK, 700, 6, PAD, INNER - 110);
  p.box(PAD, p.y, INNER, 6, LINE);
  p.box(PAD, p.y, INNER * percent / 100, 6, ACCENT);
  p.y += 18;
}

/* The whole card: values, history, people and countries. */
export function drawCard({ card, scores, matches, countries }) {
  return render(p => {
    p.title('Your values');
    valueGrid(p, card.values, scores);
    if (hasAxis(scores)) {
      p.heading('Compass and cultural scale');
      miniCompass(p, scores);
    }
    if (card.eras.length) {
      p.heading('Across history');
      columns(p, card.eras, (e, x, width) => {
        p.add(eraWhen(e.era), 19, MUTED, 400, 2, x, width);
        p.add(e.ideology, 27, INK, 700, 0, x, width);
        p.add(e.thinker ?? 'No eligible thinker', 23, INK, 400, 2, x, width);
      });
    }
    if (matches.length) {
      p.heading('Closest philosophers and politicians');
      matches.slice(0, 3).forEach((m, i) => { p.flex(); compactRank(p, `${i + 1}. ${m.name}`, m.similarity); });
    }
    if (countries.length) {
      p.heading('Closest historical countries');
      countries.slice(0, 3).forEach((c, i) => { p.flex(); compactRank(p, `${i + 1}. ${c.name}${/\([^)]*\d{4}[^)]*\)/.test(c.name) ? '' : ` (${dates(c)})`}`, c.similarity); });
    }
  });
}

export function drawIdeologies({ card, scores, top }) {
  return render(p => {
    p.title('Your closest ideologies');
    top.forEach((m, i) => {
      p.flex();
      p.ranked(`${i + 1}. ${m.name}`, similarity(m.dist));
      p.add(`Distance ${m.dist.toFixed(2)}`, 21, MUTED, 400, 4);
      p.add(m.desc, 24, MUTED, 400, 20);
    });
    p.heading('Your values');
    valueGrid(p, card.values, scores);
    p.y += 6;
    p.add(NOTE, 19, MUTED);
  });
}

export function drawPlacement({ placement }) {
  return render(p => {
    p.title('Your historical placement');
    const left = PAD + 36, width = (INNER - 36 - 30) / 2;
    placement.forEach(({ period, ideology, thinker }, i) => {
      p.flex();
      const top = p.y;
      p.add(eraWhen(period.name), 24, MUTED, 400, 10, left);
      const start = p.y;
      let bottom = start;
      [['Ideology', ideology.name, ideology.dist], ['Thinker', thinker?.name ?? 'No eligible match', thinker?.dist]].forEach(([label, name, dist], k) => {
        const x = left + k * (width + 30);
        p.y = start;
        p.add(dist === undefined ? label : `${label} · ${similarity(dist)}%`, 22, ACCENT, 700, 4, x, width);
        p.add(name, 34, INK, 700, 0, x, width);
        bottom = Math.max(bottom, p.y);
      });
      p.y = bottom + 26;
      if (i < placement.length - 1) p.box(PAD + 7, top + 18, 3, p.y - top + 40, LINE);
      p.dot(PAD + 8.5, top + 18, 9, ACCENT);
    });
    p.add('Percentages show similarity. No ideology or thinker appears in more than two eras.', 19, MUTED, 400, 4);
    p.add(NOTE, 19, MUTED);
  });
}

export function drawPeople({ matches }) {
  return render(p => {
    p.title('Your closest philosophers and politicians');
    matches.forEach((m, i) => {
      p.flex();
      p.ranked(`${i + 1}. ${m.name}`, m.similarity, 34);
      p.add(longReason(m.comparison), 24, INK, 400, 6);
      p.add(eraNames(m).join(' · '), 21, MUTED, 400, 22);
    });
    p.add(NOTE, 19, MUTED, 400, 4);
    p.add('Similar positions are not an endorsement of anyone’s actions.', 19, MUTED);
  });
}

export function drawCountries({ countries, countryEras }) {
  return render(p => {
    p.title('Your closest historical countries');
    countries.forEach((c, i) => {
      p.flex();
      p.ranked(`${i + 1}. ${c.name}`, c.similarity);
      p.add(`${dates(c)} · ${eraName(c.era)}`, 21, MUTED, 400, 4);
      p.add(c.short, 22, INK, 400, 18);
    });
    p.heading('Closest in each era');
    columns(p, countryEras.filter(r => r.match), ({ period, match }, x, width) => {
      p.add(splitEra(period.name).name, 19, ACCENT, 700, 2, x, width);
      p.add(match.name, 26, INK, 700, 0, x, width);
      p.add(`${dates(match)} · ${similarity(match.dist)}% similar`, 20, MUTED, 400, 2, x, width);
    });
    p.add(NOTE, 19, MUTED, 400, 4);
    p.add('A resemblance in policy and institutions is not an endorsement of a state or its actions.', 19, MUTED);
  });
}
