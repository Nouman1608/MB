// Local helpers shared by the IB DP Business Management section figure scripts.
import { C, svg, panel, t, arrow, note, rect, line, dot, dash, wrap, smooth, finish } from './_ibdp-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export { C, svg, panel, t, arrow, note, rect, line, dot, dash, wrap, smooth, axes };

// Finish with a note panel; long lines wrap at 80 characters so they stay inside the panel.
export function fin(title, parts, y, lines, subtitle) {
  const out = [];
  lines.forEach((l) => wrap(l, 84).forEach((x, i) => out.push(i ? '   ' + x : x)));
  return finish(title, parts, y, out, subtitle);
}

const TINT = { teal: [C.tealLight, C.tealDark], cream: [C.cream, C.olive], rust: ['#f3d9c8', C.rust], blue: ['#dfe9f6', C.blue], white: ['#ffffff', C.panelEdge] };

// Auto-sized card. body is a string or an array of lines (each wrapped separately).
export function box(x, y, w, { title = '', body = [], size = 15, tsize = 18, tone = 'teal', anchor = 'middle', h = 0, tcol, fill, edge } = {}) {
  const [f0, e0] = TINT[tone] || TINT.teal;
  const fl = fill || f0, ed = edge || e0;
  const cw = w - 28;
  const tn = Math.max(6, Math.floor(cw / (tsize * 0.62)));
  const bn = Math.max(6, Math.floor(cw / (size * 0.52)));
  const tl = title ? wrap(title, tn) : [];
  const bl = (Array.isArray(body) ? body : [body]).flatMap((b) => wrap(b, bn));
  const cx = anchor === 'middle' ? x + w / 2 : x + 16;
  let cy = y + 12;
  const parts = [];
  tl.forEach((l) => { cy += tsize + 2; parts.push(t(cx, cy, l, { size: tsize, weight: 700, anchor, fill: tcol || (tone === 'white' ? C.tealDark : ed) })); cy += 3; });
  if (tl.length && bl.length) cy += 5;
  bl.forEach((l) => { cy += size + 3; parts.push(t(cx, cy, l, { size, anchor })); cy += 4; });
  const need = cy + 12 - y;
  const hh = Math.max(h, need);
  return { svg: rect(x, y, w, hh, fl, ed, 3, 14) + parts.join(''), h: hh, need };
}

// A row of equal-height cards. specs: [{...box options, w?}], returns { svg, h, xs }
export function row(x, y, widths, specs, gap = 20) {
  const need = specs.map((s, i) => box(0, 0, widths[i], s).need);
  const H = Math.max(...need);
  let cx = x; const out = []; const xs = [];
  specs.forEach((s, i) => { out.push(box(cx, y, widths[i], { ...s, h: H }).svg); xs.push(cx); cx += widths[i] + gap; });
  return { svg: out.join(''), h: H, xs };
}

// Numbered vertical steps joined by arrows. items: [{title, body}], returns {svg, h}
export function steps(x, y, w, items, { tone = 'teal', gap = 26 } = {}) {
  const out = []; let cy = y;
  items.forEach((it, i) => {
    const b = box(x + 56, cy, w - 56, { title: it.title, body: it.body || [], anchor: 'start', tone: it.tone || tone, tsize: 18, size: 15 });
    out.push(b.svg);
    out.push(`<circle cx="${x + 24}" cy="${cy + b.h / 2}" r="20" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x + 24, cy + b.h / 2 + 7, String(i + 1), { size: 20, weight: 700, anchor: 'middle' }));
    if (i < items.length - 1) out.push(arrow(x + 24, cy + b.h + 3, x + 24, cy + b.h + gap - 3, { color: C.tealDark, marker: 'ahT', w: 3 }));
    cy += b.h + gap;
  });
  return { svg: out.join(''), h: cy - gap - y };
}

export const hbar = (x, y, w, label, fill = C.tealDark) => rect(x, y, w, 34, fill, fill, 0, 8) + t(x + w / 2, y + 23, label, { size: 17, weight: 700, anchor: 'middle', fill: '#ffffff' });
