/* Draws the results card on a canvas, so it can be saved without any library. */
import { VALUES } from '../data/valuesCard.config.js';
import { splitEra } from './valuesCardView.js';

const WIDTH = 1080, PAD = 64, FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";
const INK = '#f1f5fb', MUTED = '#9fadc4', LINE = '#2d3a4f', ACCENT = '#60a5fa', BG = '#0c121c';

function wrap(ctx, text, width) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (ctx.measureText(next).width <= width || !lines.at(-1)) lines[lines.length - 1] = next;
    else lines.push(word);
  }
  return lines;
}

/* Lays the card out once; "paint" false only measures its height. */
function layout(ctx, { card, scores, matches }, paint) {
  let y = PAD;
  const text = (value, x, size, colour, weight = 400, max = WIDTH - PAD - x) => {
    ctx.font = `${weight} ${size}px ${FONT}`;
    const lines = wrap(ctx, value, max);
    if (paint) { ctx.fillStyle = colour; lines.forEach((l, i) => ctx.fillText(l, x, y + size + i * size * 1.3)); }
    return lines.length * size * 1.3;
  };
  const rule = () => { if (paint) { ctx.fillStyle = LINE; ctx.fillRect(PAD, y, WIDTH - 2 * PAD, 2); } y += 26; };
  const heading = value => { rule(); y += text(value.toUpperCase(), PAD, 22, ACCENT, 700) + 14; };

  y += text('Your values', PAD, 56, INK, 700) + 6;
  y += text('Historical Political Ideology Test', PAD, 26, MUTED) + 24;
  rule();

  const column = (WIDTH - 2 * PAD - 40) / 2;
  for (let i = 0; i < card.values.length; i += 2) {
    const top = y;
    let bottom = y;
    card.values.slice(i, i + 2).forEach((v, k) => {
      const x = PAD + k * (column + 40);
      y = top;
      y += text(v.category, x, 22, MUTED, 400, column);
      y += text(v.label, x, 32, INK, 700, column) + 8;
      VALUES.find(c => c.id === v.categoryId).domains.forEach((domain, n) => {
        const score = scores[domain], tx = x + n * 150;
        if (!paint) return;
        ctx.fillStyle = LINE; ctx.fillRect(tx, y + 6, 130, 6);
        ctx.fillStyle = MUTED; ctx.fillRect(tx + 64, y + 2, 2, 14);
        if (score !== undefined) { ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(tx + (score + 5) * 13, y + 9, 9, 0, 2 * Math.PI); ctx.fill(); }
      });
      bottom = Math.max(bottom, y + 36);
    });
    y = bottom;
  }

  if (card.eras.length) {
    heading('Across history');
    card.eras.forEach((e, i) => {
      const { name, years } = splitEra(e.era);
      const top = y;
      text(`${years} · ${name}`, PAD + 36, 21, MUTED);
      y += 28;
      y += text(e.ideology, PAD + 36, 28, INK, 600);
      y += text(`Thinker: ${e.thinker ?? 'No eligible match'}`, PAD + 36, 24, INK) + 14;
      if (paint) {
        ctx.fillStyle = LINE; if (i < card.eras.length - 1) ctx.fillRect(PAD + 7, top + 18, 3, y - top);
        ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(PAD + 8.5, top + 18, 8, 0, 2 * Math.PI); ctx.fill();
      }
    });
    y += 8;
  }

  if (matches.length) {
    heading('Closest philosophers and politicians');
    matches.slice(0, 3).forEach((p, i) => {
      text(`${p.similarity}%`, WIDTH - PAD - 90, 30, ACCENT, 700);
      y += text(`${i + 1}. ${p.name}`, PAD, 30, INK, 700, WIDTH - 2 * PAD - 110) + 6;
      if (paint) {
        ctx.fillStyle = LINE; ctx.fillRect(PAD, y, WIDTH - 2 * PAD, 8);
        ctx.fillStyle = ACCENT; ctx.fillRect(PAD, y, (WIDTH - 2 * PAD) * p.similarity / 100, 8);
      }
      y += 14;
      y += text(p.short, PAD, 22, MUTED) + 20;
    });
  }
  return y + PAD - 20;
}

export function drawCard(data) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = 100;
  const height = Math.ceil(layout(canvas.getContext('2d'), data, false));
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, WIDTH, height);
  layout(ctx, data, true);
  return canvas;
}
