// Layout helpers for the history, Pakistan studies and bystanderism revision-notes figures.
// Text-only layouts: stacked cards, comparison tables, dated timelines, two-lane timelines and flows.
import { C, svg, t, arrow } from './style.mjs';

export { C, t, arrow };

const esc = (s) => String(s).replace(/&(?![a-z]+;|#\d+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Approximate Arial/Inter advance widths (em) so lines wrap close to the real width.
function measure(s, size, bold) {
  let w = 0;
  for (const ch of s) {
    if ('iIjl.,:;\'|!’'.includes(ch)) w += 0.27;
    else if ('ftr()[]-/ '.includes(ch)) w += 0.34;
    else if ('mwMW%'.includes(ch)) w += 0.86;
    else if (ch >= 'A' && ch <= 'Z') w += 0.68;
    else w += 0.55;
  }
  return w * size * (bold ? 1.07 : 1);
}

export function wrap(s, px, size, bold = false) {
  const lines = [''];
  for (const word of String(s).split(' ')) {
    const cur = lines[lines.length - 1];
    if (cur && measure(`${cur} ${word}`, size, bold) > px) lines.push(word);
    else lines[lines.length - 1] = cur ? `${cur} ${word}` : word;
  }
  return lines;
}

export const lh = (size) => Math.round(size * 1.3);

// Paragraph with its TOP at y. Returns { svg, h }.
export function para(x, y, w, s, { size = 18, bold = false, anchor = 'start', fill = C.ink, italic = false } = {}) {
  const lines = wrap(s, w, size, bold);
  const out = lines.map((l, i) => t(x, y + size * 0.95 + i * lh(size), esc(l), { size, weight: bold ? 700 : 400, anchor, fill, italic })).join('');
  return { svg: out, h: lines.length * lh(size) };
}

export const rect = (x, y, w, h, fill = C.panel, edge = C.panelEdge, sw = 2.5, rx = 12) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;

export const TONE = {
  teal: [C.tealLight, C.tealDark],
  mustard: [C.cream, C.olive],
  rust: ['#f6e0d2', C.rust],
  blue: ['#dbe6f4', C.blue],
  white: [C.panel, C.panelEdge],
};

// Card: bold title then body items. items: strings; with bullets:true each gets a dot.
export function card(x, y, w, { title, items = [], tone = 'white', size = 18, tsize = 20, bullets = false, center = false, h } = {}) {
  const [fill, edge] = TONE[tone];
  const pad = 14, anchor = center ? 'middle' : 'start', tx = center ? x + w / 2 : x + pad;
  const parts = [];
  let yy = y + 12;
  if (title) {
    const p = para(tx, yy, w - 2 * pad, title, { size: tsize, bold: true, anchor });
    parts.push(p.svg); yy += p.h + (items.length ? 6 : 0);
  }
  items.forEach((it, i) => {
    const ind = bullets ? 16 : 0;
    const p = para(tx + ind, yy, w - 2 * pad - ind, it, { size, anchor });
    if (bullets) parts.push(`<circle cx="${x + pad + 4}" cy="${yy + size * 0.62}" r="4" fill="${edge === C.panelEdge ? C.tealDark : edge}"/>`);
    parts.push(p.svg); yy += p.h + (i < items.length - 1 ? 6 : 0);
  });
  const natural = yy + 12 - y;
  const height = Math.max(h || 0, natural);
  return { svg: rect(x, y, w, height, fill, edge) + parts.join(''), h: height, natural };
}

// A row of cards with equal height.
export function row(y, cards, { x = 30, width = 840, gap = 12 } = {}) {
  const w = (width - gap * (cards.length - 1)) / cards.length;
  const h = Math.max(...cards.map((c, i) => card(x + i * (w + gap), y, w, c).natural));
  return { svg: cards.map((c, i) => card(x + i * (w + gap), y, w, { ...c, h }).svg).join(''), h, w };
}

// Comparison table: heads [{text,tone}], rows [{label, cells:[]}]
export function table(y, heads, rows, { labelW = 150, size = 18, hsize = 20, gap = 8 } = {}) {
  const n = heads.length;
  const x0 = 30 + (labelW ? labelW + gap : 0);
  const cw = (870 - x0 - gap * (n - 1)) / n;
  const out = [];
  const hh = Math.max(...heads.map((h) => wrap(h.text, cw - 20, hsize, true).length)) * lh(hsize) + 22;
  heads.forEach((h, i) => {
    const x = x0 + i * (cw + gap);
    const [fill, edge] = TONE[h.tone || 'teal'];
    const lines = wrap(h.text, cw - 20, hsize, true).length;
    out.push(rect(x, y, cw, hh, fill, edge), para(x + cw / 2, y + (hh - lines * lh(hsize)) / 2, cw - 20, h.text, { size: hsize, bold: true, anchor: 'middle' }).svg);
  });
  let yy = y + hh + gap;
  for (const r of rows) {
    const heights = r.cells.map((c) => wrap(c, cw - 24, size).length * lh(size));
    const lines = labelW ? wrap(r.label, labelW - 20, 18, true).length : 0;
    const rh = Math.max(...heights, lines * lh(18)) + 22;
    if (labelW) out.push(rect(30, yy, labelW, rh, C.cream, C.olive, 2), para(42, yy + (rh - lines * lh(18)) / 2, labelW - 20, r.label, { size: 18, bold: true }).svg);
    r.cells.forEach((c, i) => {
      const x = x0 + i * (cw + gap);
      out.push(rect(x, yy, cw, rh, C.panel, C.panelEdge, 2), para(x + 12, yy + 11, cw - 24, c, { size }).svg);
    });
    yy += rh + gap;
  }
  return { svg: out.join(''), h: yy - gap - y };
}

// Colour key: [[label, tone]] centred on one line.
export function legend(y, items, { size = 17 } = {}) {
  const widths = items.map(([l]) => 32 + measure(l, size, false) + 30);
  let x = 450 - (widths.reduce((a, b) => a + b, 0) - 30) / 2;
  const out = items.map(([l, tone], i) => {
    const [fill, edge] = TONE[tone];
    const s = rect(x, y, 22, 22, fill, edge, 2.5, 5) + t(x + 30, y + 17, esc(l), { size });
    x += widths[i];
    return s;
  });
  return { svg: out.join(''), h: 22 };
}

// Vertical timeline: items [date, text, tone]
export function timeline(y, items, { dateW = 168, size = 18, gap = 8 } = {}) {
  const out = [];
  const lineX = 30 + dateW + 14, bx = lineX + 22, bw = 870 - bx;
  let yy = y;
  const mids = [];
  for (const [date, text, tone = 'white'] of items) {
    const n = wrap(text, bw - 28, size).length, dn = wrap(date, dateW, 18, true).length;
    const rh = Math.max(n, dn) * lh(size) + 18;
    const [fill, edge] = TONE[tone];
    out.push(para(30 + dateW, yy + (rh - dn * lh(18)) / 2, dateW, date, { size: 18, bold: true, anchor: 'end' }).svg);
    out.push(rect(bx, yy, bw, rh, fill, edge, 2.5, 10), para(bx + 14, yy + (rh - n * lh(size)) / 2, bw - 28, text, { size }).svg);
    mids.push([yy + rh / 2, edge === C.panelEdge ? C.panel : edge]);
    yy += rh + gap;
  }
  const line = `<line x1="${lineX}" y1="${mids[0][0]}" x2="${lineX}" y2="${mids[mids.length - 1][0]}" stroke="${C.ink}" stroke-width="3"/>`;
  const dots = mids.map(([m, col]) => `<circle cx="${lineX}" cy="${m}" r="8" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`).join('');
  return { svg: line + dots + out.join(''), h: yy - gap - y };
}

// Two-lane timeline: items [date, side(0 left, 1 right), text], date column in the centre.
export function lanes(y, heads, items, { size = 18, gap = 8, dateW = 128 } = {}) {
  const w = (840 - dateW - 20) / 2;
  const xs = [30, 870 - w];
  const tones = [heads[0].tone, heads[1].tone];
  const out = heads.map((h, i) => card(xs[i], y, w, { title: h.text, tone: h.tone, center: true, h: 48 }).svg);
  let yy = y + 60;
  const first = yy;
  const rows = [];
  for (const [date, side, text] of items) {
    const n = wrap(text, w - 26, size).length;
    const rh = n * lh(size) + 18;
    const [fill, edge] = TONE[tones[side]];
    const x = xs[side];
    const from = side === 0 ? x + w : x, to = side === 0 ? 450 - dateW / 2 : 450 + dateW / 2;
    rows.push(`<line x1="${from}" y1="${yy + rh / 2}" x2="${to}" y2="${yy + rh / 2}" stroke="${edge}" stroke-width="3"/>`);
    out.push(rect(x, yy, w, rh, fill, edge, 2.5, 10), para(x + 13, yy + 9, w - 26, text, { size }).svg);
    out.push(rect(450 - dateW / 2, yy + rh / 2 - 17, dateW, 34, C.panel, C.ink, 2, 17), t(450, yy + rh / 2 + 6, esc(date), { size: 17, weight: 700, anchor: 'middle' }));
    yy += rh + gap;
  }
  const spine = `<line x1="450" y1="${first}" x2="450" y2="${yy - gap}" stroke="${C.ink}" stroke-width="3"/>`;
  return { svg: spine + rows.join('') + out.join(''), h: yy - gap - y };
}

// Vertical flow of full-width cards joined by arrows. steps: card options.
export function flow(y, steps, { x = 90, w = 720, gap = 30 } = {}) {
  const out = [];
  let yy = y;
  steps.forEach((s, i) => {
    const c = card(x, yy, w, { center: true, ...s });
    out.push(c.svg);
    yy += c.h;
    if (i < steps.length - 1) { out.push(arrow(x + w / 2, yy + 3, x + w / 2, yy + gap - 3)); yy += gap; }
  });
  return { svg: out.join(''), h: yy - y };
}

export const down = (x, y, len = 30) => arrow(x, y + 3, x, y + len - 3);

// Assemble a one-figure module. build(add) stacks blocks: add(blockFn, gapAfter) where blockFn(y) -> {svg,h}.
export function figure({ name = '01-overview', after, title, sub, alt, caption }, build) {
  let y = sub ? 116 : 90;
  const out = [];
  const add = (fn, gap = 16) => {
    const r = fn(y);
    out.push(r.svg);
    y += r.h + gap;
    return r;
  };
  build(add);
  const H = Math.ceil(y + 14);
  return [{ name, after, alt, caption, svg: svg(900, H, esc(title), out.join('\n'), sub && esc(sub)) }];
}

export const note = (text, tone = 'mustard', opts = {}) => (y) => card(30, y, 840, { items: [text], tone, center: true, ...opts });
export const heading = (text) => (y) => ({ svg: t(450, y + 20, esc(text), { size: 21, weight: 700, anchor: 'middle' }), h: 26 });
