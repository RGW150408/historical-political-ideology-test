/* The downloadable images: the whole results card and one per results section.
   Everything drawn comes from the results already on screen. */
import { VALUES } from '../data/valuesCard.config.js';
import { splitEra } from './valuesCardView.js';
import { render, PAD, INNER, WIDTH, INK, MUTED, LINE, ACCENT } from './imageKit.js';
import { similarity, longReason } from './similarity.js';
import { eraNames } from './peopleView.js';
import { dates } from './countries.js';
import { eraName } from './countriesView.js';

const NOTE = 'Similarity is 100% minus the typical gap in scores, as a share of the ten-point scale.';

function valueGrid(p, values, scores) {
  const column = (INNER - 40) / 2;
  for (let i = 0; i < values.length; i += 2) {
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

/* One era per entry on a vertical line: [year line, ...[size, colour, weight, text]] */
function timeline(p, entries) {
  entries.forEach(([when, lines], i) => {
    const top = p.y;
    p.add(when, 21, MUTED, 400, 0, PAD + 36);
    lines.forEach(([text, size, colour, weight]) => p.add(text, size, colour, weight, 0, PAD + 36));
    p.y += 18;
    if (i < entries.length - 1) p.box(PAD + 7, top + 18, 3, p.y - top, LINE);
    p.dot(PAD + 8.5, top + 18, 8, ACCENT);
  });
}

const eraWhen = label => { const { name, years } = splitEra(label); return `${years} · ${name}`; };

/* The whole card: values, history, people and countries. */
export function drawCard({ card, scores, matches, countries }) {
  return render(p => {
    p.title('Your values');
    valueGrid(p, card.values, scores);
    if (card.eras.length) {
      p.heading('Across history');
      timeline(p, card.eras.map(e => [eraWhen(e.era), [[e.ideology, 28, INK, 600], [`Thinker: ${e.thinker ?? 'No eligible match'}`, 24, INK, 400]]]));
    }
    if (matches.length) {
      p.heading('Closest philosophers and politicians');
      matches.slice(0, 3).forEach((m, i) => { p.ranked(`${i + 1}. ${m.name}`, m.similarity, 30); p.add(m.short, 22, MUTED, 400, 20); });
    }
    if (countries.length) {
      p.heading('Closest historical countries');
      countries.slice(0, 3).forEach((c, i) => {
        p.ranked(`${i + 1}. ${c.name}`, c.similarity, 30);
        p.add(`${dates(c)} · ${splitEra(eraName(c.era)).name}`, 22, MUTED);
        p.add(c.short, 22, MUTED, 400, 20);
      });
    }
  });
}

export function drawIdeologies({ card, scores, top }) {
  return render(p => {
    p.title('Your closest ideologies');
    top.forEach((m, i) => {
      p.ranked(`${i + 1}. ${m.name}`, similarity(m.dist));
      p.add(`Distance ${m.dist.toFixed(2)}`, 20, MUTED, 400, 4);
      p.add(m.desc, 22, MUTED, 400, 26);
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
    timeline(p, placement.map(({ period, ideology, thinker }) => [eraWhen(period.name), [
      [`Ideology · ${similarity(ideology.dist)}% similar`, 19, ACCENT, 700], [ideology.name, 30, INK, 700],
      [thinker ? `Thinker · ${similarity(thinker.dist)}% similar` : 'Thinker', 19, ACCENT, 700],
      [thinker?.name ?? 'No eligible match', 30, INK, 700]
    ]]));
    p.add('No ideology or thinker appears in more than two eras.', 19, MUTED, 400, 4);
    p.add(NOTE, 19, MUTED);
  });
}

export function drawPeople({ matches }) {
  return render(p => {
    p.title('Your closest philosophers and politicians');
    matches.forEach((m, i) => {
      p.ranked(`${i + 1}. ${m.name}`, m.similarity);
      p.add(longReason(m.comparison), 22, INK, 400, 6);
      p.add(eraNames(m).join(' · '), 20, MUTED, 400, 30);
    });
    p.add(NOTE, 19, MUTED, 400, 4);
    p.add('Similar positions are not an endorsement of anyone’s actions.', 19, MUTED);
  });
}

export function drawCountries({ countries, countryEras }) {
  return render(p => {
    p.title('Your closest historical countries');
    countries.forEach((c, i) => {
      p.ranked(`${i + 1}. ${c.name}`, c.similarity);
      p.add(`${dates(c)} · ${eraName(c.era)}`, 21, MUTED, 400, 6);
      p.add(c.short, 22, INK, 400, 28);
    });
    p.heading('Closest in each era');
    timeline(p, countryEras.filter(r => r.match).map(({ period, match }) => [eraWhen(period.name), [
      [match.name, 28, INK, 700], [`${dates(match)} · ${similarity(match.dist)}% similar`, 21, MUTED, 400]
    ]]));
    p.add(NOTE, 19, MUTED, 400, 4);
    p.add('A resemblance in policy and institutions is not an endorsement of a state or its actions.', 19, MUTED, 400, 0, PAD, WIDTH - 2 * PAD);
  });
}
