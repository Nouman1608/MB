// Figure for Cambridge O Level Economics 2281, The macroeconomic aims of government (4.2): aims and the three named conflicts.
import { C, svg, t, rect, note, line, num, lbox, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-the-macroeconomic-aims-of-government';

function build() {
  const o = [];
  const TL = [160, 150], TR = [540, 150], BL = [160, 330], BR = [540, 330];
  o.push(line(TL[0], TL[1] + 42, BL[0], BL[1] - 42, C.tealDark, 7), line(TR[0], TR[1] + 42, BR[0], BR[1] - 42, C.tealDark, 7));
  o.push(line(TL[0] + 60, TL[1] + 36, BR[0] - 60, BR[1] - 36, C.rust, 5), line(BL[0] + 60, BL[1] - 36, TR[0] - 60, TR[1] + 36, C.rust, 5), line(BL[0] + 105, BL[1], BR[0] - 105, BR[1], C.rust, 5));
  const node = (c, head, sub) => lbox(c[0] - 105, c[1] - 42, 210, 84, head, sub, { fill: '#ffffff', edge: C.ink, size: 14, hsize: 17, lh: 19 });
  o.push(node(TL, 'Economic growth', ['real GDP growth within', 'a target range']));
  o.push(node(TR, 'Stable prices', ['inflation within', 'a target range']));
  o.push(node(BL, 'Full employment', ['unemployment rate below', 'a stated level']));
  o.push(node(BR, 'Balance of payments', ['current account within a', 'stated % of GDP']));
  // conflict badges: 1 jobs vs prices (BL-TR), 2 growth vs payments (TL-BR), 3 jobs vs payments (BL-BR)
  o.push(num(272, 272, '1'), num(272, 208, '2'), num(350, 330, '3'));
  o.push(lbox(680, 108, 190, 270, 'Redistribution', ['of income', '', 'Reducing the gap', 'between high and', 'low incomes', '', 'Not part of the', 'three named', 'conflicts'], { fill: ORANGE, edge: C.rust, size: 15, hsize: 18, lh: 21 }));
  const n = note(40, 404, 830, [
    'Rust lines are the three named conflicts:',
    ['1  full employment versus stable prices', { fill: C.rust }],
    ['2  economic growth versus balance of payments stability', { fill: C.rust }],
    ['3  full employment versus balance of payments stability', { fill: C.rust }],
    ['Teal lines join aims that support each other:', { fill: C.tealDark }],
    ['growth and employment; low inflation and the balance of payments.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 404 + n.height + 36, 'Macroeconomic aims and the conflicts between them', o.join('\n'));
}

export const figures = [
  { name: '01-aims-and-conflicts', after: '## 4.2.2 Conflicts between aims', svg: build(),
    alt: 'Four of the five macroeconomic aims arranged in a square: economic growth, stable prices, full employment and balance of payments stability, each with its measure. Three rust lines mark the named conflicts: full employment versus stable prices, economic growth versus balance of payments stability, and full employment versus balance of payments stability. Teal lines link aims that support each other: growth and employment, and low inflation and the balance of payments. Redistribution of income, the fifth aim, is shown separately.',
    caption: 'Three named conflicts between aims; some aims support each other.' },
];
