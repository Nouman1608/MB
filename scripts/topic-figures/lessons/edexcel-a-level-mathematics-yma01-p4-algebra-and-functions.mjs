// Figure for Edexcel IAL Maths YMA01 P4, Algebra and functions: the notes' distinct-factors partial fractions example.
import { C, W, fig, eq, t, arrow, rect } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p4-algebra-and-functions';

function pf() {
  // 3/((x - 1)(x + 2)) = A/(x - 1) + B/(x + 2); 3 = A(x + 2) + B(x - 1)
  const A = 3 / (1 + 2), B = 3 / (-2 - 1);
  eq(A, 1); eq(B, -1);
  for (const x of [0, 3, 5, -4]) eq(3 / ((x - 1) * (x + 2)), A / (x - 1) + B / (x + 2));
  const o = [];
  const steps = [
    ['1', 'Factorise the denominator and write the form', '3 / ((x − 1)(x + 2)) ≡ A / (x − 1) + B / (x + 2)'],
    ['2', 'Multiply through by the denominator', '3 ≡ A(x + 2) + B(x − 1)'],
    ['3', 'Substitute the roots of each factor', 'x = 1: 3 = 3A, so A = 1'],
    ['4', 'Write the answer out in full', '3 / ((x − 1)(x + 2)) ≡ 1 / (x − 1) − 1 / (x + 2)'],
  ];
  const h = 118, top = 130;
  steps.forEach((s, i) => {
    const y = top + i * (h + 34);
    o.push(rect(40, y, 820, h, i === 3 ? C.cream : '#ffffff', C.panelEdge, 2.5, 14));
    o.push(`<circle cx="86" cy="${y + h / 2}" r="26" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(86, y + h / 2 + 9, s[0], { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(140, y + 42, s[1], { size: 19, weight: 700, fill: C.muted }));
    o.push(t(140, y + 86, s[2], { size: 24, weight: 700 }));
    if (i === 2) o.push(t(540, y + 86, 'x = −2: 3 = −3B, so B = −1', { size: 24, weight: 700 }));
    if (i < steps.length - 1) o.push(arrow(450, y + h + 4, 450, y + h + 30, { w: 4 }));
  });
  const yEnd = top + 4 * h + 3 * 34;
  o.push(t(450, yEnd + 50, 'Check with x = 0: left side −3/2, right side −1 − 1/2 = −3/2.', { size: 19, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  return fig(yEnd + 80, 'Partial fractions: distinct linear factors', o.join('\n'));
}

export const figures = [
  { name: '01-distinct-factors-method', after: '## Finding the constants', svg: pf(),
    alt: 'Four steps for 3/((x − 1)(x + 2)): write A/(x − 1) + B/(x + 2); multiply through to get 3 ≡ A(x + 2) + B(x − 1); substitute x = 1 to get A = 1 and x = −2 to get B = −1; so the answer is 1/(x − 1) − 1/(x + 2).',
    caption: 'Partial fractions with distinct factors: 3/((x − 1)(x + 2)) ≡ 1/(x − 1) − 1/(x + 2).' },
];
