/* A small canvas toolkit for the downloadable result images. Every image is
   1080 × 1920 (9:16). It is measured first, then painted to fit. No library. */
export const WIDTH = 1080, HEIGHT = 1920, PAD = 64, INNER = WIDTH - 2 * PAD;
const FOOTER = 96;
export const FONT = "'Inclusive Sans', 'Segoe UI', system-ui, -apple-system, sans-serif";
export const INK = '#f1f5fb', MUTED = '#9fadc4', LINE = '#2d3a4f', ACCENT = '#60a5fa', BG = '#0c121c';

/* Splits text into lines that fit; a single over-long word is broken too. */
export function wrap(ctx, value, width) {
  const lines = [''];
  const fits = s => ctx.measureText(s).width <= width;
  for (const word of String(value).split(/\s+/).filter(Boolean)) {
    const next = lines.at(-1) ? `${lines.at(-1)} ${word}` : word;
    if (fits(next)) { lines[lines.length - 1] = next; continue; }
    if (lines.at(-1)) lines.push('');
    let piece = '';
    for (const ch of word) {
      if (piece && !fits(piece + ch)) { lines[lines.length - 1] = piece; lines.push(''); piece = ''; }
      piece += ch;
    }
    lines[lines.length - 1] = piece;
  }
  return lines;
}

function pen(ctx, paint, extra = 0) {
  const p = {
    y: PAD,
    flexes: 0,
    /* A place that may take some of the spare height. */
    flex() { p.flexes++; p.y += extra; },
    /* Draws wrapped text at the current height and returns the height used. */
    text(value, x, size, colour, weight = 400, max = WIDTH - PAD - x) {
      ctx.font = `${weight} ${size}px ${FONT}`;
      const lines = wrap(ctx, value, max);
      if (paint) { ctx.fillStyle = colour; lines.forEach((l, i) => ctx.fillText(l, x, p.y + size + i * size * 1.3)); }
      return lines.length * size * 1.3;
    },
    add(value, size, colour, weight, gap = 0, x = PAD, max) { p.y += p.text(value, x, size, colour, weight, max) + gap; },
    box(x, y, w, h, colour) { if (paint) { ctx.fillStyle = colour; ctx.fillRect(x, y, w, h); } },
    dot(x, y, r, colour) { if (paint) { ctx.fillStyle = colour; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); } },
    /* One line centred on x, optionally turned on its side. */
    centre(value, x, y, size, colour, weight = 400, turn = 0) {
      if (!paint) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn);
      ctx.font = `${weight} ${size}px ${FONT}`;
      ctx.fillStyle = colour;
      ctx.textAlign = 'center';
      ctx.fillText(value, 0, size / 3);
      ctx.restore();
    },
    rule() { p.flex(); p.box(PAD, p.y, INNER, 2, LINE); p.y += 22; },
    heading(value) { p.rule(); p.add(value.toUpperCase(), 22, ACCENT, 700, 14); },
    /* A name with its similarity on the right, and a bar underneath. */
    ranked(title, percent, size = 32) {
      p.text(`${percent}%`, WIDTH - PAD - 100, size, ACCENT, 700, 100);
      p.add(title, size, INK, 700, 8, PAD, INNER - 130);
      p.box(PAD, p.y, INNER, 8, LINE);
      p.box(PAD, p.y, INNER * percent / 100, 8, ACCENT);
      p.y += 18;
    },
    title(value) {
      p.add(value, 50, INK, 700, 18);
      p.rule();
    }
  };
  return p;
}

/* A canvas does not wait for a web font by itself, so ask for it first. */
export const fontsReady = () => Promise.all([400, 700].map(weight =>
  document.fonts.load(`${weight} 30px 'Inclusive Sans'`, 'Aa Łř'))).catch(() => {});

export function render(draw) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  const measure = pen(ctx, false);
  draw(measure);
  /* Spare height is shared out between sections; a card that is too tall is
     scaled down evenly, so nothing is ever cut off. */
  const room = HEIGHT - FOOTER, used = measure.y;
  const extra = measure.flexes ? Math.max(0, Math.min(48, (room - used) / measure.flexes)) : 0;
  const total = used + extra * measure.flexes;
  const scale = Math.min(1, room / total);
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.save();
  ctx.translate(WIDTH * (1 - scale) / 2, Math.max(0, (room - total * scale) / 2));
  ctx.scale(scale, scale);
  draw(pen(ctx, true, extra));
  ctx.restore();
  /* Watermark. */
  ctx.fillStyle = MUTED;
  ctx.font = `700 30px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('EpochAxis', WIDTH / 2, HEIGHT - 40);
  ctx.textAlign = 'start';
  canvas.dataset.scale = scale.toFixed(3);
  return canvas;
}
