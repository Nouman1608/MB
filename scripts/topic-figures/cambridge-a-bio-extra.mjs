// Extra layouts for Cambridge 9700 revision-notes figures.
import { C, svg, t, arrow, card, W } from './cambridge-a-bio-helpers.mjs';

// Two parallel columns of stacked steps, each column with its own heading. cols: [{head, fill, edge, steps:[text]}]
// Steps in the same position are laid out at the same height so rows line up.
export function twoColFig(title, cols, { sub = '', top = 110, x = 40, w = 820, gapX = 40, size = 17, gapY = 30, foot = null } = {}) {
  const cw = Math.floor((w - gapX) / 2);
  let b = '', y = top;
  cols.forEach((c, i) => {
    b += card(x + i * (cw + gapX), y, cw, null, { head: c.head, size: 20, fill: c.fill, edge: c.edge, minH: 48, headFill: C.ink }).svg;
  });
  y += 48 + gapY;
  const n = cols[0].steps.length;
  for (let r = 0; r < n; r++) {
    const hs = cols.map((c, i) => card(x + i * (cw + gapX), y, cw, c.steps[r], { size, edge: c.edge, minH: 56 }).h);
    const h = Math.max(...hs);
    cols.forEach((c, i) => {
      const cx = x + i * (cw + gapX);
      b += card(cx, y, cw, c.steps[r], { size, edge: c.edge, minH: h }).svg;
      if (r < n - 1) b += arrow(cx + cw / 2, y + h + 2, cx + cw / 2, y + h + gapY - 2, { color: c.edge, marker: 'ah', w: 3 });
    });
    y += h + gapY;
  }
  y -= gapY;
  if (foot) { y += 22; const f = card(x, y, w, foot, { size: 17, fill: C.cream, edge: C.olive }); b += f.svg; y += f.h; }
  return svg(W, Math.round(y + 36), title, b, sub || undefined);
}
