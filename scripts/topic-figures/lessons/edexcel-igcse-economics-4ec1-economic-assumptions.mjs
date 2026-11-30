// Figures for Edexcel International GCSE Economics (4EC1) 1.1.2, Economic assumptions.
// Numbers are the lesson's own: plans X and Y (216 and 224), cafe chain table (profit 750 at 300 units).
import { C, t, arrow, rect, line, dot, para, card, finish, fmt, PAL } from '../edexcel-igcse-economics-helpers.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-economic-assumptions';

// ---------- 1. From assumption to curve ----------
function chain() {
  const o = [];
  const rows = [
    ['Consumers', 'Assumption: they aim to maximise their benefit', 'With a lower price each unit of money buys more benefit, so they buy more', 'The demand curve slopes downwards', PAL.teal, PAL.blue],
    ['Businesses', 'Assumption: they aim to maximise their profit', 'With a higher price each unit earns more, so they offer more for sale', 'The supply curve slopes upwards', PAL.gold, PAL.rust],
  ];
  rows.forEach(([who, a, b, c, p1, p2], i) => {
    const y = 110 + i * 190;
    o.push(card(50, y, 240, 160, who, a, p1[0], p1[1], { tsize: 19, bsize: 17 }));
    o.push(card(335, y, 270, 160, 'Prediction', b, '#ffffff', C.muted, { tsize: 19, bsize: 16 }));
    o.push(card(650, y, 200, 160, 'Result', c, p2[0], p2[1], { tsize: 19, bsize: 17 }));
    o.push(arrow(292, y + 80, 333, y + 80, { w: 3 }));
    o.push(arrow(607, y + 80, 648, y + 80, { w: 3 }));
  });
  return finish('Why the assumptions matter', o.join(''), 490, [
    'An assumption is a simplification that is usually close enough to be useful.',
    'It is not a claim that everyone always behaves this way.',
    ['Without the assumptions, the demand and supply model would have no basis.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Two phone plans over 12 months ----------
function plans() {
  const o = [];
  const x0 = 60, sc = 2.6, bw = 64;
  o.push(t(450, 108, 'Total cost over 12 months', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  // Plan X
  o.push(t(x0, 150, 'Plan X: 18 a month, no upfront charge', { size: 18, weight: 700 }));
  o.push(rect(x0, 162, 216 * sc, bw, C.tealLight, C.tealDark, 3, 4));
  o.push(t(x0 + 12, 162 + 40, '12 × 18', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 216 * sc + 12, 162 + 42, '216', { size: 26, weight: 700 }));
  // Plan Y
  o.push(t(x0, 276, 'Plan Y: 12 a month + 80 upfront charge', { size: 18, weight: 700 }));
  o.push(rect(x0, 288, 144 * sc, bw, C.cream, C.olive, 3, 4));
  o.push(t(x0 + 12, 288 + 40, '12 × 12 = 144', { size: 18, weight: 700, fill: C.olive }));
  o.push(rect(x0 + 144 * sc, 288, 80 * sc, bw, '#f3d9c8', C.rust, 3, 4));
  o.push(t(x0 + 144 * sc + 12, 288 + 40, 'upfront 80', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(x0 + 224 * sc + 12, 288 + 42, '224', { size: 26, weight: 700 }));
  // gap marker
  o.push(line(x0 + 216 * sc, 380, x0 + 216 * sc, 232, C.ink, 2));
  o.push(t(x0 + 216 * sc - 8, 420, 'Plan Y costs 8 more over the year', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  return finish('Not good at calculating benefits: two phone plans', o.join(''), 450, [
    'Study guide example: 12 months of the same service.',
    'A consumer who sees only the lower monthly price chooses Plan Y.',
    ['They have not maximised their benefit, because they did not calculate the total cost correctly.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. Profit at each output ----------
function profit() {
  const o = [];
  const data = [[100, 1050, 150], [200, 1800, 600], [300, 2250, 750], [400, 2400, 600], [500, 2250, 150], [600, 1800, -600]];
  const y0 = 390, sc = 200 / 750;
  const hl = { 300: [C.tealDark, 'Profit maximising'], 400: [C.olive, 'Revenue maximising'], 500: [C.rust, 'Sales maximising, no loss'] };
  o.push(line(60, y0, 860, y0, C.ink, 2));
  data.forEach(([q, rev, pr], i) => {
    const cx = 175 + i * 135, h = Math.abs(pr) * sc;
    const col = hl[q] ? hl[q][0] : '#9fb3b0';
    o.push(rect(cx - 36, pr >= 0 ? y0 - h : y0, 72, h, col, C.ink, 2.5, 3));
    o.push(t(cx, pr >= 0 ? y0 - h - 10 : y0 + h + 24, pr < 0 ? '−600' : String(pr), { size: 20, weight: 700, anchor: 'middle' }));
    o.push(t(cx, 612, `${q}`, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(cx, 638, fmt(rev), { size: 16, anchor: 'middle', fill: C.muted }));
    if (hl[q]) {
      const p = para(cx, 108 + (q === 400 ? 0 : 0), hl[q][1], 125, { size: 15, weight: 700, fill: col });
      o.push(p.svg);
    }
  });
  o.push(t(50, 100 + 0, '', {}));
  o.push(t(60, 612, 'Output', { size: 14, weight: 700, fill: C.muted }));
  o.push(t(60, 638, 'Revenue', { size: 14, weight: 700, fill: C.muted }));
  o.push(t(60, 372, 'Profit', { size: 14, weight: 700, fill: C.muted }));
  return finish('Profit at each output: three possible aims', o.join(''), 670, [
    'Study guide example: a cafe chain’s daily figures for one product.',
    'Revenue maximising at 400: profit is 600, so 150 of profit is given up.',
    ['Sales maximising without a loss at 500: profit is 150, so 600 of profit is given up.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-assumption-to-curve', after: '## Why economists make assumptions (point a)', svg: chain(),
    alt: 'Two rows. Consumers aim to maximise their benefit, so with a lower price each unit of money buys more benefit and they buy more, which is why the demand curve slopes downwards. Businesses aim to maximise profit, so with a higher price each unit earns more and they offer more for sale, which is why the supply curve slopes upwards.',
    caption: 'The two assumptions explain why demand slopes down and supply slopes up.' },
  { name: '02-phone-plans', after: '### 1. Consumers are not always good at calculating their benefits', svg: plans(),
    alt: 'Bar comparison of two 12 month phone plans. Plan X at 18 a month with no upfront charge costs 216. Plan Y at 12 a month plus an 80 upfront charge costs 144 plus 80, which is 224, so 8 more over the year.',
    caption: 'The lower monthly price is not the lower total cost.' },
  { name: '03-profit-by-output', after: '### 1. Managers may revenue maximise or sales maximise', svg: profit(),
    alt: 'Bar chart of profit at outputs of 100 to 600 units: 150, 600, 750, 600, 150 and minus 600. Profit is highest at 300 units, total revenue is highest at 400 units where profit is 600, and sales without a loss are highest at 500 units where profit is 150.',
    caption: 'Profit, revenue and sales maximising give three different outputs.' },
];
