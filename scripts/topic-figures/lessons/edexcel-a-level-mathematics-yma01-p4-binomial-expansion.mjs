// Figure for Edexcel IAL Maths YMA01 P4, Binomial expansion: the notes' example (8 + 3x)^(1/3) and its validity range.
import { C, W, fig, eq, t, arrow, line, rect, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p4-binomial-expansion';

function validity() {
  // (8 + 3x)^(1/3) = 2(1 + 3x/8)^(1/3) = 2 + x/4 - x^2/32 + ...
  const n = 1 / 3, u = 3 / 8;
  eq(2 * n * u, 1 / 4);
  eq(2 * ((n * (n - 1)) / 2) * u * u, -1 / 32);
  eq(8 / 3, 2.6666666666666665);
  const o = [];
  o.push(t(450, 150, pw('Expand (8 + 3x)^(1/3)'), { size: 26, weight: 700, anchor: 'middle' }));
  const rows = [
    [pw('1. Take out 8^(1/3)'), pw('(8 + 3x)^(1/3) = 2(1 + 3x/8)^(1/3)')],
    ['2. Expand, with u = 3x/8', pw('2(1 + x/8 − x^2/64 + …)')],
    ['3. Multiply by 2 and simplify', pw('2 + x/4 − x^2/32 + …')],
  ];
  rows.forEach((r, i) => {
    const y = 190 + i * 96;
    o.push(rect(40, y, 820, 80, i === 2 ? C.cream : '#ffffff', C.panelEdge, 2.5, 12));
    o.push(t(60, y + 32, r[0], { size: 18, weight: 700, fill: C.muted }));
    o.push(t(60, y + 64, r[1], { size: 24, weight: 700 }));
  });
  // validity number line
  const x0 = 450, sc = 100; // 1 unit = 100 px
  const X = (v) => x0 + v * sc;
  const y = 600;
  o.push(t(450, 505, 'Valid when |3x/8| &lt; 1, that is |x| &lt; 8/3', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(X(-3.6), y, X(3.6), y, C.ink, 3));
  o.push(`<polygon points="${X(3.6) + 14},${y} ${X(3.6)},${y - 8} ${X(3.6)},${y + 8}" fill="${C.ink}"/>`);
  o.push(`<polygon points="${X(-3.6) - 14},${y} ${X(-3.6)},${y - 8} ${X(-3.6)},${y + 8}" fill="${C.ink}"/>`);
  o.push(line(X(-8 / 3), y, X(8 / 3), y, C.tealDark, 10));
  for (const [v, lab] of [[-8 / 3, '−8/3'], [0, '0'], [8 / 3, '8/3']]) {
    o.push(line(X(v), y - 14, X(v), y + 14, C.ink, 3));
    o.push(t(X(v), y + 44, lab, { size: 22, weight: 700, anchor: 'middle' }));
  }
  for (const v of [-8 / 3, 8 / 3]) o.push(`<circle cx="${X(v)}" cy="${y}" r="9" fill="#ffffff" stroke="${C.tealDark}" stroke-width="4"/>`);
  o.push(t(X(0), y - 30, 'x values for which the expansion is valid', { size: 18, anchor: 'middle', fill: C.tealDark }));
  o.push(t(X(3.6) - 4, y + 44, 'x', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(450, 690, 'Open circles: the end values −8/3 and 8/3 are not included.', { size: 18, anchor: 'middle', fill: C.muted }));
  return fig(730, 'A binomial expansion and where it is valid', o.join('\n'));
}

export const figures = [
  { name: '01-expansion-and-validity', after: '## Validity', svg: validity(),
    alt: 'The expansion (8 + 3x)^(1/3) = 2(1 + 3x/8)^(1/3) = 2 + x/4 − x²/32 + …, and a number line showing it is valid for |x| < 8/3, with open circles at −8/3 and 8/3.',
    caption: '(8 + 3x)^(1/3) = 2 + x/4 − x²/32 + …, valid for |x| < 8/3.' },
];
