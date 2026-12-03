// Figure for AQA GCSE Economics 8136, Distribution of income (3.2.2.6). Stages and examples are the lesson's own; no invented numbers.
import { C, svg, t } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, label, arrow, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-distribution-of-income';

function stages() {
  const o = [];
  const x = 50, w = 430, h = 78, gap = 72, y0 = 100;
  const st = [
    ['Original income', 'employment, self-employment, investments, private pensions'],
    ['Gross income', ''],
    ['Disposable income', ''],
    ['Post-tax income', ''],
    ['Final income', ''],
  ];
  const ops = [
    ['+ cash benefits', 'State Pension, Universal Credit', C.tealDark],
    ['− direct taxes', 'income tax, National Insurance', C.rust],
    ['− indirect taxes', 'VAT, fuel duty', C.rust],
    ['+ benefits in kind', 'state education, the NHS', C.tealDark],
  ];
  const fills = [C.cream, C.tealLight, C.tealLight, C.tealLight, '#dfe9f6'];
  st.forEach(([name, sub], i) => {
    const y = y0 + i * (h + gap);
    o.push(rect(x, y, w, h, fills[i], C.ink, 3, 14));
    o.push(t(x + 20, y + (sub ? 34 : 48), name, { size: 24, weight: 700 }));
    if (sub) o.push(t(x + 20, y + 60, sub, { size: 13, fill: C.muted }));
    if (i < 4) {
      const ay = y + h + 6;
      o.push(arrow(x + 70, ay, x + 70, ay + gap - 12, { color: ops[i][2], marker: ops[i][2] === C.rust ? 'ahR' : 'ahT', w: 4 }));
      o.push(t(x + 100, ay + 26, ops[i][0], { size: 20, weight: 700, fill: ops[i][2] }));
      o.push(t(x + 100, ay + 48, ops[i][1], { size: 15, fill: C.muted }));
    }
  });
  const px = 520, pw = 340;
  const c1 = card(px, 100, pw, { title: 'The Office for National Statistics', body: ['Ranks UK households from lowest to highest income and splits them into five equal groups (quintiles) or ten (deciles), then traces each group through these stages.'], fill: '#ffffff', edge: C.panelEdge });
  o.push(c1.svg);
  const c2 = card(px, 100 + c1.h + 24, pw, { title: 'What to remember', body: ['Original income is very unequal; the gap narrows at each later stage.', 'Wealth is more unequally distributed than income.', 'Direct taxes come off before disposable income; indirect taxes come off at the next stage.'], fill: C.cream, edge: C.olive });
  o.push(c2.svg);
  return svg(W, y0 + 5 * h + 4 * gap + 40, 'From original income to final income', o.join('\n'));
}

export const figures = [{
  name: '01-income-stages',
  after: '## Income, wealth and how the UK measures them',
  svg: stages(),
  alt: 'Flow diagram of the five stages of household income: original income, plus cash benefits gives gross income, minus direct taxes gives disposable income, minus indirect taxes gives post-tax income, plus benefits in kind gives final income.',
  caption: 'How the ONS traces household income: add cash benefits, take off direct taxes, take off indirect taxes, add benefits in kind.',
}];
