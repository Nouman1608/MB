// OCR AS Economics H060, Market failure: causes, results and matching interventions (no numbers).
import { C, svg, t, card, arrow, rect } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-market-failure';

function diagram() {
  const o = [];
  const rows = [
    ['External cost', 'Overproduction or overconsumption', 'Taxation, regulation, tradable pollution permits'],
    ['External benefit', 'Underproduction or underconsumption', 'Subsidies, government expenditure'],
    ['Missing market', 'Resource used without being priced', 'Legislation; permits that create a market'],
    ['Poor information', 'Wrong level of demand', 'Information provision, regulation'],
    ['Market power', 'Output restricted, price raised', 'Competition policy'],
    ['Price instability', 'Hardship for producers, under-investment', 'Buffer stocks, price controls'],
  ];
  const xs = [20, 330, 640], ws = [270, 270, 240];
  const heads = ['Cause', 'Result', 'Typical intervention'];
  const hf = [C.cream, '#f3d9c8', C.tealLight], he = [C.olive, C.rust, C.tealDark];
  heads.forEach((h, i) => o.push(rect(xs[i], 108, ws[i], 40, hf[i], he[i], 3, 10), t(xs[i] + ws[i] / 2, 135, h, { size: 19, weight: 700, anchor: 'middle' })));
  let y = 160;
  rows.forEach((r) => {
    const cs = r.map((txt, i) => card(xs[i], y, ws[i], { title: '', body: [txt], fill: '#ffffff', edge: C.panelEdge, bsize: 16 }));
    const h = Math.max(...cs.map((c) => c.h), 56);
    r.forEach((txt, i) => {
      o.push(card(xs[i], y, ws[i], { title: '', body: [txt], fill: i === 0 ? C.cream : '#ffffff', edge: i === 0 ? C.olive : C.panelEdge, tsize: 18, bsize: 16, h, bcol: C.ink }).svg);
    });
    o.push(arrow(xs[0] + ws[0] + 4, y + h / 2, xs[1] - 4, y + h / 2, { w: 3.5 }), arrow(xs[1] + ws[1] + 4, y + h / 2, xs[2] - 4, y + h / 2, { w: 3.5 }));
    y += h + 10;
  });
  o.push(t(450, y + 24, 'The market produces where MPB = MPC; the social optimum is where MSB = MSC.', { size: 16, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(y + 46), 'Causes of market failure and typical interventions', o.join('\n'));
}

export const figures = [{
  name: '01-causes-and-interventions',
  after: '## 5. Causes of market failure',
  svg: diagram(),
  alt: 'Table-style diagram with three columns linked by arrows: cause, result and typical intervention. External cost leads to overproduction or overconsumption and taxation, regulation or tradable permits. External benefit leads to underproduction or underconsumption and subsidies or government expenditure. Missing market, poor information, market power and price instability are also matched to results and interventions.',
  caption: 'Each cause of market failure has a typical result and a matching intervention.',
}];
