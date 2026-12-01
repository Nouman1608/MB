// Cambridge A Level Economics 9708, 10.1 Government macroeconomic policy objectives: seven objectives and how each is judged.
import { C, svg, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-government-macroeconomic-policy-objectives-a';

function objectives() {
  const o = [];
  const rows = [
    ['Inflation', 'Annual change in a consumer price index', 'Compare with the target; is it stable?'],
    ['Balance of payments', 'Current account balance as a % of GDP', 'Is it persistent? How is it financed?'],
    ['Unemployment', 'Unemployment rate', 'Compare with the natural rate'],
    ['Growth', 'Real GDP growth', 'Compare with growth of capacity'],
    ['Development', 'Real GDP per head, health, education', 'Who shares the gains?'],
    ['Sustainability', 'Emissions, resource use, environment', 'Emissions growth against output growth'],
    ['Redistribution', 'Gini coefficient, poverty rates', 'Separate income (flow) from wealth (stock)'],
  ];
  const xs = [30, 230, 560];
  const ws = [190, 320, 310];
  ['Objective', 'Indicator to quote', 'What a strong answer adds'].forEach((s, i) => o.push(cap(xs[i] + 10, 124, s, C.tealDark, 17)));
  rows.forEach((r, i) => {
    const y = 138 + i * 62;
    r.forEach((s, k) => {
      o.push(panel(xs[k], y, ws[k], 54, k === 0 ? (i % 2 ? C.tealLight : C.cream) : '#fff', C.panelEdge));
      o.push(t(xs[k] + 12, y + 33, s, { size: k === 0 ? 17 : 15, weight: k === 0 ? 700 : 400 }));
    });
  });
  o.push(panel(30, 580, 840, 90, '#fff', C.panelEdge));
  o.push(cap(450, 610, 'Diagnose from data: overheating or slump?', C.ink, 17, 'middle'));
  o.push(t(450, 636, 'Overheating: high inflation, low unemployment, large deficit.', { size: 16, anchor: 'middle', fill: C.rust }));
  o.push(t(450, 658, 'Slump: low inflation, high unemployment, weak growth.', { size: 16, anchor: 'middle', fill: C.tealDark }));
  return svg(900, 700, 'Seven objectives: how each is judged', o.join('\n'));
}

export const figures = [
  { name: '01-objectives-indicators', after: '## The seven objectives in depth', svg: objectives(),
    alt: 'Table of seven macroeconomic objectives with the indicator to quote and what a strong answer adds: inflation, balance of payments, unemployment, growth, development, sustainability and redistribution. A note contrasts overheating (high inflation, low unemployment, large deficit) with slump (low inflation, high unemployment, weak growth).',
    caption: 'Each of the seven objectives has its own indicator, and a strong answer compares it with a benchmark.' },
];
