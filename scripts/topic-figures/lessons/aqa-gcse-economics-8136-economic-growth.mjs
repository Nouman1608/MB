// Figure for AQA GCSE Economics 8136, Economic growth (3.2.2.2). Formulas only, so it fits both the lesson and the notes examples.
import { C, svg, t } from '../style.mjs';
import { card, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-economic-growth';

function measures() {
  const o = [];
  const x = 30, w = 440, h = 100, gap = 84, y0 = 100;
  const boxes = [
    ['Nominal GDP', 'Value of output at the prices of the period, not adjusted for inflation', C.cream, C.olive],
    ['Real GDP', 'Adjusted for inflation, so it shows changes in the quantity of output', C.tealLight, C.tealDark],
    ['Real GDP per capita', 'Average output per person', '#dfe9f6', C.blue],
  ];
  const ops = [['÷ (1 + inflation as a decimal)', 'removes the effect of inflation'], ['÷ population', 'shares output between people']];
  boxes.forEach(([ti, d, fill, edge], i) => {
    const y = y0 + i * (h + gap);
    o.push(card(x, y, w, { title: ti, body: [d], fill, edge, h, tsize: 22, bsize: 15 }).svg);
    if (i < 2) {
      const ay = y + h + 6;
      o.push(arrow(x + 70, ay, x + 70, ay + gap - 12, { w: 4 }));
      o.push(t(x + 100, ay + 30, ops[i][0], { size: 19, weight: 700 }));
      o.push(t(x + 100, ay + 54, ops[i][1], { size: 15, fill: C.muted }));
    }
  });
  const px = 510, pw = 360;
  const c1 = card(px, y0, pw, { title: 'Growth rate (%)', body: ['(new value − old value) ÷ old value × 100', 'Economic growth is the percentage change in real GDP.', 'Quick estimate: real growth ≈ nominal growth − inflation.'], fill: '#ffffff', edge: C.panelEdge, tsize: 22, bsize: 16 });
  o.push(c1.svg);
  const c2 = card(px, y0 + c1.h + 24, pw, { title: 'Why per capita matters', body: ['If real GDP grows more slowly than the population, real GDP per capita falls: the economy grows, yet the average person has less output to share.'], fill: '#f3d9c8', edge: C.rust, tsize: 22, bsize: 16, tcol: C.rust });
  o.push(c2.svg);
  return svg(W, y0 + 3 * h + 2 * gap + 40, 'From nominal GDP to growth per person', o.join('\n'));
}

export const figures = [{
  name: '01-gdp-measures',
  after: '## Measurement: the calculations you need',
  svg: measures(),
  alt: 'Diagram showing nominal GDP divided by one plus the inflation rate to give real GDP, then divided by population to give real GDP per capita, with the growth rate formula beside it.',
  caption: 'Three measures of output: strip out inflation to get real GDP, then divide by population to get real GDP per capita.',
}];
