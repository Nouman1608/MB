// Figures for AQA A Level Economics 7136, Fiscal policy and supply-side policies.
// Uses only the lesson's invented Country N numbers: MPC 0.75, 10 billion options, tax bands 0% / 20% / 40%.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const poly = (pts, col, w = 4, da = '') => path('M' + pts.map((p) => p.join(',')).join(' L'), { stroke: col, w, extra: da ? `stroke-dasharray="${da}"` : '' });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
const TEAL = { fill: C.tealDark };

export const slug = 'aqa-a-level-economics-7136-fiscal-policy-and-supply-side-policies';

// ---------- 1. Spending versus tax cut ----------
function multiplier() {
  const o = [];
  const base = 420, sc = 6;
  o.push(line(60, base, 840, base, C.ink, 2.5));
  const bars = [
    [110, 10, 'Spending: first', 'round 10', C.blue],
    [235, 40, 'Final effect:', 'up to 40', C.blue],
    [510, 7.5, 'Spent first', 'round 7.5', C.rust],
    [635, 30, 'Final effect:', 'up to 30', C.rust],
  ];
  bars.forEach(([x, v, a, b, col]) => {
    o.push(rect(x, base - v * sc, 90, v * sc, col, C.ink, 2.5, 0));
    o.push(tx(x + 45, base - v * sc - 10, String(v), C.ink, 20, 'middle'));
    o.push(tx(x + 45, base + 24, a, C.ink, 14, 'middle', 400));
    o.push(tx(x + 45, base + 42, b, C.ink, 14, 'middle', 400));
  });
  o.push(arrow(205, 300, 232, 300, { color: C.ink, w: 3 }));
  o.push(arrow(605, 330, 632, 330, { color: C.ink, w: 3 }));
  o.push(tx(218, 284, '× 4', C.ink, 17, 'middle'));
  o.push(tx(618, 314, '× 4', C.ink, 17, 'middle'));
  o.push(tx(225, 112, 'Option A: raise spending', C.blue, 19, 'middle'));
  o.push(tx(225, 136, 'by 10 billion', C.blue, 19, 'middle'));
  o.push(tx(625, 112, 'Option B: cut income tax', C.rust, 19, 'middle'));
  o.push(tx(625, 136, 'by 10 billion', C.rust, 19, 'middle'));
  o.push(tx(418, 250, 'MPC 0.75, so', C.ink, 16, 'middle', 400));
  o.push(tx(418, 272, 'k = 1 ÷ (1 − 0.75)', C.ink, 16, 'middle', 400));
  o.push(tx(418, 294, '= 4', C.ink, 16, 'middle', 400));
  o.push(tx(418, 330, 'Values in billion', C.muted, 14, 'middle', 400));
  return finish('Country N: spending versus a tax cut', 505, o, [
    'Spending: the whole 10 billion is an injection, so income rises by up to 10 × 4 = 40 billion.',
    'Tax cut: households spend 0.75 × 10 = 7.5 billion first, so up to 7.5 × 4 = 30 billion.',
    ['Part of a tax cut is saved (or spent on imports) before it enters the flow.', TEAL],
  ]);
}

// ---------- 2. Income tax bands ----------
function tax() {
  const o = [];
  const X = (i) => 110 + i * 0.0065, Y = (r) => 440 - r * 7;
  o.push(axes(110, 440, 470, 320, 'Income', 'Marginal tax rate (%)'));
  [[0], [20], [40]].forEach(([r]) => o.push(tx(100, Y(r) + 5, String(r), C.muted, 14, 'end', 400)));
  [10000, 40000].forEach((i) => o.push(tx(X(i), 462, i.toLocaleString('en-GB'), C.muted, 13, 'middle', 400)));
  o.push(poly([[X(0), Y(0)], [X(10000), Y(0)], [X(10000), Y(20)], [X(40000), Y(20)], [X(40000), Y(40)], [X(70000), Y(40)]], C.blue, 4.5));
  o.push(dash(X(10000), Y(20), X(10000), 440, C.ink, 1.5));
  o.push(dash(X(40000), Y(40), X(40000), 440, C.ink, 1.5));
  o.push(tx(X(0) + 8, Y(0) - 10, '0%', C.blue, 16));
  o.push(tx(X(10000) + 50, Y(20) - 10, '20%', C.blue, 16));
  o.push(tx(X(40000) + 30, Y(40) - 10, '40%', C.blue, 16));
  [[30000, C.tealDark, 'ahT'], [60000, C.rust, 'ahR']].forEach(([i, col]) => {
    o.push(dash(X(i), 440, X(i), Y(i === 30000 ? 20 : 40), col, 2.5));
    o.push(dot(X(i), 440, col, 8));
    o.push(tx(X(i) + 10, 424, i.toLocaleString('en-GB'), col, 15, 'start'));
  });
  const card = (y, head, l1, l2, l3, col) => {
    o.push(panel(615, y, 255, 120, '#ffffff', col));
    o.push(tx(631, y + 30, head, col, 17));
    o.push(tx(631, y + 58, l1, C.ink, 14.5, 'start', 400));
    o.push(tx(631, y + 80, l2, C.ink, 14.5, 'start', 400));
    o.push(tx(631, y + 102, l3, C.ink, 14.5, 'start', 400));
  };
  card(150, 'Income 30,000', 'Tax 20% × 20,000 = 4,000', 'Average rate 13.3%', 'Marginal rate 20%', C.tealDark);
  card(290, 'Income 60,000', 'Tax 14,000', 'Average rate 23.3%', 'Marginal rate 40%', C.rust);
  return finish('Country N: income tax and the average rate', 515, o, [
    'Marginal rate: 0% to 10,000; 20% from 10,000 to 40,000; 40% above 40,000.',
    'The average rate rises with income (13.3% to 23.3%), so the tax is progressive.',
    ['Do not confuse the marginal rate with the average rate.', TEAL],
  ]);
}

// ---------- 3. Same policy on both sides ----------
function wrap(s, n) {
  const out = [];
  let cur = '';
  s.split(' ').forEach((w) => { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
  out.push(cur);
  return out;
}
function bothSides() {
  const o = [];
  const rows = [
    ['More spending on rail infrastructure', 'AD rises through G and the multiplier', 'Lower transport costs raise productivity, shifting LRAS'],
    ['Cut in corporation tax', 'Retained profits may raise investment, raising AD', 'A larger capital stock raises capacity'],
    ['Training subsidies', 'Spending on training providers raises AD slightly', 'Skills reduce structural unemployment'],
    ['Cut in benefits', 'Lower consumption reduces AD', 'A stronger incentive to work may raise labour supply'],
  ];
  const cx = [50, 290, 590], cw = [210, 270, 260];
  o.push(tx(cx[0] + 105, 128, 'Policy', C.ink, 18, 'middle'));
  o.push(tx(cx[1] + 135, 128, 'Demand side (short run)', C.rust, 18, 'middle'));
  o.push(tx(cx[2] + 130, 128, 'Supply side (long run)', C.tealDark, 18, 'middle'));
  rows.forEach((r, i) => {
    const y = 145 + i * 100;
    o.push(rect(cx[0], y, cw[0], 82, C.cream, C.ink, 2.5, 12));
    o.push(rect(cx[1], y, cw[1], 82, '#f3d9c8', C.rust, 2.5, 12));
    o.push(rect(cx[2], y, cw[2], 82, C.tealLight, C.tealDark, 2.5, 12));
    [[r[0], 0, 22], [r[1], 1, 34], [r[2], 2, 32]].forEach(([s, c, n]) => {
      const ls = wrap(s, n);
      ls.forEach((l, j) => o.push(tx(cx[c] + cw[c] / 2, y + 41 - (ls.length - 1) * 11 + j * 22 + 5, l, C.ink, 14.5, 'middle', c === 0 ? 700 : 400)));
    });
    o.push(arrow(cx[0] + cw[0] + 2, y + 41, cx[1] - 4, y + 41, { color: C.ink, w: 2.5 }));
    o.push(arrow(cx[1] + cw[1] + 2, y + 41, cx[2] - 4, y + 41, { color: C.ink, w: 2.5 }));
  });
  return finish('One policy, two sides of the economy', 565, o, [
    'Many policies work through both demand and supply, at different speeds.',
    'Government spending is supply-side only if it raises capacity.',
    ['A tax cut may be preferred if it improves incentives to work and invest, which affects AS.', TEAL],
  ]);
}

export const figures = [
  { name: '01-spending-or-tax-cut', after: '## Fiscal policy and aggregate demand: a worked comparison', svg: multiplier(),
    alt: 'Bar chart for Country N, where the MPC is 0.75 and the multiplier is 4. Option A, raising spending by 10 billion, is a first-round injection of 10 and a final rise in national income of up to 40 billion. Option B, cutting income tax by 10 billion, has first-round spending of 7.5 and a final rise of up to 30 billion.',
    caption: 'Pound for pound, extra spending raises AD more than an equal tax cut.' },
  { name: '02-income-tax-bands', after: '## Taxes: direct, indirect, progressive, regressive', svg: tax(),
    alt: 'Step chart of Country N marginal income tax rates against income: 0 per cent up to 10,000, 20 per cent from 10,000 to 40,000 and 40 per cent above 40,000. An income of 30,000 pays tax of 4,000, an average rate of 13.3 per cent and a marginal rate of 20 per cent. An income of 60,000 pays tax of 14,000, an average rate of 23.3 per cent and a marginal rate of 40 per cent.',
    caption: 'The average rate rises with income, so this tax is progressive.' },
  { name: '03-demand-and-supply-effects', after: '## The same policy on both sides', svg: bothSides(),
    alt: 'Table drawn as flow boxes with four policies: more spending on rail infrastructure, a cut in corporation tax, training subsidies and a cut in benefits. For each, one box gives the short-run demand-side effect and another the long-run supply-side effect, as set out in the lesson.',
    caption: 'Fiscal policy works on both sides of the economy, at different speeds.' },
];
