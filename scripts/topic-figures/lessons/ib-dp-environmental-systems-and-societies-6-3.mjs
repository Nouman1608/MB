// IB DP ESS 6.3 Mitigation and adaptation: carbon tax versus cap-and-trade (guide and notes agree on what each fixes and what stays uncertain).
import { C, svg, panel, t } from '../style.mjs';
import { box, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-6-3';

function col(o, x, title, fill, rows) {
  o.push(panel(x, 110, 410, 420));
  o.push(box(x + 20, 130, 370, 60, [[title, { weight: 700 }]], { fill, size: 23 }));
  rows.forEach(([lab, val, f], i) => {
    const y = 210 + i * 104;
    o.push(t(x + 24, y + 22, lab, { size: 16, weight: 700, fill: C.muted }));
    o.push(box(x + 20, y + 34, 370, 52, val, { fill: f, size: 18, lh: 22 }));
  });
}

function fig() {
  const o = [];
  col(o, 20, 'Carbon tax', F.cream, [
    ['FIXES', [['a price per tonne emitted']], '#ffffff'],
    ['CERTAIN', [['the cost to firms']], F.green],
    ['UNCERTAIN', [['the amount of emissions cut']], F.rose],
  ]);
  col(o, 470, 'Cap-and-trade', F.teal, [
    ['FIXES', [['the total emissions allowed (the cap)']], '#ffffff'],
    ['CERTAIN', [['the amount of emissions cut']], F.green],
    ['UNCERTAIN', [['the permit price, set by the market']], F.rose],
  ]);
  o.push(t(450, 566, 'Risks of both: costs fall hardest on poorer households unless revenue is returned;', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 590, 'carbon leakage to countries that do not price carbon.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 620, 'Two ways to price carbon', o.join('\n'), 'What each approach fixes and what it leaves uncertain');
}

export const figures = [
  { name: '01-tax-vs-cap-and-trade', after: '## Carbon pricing', svg: fig(),
    alt: 'Two columns. Carbon tax fixes a price per tonne emitted; the cost to firms is certain and the amount of emissions cut is uncertain. Cap-and-trade fixes the total emissions allowed; the amount cut is certain and the permit price, set by the market, is uncertain. A note lists risks of both: costs falling on poorer households unless revenue is returned, and carbon leakage.',
    caption: 'A carbon tax fixes the price and leaves the amount cut uncertain; cap-and-trade fixes the amount and leaves the price uncertain.' },
];
