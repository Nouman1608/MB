// Figures for Edexcel International GCSE Economics (4EC1) 2.1.3 a, Relationships between objectives and policies.
// Numbers are the lesson's own: Country M interest rate 2% to 4% (inflation 6.0 to 3.5, growth 4.0 to 1.5,
// unemployment 4.0 to 5.5, current account -3.0 to -2.0); Country K energy weight 10%, price rise 8%, inflation 2.0%.
import { C, t, arrow, rect, line, dash, para, midpara, card, finish, PAL } from '../edexcel-igcse-economics-helpers.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-relationships-between-objectives-and-policies';

// ---------- 1. Expansionary and contractionary policy ----------
function table() {
  const o = [];
  const heads = ['Growth', 'Unemployment', 'Inflation', 'Current account', 'Environment'];
  const rows = [
    ['Expansionary', 'raise spending', ['Rises', 'Falls', 'Rises', 'Worsens', 'More pressure'], PAL.gold],
    ['Contractionary', 'cut spending', ['Slows', 'Rises', 'Falls', 'Improves', 'Less pressure'], PAL.blue],
  ];
  o.push(t(450, 108, 'One change in total spending moves output, jobs, prices and imports together', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const cx0 = 235, cw = 123;
  heads.forEach((h, j) => o.push(t(cx0 + j * cw + cw / 2, 164, h, { size: 16, weight: 700, anchor: 'middle', fill: C.muted })));
  rows.forEach(([name, sub, cells, pal], i) => {
    const y = 186 + i * 130;
    o.push(rect(50, y, 175, 110, pal[0], pal[1], 3.5, 12));
    o.push(t(137, y + 52, name, { size: 19, weight: 700, anchor: 'middle', fill: pal[1] }));
    o.push(t(137, y + 78, `(${sub})`, { size: 15, anchor: 'middle' }));
    cells.forEach((c, j) => {
      const x = cx0 + j * cw;
      o.push(rect(x + 4, y, cw - 8, 110, '#ffffff', C.panelEdge, 2.5, 12));
      o.push(midpara(x + cw / 2, y + 55, c, cw - 24, { size: 17, weight: 700, anchor: 'middle' }).svg);
    });
  });
  return finish('Policy direction and the five objectives', o.join(''), 470, [
    'Read the table as tendencies, not certainties.',
    'A policy cannot pick which effects it has: that is the root of every trade-off.',
    ['How big each effect is depends on the state of the economy, which is where evaluation comes from.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Interest rate rise: before and after ----------
function interest() {
  const o = [];
  const panels = [
    ['Inflation', 6.0, 3.5, '%'], ['Real GDP growth', 4.0, 1.5, '%'], ['Unemployment rate', 4.0, 5.5, '%'], ['Current account', -3.0, -2.0, '% of GDP'],
  ];
  const y0 = 340, sc = 22;
  o.push(t(450, 108, 'Country M: inflation is 6%; the central bank raises the interest rate from 2% to 4%', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  panels.forEach(([name, a, b, unit], k) => {
    const px = 50 + k * 200;
    o.push(rect(px, 130, 188, 346, '#ffffff', C.panelEdge, 2.5, 12));
    o.push(midpara(px + 94, 160, name, 170, { size: 17, weight: 700 }).svg);
    o.push(line(px + 12, y0, px + 176, y0, C.ink, 2));
    [[a, 'Before', '#cdd9d7', C.tealDark], [b, 'After', '#f3d9c8', C.rust]].forEach(([v, lab, f, e], i) => {
      const bx = px + 28 + i * 80, h = Math.abs(v) * sc;
      const y = v >= 0 ? y0 - h : y0;
      o.push(rect(bx, y, 56, h, f, e, 3, 3));
      const txt = (v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
      o.push(t(bx + 28, v >= 0 ? y - 8 : y + h + 22, txt, { size: 19, weight: 700, anchor: 'middle' }));
      o.push(t(bx + 28, 452, lab, { size: 15, weight: 700, anchor: 'middle' }));
    });
    o.push(t(px + 94, 454, '', {}));
  });
  o.push(t(450, 502, 'Figures are % of GDP for the current account and % for the other three', { size: 14, anchor: 'middle', fill: C.muted }));
  return finish('An interest rate rise: before and one year later', o.join(''), 526, [
    'Study guide example. Inflation fell by 2.5 percentage points; growth slowed by 2.5 points.',
    'Unemployment rose by 1.5 percentage points; the current account deficit narrowed.',
    ['Lower inflation and a smaller deficit came at the cost of growth and jobs.', { fill: C.rust }],
  ]);
}

// ---------- 3. Environmental tax and inflation ----------
function energy() {
  const o = [];
  o.push(t(450, 108, 'Country K: a new tax raises energy prices; other prices do not change', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(card(50, 130, 220, 150, 'Weight in the CPI', 'Fuel and energy: 10%', PAL.gold[0], PAL.gold[1], { tsize: 19, bsize: 20 }));
  o.push(t(290, 215, '×', { size: 34, weight: 700, anchor: 'middle' }));
  o.push(card(310, 130, 220, 150, 'Energy price rise', '8%', PAL.rust[0], PAL.rust[1], { tsize: 19, bsize: 30 }));
  o.push(t(550, 215, '=', { size: 34, weight: 700, anchor: 'middle' }));
  o.push(card(570, 130, 280, 150, 'Contribution to inflation', '0.8 percentage points', PAL.teal[0], PAL.teal[1], { tsize: 19, bsize: 22 }));
  // inflation bar
  const x0 = 200, sc = 140;
  o.push(t(50, 340, 'Inflation', { size: 17, weight: 700 }));
  o.push(rect(x0, 318, 2.0 * sc, 38, '#cdd9d7', C.tealDark, 3, 3));
  o.push(t(x0 + 10, 345, 'Before: 2.0%', { size: 17, weight: 700 }));
  o.push(rect(x0, 366, 2.8 * sc, 38, '#f3d9c8', C.rust, 3, 3));
  o.push(t(x0 + 10, 393, 'After: about 2.8%', { size: 17, weight: 700, fill: C.rust }));
  o.push(dash(x0 + 2.0 * sc, 306, x0 + 2.0 * sc, 416, C.ink, 2.5));
  o.push(t(x0 + 2.0 * sc + 8, 306, '2% target', { size: 14, weight: 700 }));
  return finish('An environmental tax can add to inflation', o.join(''), 440, [
    'Contribution to inflation = weight × price change = 0.10 × 8% = 0.8 percentage points.',
    'Emissions fall, but the inflation objective is pushed further from a 2% target.',
    ['The growth-environment trade-off shows up as an inflation cost too.', { fill: C.rust }],
  ]);
}

// ---------- 4. Choosing a policy: five questions ----------
function questions() {
  const o = [];
  const qs = [
    ['What is the main problem?', 'The objective furthest from target comes first: 9% inflation, or 12% unemployment with 1% inflation?'],
    ['What kind of inflation is it?', 'Cutting demand suits demand-pull. With cost-push, it lowers prices only slowly and costs many jobs.'],
    ['How much spare capacity is there?', 'In a recession expansion raises output with little inflation. Near full employment it is mostly inflation.'],
    ['How fast must it work?', 'Interest rates act within months to a couple of years; supply-side policies take years.'],
    ['Can policies be combined?', 'A policy mix: higher interest rates now plus training spending for the longer term.'],
  ];
  const pals = [PAL.teal, PAL.gold, PAL.blue, PAL.rust, PAL.teal];
  qs.forEach(([q, a], i) => {
    const y = 110 + i * 100;
    o.push(rect(50, y, 800, 86, pals[i][0], pals[i][1], 3.5, 12));
    o.push(t(80, y + 50, String(i + 1), { size: 34, weight: 700, fill: pals[i][1] }));
    o.push(midpara(310, y + 43, q, 400, { size: 18, weight: 700, anchor: 'middle', fill: pals[i][1] }).svg);
    o.push(midpara(640, y + 43, a, 350, { size: 15, anchor: 'middle' }).svg);
  });
  return finish('Choosing a policy: the questions that decide', o.join(''), 620, [
    'When a question asks which policy to use, judge it against these five points.',
    'Quote the figures in the extract and state rate changes in percentage points.',
    ['Reach a supported conclusion: which objective takes priority in this case?', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-policy-direction-table', after: '## Why the objectives pull against each other', svg: table(),
    alt: 'Table of policy direction against five objectives. Expansionary policy, raising spending: growth rises, unemployment falls, inflation rises, the current account worsens and environmental pressure increases. Contractionary policy, cutting spending: growth slows, unemployment rises, inflation falls, the current account improves and environmental pressure eases.',
    caption: 'Policies that change total spending move several objectives at once.' },
  { name: '02-interest-rate-rise', after: '## Monetary policy and the trade-offs', svg: interest(),
    alt: 'Before and after bars for Country M after the interest rate rises from 2 percent to 4 percent. Inflation falls from 6.0 to 3.5 percent, real GDP growth from 4.0 to 1.5 percent, unemployment rises from 4.0 to 5.5 percent and the current account moves from minus 3.0 to minus 2.0 percent of GDP.',
    caption: 'Lower inflation and a smaller deficit came at the cost of growth and jobs.' },
  { name: '03-energy-tax-inflation', after: '## Fiscal policy and the trade-offs', svg: energy(),
    alt: 'An environmental tax in Country K raises energy prices by 8 percent. Energy has a 10 percent weight in the consumer price index, so the contribution to inflation is 0.10 times 8, which is 0.8 percentage points. Inflation rises from 2.0 percent to about 2.8 percent against a 2 percent target.',
    caption: 'An environmental tax improves the environment but adds to inflation.' },
  { name: '04-choosing-a-policy', after: '## Choosing a policy: the questions that decide', svg: questions(),
    alt: 'Five questions for choosing a policy: what is the main problem, what kind of inflation is it, how much spare capacity is there, how fast must it work, and can policies be combined into a policy mix.',
    caption: 'Five questions decide which policy a government should choose.' },
];
