// Figures for OCR A Level Business H431, Recruitment: Trevelyan Hotels cost comparison.
import { C, svg, t, rect, fin, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-recruitment';

function costs() {
  const f = (n) => '£' + n.toLocaleString('en-GB');
  const o1 = [180, 800, 1100], o2 = [1200, 540, 1000, 1000], o3 = [4680, 180, 1000, 1000];
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  same(sum(o1), 2080, 'o1'); same(sum(o2), 3740, 'o2'); same(sum(o3), 6860, 'o3');
  same(0.18 * 26000, 4680, 'fee'); same(6 * 30, 180, 'mgr6'); same(18 * 30, 540, 'mgr18'); same(0.5 * 4 * 500, 1000, 'slow');
  same(sum(o2) - sum(o1), 1660, 'd1'); same(sum(o3) - sum(o1), 4780, 'd2');
  const opts = [
    ['Internal promotion', sum(o1), `${f(180)} + ${f(800)} + ${f(1100)}`, 'manager time + training + filling the vacancy created'],
    ['External, own advertising', sum(o2), `${f(1200)} + ${f(540)} + ${f(1000)} + ${f(1000)}`, 'advertisement + manager time + induction + slow start'],
    ['External, agency at 18%', sum(o3), `${f(4680)} + ${f(180)} + ${f(1000)} + ${f(1000)}`, 'fee + manager time + induction + slow start'],
  ];
  const o = [];
  const x0 = 60, sc = 640 / 6860;
  opts.forEach(([n, v, sumTxt, what], i) => {
    const y = 110 + i * 130;
    o.push(t(x0, y + 22, n, { size: 19, weight: 700 }));
    o.push(rect(x0, y + 34, v * sc, 40, C.tealDark, C.ink, 2, 6));
    o.push(t(x0 + v * sc + 14, y + 62, f(v), { size: 22, weight: 700 }));
    o.push(t(x0, y + 96, `${sumTxt} = ${f(v)}`, { size: 15 }));
    o.push(t(x0, y + 116, what, { size: 14, fill: C.muted }));
  });
  return fin('Trevelyan Hotels: cost of filling one receptionist post', o, 110 + 3 * 130 + 14, [
    'Internal is £1,660 cheaper than own external and £4,780 cheaper than the agency.',
    'But it needs a suitable internal candidate.',
  ]);
}

export const figures = [
  { name: '01-cost-compare', after: '## Worked example 1: costing three ways to fill one vacancy', svg: costs(),
    alt: 'Bar chart of the cost of filling a receptionist post at Trevelyan Hotels. Internal promotion: 2,080 pounds. External recruitment with own advertising: 3,740 pounds. External recruitment through an agency at 18 percent: 6,860 pounds. Internal is 1,660 pounds cheaper than own external and 4,780 pounds cheaper than the agency.',
    caption: 'Trevelyan Hotels: total cost of three ways to fill one vacancy, with each cost added up.' },
];
