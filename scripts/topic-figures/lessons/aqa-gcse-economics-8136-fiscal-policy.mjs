// Figure for AQA GCSE Economics 8136, Fiscal policy (3.2.2.4). The lesson's own rail-lines chain; no invented numbers.
import { C, svg } from '../style.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-fiscal-policy';

function chain() {
  const o = [];
  const x = 30, w = 520, h = 70, gap = 36, y0 = 100;
  const steps = [
    'Government spends more on new rail lines',
    'Construction firms win contracts and hire workers',
    'Workers earn wages and spend them in shops and restaurants',
    'Those firms sell more and may hire more staff',
    'Total income and expenditure rise by more than the first round of spending',
  ];
  steps.forEach((s, i) => {
    const y = y0 + i * (h + gap);
    const last = i === steps.length - 1;
    o.push(card(x, y, w, { title: '', body: [s], fill: last ? C.cream : i === 0 ? C.tealLight : '#ffffff', edge: last ? C.olive : C.tealDark, bsize: 18, h }).svg);
    if (i < steps.length - 1) o.push(arrow(x + w / 2, y + h + 4, x + w / 2, y + h + gap - 4, { color: C.tealDark, marker: 'ahT', w: 4 }));
  });
  const px = 590, pw = 290;
  const c1 = card(px, y0, pw, { title: 'Another route: a tax cut', body: ['A cut in income tax raises disposable income, so consumer spending rises and firms respond by producing more.'], fill: '#dfe9f6', edge: C.blue, tsize: 18, bsize: 15 });
  o.push(c1.svg);
  const c2 = card(px, y0 + c1.h + 20, pw, { title: 'The knock-on effect is weaker when', body: ['people save much of any extra income, or spend it on imports, because that money does not become income for UK firms.'], fill: '#f3d9c8', edge: C.rust, tsize: 18, bsize: 15 });
  o.push(c2.svg);
  const c3 = card(px, y0 + c1.h + c2.h + 40, pw, { title: 'Contractionary policy', body: ['Less spending or higher taxes reduces demand. A rise in VAT raises prices of most goods, so households buy less and firms may cut output and jobs.'], fill: '#ffffff', edge: C.panelEdge, tsize: 18, bsize: 15 });
  o.push(c3.svg);
  return svg(W, y0 + 5 * h + 4 * gap + 80, 'Expansionary fiscal policy step by step', o.join('\n'));
}

export const figures = [{
  name: '01-spending-chain',
  after: '## How fiscal policy changes income and expenditure',
  svg: chain(),
  alt: 'Chain diagram: government spends more on new rail lines, construction firms win contracts and hire workers, workers spend their wages in shops and restaurants, those firms sell more and may hire more staff, so total income and expenditure rise by more than the first round of spending.',
  caption: 'Expansionary fiscal policy: each round of spending becomes income for someone else, so total income and expenditure rise by more than the first round.',
}];
