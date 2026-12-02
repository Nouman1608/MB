// Shared helpers for the Cambridge O Level Chemistry (5070) revision-notes figures.
// Formula-aware text: digits after a letter or bracket become subscripts; ^...^ marks a superscript (charges, isotope numbers).
import { C, svg as baseSvg, panel } from '../style.mjs';
import { rect as rawRect, line, dot, dash } from '../shapes.mjs';
import { wrap as rawWrap, W } from './_cambridge-igcse-commerce-helpers.mjs';
export { C, panel, line, dot, dash, W };
export const wrap = (s, size, maxW) => rawWrap(s, size * 0.92, maxW);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Split a label into [text, shift] segments. shift: 0 normal, 1 sub, -1 super.
const SUBM = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', 'ₙ': 'n', '₊': '+', '₋': '−' };
const SUPM = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '−' };
function pre(s) {
  return String(s).replace(/[₀-₉ₙ₊₋]+/g, (m) => '~' + [...m].map((c) => SUBM[c]).join('') + '~').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, (m) => '^' + [...m].map((c) => SUPM[c]).join('') + '^');
}
function segs(s) {
  const out = [];
  const parts = pre(s).split(/(\^[^^]*\^|~[^~]*~)/);
  for (const p of parts) {
    if (!p) continue;
    if ((p[0] === '^' || p[0] === '~') && p.length > 1 && p.endsWith(p[0])) { out.push([p.slice(1, -1), p[0] === '^' ? -1 : 1]); continue; }
    let last = 0; const re = /([A-Za-z\)\]])(\d+)/g; let m;
    while ((m = re.exec(p))) {
      const end = m.index + 1;
      out.push([p.slice(last, end), 0]); out.push([m[2], 1]); last = end + m[2].length;
    }
    if (last < p.length) out.push([p.slice(last), 0]);
  }
  return out;
}
export function fx(s, size = 18) {
  let shift = 0, o = '';
  for (const [txt, k] of segs(s)) {
    const want = k === 1 ? size * 0.2 : k === -1 ? -size * 0.4 : 0;
    const attrs = [];
    if (want !== shift) attrs.push(`dy="${+(want - shift).toFixed(2)}"`);
    if (k !== 0) attrs.push(`font-size="${+(size * 0.78).toFixed(2)}"`);
    shift = want;
    o += attrs.length || (k === 0 && o) ? `<tspan xml:space="preserve" ${attrs.join(' ')}>${esc(txt)}</tspan>` : esc(txt);
  }
  return o;
}
export const t = (x, y, s, { size = 18, weight = 400, fill = C.ink, anchor = 'start', italic = false } = {}) =>
  `<text xml:space="preserve" x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${italic ? ' font-style="italic"' : ''}>${fx(s, size)}</text>`;
export const tc = (x, y, s, o = {}) => t(x, y, s, { anchor: 'middle', ...o });
export const rect = rawRect;
export const circ = (cx, cy, r, fill = 'none', edge = C.ink, w = 2.5) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${edge}" stroke-width="${w}"/>`;
export const arrow = (x1, y1, x2, y2, { color = C.ink, w = 3.5, marker = 'ah', dash: d = '' } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" marker-end="url(#${marker})"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
export const path = (d, { fill = 'none', stroke = C.ink, w = 3 } = {}) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const eDot = (x, y, col = C.ink, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
export const eCross = (x, y, col = C.rust) => `<path d="M${x - 5},${y - 5} L${x + 5},${y + 5} M${x - 5},${y + 5} L${x + 5},${y - 5}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;

// Block of left-aligned wrapped lines; items may be [text, opts]. Returns y after the block.
export function lines(o, x, y, arr, maxW, { size = 16, lh = 1.4, fill = C.ink } = {}) {
  for (const s of arr) {
    const [txt, opt = {}] = Array.isArray(s) ? s : [s];
    const sz = opt.size || size;
    for (const l of wrap(txt, sz, maxW)) { o.push(t(x, y, l, { size, fill, ...opt })); y += sz * lh; }
  }
  return y;
}
// Titled card with fill/edge colours.
export function card(o, x, y, w, h, head, fill = C.tealLight, edge = C.tealDark) {
  o.push(rect(x, y, w, h, fill, edge, 3, 14));
  if (head) o.push(t(x + 18, y + 34, head, { size: 20, weight: 700, fill: edge }));
}
// Rounded box with centred lines (first line bold when head).
export function box(o, x, y, w, h, ls, { fill = C.tealLight, edge = C.tealDark, size = 17, head = true, color = C.ink } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const lh = size * 1.35, top = y + h / 2 - (ls.length * lh) / 2 + size * 0.95;
  ls.forEach((l, i) => o.push(t(x + w / 2, top + i * lh, l, { size, anchor: 'middle', weight: head && i === 0 ? 700 : 400, fill: head && i === 0 ? edge : color })));
}
// Table: headers, column widths, rows of strings. Returns y after the table.
export function tbl(o, headers, widths, rows, { x0 = 50, y0 = 110, size = 16, edge = C.tealDark, fill = C.tealLight, boldFirst = true } = {}) {
  const tw = widths.reduce((a, b) => a + b, 0);
  o.push(rect(x0, y0, tw, 40, edge, edge, 2, 8));
  let cx = x0;
  headers.forEach((h, i) => { o.push(t(cx + 12, y0 + 27, h, { size: 17, weight: 700, fill: '#ffffff' })); cx += widths[i]; });
  let y = y0 + 46;
  rows.forEach((r, k) => {
    const cells = r.map((c, i) => wrap(c, size, widths[i] - 24));
    const h = Math.max(...cells.map((c) => c.length)) * size * 1.4 + 18;
    o.push(rect(x0, y, tw, h, k % 2 ? '#ffffff' : fill, C.panelEdge, 2, 8));
    let x = x0;
    cells.forEach((ls, i) => { ls.forEach((s, j) => o.push(t(x + 12, y + 26 + j * size * 1.4, s, { size, weight: i === 0 && boldFirst ? 700 : 400, fill: i === 0 && boldFirst ? edge : C.ink }))); x += widths[i]; });
    y += h + 5;
  });
  return y;
}
// Closing note panel and final svg. ls: strings (wrapped here).
export function finish(o, y, title, ls, subtitle) {
  const wl = ls.flatMap((l) => wrap(l, 15.5, 790));
  const h = wl.length * 26 + 30, ny = y + 22;
  o.push(panel(50, ny, W - 100, h, '#ffffff', C.panelEdge));
  wl.forEach((s, i) => o.push(t(70, ny + 32 + i * 26, s, { size: 16.5 })));
  return baseSvg(W, Math.ceil(ny + h + 36), fx(title, 31), o.join('\n'), subtitle && fx(subtitle, 21));
}
// Bohr-style shell diagram: counts = electrons per shell, as dots on rings.
export function shells(o, cx, cy, counts, { r0 = 36, step = 32, nucleus = '', nr = 22, outer = C.rust, nsize = 17 } = {}) {
  counts.forEach((n, i) => o.push(circ(cx, cy, r0 + i * step, 'none', C.tealDark, 2.5)));
  o.push(circ(cx, cy, nr, C.mustard, C.ink, 2.5));
  if (nucleus) o.push(t(cx, cy + nsize * 0.36, nucleus, { size: nsize, weight: 700, anchor: 'middle' }));
  counts.forEach((n, i) => {
    const r = r0 + i * step;
    for (let k = 0; k < n; k++) {
      const a = ((-90 + (360 / n) * k + (i % 2 ? 180 / n : 0)) * Math.PI) / 180;
      o.push(eDot(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), i === counts.length - 1 ? outer : C.ink));
    }
  });
}
// Open-top glass vessel (beaker-like) outline with liquid; (x,y) top-left.
export function beaker(o, x, y, w, h, liquid, level = 0.6) {
  const ly = y + h * (1 - level);
  if (liquid) o.push(`<rect x="${x + 1.5}" y="${ly}" width="${w - 3}" height="${y + h - ly - 1.5}" fill="${liquid}"/>`);
  o.push(path(`M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}`, { w: 4 }));
}
// Test tube (open top); (x,y) top-left; liquid fill from y+level to the round bottom.
export function tube(o, x, y, w, h, fill, level = 40) {
  const r = w / 2, yb = y + h - r;
  if (fill) o.push(`<path d="M${x},${y + level} L${x},${yb} A${r},${r} 0 0 0 ${x + w},${yb} L${x + w},${y + level} Z" fill="${fill}"/>`);
  o.push(`<path d="M${x},${y} L${x},${yb} A${r},${r} 0 0 0 ${x + w},${yb} L${x + w},${y}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`);
}
// Conical flask (flat bottom); (cx, ytop) neck centre top; returns nothing.
export function conical(o, cx, ytop, neckW, bodyW, h, liquid, level = 0.5) {
  const nh = h * 0.28, yb = ytop + h, nx = neckW / 2, bx = bodyW / 2;
  const outline = `M${cx - nx},${ytop} L${cx - nx},${ytop + nh} L${cx - bx},${yb} L${cx + bx},${yb} L${cx + nx},${ytop + nh} L${cx + nx},${ytop}`;
  if (liquid) {
    const ly = yb - (yb - (ytop + nh)) * level; const f = (ly - (ytop + nh)) / (yb - (ytop + nh));
    const xl = nx + (bx - nx) * f;
    o.push(`<path d="M${cx - xl},${ly} L${cx - bx},${yb} L${cx + bx},${yb} L${cx + xl},${ly} Z" fill="${liquid}"/>`);
  }
  o.push(path(outline, { w: 4 }));
}
export { baseSvg as svg };

// Numbered badge.
export const bdg = (o, cx, cy, n, r = 13, fill = C.mustard) => {
  o.push(circ(cx, cy, r, fill, C.ink, 2.5)); o.push(t(cx, cy + r * 0.36, String(n), { size: r * 1.15, weight: 700, anchor: 'middle' }));
};
// Label/value rows with fixed row height; returns y after.
export function kv(o, x, y, labelW, valueW, rows, { size = 15, rowH = 44, labelFill = C.muted, edge = C.panelEdge } = {}) {
  rows.forEach(([k, v], i) => {
    const yy = y + (Array.isArray(rowH) ? rowH.slice(0, i).reduce((a, b) => a + b, 0) : i * rowH);
    o.push(line(x, yy, x + labelW + valueW, yy, edge, 1.5));
    o.push(t(x, yy + 26, k, { size, weight: 700, fill: labelFill }));
    wrap(v, size, valueW - 6).forEach((s, j) => o.push(t(x + labelW, yy + 26 + j * size * 1.3, s, { size })));
  });
  return y + (Array.isArray(rowH) ? rowH.reduce((a, b) => a + b, 0) : rows.length * rowH);
}
// Simple energy axes: origin (x0,y0), width w, height h.
export function axes2(o, x0, y0, w, h, xl, yl, yoff = 14) {
  o.push(arrow(x0, y0, x0 + w, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - h, { w: 3 }));
  o.push(t(x0 + w / 2, y0 + 30, xl, { size: 15, weight: 700, anchor: 'middle' }));
  o.push(`<text x="${x0 - yoff}" y="${y0 - h / 2}" font-size="15" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - yoff} ${y0 - h / 2})">${fx(yl, 15)}</text>`);
}
// Displayed-formula atom: letter in a white circle.
export const atom = (o, x, y, s, r = 14, fill = '#ffffff', size = 17) => {
  o.push(circ(x, y, r, fill, C.ink, 2.5)); o.push(t(x, y + size * 0.36, s, { size, weight: 700, anchor: 'middle' }));
};
