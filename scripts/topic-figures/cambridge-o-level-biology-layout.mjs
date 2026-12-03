// More layout helpers for the Cambridge O Level Biology (5090) figures: layered structures and wrapped (snake) processes.
import { C, svg, t, card, line } from './cambridge-o-level-biology-helpers.mjs';

// Cards stacked edge to edge (layers of a structure, NOT a process): no arrows. top/bottom captions label the ends.
export function layers(title, sub, items, { W = 900, boxW = 720, size = 17, gap = 12, topLabel, bottomLabel } = {}) {
  let y = sub ? 124 : 96;
  const x = Math.round((W - boxW) / 2);
  let body = '';
  if (topLabel) { body += t(W / 2, y + 6, topLabel, { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }); y += 24; }
  items.forEach((it) => { const c = card(x, y, boxW, { size, ...it }); body += c.svg; y += c.h + gap; });
  y -= gap;
  if (bottomLabel) { body += t(W / 2, y + 30, bottomLabel, { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }); y += 24; }
  return svg(W, Math.round(y + 30), title, body, sub);
}

// A process drawn in rows (left to right), wrapping to the next row with an elbow arrow. items: [{head, body, fill}]
export function snake(title, sub, items, perRow, { W = 1100, size = 17, gap = 44, rowGap = 56 } = {}) {
  const bw = Math.floor((W - 60 - gap * (perRow - 1)) / perRow);
  const rows = [];
  for (let i = 0; i < items.length; i += perRow) rows.push(items.slice(i, i + perRow));
  let y = sub ? 124 : 96;
  let body = '';
  rows.forEach((row, r) => {
    const h = Math.max(...row.map((it) => card(0, 0, bw, { size, ...it }).h));
    row.forEach((it, i) => {
      const x = 30 + i * (bw + gap);
      body += card(x, y, bw, { size, ...it, h }).svg;
      if (i < row.length - 1) body += line(x + bw + 4, y + h / 2, x + bw + gap - 4, y + h / 2);
    });
    if (r < rows.length - 1) {
      const lastX = 30 + (row.length - 1) * (bw + gap) + bw / 2;
      const firstX = 30 + bw / 2;
      const ym = y + h + rowGap / 2;
      body += `<path d="M${lastX},${y + h + 4} L${lastX},${ym} L${firstX},${ym} L${firstX},${y + h + rowGap - 6}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ah)"/>`;
    }
    y += h + rowGap;
  });
  return svg(W, Math.round(y - rowGap + 30), title, body, sub);
}
