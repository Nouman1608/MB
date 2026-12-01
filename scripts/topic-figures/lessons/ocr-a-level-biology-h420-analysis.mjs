// Figure for OCR A Level Biology A (H420) Analysis (1.1.3): choosing a statistical test.
// Values are the lesson's own worked examples (chi-squared 0.27; t = 5.3; Spearman rs = -0.94).
import { C, svg, t } from '../style.mjs';
import { note } from '../shapes.mjs';
import { para, card } from './_ocr-bio-helpers.mjs';

export const slug = 'ocr-a-level-biology-h420-analysis';
const W = 900;

function tests() {
  const o = [];
  const cols = [
    ['Chi-squared (χ²)', 'Observed counts against expected counts in categories', 'Phenotype ratios in a genetic cross', 'Categories − 1', 'Observed 62 and 18, expected 60 and 20: χ² = 0.27, 1 d.f., critical 3.84. Not significant.', C.tealLight, C.tealDark],
    ['Student’s t-test', 'Means of two sets of continuous data', 'Mean leaf length in two habitats', 'n₁ + n₂ − 2', 'Means 12.14 and 13.16, five leaves each: t = 5.3, 8 d.f., critical 2.31. Significant.', C.cream, C.olive],
    ['Spearman’s rank', 'Association between two variables measured on a scale (paired data)', 'Number of species against canopy cover', 'Use n, the number of pairs', 'Σd² = 68, n = 6: rₛ = −0.94, critical 0.886. Significant negative correlation.', '#dfe9f6', C.blue],
  ];
  cols.forEach(([name, data, ex, df, work, fill, edge], i) => {
    const x = 40 + i * 279, y = 110, w = 262, h = 400;
    card(o, x, y, w, h, fill, edge);
    o.push(t(x + 18, y + 40, name, { size: 23, weight: 700, fill: edge }));
    let yy = y + 78;
    o.push(t(x + 18, yy, 'Use it for', { size: 15, weight: 700, fill: C.muted })); yy += 22;
    yy = para(o, x + 18, yy, data, 29, { size: 16 }, 21) + 8;
    o.push(t(x + 18, yy, 'Example', { size: 15, weight: 700, fill: C.muted })); yy += 22;
    yy = para(o, x + 18, yy, ex, 29, { size: 16 }, 21) + 8;
    o.push(t(x + 18, yy, 'Degrees of freedom', { size: 15, weight: 700, fill: C.muted })); yy += 22;
    yy = para(o, x + 18, yy, df, 29, { size: 16 }, 21) + 8;
    o.push(t(x + 18, yy, 'Worked example', { size: 15, weight: 700, fill: C.muted })); yy += 22;
    para(o, x + 18, yy, work, 29, { size: 16 }, 21);
  });
  const n = note(40, 540, 820, [
    'Standard conclusion at p = 0.05',
    ['Calculated value ≥ critical value: reject the null hypothesis; the result is significant.', { fill: C.tealDark }],
    'Calculated value &lt; critical value: do not reject it. For Spearman’s, ignore the sign when comparing.',
  ]);
  o.push(n.svg);
  return svg(W, 540 + n.height + 40, 'Choosing a statistical test', o.join('\n'));
}

export const figures = [
  { name: '01-choosing-a-test', after: '## Statistical tests (b)', svg: tests(),
    alt: 'Three cards for the chi-squared test, the Student’s t-test and Spearman’s rank correlation. Each lists what it is used for, an example, how to find the degrees of freedom and a worked result: chi-squared 0.27 against a critical value of 3.84 is not significant, t of 5.3 against 2.31 is significant, and Spearman’s rank of −0.94 against 0.886 is a significant negative correlation. A panel states that a calculated value at or above the critical value at p = 0.05 means the null hypothesis is rejected.',
    caption: 'Match the test to the data, then compare the calculated value with the critical value at p = 0.05.' },
];
