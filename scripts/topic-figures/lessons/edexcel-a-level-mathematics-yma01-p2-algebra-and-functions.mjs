// Figure for Edexcel IAL Maths YMA01 P2, Algebra and functions: the notes' shortcut by inspection, factor (x - 3) of 2x^3 - 3x^2 - 11x + 6.
import { C, W, fig, eq, t, line, rect, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-algebra-and-functions';

function inspection() {
  const f = (x) => 2 * x ** 3 - 3 * x ** 2 - 11 * x + 6;
  const q = (x) => 2 * x ** 2 + 3 * x - 2; // B = 3
  eq(f(3), 0);
  for (const x of [-2, -1, 0, 1, 2, 4, 5]) eq(f(x), (x - 3) * q(x));
  eq(3 - 6, -3); eq(-2 - 3 * 3, -11);
  const o = [];
  o.push(t(450, 150, pw('f(x) = 2x^3 − 3x^2 − 11x + 6, with factor (x − 3)'), { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 190, pw('Quotient: 2x^2 + Bx − 2   (2x^3 ÷ x = 2x^2, and 6 ÷ (−3) = −2)'), { size: 20, anchor: 'middle' }));
  const cols = [['x³', 230], ['x²', 400], ['x', 570], ['constant', 750]];
  const colx = [260, 430, 600, 770];
  const top = 230;
  o.push(rect(30, top, 840, 62, C.tealLight, C.panelEdge, 2.5, 10));
  cols.forEach((c, i) => o.push(t(colx[i], top + 40, i === 0 ? pw('x^3') : i === 1 ? pw('x^2') : c[0].replace('x³', 'x'), { size: 22, weight: 700, anchor: 'middle' })));
  const rows = [
    ['f(x)', ['2', '−3', '−11', '6'], '#ffffff'],
    ['(x − 3)(2x² + Bx − 2)', ['2', 'B − 6', '−2 − 3B', '6'], '#ffffff'],
  ];
  rows.forEach((r, j) => {
    const y = top + 62 + j * 86;
    o.push(rect(30, y, 840, 86, r[2], C.panelEdge, 2.5, 0));
    o.push(t(50, y + 30, r[0] === 'f(x)' ? 'f(x)' : pw('(x − 3)(2x^2 + Bx − 2)'), { size: 20, weight: 700, fill: C.muted }));
    r[1].forEach((v, i) => o.push(t(colx[i], y + 62, v, { size: 26, weight: 700, anchor: 'middle' })));
  });
  const my = top + 62 + 2 * 86;
  o.push(rect(30, my, 840, 130, C.cream, C.panelEdge, 2.5, 10));
  o.push(t(50, my + 30, 'Match the coefficients', { size: 20, weight: 700, fill: C.muted }));
  o.push(t(colx[0], my + 70, '2 = 2', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(colx[1], my + 62, 'B − 6 = −3', { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(colx[1], my + 100, 'so B = 3', { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(colx[2], my + 62, 'check:', { size: 20, anchor: 'middle', fill: C.muted }));
  o.push(t(colx[2], my + 100, '−2 − 3(3) = −11', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(colx[3], my + 70, '6 = 6', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(450, my + 176, pw('So f(x) = (x − 3)(2x^2 + 3x − 2).'), { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fig(my + 214, 'Finding a quotient by inspection', o.join('\n'));
}

export const figures = [
  { name: '01-quotient-by-inspection', after: '## Long division by a linear expression', svg: inspection(),
    alt: 'A coefficient-matching table for f(x) = 2x³ − 3x² − 11x + 6 with factor (x − 3). Expanding (x − 3)(2x² + Bx − 2) gives coefficients 2, B − 6, −2 − 3B and 6. Matching the x² term gives B − 6 = −3, so B = 3, and the x term checks: −2 − 3(3) = −11.',
    caption: 'Shortcut by inspection: matching coefficients of (x − 3)(2x² + Bx − 2) with 2x³ − 3x² − 11x + 6 gives B = 3.' },
];
