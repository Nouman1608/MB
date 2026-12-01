// Figures for AQA AS Economics 7135, 3.2.4 Macroeconomic policy.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
export const slug = 'aqa-as-level-economics-7135-macroeconomic-policy';
const TEAL = { fill: C.tealDark };
const box = (x, y, w, h, lines, fill, edge = C.panelEdge, size = 16, bold = true) => {
  const lh = size + 5, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size / 3;
  return rect(x, y, w, h, fill, edge, 2.5, 12) + lines.map((s, i) => tx(x + w / 2, y0 + i * lh, s, C.ink, size, 'middle', bold && i === 0 ? 700 : 400)).join('');
};

// ---------- 1. Bank rate transmission ----------
function bankRate() {
  const o = [];
  const dn = (x, y1, y2) => o.push(arrow(x, y1, x, y2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(box(250, 95, 400, 50, ['Bank rate rises'], C.cream, C.mustard, 18));
  dn(450, 147, 178);
  o.push(box(200, 180, 500, 50, ['Commercial banks raise loan and mortgage rates'], '#ffffff', C.panelEdge, 17, false));
  dn(450, 232, 263);
  o.push(box(200, 265, 500, 50, ['Borrowing is dearer and saving more rewarding'], '#ffffff', C.panelEdge, 17, false));
  o.push(arrow(330, 317, 220, 348, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(570, 317, 680, 348, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(box(50, 350, 330, 70, ['Consumption and investment fall', '(C and I)'], '#ffffff', C.panelEdge, 16, false));
  o.push(box(520, 350, 330, 70, ['Exchange rate tends to rise; exports', 'dearer, imports cheaper: net exports fall'], '#ffffff', C.panelEdge, 16, false));
  o.push(arrow(215, 422, 400, 452, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(685, 422, 500, 452, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(box(150, 455, 600, 60, ['AD shifts left: demand-pull pressure eases,', 'inflation falls back towards the target'], C.tealLight, C.teal, 17, true));
  return finish('How a rise in bank rate works', 545, o, [
    'The MPC uses bank rate to meet the government’s 2% CPI inflation target.',
    'The full effect on inflation takes a considerable time.',
    ['So the MPC sets bank rate using forecasts of inflation, not today’s figure.', TEAL],
  ]);
}

// ---------- 2. Progressive income tax ----------
function tax() {
  const o = [];
  const k = 0.012, x0 = 90;
  const bar = (y, segs, label, result) => {
    o.push(tx(x0, y - 14, label, C.ink, 18));
    let x = x0;
    segs.forEach(([amt, fill, text, col]) => {
      const w = amt * k;
      o.push(rect(x, y, w, 64, fill, C.ink, 2.5, 0));
      o.push(tx(x + w / 2, y + 38, text, col, 15, 'middle'));
      x += w;
    });
    o.push(tx(x0, y + 96, result, C.ink, 17));
  };
  bar(170, [[10000, '#e4e4e4', 'No tax', C.ink], [10000, C.tealDark, '20%: 2,000', '#ffffff']], 'Income 20,000', 'Tax 2,000: average rate 10.0%');
  bar(320, [[10000, '#e4e4e4', 'No tax', C.ink], [30000, C.tealDark, '20% × 30,000 = 6,000', '#ffffff'], [20000, C.rust, '40% × 20,000 = 8,000', '#ffffff']], 'Income 60,000', 'Tax 6,000 + 8,000 = 14,000: average rate 23.3%');
  return finish('Country U: a progressive income tax', 460, o, [
    'The average rate rises with income, so the tax is progressive.',
    'Proportional: same percentage at every income. Regressive: smaller percentage as income rises.',
    ['Judge a tax by the percentage of income taken, not by the total paid.', TEAL],
  ], 'First 10,000 untaxed; 20% from 10,000 to 40,000; 40% above 40,000');
}

// ---------- 3. Supply-side policies ----------
function supply() {
  const o = [];
  o.push(axes(60, 430, 300, 290, 'Real output', 'Price level'));
  o.push(`<line x1="150" y1="430" x2="150" y2="160" stroke="${C.blue}" stroke-width="4"/>`);
  o.push(`<line x1="250" y1="430" x2="250" y2="160" stroke="${C.tealDark}" stroke-width="4"/>`);
  o.push(tx(150, 150, 'LRAS0', C.blue, 17, 'middle')); o.push(tx(250, 150, 'LRAS1', C.tealDark, 17, 'middle'));
  o.push(arrow(158, 300, 242, 300, { color: C.ink, w: 3 }));
  o.push(tx(205, 280, 'Potential', C.ink, 14, 'middle', 700));
  o.push(tx(205, 330, 'output rises', C.ink, 14, 'middle', 700));
  const rows = [
    ['Education and training', 'More skilled, more productive workers; lower structural unemployment'],
    ['Income tax cuts', 'Higher reward for working, so more people work or work longer hours'],
    ['Corporation tax cuts', 'Higher post-tax profit, so more investment in capital'],
    ['Welfare reform', 'Stronger incentive to move from benefits into work'],
    ['Industrial policy', 'Support for particular sectors, research or infrastructure'],
  ];
  rows.forEach(([h, d], i) => {
    const y = 100 + i * 78;
    o.push(rect(410, y, 440, 70, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 10));
    o.push(tx(424, y + 24, h, C.ink, 16));
    const words = d.split(' '); let l1 = '', l2 = '';
    words.forEach((w) => { if ((l1 + ' ' + w).length <= 58 && !l2) l1 = (l1 + ' ' + w).trim(); else l2 = (l2 + ' ' + w).trim(); });
    o.push(tx(424, y + 44, l1, C.ink, 14, 'start', 400)); if (l2) o.push(tx(424, y + 62, l2, C.ink, 14, 'start', 400));
  });
  return finish('Supply-side policies raise potential output', 500, o, [
    'Supply-side improvements often come from the private sector, independently of government.',
    'Successful policies can lower unemployment, ease price rises and improve the current account.',
    ['Weaknesses: time lags, uncertain effects on behaviour, and costs to the government.', TEAL],
  ]);
}

export const figures = [
  { name: '01-bank-rate-transmission', after: '## 3.2.4.1 Monetary policy', svg: bankRate(),
    alt: 'Flow chart of how a rise in bank rate works. Bank rate rises, so commercial banks raise loan and mortgage rates, so borrowing is dearer and saving more rewarding. This lowers consumption and investment, and also tends to raise the exchange rate so exports are dearer, imports cheaper and net exports fall. Aggregate demand shifts left, demand-pull pressure eases and inflation falls back towards the target.',
    caption: 'The transmission chain from a rise in bank rate to lower inflation.' },
  { name: '02-progressive-income-tax', after: '### Worked example: classifying a tax', svg: tax(),
    alt: 'Two bars showing Country U income tax. Income of 20,000 has the first 10,000 untaxed and 20 percent on the next 10,000, a tax of 2,000 and an average rate of 10.0 percent. Income of 60,000 pays 6,000 on the band from 10,000 to 40,000 and 8,000 on the 20,000 above that, a tax of 14,000 and an average rate of 23.3 percent. The average rate rises with income, so the tax is progressive.',
    caption: 'Average tax rates of 10.0% and 23.3% show a progressive tax.' },
  { name: '03-supply-side-policies', after: '## 3.2.4.3 Supply-side policies', svg: supply(),
    alt: 'A diagram with a vertical long-run aggregate supply curve shifting right from LRAS0 to LRAS1, labelled potential output rises, beside a list of five supply-side policies and their intended routes: education and training, income tax cuts, corporation tax cuts, welfare reform and industrial policy.',
    caption: 'Supply-side policies aim to shift LRAS to the right.' },
];
