// Shared helpers for the Cambridge A Level Chemistry (9701) revision-notes figures.
export * from './_aqa-chem-c02-helpers.mjs';
export { level } from './_aqa-chem-c03-helpers.mjs';
export { atomAt, arm, fix2 } from './_aqa-chem-c04-helpers.mjs';
import { C, t, tc, rect, arrow, path, circ, wrap, finish as baseFinish, fixCharges, curly, lonePair, bond, lab } from './_aqa-chem-c02-helpers.mjs';
import { fix2 } from './_aqa-chem-c04-helpers.mjs';
export const finish = (...a) => fix2(baseFinish(...a));

// Lines of text inside a box (centred). First line bold when head.
export function bx(o, x, y, w, h, ls, { fill = C.tealLight, edge = C.tealDark, size = 17, head = true } = {}) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12));
  const arr = Array.isArray(ls) ? ls : [ls]; const lh = size * 1.35, top = y + h / 2 - (arr.length * lh) / 2 + size * 0.95;
  arr.forEach((l, i) => o.push(tc(x + w / 2, top + i * lh, l, { size, weight: head && i === 0 ? 700 : 400, fill: head && i === 0 ? edge : C.ink })));
}
// Arrow with a label above its middle (horizontal arrows). lab2 may be an array of lines.
export function harrow(o, x1, x2, y, label = [], { color = C.ink, size = 15, marker = 'ah' } = {}) {
  o.push(arrow(x1, y, x2, y, { color, w: 3.5, marker }));
  const ls = Array.isArray(label) ? label : [label];
  ls.forEach((l, i) => o.push(tc((x1 + x2) / 2, y - 10 - (ls.length - 1 - i) * size * 1.25, l, { size, fill: C.ink })));
}
// Vertical arrow with label to the right.
export function varrow(o, x, y1, y2, label = [], { color = C.ink, size = 15, side = 'right' } = {}) {
  o.push(arrow(x, y1, x, y2, { color, w: 3.5 }));
  const ls = Array.isArray(label) ? label : [label];
  const ym = (y1 + y2) / 2 - ((ls.length - 1) * size * 1.25) / 2 + size * 0.35;
  ls.forEach((l, i) => o.push(t(side === 'right' ? x + 14 : x - 14, ym + i * size * 1.25, l, { size, anchor: side === 'right' ? 'start' : 'end' })));
}
// Horizontal energy level bar with label to the right/left.
export const lvl = (o, x1, x2, y, col = C.tealDark, w = 6) => o.push(`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`);
export const dline = (x1, y1, x2, y2, col = C.muted) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2" stroke-dasharray="6 6"/>`;
// Polyline helper for graphs.
export const poly = (pts, { stroke = C.rust, w = 4 } = {}) => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke, w });
// Hexagon ring (benzene) centred cx,cy radius r; inner circle when kekule=false.
export function benzene(o, cx, cy, r = 36, { circle = true, col = C.ink } = {}) {
  const pts = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 180) * (-90 + 60 * i); return [+(cx + r * Math.cos(a)).toFixed(1), +(cy + r * Math.sin(a)).toFixed(1)]; });
  o.push(`<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/>`);
  if (circle) o.push(circ(cx, cy, r * 0.55, 'none', col, 2.5));
  return pts;
}
export { C, t, tc, rect, arrow, path, circ, wrap, curly, lonePair, bond, lab };

// Hub with branching arrows: hub box on the left, one row per branch: [conditions (string[]), product lines (string[])].
// Returns y after the rows. hubDraw(o,x,y,w,h) may draw a custom hub (otherwise a box with hubLines).
export function hubRows(o, hubLines, rows, { y0 = 105, rh = 78, hubW = 170, boxH = 62, hubFill = '#fbf1d2', hubEdge = C.olive, size = 16, ax1 = 250, ax2 = 560, bx1 = 572, bw = 280, hubDraw = null } = {}) {
  const hubH = rows.length * rh - (rh - boxH);
  if (hubDraw) hubDraw(o, 50, y0, hubW, hubH); else bx(o, 50, y0, hubW, hubH, hubLines, { size: 17, fill: hubFill, edge: hubEdge });
  rows.forEach((r, i) => {
    const y = y0 + i * rh, ym = y + boxH / 2 + 8;
    o.push(`<line x1="${50 + hubW}" y1="${y0 + hubH / 2}" x2="${ax1 - 4}" y2="${ym}" stroke="${C.muted}" stroke-width="2"/>`);
    const cs = Array.isArray(r[0]) ? r[0] : [r[0]];
    o.push(arrow(ax1, ym, ax2, ym, { w: 3.5 }));
    cs.forEach((l, k) => o.push(tc((ax1 + ax2) / 2, ym - 10 - (cs.length - 1 - k) * 18, l, { size: 14.5 })));
    bx(o, bx1, y, bw, boxH, r[1], { size });
  });
  return y0 + rows.length * rh;
}

// Three-column rows: left box -> labelled arrow -> right box. rows: [leftLines[], arrowLabelLines[], rightLines[]].
export function rows3(o, rows, { y0 = 105, rh = 80, boxH = 64, lx = 50, lw = 270, ax1 = 332, ax2 = 570, rx = 582, rw = 268, size = 16, lfill = '#fbf1d2', ledge = C.olive } = {}) {
  rows.forEach((r, i) => {
    const y = y0 + i * rh, ym = y + boxH / 2;
    bx(o, lx, y, lw, boxH, r[0], { size, fill: lfill, edge: ledge });
    o.push(arrow(ax1, ym + 6, ax2, ym + 6, { w: 3.5 }));
    const cs = Array.isArray(r[1]) ? r[1] : [r[1]];
    cs.forEach((l, k) => o.push(tc((ax1 + ax2) / 2, ym - 6 - (cs.length - 1 - k) * 18, l, { size: 14.5 })));
    bx(o, rx, y, rw, boxH, r[2], { size });
  });
  return y0 + rows.length * rh;
}

// Horizontal chain of boxes joined by labelled arrows. boxes: [lines[]], arrows: [lines[]] (length boxes-1).
export function chainRow(o, y, boxes, arrows, { x0 = 50, x1 = 850, bw = 150, bh = 90, size = 16, fills = [] } = {}) {
  const n = boxes.length, gap = (x1 - x0 - n * bw) / (n - 1);
  boxes.forEach((b, i) => {
    const x = x0 + i * (bw + gap);
    bx(o, x, y, bw, bh, b, { size, fill: fills[i] || C.tealLight, edge: C.tealDark });
    if (i < n - 1) {
      const ax = x + bw + 4, bxx = x + bw + gap - 4, ym = y + bh / 2;
      o.push(arrow(ax, ym, bxx, ym, { w: 3.5 }));
      const ls = arrows[i] || [];
      ls.forEach((l, k) => o.push(tc((ax + bxx) / 2, y - 12 - (ls.length - 1 - k) * 17, l, { size: 14 })));
    }
  });
}
