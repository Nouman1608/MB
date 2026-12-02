// Layout helpers for the Cambridge O Level Biology (5090) revision-notes figures.
// Re-exports the shared card/flow helpers and adds a fork (one source, several branches) and a loop (cycle).
import { C, svg, t } from './style.mjs';
import { card, wrap, stack, hflow, grid, chains, cols } from './aqa-gcse-biology-helpers.mjs';

export { C, svg, t, card, wrap, stack, hflow, grid, chains, cols };
export const SLUG = 'cambridge-o-level-biology-5090-';

const line = (x1, y1, x2, y2, marker = 'ah', col = C.ink, dashed = false) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3.5"${dashed ? ' stroke-dasharray="8 6"' : ''} marker-end="url(#${marker})"/>`;
export { line };

// One source card at the top, arrows down to a row of branch cards, each optionally followed by a card below.
// branches: [{head, body, fill, label, then:{head, body, fill}}]
export function fork(title, sub, source, branches, { W = 1000, size = 17, srcW = 420, gap = 36, drop = 64 } = {}) {
  const n = branches.length;
  const bw = Math.floor((W - 60 - gap * (n - 1)) / n);
  let y = sub ? 124 : 96;
  const src = card(Math.round((W - srcW) / 2), y, srcW, { size: size + 1, ...source });
  let body = src.svg;
  const by = y + src.h + drop;
  const cs = branches.map((b) => card(0, 0, bw, { size, ...b }).h);
  const bh = Math.max(...cs);
  let maxY = by + bh;
  const thens = branches.map((b) => (b.then ? card(0, 0, bw, { size, ...b.then }).h : 0));
  const th = Math.max(...thens);
  branches.forEach((b, i) => {
    const x = 30 + i * (bw + gap);
    const cx = x + bw / 2;
    body += line(W / 2, y + src.h + 4, cx, by - 6);
    if (b.label) body += t(Math.round((W / 2 + cx) / 2) + (cx < W / 2 ? -10 : 10), Math.round(y + src.h + drop / 2 + 5), b.label, { size: 16, fill: C.muted, italic: true, anchor: cx < W / 2 ? 'end' : cx > W / 2 ? 'start' : 'start' });
    body += card(x, by, bw, { size, ...b, h: bh }).svg;
    if (b.then) {
      const ty = by + bh + 44;
      body += line(cx, by + bh + 4, cx, ty - 4);
      body += card(x, ty, bw, { size, ...b.then, h: th }).svg;
      maxY = Math.max(maxY, ty + th);
    }
  });
  return svg(W, Math.round(maxY + 30), title, body, sub);
}

// A closed loop of cards: nodes placed clockwise at the corners of a rectangle, arrows between neighbours.
// nodes: 4 items [{head, body, fill}] in order top-left, top-right, bottom-right, bottom-left.
// labels: optional [textOnTopArrow, rightArrow, bottomArrow, leftArrow]
export function loop4(title, sub, nodes, labels = [], { W = 1000, size = 17, boxW = 360, gapX = 120, gapY = 70, centre } = {}) {
  const top = sub ? 124 : 96;
  const hs = nodes.map((n) => card(0, 0, boxW, { size, ...n }).h);
  const h1 = Math.max(hs[0], hs[1]);
  const h2 = Math.max(hs[2], hs[3]);
  const xl = Math.round((W - 2 * boxW - gapX) / 2);
  const xr = xl + boxW + gapX;
  const y1 = top;
  const y2 = top + h1 + gapY + (centre ? 40 : 0);
  let body = '';
  body += card(xl, y1, boxW, { size, ...nodes[0], h: h1 }).svg;
  body += card(xr, y1, boxW, { size, ...nodes[1], h: h1 }).svg;
  body += card(xr, y2, boxW, { size, ...nodes[2], h: h2 }).svg;
  body += card(xl, y2, boxW, { size, ...nodes[3], h: h2 }).svg;
  body += line(xl + boxW + 4, y1 + h1 / 2, xr - 4, y1 + h1 / 2);
  body += line(xr + boxW / 2, y1 + h1 + 4, xr + boxW / 2, y2 - 4);
  body += line(xr - 4, y2 + h2 / 2, xl + boxW + 4, y2 + h2 / 2);
  body += line(xl + boxW / 2, y2 - 4, xl + boxW / 2, y1 + h1 + 4);
  const L = labels;
  if (L[0]) body += t(Math.round(xl + boxW + gapX / 2), y1 + h1 / 2 - 14, L[0], { size: 15, fill: C.muted, italic: true, anchor: 'middle' });
  if (L[1]) body += t(xr + boxW / 2 + 16, Math.round(y1 + h1 + gapY / 2 + 5), L[1], { size: 15, fill: C.muted, italic: true });
  if (L[2]) body += t(Math.round(xl + boxW + gapX / 2), y2 + h2 / 2 - 14, L[2], { size: 15, fill: C.muted, italic: true, anchor: 'middle' });
  if (L[3]) body += t(xl + boxW / 2 - 16, Math.round(y1 + h1 + gapY / 2 + 5), L[3], { size: 15, fill: C.muted, italic: true, anchor: 'end' });
  if (centre) body += t(W / 2, Math.round(y1 + h1 + gapY / 2 + (centre ? 24 : 0) + 4), centre, { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  return svg(W, Math.round(y2 + h2 + 30), title, body, sub);
}

// Rows of "label | box -> box -> box": the label card is NOT joined to the chain. Each step is {head, body, fill, arrow} where
// `arrow` is optional small text above the arrow that leads INTO that step.
export function eqrows(title, sub, rows, { W = 1000, labelW = 210, size = 17, gap = 110, rowGap = 22, heads = null, join = 30 } = {}) {
  let y = sub ? 124 : 96;
  let body = '';
  if (heads) {
    const n0 = rows[0].steps.length; const bw0 = Math.floor((W - 60 - labelW - join - gap * (n0 - 1)) / n0);
    body += t(30 + labelW / 2, y + 14, heads[0], { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
    for (let i = 0; i < n0; i++) body += t(30 + labelW + join + i * (bw0 + gap) + bw0 / 2, y + 14, heads[i + 1], { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
    y += 34;
  }
  for (const r of rows) {
    const n = r.steps.length;
    const bw = Math.floor((W - 60 - labelW - join - gap * (n - 1)) / n);
    const items = r.steps.map((s) => (typeof s === 'string' ? { head: s } : s));
    const h = Math.max(...items.map((it) => card(0, 0, bw, { size, ...it }).h), card(0, 0, labelW, { size, head: r.label }).h);
    body += card(30, y, labelW, { size, head: r.label, fill: r.fill || C.teal, h }).svg;
    items.forEach((it, i) => {
      const bx = 30 + labelW + join + i * (bw + gap);
      body += card(bx, y, bw, { size, ...it, h }).svg;
      if (i === 0 && join > 30) body += line(30 + labelW + 4, y + h / 2, bx - 4, y + h / 2);
      if (i > 0) body += line(bx - gap + 6, y + h / 2, bx - 4, y + h / 2);
      if (i > 0 && it.arrow) body += t(bx - gap / 2 + 1, y + h / 2 - 12, it.arrow, { size: 15, fill: C.muted, italic: true, anchor: 'middle' });
    });
    y += h + rowGap;
  }
  return svg(W, Math.round(y - rowGap + 30), title, body, sub);
}
