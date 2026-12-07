// Auto-stacking layout blocks for the English language / Urdu language revision-notes figures.
// Each block is (y) => { svg, h }. Urdu uses 'Urdu Typesetting' (Nastaliq) and is never auto-wrapped.
import { C, svg, t, tl, arrow, badge } from './style.mjs';

export { C };
export const FILL = {
  plain: [C.panel, C.panelEdge], teal: [C.tealLight, C.tealDark], cream: [C.cream, C.olive], rust: ['#f6ece4', C.rust],
};
const X = 30, W = 840, LH = 1.32, ULH = 1.75;

export const wrap = (s, width, size = 20, bold = false) => {
  const n = Math.floor(width / (size * (bold ? 0.56 : 0.51)));
  const out = [''];
  for (const w of String(s).split(' ')) {
    const c = out[out.length - 1];
    if (c && (c + ' ' + w).length > n) out.push(w); else out[out.length - 1] = c ? c + ' ' + w : w;
  }
  return out;
};

export const box = (x, y, w, h, tone = 'plain', rx = 12) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${FILL[tone][0]}" stroke="${FILL[tone][1]}" stroke-width="2.5"/>`;

// Urdu line. anchor 'end' = right-aligned at x. RLM marks keep punctuation on the correct side.
export const u = (x, y, s, { size = 36, anchor = 'end', fill = C.ink } = {}) =>
  `<text x="${x}" y="${y}" font-family="Urdu Typesetting" font-size="${size}" fill="${fill}" text-anchor="${anchor}">‏${s}‏</text>`;

// A cell/paragraph item: 'text' | {b:'bold'} | {u:'urdu'} | {i:'italic'} | {m:'muted'} ; arrays stack items.
function stack(items, width, size) {
  const list = (Array.isArray(items) ? items : [items]).map((it) => {
    if (typeof it === 'string') it = { s: it };
    if (it.u !== undefined) return { urdu: it.u, size: it.size || 36, h: (it.size || 36) * ULH };
    const bold = it.b !== undefined, sz = it.size || size;
    const lines = wrap(it.b ?? it.i ?? it.m ?? it.s, width, sz, bold);
    return { lines, size: sz, bold, italic: it.i !== undefined, muted: it.m !== undefined, fill: it.fill, h: lines.length * sz * LH };
  });
  return { h: list.reduce((a, b) => a + b.h, 0), draw(x, y, w, align = 'start') {
    let out = '', cy = y;
    for (const p of list) {
      const ax = align === 'middle' ? x + w / 2 : x;
      if (p.urdu !== undefined) out += u(align === 'middle' ? ax : x + w - 10, cy + p.size * 1.22, p.urdu, { size: p.size, anchor: align === 'middle' ? 'middle' : 'end' });
      else out += tl(ax, cy + p.size, p.lines, { size: p.size, weight: p.bold ? 700 : 400, italic: p.italic, anchor: align, fill: p.fill || (p.muted ? C.muted : C.ink) }, p.size * LH);
      cy += p.h;
    }
    return out;
  } };
}

export const gap = (n = 16) => () => ({ svg: '', h: n });

// Full-width callout.
export const band = (items, { tone = 'cream', size = 20, align = 'middle' } = {}) => (y) => {
  const st = stack(items, W - 48, size), h = Math.round(st.h + 26);
  return { svg: box(X, y, W, h, tone) + st.draw(X + 24, y + 11, W - 48, align), h };
};

// Table. widths sum to 840. head optional. tones: per-row tone names.
export const table = ({ head, widths, rows, size = 20, tones = [], colTone = [] }) => (y) => {
  let out = '', cy = y;
  const xs = widths.reduce((a, w) => [...a, a[a.length - 1] + w], [X]);
  const draw = (cells, tone, isHead) => {
    const sts = cells.map((c, i) => stack(isHead ? { b: c } : c, widths[i] - 28, size));
    const h = Math.round(Math.max(...sts.map((s) => s.h)) + 22);
    cells.forEach((_, i) => {
      const tn = isHead ? 'teal' : (colTone[i] || tone || 'plain');
      out += `<rect x="${xs[i]}" y="${cy}" width="${widths[i]}" height="${h}" fill="${FILL[tn][0]}" stroke="${C.panelEdge}" stroke-width="2"/>`;
      out += sts[i].draw(xs[i] + 14, cy + (h - sts[i].h) / 2 - 2, widths[i] - 28);
    });
    cy += h;
  };
  if (head) draw(head, 'teal', true);
  rows.forEach((r, i) => draw(r, tones[i], false));
  return { svg: out, h: cy - y };
};

// Vertical numbered cards. item: {title, text, ur, tag, tone, n}. ur sits on the right (urw wide).
export const steps = (items, { arrows = true, urw = 400, size = 20, numbers = true } = {}) => (y) => {
  let out = '', cy = y;
  items.forEach((it, i) => {
    const left = X + (numbers ? 76 : 22);
    const urs = it.ur ? [].concat(it.ur) : [];
    const tw = X + W - 20 - left - (urs.length ? urw : 0);
    const parts = [{ b: it.title, size: size + 2 }, ...[].concat(it.text || []).map((s) => (typeof s === 'string' ? { s } : s))];
    const st = stack(parts, tw, size);
    const us = (it.urSize || 36), uh = urs.length * us * ULH;
    const h = Math.round(Math.max(st.h, uh, numbers ? 44 : 0) + 24);
    out += box(X, cy, W, h, it.tone || 'plain');
    if (numbers) out += badge(X + 40, cy + h / 2, 20, String(it.n ?? i + 1));
    out += st.draw(left, cy + (h - st.h) / 2 - 2, tw);
    urs.forEach((s, k) => { out += u(X + W - 30, cy + (h - uh) / 2 + k * us * ULH + us * 1.18, s, { size: us }); });
    cy += h;
    if (i < items.length - 1) {
      if (arrows) { out += arrow(450, cy + 2, 450, cy + 26); cy += 30; } else cy += 12;
    }
  });
  return { svg: out, h: cy - y };
};

// Equal-height side-by-side cards. card: {title, items, tone}
export const cols = (cards, { size = 19, gapX = 18, align = 'start' } = {}) => (y) => {
  const w = (W - gapX * (cards.length - 1)) / cards.length;
  const sts = cards.map((c) => stack([{ b: c.title, size: size + 3 }, ...(c.items || [])], w - 30, size));
  const h = Math.round(Math.max(...sts.map((s) => s.h)) + 30);
  let out = '';
  cards.forEach((c, i) => {
    const x = X + i * (w + gapX);
    out += box(x, y, w, h, c.tone || 'plain') + sts[i].draw(x + 15, y + 12, w - 30, align);
  });
  return { svg: out, h };
};

export const down = (len = 30) => (y) => ({ svg: arrow(450, y + 3, 450, y + len - 3), h: len });

// Assemble a figure. Returns the svg string.
export function figure(title, subtitle, blocks) {
  let y = subtitle ? 118 : 90, body = '';
  for (const b of blocks) { const r = b(y); body += r.svg; y += r.h; }
  return svg(900, Math.round(y + 28), title, body, subtitle);
}

// One-figure lesson module helper.
export const one = (name, title, subtitle, blocks, { after, alt, caption }) =>
  [{ name, svg: figure(title, subtitle, blocks), after, alt, caption }];
