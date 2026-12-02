// Shared helpers for the Cambridge IGCSE Chemistry (0620) revision-notes figures.
export * from './_oaqa-igcse-chem-9202-helpers.mjs';
import { C, t as baseT, tc as baseTc, rect, circ, eDot, eCross, arrow, svg, W, wrap, tube, panel, line } from './_oaqa-igcse-chem-9202-helpers.mjs';

// Turn unicode sub/superscripts into properly sized tspans (legible at small sizes).
const SUB = '₀₁₂₃₄₅₆₇₈₉ₙ₊₋', SUBN = '0123456789n+−';
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', SUPN = '0123456789+−';
export function F(s) {
  const runs = [];
  for (const ch of String(s)) {
    let type = 0, c = ch;
    const i = SUB.indexOf(ch), j = SUP.indexOf(ch);
    if (i >= 0) { type = 1; c = SUBN[i]; } else if (j >= 0) { type = 2; c = SUPN[j]; }
    const last = runs[runs.length - 1];
    if (last && last.type === type) last.s += c; else runs.push({ type, s: c });
  }
  if (runs.length === 1 && runs[0].type === 0) return runs[0].s;
  let cur = 0, out = '';
  const K = 0.78;
  for (const r of runs) {
    const target = r.type === 1 ? 0.26 * K : r.type === 2 ? -0.38 * K : 0;
    const d = +(target - cur).toFixed(3);
    cur = target;
    const txt = r.s.replace(/^ /, ' ').replace(/ $/, ' ');
    const dy = d ? ` dy="${+(r.type ? d / K : d).toFixed(3)}em"` : '';
    const sz = r.type ? ` font-size="${K * 100}%"` : '';
    out += dy || sz ? `<tspan xml:space="preserve"${dy}${sz}>${txt}</tspan>` : txt;
  }
  return out;
}
export const t = (x, y, s, o) => baseT(x, y, F(s), o);
export const tc = (x, y, s, o = {}) => baseTc(x, y, F(s), o);

export const INK = C.ink;
// Finish a figure: size h (integer), title.
export const done = (o, h, title, subtitle) => svg(W, Math.round(h), title, o.join('\n'), subtitle);

// Coloured header band with text.
export function band(o, x, y, w, text, fill = C.tealDark, { size = 19, h = 38, color = '#ffffff' } = {}) {
  o.push(rect(x, y, w, h, fill, fill, 2, 10));
  o.push(t(x + w / 2, y + h / 2 + size * 0.35, text, { size, weight: 700, anchor: 'middle', fill: color }));
}

// Wrapped paragraph lines starting at (x,y); returns y after. size is font size.
export function wtext(o, x, y, s, maxW, { size = 17, weight = 400, fill = C.ink, anchor = 'start', lh = 1.35 } = {}) {
  const ls = wrap(s, size * 0.9, maxW);
  ls.forEach((l, i) => o.push(t(x, y + i * size * lh, l, { size, weight, fill, anchor })));
  return y + ls.length * size * lh;
}
export const nl = (s, size, maxW) => wrap(s, size * 0.9, maxW).length;

// Rounded box with centred lines (first line bold when head).
export function box(o, x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 17, head = true, color = C.ink } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const lh = size * 1.35, top = y + h / 2 - (lines.length * lh) / 2 + size * 0.95;
  lines.forEach((l, i) => o.push(t(x + w / 2, top + i * lh, l, { size, anchor: 'middle', weight: head && i === 0 ? 700 : 400, fill: head && i === 0 ? edge : color })));
}

// A key chip: coloured square + label
export function key(o, x, y, fill, label, { edge = C.ink, size = 16 } = {}) {
  o.push(rect(x, y - 14, 20, 20, fill, edge, 2, 4));
  o.push(t(x + 28, y + 2, label, { size }));
}

// ---- displayed formula helpers ----
// Atom label with a background halo so bonds stop short of the letter.
export function atom(o, x, y, sym, { size = 26, fill = C.ink, halo = 'none' } = {}) {
  o.push(`<circle cx="${x}" cy="${y}" r="${size * 0.62}" fill="${halo}"/>`);
  o.push(t(x, y + size * 0.36, sym, { size, weight: 700, anchor: 'middle', fill }));
}
// Bond of order n between (x1,y1) and (x2,y2), shortened by g at each end.
export function bond(o, x1, y1, x2, y2, { n = 1, g = 17, w = 3, col = C.ink } = {}) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
  const sx = x1 + ux * g, sy = y1 + uy * g, ex = x2 - ux * g, ey = y2 - uy * g;
  const off = n === 1 ? [0] : n === 2 ? [-4.5, 4.5] : [-8, 0, 8];
  for (const d of off) o.push(`<line x1="${(sx + px * d).toFixed(1)}" y1="${(sy + py * d).toFixed(1)}" x2="${(ex + px * d).toFixed(1)}" y2="${(ey + py * d).toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`);
}
// Deterministic pseudo-random sequence
export function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
export { C, rect, circ, eDot, eCross, arrow, svg, W, wrap, tube, panel, line };
