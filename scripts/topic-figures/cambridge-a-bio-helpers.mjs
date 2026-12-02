// Shared layout helpers for Cambridge A Level Biology 9700 revision-notes figures.
// All text must come from the matching notes page. Avoid & and < in strings (plain SVG text).
import { C, svg, t, panel, arrow } from './style.mjs';
import { card, wrap, numB } from './aqa-a-bio-helpers.mjs';
export { card, wrap, numB, svg, C, t, panel, arrow };
export const W = 900;

// Vertical numbered flow. steps: [{head, text, fill?, edge?}] ; side column optional text2 shown right of arrow.
export function flowFig(title, steps, { sub = '', top = 110, x = 70, w = 760, size = 18, gap = 30, foot = null, numbered = true } = {}) {
  let y = top, b = '';
  steps.forEach((s, i) => {
    const o = typeof s === 'string' ? { text: s } : s;
    const cx = numbered ? x + 44 : x;
    const cw = numbered ? w - 44 : w;
    const c = card(cx, y, cw, o.text, { head: o.head, size, fill: o.fill || '#fff', edge: o.edge || C.tealDark, minH: o.minH || 54, sw: 2.5 });
    b += c.svg;
    if (numbered) b += numB(x + 18, y + c.h / 2, i + 1, C.tealDark);
    y += c.h;
    if (i < steps.length - 1) { b += arrow(cx + cw / 2, y + 2, cx + cw / 2, y + gap - 2, { color: C.tealDark, marker: 'ahT', w: 3 }); y += gap; }
  });
  if (foot) { y += 22; const f = card(x, y, w, foot, { size: 17, fill: C.cream, edge: C.olive, align: 'middle' }); b += f.svg; y += f.h; }
  return svg(W, Math.round(y + 36), title, b, sub || undefined).replace(/^/, '');
}

// Table figure. headers: [..]; rows: [[..]]; colW: widths summing to w. First column bold teal.
export function gridFig(title, headers, rows, { colW, sub = '', top = 110, x = 40, size = 17, foot = null, firstFill = C.tealLight, headFill = C.tealDark } = {}) {
  const w = colW.reduce((a, b2) => a + b2, 0);
  const gx = (i) => x + colW.slice(0, i).reduce((a, b2) => a + b2, 0);
  let y = top, b = '';
  const hc = headers.map((h, i) => card(gx(i), y, colW[i], null, { head: h, size, fill: headFill, edge: headFill, pad: 9, sw: 2, rx: 6, minH: 40 }));
  // header text must be white and bold
  const hh = Math.max(...hc.map((c) => c.h));
  headers.forEach((h, i) => { b += card(gx(i), y, colW[i], null, { head: h, headFill: '#fff', size, fill: headFill, edge: headFill, pad: 9, sw: 2, rx: 6, minH: hh }).svg; });
  y += hh + 6;
  rows.forEach((r) => {
    const cs = r.map((cell, i) => card(gx(i), y, colW[i], i === 0 ? null : cell, { head: i === 0 ? cell : null, size, pad: 9, sw: 2, rx: 6, fill: i === 0 ? firstFill : '#fff', edge: i === 0 ? C.tealDark : C.panelEdge }));
    const h = Math.max(...cs.map((c) => c.h), 40);
    r.forEach((cell, i) => { b += card(gx(i), y, colW[i], i === 0 ? null : cell, { head: i === 0 ? cell : null, size, pad: 9, sw: 2, rx: 6, fill: i === 0 ? firstFill : '#fff', edge: i === 0 ? C.tealDark : C.panelEdge, minH: h }).svg; });
    y += h + 6;
  });
  if (foot) { y += 14; const f = card(x, y, w, foot, { size: 17, fill: C.cream, edge: C.olive }); b += f.svg; y += f.h; }
  return svg(W, Math.round(y + 30), title, b, sub || undefined);
}

// Horizontal row of boxes with arrows; n items per row, wraps into rows joined by a down arrow on the right/left (snake).
// items: [{head,text,fill?}]. Keeps a left-to-right order in every row (arrow from row end drops down to next row start via elbow).
export function rowsFig(title, items, { per = 3, sub = '', top = 110, x = 40, w = 820, size = 17, gapX = 46, gapY = 46, foot = null, loop = false } = {}) {
  const bw = Math.floor((w - gapX * (per - 1)) / per);
  const rows = [];
  for (let i = 0; i < items.length; i += per) rows.push(items.slice(i, i + per));
  let y = top, b = '';
  const pos = [];
  rows.forEach((r) => {
    const cs = r.map((it, j) => card(x + j * (bw + gapX), y, bw, it.text, { head: it.head, size, fill: it.fill || '#fff', edge: it.edge || C.tealDark, pad: 11 }));
    const h = Math.max(...cs.map((c) => c.h), 70);
    r.forEach((it, j) => {
      const cx = x + j * (bw + gapX);
      b += card(cx, y, bw, it.text, { head: it.head, size, fill: it.fill || '#fff', edge: it.edge || C.tealDark, pad: 11, minH: h }).svg;
      pos.push({ x: cx, y, h, w: bw });
    });
    y += h + gapY;
  });
  for (let i = 0; i < pos.length - 1; i++) {
    const a = pos[i], c = pos[i + 1];
    if (c.y === a.y) b += arrow(a.x + a.w + 3, a.y + a.h / 2, c.x - 3, c.y + c.h / 2, { color: C.tealDark, marker: 'ahT' });
    else {
      // elbow: down from bottom of a, across the gap, down into top of c
      const my = a.y + a.h + gapY / 2;
      b += `<path d="M${a.x + a.w / 2},${a.y + a.h + 3} L${a.x + a.w / 2},${my} L${c.x + c.w / 2},${my} L${c.x + c.w / 2},${c.y - 4}" fill="none" stroke="${C.tealDark}" stroke-width="3.5" marker-end="url(#ahT)" stroke-linejoin="round"/>`;
    }
  }
  y -= gapY;
  if (foot) { y += 26; const f = card(x, y, w, foot, { size: 17, fill: C.cream, edge: C.olive }); b += f.svg; y += f.h; }
  return svg(W, Math.round(y + 36), title, b, sub || undefined);
}

const SUP={'⁺':'+','⁻':'−','²':'2','ⁿ':'n'};
// Post-wrap markup: unicode superscripts become real raised tspans; marker pairs U+2039/U+203A become italic.
export const fin = (s) => s.replace(/[⁺⁻²ⁿ]/g, (c) => '<tspan baseline-shift="super" font-size="75%">' + SUP[c] + '</tspan>').replace(/‹/g, '<tspan font-style="italic">').replace(/›/g, '</tspan>');
export const it = (s) => s.split(' ').map((w) => '‹' + w + '›').join(' ');
export const fig = (name, after, svgStr, alt, caption) => ({ name, after, svg: fin(svgStr), alt, caption });
