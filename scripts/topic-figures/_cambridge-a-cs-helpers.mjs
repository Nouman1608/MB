// Shared helpers for the Cambridge A Level Computer Science (9618) topic figures.
// Everything printed on a figure is passed in from the notes; helpers only draw.
import { C, t } from './style.mjs';

export const W = 900;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const X = esc;

// Rectangle with centred (optionally multi-line) text.
export function cell(x, y, w, h, text, { fill = '#ffffff', edge = C.ink, sw = 2.5, rx = 8, size = 18, weight = 400, color = C.ink, dash = '', lh = 1.25 } = {}) {
  const lines = Array.isArray(text) ? text : [text];
  const total = (lines.length - 1) * size * lh;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${edge}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  lines.forEach((ln, i) => {
    s += t(x + w / 2, y + h / 2 - total / 2 + i * size * lh + size * 0.35, esc(ln), { size, weight, fill: color, anchor: 'middle' });
  });
  return s;
}

// Plain text, centred, multi-line.
export function ctext(cx, y, lines, { size = 18, weight = 400, fill = C.ink, lh = 1.3 } = {}) {
  return (Array.isArray(lines) ? lines : [lines]).map((ln, i) => t(cx, y + i * size * lh, esc(ln), { size, weight, fill, anchor: 'middle' })).join('');
}

// Row of bit cells. str like '01101010'. Returns svg. fills: optional function (i,ch)=>fill
export function bitRow(x, y, str, { cw = 40, h = 40, size = 20, fills = null, edge = C.ink } = {}) {
  return [...str].map((ch, i) => cell(x + i * cw, y, cw, h, ch, { size, weight: 700, rx: 0, sw: 2, edge, fill: fills ? fills(i, ch) : (ch === '1' ? C.cream : '#ffffff') })).join('');
}

// Straight arrow helper with default colour/width.
export const arr = (x1, y1, x2, y2, { color = C.ink, w = 3, marker = 'ah', dash = '' } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#${marker})"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;

export const ln = (x1, y1, x2, y2, color = C.ink, w = 3) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;

// Simple table. cols: array of widths; rows: array of arrays of strings (first row = header).
// opts.fills: per-cell fill function (r,c)=>fill ; opts.aligns: array 'l'|'c'
export function table(x, y, cols, rows, { rh = 36, size = 17, head = true, aligns = [], fills = null, bold = null, headFill = C.tealDark } = {}) {
  let s = '';
  rows.forEach((row, r) => {
    let cx = x;
    row.forEach((txt, c) => {
      const isHead = head && r === 0;
      const fill = isHead ? headFill : (fills ? fills(r, c) : (r % 2 ? '#ffffff' : C.tealLight));
      const color = isHead ? '#ffffff' : C.ink;
      const left = aligns[c] === 'l';
      s += `<rect x="${cx}" y="${y + r * rh}" width="${cols[c]}" height="${rh}" fill="${fill}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
      const weight = isHead || (bold && bold(r, c)) ? 700 : 400;
      const tl = Array.isArray(txt) ? txt : [txt];
      tl.forEach((line, k) => { s += t(left ? cx + 10 : cx + cols[c] / 2, y + r * rh + rh / 2 - (tl.length - 1) * size * 0.65 + k * size * 1.3 + size * 0.35, esc(line), { size, weight, fill: color, anchor: left ? 'start' : 'middle' }); });
      cx += cols[c];
    });
  });
  return s;
}

// ---- Logic gates (drawn at (x,y) = left-middle of the gate body; inputs enter at x, output leaves at x+w) ----
// Each returns { svg, in: [[x,y],...], out: [x,y] }.
const gs = (extra = '') => `fill="#ffffff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"${extra}`;
export function andGate(x, cy, w = 80, h = 64) {
  const top = cy - h / 2, bot = cy + h / 2, r = h / 2, bx = x + w - r;
  const d = `M${x} ${top} H${bx} A${r} ${r} 0 0 1 ${bx} ${bot} H${x} Z`;
  return { svg: `<path d="${d}" ${gs()}/>`, in: [[x, cy - h / 4], [x, cy + h / 4]], out: [x + w, cy] };
}
export function orGate(x, cy, w = 80, h = 64) {
  const top = cy - h / 2, bot = cy + h / 2, ind = 16;
  const d = `M${x} ${top} Q${x + w * 0.55} ${top} ${x + w} ${cy} Q${x + w * 0.55} ${bot} ${x} ${bot} Q${x + ind} ${cy} ${x} ${top} Z`;
  return { svg: `<path d="${d}" ${gs()}/>`, in: [[x + 6, cy - h / 4], [x + 6, cy + h / 4]], out: [x + w, cy], inX: x + 6 };
}
export function xorGate(x, cy, w = 80, h = 64) {
  const g = orGate(x + 10, cy, w - 10, h);
  const top = cy - h / 2, bot = cy + h / 2;
  const extra = `<path d="M${x} ${top} Q${x + 16} ${cy} ${x} ${bot}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  return { svg: g.svg + extra, in: [[x + 4, cy - h / 4], [x + 4, cy + h / 4]], out: [x + w, cy] };
}
export function notGate(x, cy, w = 56, h = 48) {
  const d = `M${x} ${cy - h / 2} L${x + w - 10} ${cy} L${x} ${cy + h / 2} Z`;
  return { svg: `<path d="${d}" ${gs()}/><circle cx="${x + w - 5}" cy="${cy}" r="5" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`, in: [[x, cy]], out: [x + w, cy] };
}
