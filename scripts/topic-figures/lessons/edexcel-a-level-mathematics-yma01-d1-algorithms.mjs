// Figure for Edexcel IAL Maths YMA01 D1, Algorithms: the notes' bin packing mini example.
import { C, W, fig, eq, ok, t, rect, dash, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-d1-algorithms';

function bins() {
  const items = [8, 5, 9, 4, 7, 3, 6, 2, 5, 1], cap = 10;
  const total = items.reduce((a, b) => a + b, 0); eq(total, 50); eq(Math.ceil(total / cap), 5);
  const firstFit = (arr) => { const b = []; for (const it of arr) { const k = b.find((x) => x.reduce((a, c) => a + c, 0) + it <= cap); if (k) k.push(it); else b.push([it]); } return b; };
  const ff = firstFit(items);
  const ffd = firstFit([...items].sort((a, b) => b - a));
  eq(JSON.stringify(ff), JSON.stringify([[8, 2], [5, 4, 1], [9], [7, 3], [6], [5]]));
  eq(JSON.stringify(ffd), JSON.stringify([[9, 1], [8, 2], [7, 3], [6, 4], [5, 5]]));
  const o = [];
  const u = 22, bw = 90, gap = 34;
  const row = (y, head, bs, fills) => {
    o.push(rect(30, y, 840, 322, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(60, y + 38, head, { size: 21, weight: 700 }));
    const baseY = y + 280;
    bs.forEach((b, i) => {
      const x = 60 + i * (bw + gap);
      o.push(rect(x, baseY - cap * u, bw, cap * u, '#f4f6f6', C.rockDark, 2, 4));
      let top = baseY;
      b.forEach((it, j) => {
        const h = it * u; top -= h;
        o.push(rect(x, top, bw, h, fills[j % 2], C.ink, 2.5, 0));
        o.push(t(x + bw / 2, top + h / 2 + 6, String(it), { size: 18, weight: 700, anchor: 'middle' }));
      });
      o.push(t(x + bw / 2, baseY + 24, `Bin ${i + 1}`, { size: 16, anchor: 'middle', fill: C.muted }));
    });
  };
  row(110, 'First-fit (items in the order given): 6 bins', ff, [C.cream, C.tealLight]);
  row(452, 'First-fit decreasing (largest first): 5 bins', ffd, [C.cream, C.tealLight]);
  o.push(t(450, 812, 'Items: 8, 5, 9, 4, 7, 3, 6, 2, 5, 1.   Each bin holds 10.', { size: 18, anchor: 'middle' }));
  o.push(t(450, 846, 'Total 50, so the lower bound is 50 ÷ 10 = 5 bins; 5 bins is optimal.', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fig(886, 'Bin packing: first-fit and first-fit decreasing', o.join('\n'));
}

export const figures = [
  { name: '01-bin-packing', after: '## Bin packing', svg: bins(),
    alt: 'Two rows of bins of capacity 10 packing the items 8, 5, 9, 4, 7, 3, 6, 2, 5, 1. First-fit gives six bins: 8 and 2; 5, 4 and 1; 9; 7 and 3; 6; 5. First-fit decreasing gives five full bins: 9 and 1; 8 and 2; 7 and 3; 6 and 4; 5 and 5.',
    caption: 'Bin packing the items 8, 5, 9, 4, 7, 3, 6, 2, 5, 1 into bins of capacity 10: first-fit uses 6 bins, first-fit decreasing uses 5, which equals the lower bound of 5.' },
];
