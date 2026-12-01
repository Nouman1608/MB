// Figure for Cambridge O Level Economics 2281, Microeconomics and macroeconomics (2.1): side by side.
import { C, svg, t, rect, note, wrap, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-microeconomics-and-macroeconomics';

function table() {
  const o = [];
  const rows = [
    ['Focus', 'One household, worker, firm or market', 'The whole economy'],
    ['Prices', 'The price of one good', 'The general price level (inflation)'],
    ['Jobs', 'Wages and jobs in one occupation or firm', 'Total employment and unemployment'],
    ['Output', 'One firm or industry', 'Total output and economic growth'],
    ['Decision makers', 'Households, workers, firms, trade unions, banks', 'Government, with the central bank'],
    ['Syllabus home', 'Topics 2 and 3', 'Topic 4'],
  ];
  const x = [40, 210, 540], w = [165, 325, 320];
  o.push(rect(x[1], 96, w[1], 46, C.tealLight, C.tealDark, 3, 10), t(x[1] + w[1] / 2, 127, 'Microeconomics', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(x[2], 96, w[2], 46, C.cream, C.olive, 3, 10), t(x[2] + w[2] / 2, 127, 'Macroeconomics', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  rows.forEach(([k, a, b], i) => {
    const y = 152 + i * 64;
    o.push(rect(x[0], y, 820, 58, '#ffffff', C.panelEdge, 2, 10));
    o.push(t(x[0] + 14, y + 35, k, { size: 17, weight: 700, fill: C.ink }));
    [[a, 1], [b, 2]].forEach(([txt, c]) => {
      const ls = wrap(txt, 34);
      ls.forEach((l, j) => o.push(t(x[c] + 14, y + (ls.length > 1 ? 25 : 35) + j * 22, l, { size: 16 })));
    });
  });
  const n = note(40, 548, 820, [
    'The test is the scale of the question, not who is acting or how big the firm is.',
    ['Micro and macro are two views of the same economy: macro totals are built from micro decisions.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 548 + n.height + 36, 'Microeconomics and macroeconomics side by side', o.join('\n'));
}

export const figures = [
  { name: '01-micro-and-macro', after: '## The difference in one table', svg: table(),
    alt: 'Table comparing microeconomics and macroeconomics. Focus: one household, worker, firm or market versus the whole economy. Prices: the price of one good versus the general price level. Jobs: wages and jobs in one occupation or firm versus total employment and unemployment. Output: one firm or industry versus total output and economic growth. Decision makers: households, workers, firms, trade unions and banks versus government with the central bank. Syllabus home: Topics 2 and 3 versus Topic 4.',
    caption: 'Micro looks at one decision maker or market; macro looks at the whole economy.' },
];
