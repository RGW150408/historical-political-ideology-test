/* A small canvas toolkit for the downloadable result images. Each image is laid
   out twice: once to measure its height, once to paint. No library. */
export const WIDTH = 1080, PAD = 64, INNER = WIDTH - 2 * PAD;
export const FONT = "'Segoe UI', system-ui, -apple-system, sans-serif";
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

function pen(ctx, paint) {
  const p = {
    y: PAD,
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
    rule() { p.box(PAD, p.y, INNER, 2, LINE); p.y += 26; },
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
      p.add(value, 52, INK, 700, 6);
      p.add('Historical Political Ideology Test', 26, MUTED, 400, 24);
      p.rule();
    }
  };
  return p;
}

export function render(draw) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = 100;
  const measure = pen(canvas.getContext('2d'), false);
  draw(measure);
  const height = Math.ceil(measure.y + PAD - 20);
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, WIDTH, height);
  draw(pen(ctx, true));
  return canvas;
}
