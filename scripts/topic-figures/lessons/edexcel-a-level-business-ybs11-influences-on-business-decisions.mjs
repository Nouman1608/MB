// Figure for Edexcel A-level Business YBS11, Influences on business decisions: Haldane Plc profit use (worked example 1).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-influences-on-business-decisions';
const W = 900;

function haldane() {
  const o = [];
  const x0 = 100, k = 700 / 2400000;
  const cats = [
    ['Dividends', C.cream, C.olive],
    ['Staff training and bonuses', C.tealLight, C.tealDark],
    ['Community and environmental projects', '#dfe9f6', C.blue],
    ['Retained for investment', '#f3d9c8', C.rust],
  ];
  cats.forEach(([n, f, e], i) => {
    const x = 100 + (i % 2) * 420, y = 96 + Math.floor(i / 2) * 32;
    o.push(rect(x, y, 20, 20, f, e, 2.5, 3), t(x + 30, y + 17, n, { size: 16, weight: 700 }));
  });
  const rows = [
    ['Shareholder model', 190, [1920000, 0, 0, 480000]],
    ['Stakeholder model', 330, [1200000, 400000, 300000, 500000]],
  ];
  rows.forEach(([name, y, vals]) => {
    o.push(t(x0, y - 12, name, { size: 20, weight: 700 }));
    let x = x0;
    vals.forEach((v, i) => {
      if (!v) return;
      const w = v * k;
      o.push(rect(x, y, w, 84, cats[i][1], cats[i][2], 3, 0));
      o.push(t(x + w / 2, y + 50, `$${v.toLocaleString('en-US')}`, { size: 15, weight: 700, anchor: 'middle' }));
      x += w;
    });
  });
  o.push(t(x0 + 350, 450, 'Each bar totals $2,400,000', { size: 16, anchor: 'middle', fill: C.muted }));
  const n = note(50, 490, 800, [
    'Haldane Plc made a profit for the year of $2.4m.',
    ['Under the stakeholder model, dividends are $720,000 lower, which is 37.5% less.', { fill: C.tealDark }],
    ['In return, Haldane might gain a more motivated workforce and a better reputation.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Haldane Plc: how $2.4m of profit is used', o.join('\n'));
}

export const figures = [
  { name: '01-haldane-profit-use', after: '## Stakeholder model versus shareholder model', svg: haldane(),
    alt: 'Two stacked bars of how Haldane Plc uses 2,400,000 dollars of profit. Shareholder model: dividends 1,920,000 dollars and retained for investment 480,000 dollars. Stakeholder model: dividends 1,200,000 dollars, staff training and bonuses 400,000 dollars, community and environmental projects 300,000 dollars, retained for investment 500,000 dollars.',
    caption: 'Haldane Plc: the stakeholder model pays 37.5% less in dividends and spends on staff and the community instead.' },
];
