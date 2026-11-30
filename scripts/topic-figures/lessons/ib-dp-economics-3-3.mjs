// Figures for IB DP Economics 3.3 Macroeconomic objectives.
// Numbers are the lesson's own (Sorvik): labour force 18.0 million, 1.26 million unemployed, 0.3 million discouraged
// workers (7.0% and about 8.5%); debt 540 then 576 billion sors, GDP 900 then 945 billion, 60% then about 61.0%,
// servicing 21.6 billion sors (2.4% of GDP).
import { C, t, arrow, rect, line, dot, dash, card, smooth, finish } from './_ibdp-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'ib-dp-economics-3-3';

// ---------- 1. Official vs wider unemployment ----------
function unemployment() {
  const o = [];
  o.push(card(50, 105, 395, 100, { fill: C.tealLight, edge: C.tealDark, title: 'Official rate', body: ['1.26 ÷ 18.0 × 100 = 7.0%', 'Labour force 18.0 million'], size: 17, tsize: 19, lh: 26 }));
  o.push(card(455, 105, 395, 100, { fill: '#f3d9c8', edge: C.rust, title: 'Counting discouraged workers', body: ['(1.26 + 0.3) ÷ (18.0 + 0.3) × 100', '≈ 8.5%'], size: 17, tsize: 19, lh: 26 }));
  o.push(t(50, 250, 'Unemployment rate in Sorvik (%)', { size: 17, weight: 700 }));
  [['Official', 7.0, '7.0%', C.teal, C.tealDark], ['Including 0.3 million discouraged workers', 8.5, 'about 8.5%', '#f3d9c8', C.rust]].forEach(([lab, v, txt, fill, edge], i) => {
    const y = 270 + i * 90;
    o.push(t(50, y + 22, lab, { size: 15, weight: 700 }));
    o.push(rect(50, y + 32, v * 70, 36, fill, edge, 3));
    o.push(t(50 + v * 70 + 12, y + 59, txt, { size: 22, weight: 700 }));
  });
  return finish('Why the official unemployment rate can mislead', o, 470, [
    'The official figure understates the problem: discouraged workers have given up searching.',
    'Also hidden: underemployment, informal work, and regional or age-group differences.',
    'Calculate the rate as a percentage of the labour force, not the whole population.',
  ]);
}

// ---------- 2. Types of unemployment and the natural rate ----------
function types() {
  const o = [];
  const ts = [
    ['Frictional', 'Between jobs', C.tealLight, C.tealDark],
    ['Seasonal', 'Demand varies with the season', C.tealLight, C.tealDark],
    ['Structural', 'Mismatch of skills or location after changes in the economy', C.tealLight, C.tealDark],
    ['Cyclical (demand-deficient)', 'Falling AD in a contraction', '#f3d9c8', C.rust],
  ];
  ts.forEach(([h, b, fill, edge], i) => o.push(card(50 + i * 205, 180, 190, 150, { fill, edge, title: h, body: b, chars: 20, size: 15, tsize: 17, lh: 21 })));
  o.push(`<path d="M50,168 L50,150 L840,150 L840,168" fill="none" stroke="${C.tealDark}" stroke-width="0"/>`);
  o.push(`<path d="M50,168 L50,150 L630,150 L630,168" fill="none" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(t(340, 134, 'Natural rate of unemployment = frictional + seasonal + structural', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(arrow(540, 332, 540, 372, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(arrow(745, 332, 745, 372, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(card(375, 376, 330, 70, { fill: C.cream, edge: C.olive, title: 'Supply-side measures', body: 'such as retraining', chars: 36, size: 15, tsize: 17 }));
  o.push(card(715, 376, 135, 70, { fill: '#ffffff', edge: C.rust, title: 'Demand-side', body: 'policy', chars: 18, size: 14, tsize: 15 }));
  return finish('Types of unemployment and the natural rate', o, 480, [
    'The natural rate is the rate when the economy is at potential output.',
    'Cyclical unemployment calls for demand-side policy.',
    'Structural unemployment calls for supply-side measures such as retraining.',
  ]);
}

// ---------- 3. Phillips curves ----------
function phillips() {
  const o = [];
  o.push(axes(90, 400, 380, 290, 'Unemployment rate', 'Inflation rate'));
  const base = [[150, 210], [200, 270], [270, 320], [410, 350]];
  o.push(smooth(base, C.blue, 4.5));
  o.push(smooth(base.map(([x, y]) => [x, y - 70]), C.tealDark, 4.5));
  o.push(line(270, 400, 270, 130, C.ink, 4.5));
  o.push(t(270, 120, 'LRPC', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(270, 420, 'Natural rate', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(420, 366, 'SRPC1', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(420, 296, 'SRPC2', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(dot(270, 320, C.mustard), dot(200, 270, '#ffffff'), dot(270, 250, C.mustard));
  o.push(t(282, 336, 'A', { size: 17, weight: 700 }), t(184, 266, 'B', { size: 17, weight: 700, anchor: 'end' }), t(284, 244, 'C', { size: 17, weight: 700 }));
  o.push(arrow(264, 314, 207, 275, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(335, 334, 335, 274, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(345, 312, 'Shift up', { size: 15, weight: 700, fill: C.tealDark }));
  const cs = [
    ['A to B', 'Pushing unemployment below the natural rate raises inflation along SRPC1.'],
    ['B to C', 'Workers expect higher inflation and bargain for higher wages: SRPC shifts up.'],
    ['At C', 'Unemployment is back at the natural rate, at a higher inflation rate.'],
  ];
  cs.forEach(([h, b], i) => o.push(card(510, 110 + i * 112, 340, 100, { fill: [C.cream, C.tealLight, '#f3d9c8'][i], edge: [C.olive, C.tealDark, C.rust][i], title: h, body: b, chars: 42, size: 14, tsize: 18, lh: 20 })));
  return finish('The Phillips curves: no lasting trade-off', o, 480, [
    'SRPC: lower unemployment with higher inflation, as rising AD creates jobs and lifts prices.',
    'LRPC: vertical at the natural rate of unemployment.',
    'A negative supply shock can give stagflation, which a single SRPC cannot show.',
  ]);
}

// ---------- 4. Government debt ----------
function debt() {
  const o = [];
  const sc = 0.55, x0 = 70;
  const bar = (y, gdp, d, label, ratio) => {
    o.push(t(x0, y - 10, label, { size: 16, weight: 700 }));
    o.push(rect(x0, y, gdp * sc, 50, C.tealLight, C.tealDark, 3));
    o.push(rect(x0, y, d * sc, 50, '#f3d9c8', C.rust, 3));
    o.push(t(x0 + d * sc / 2, y + 31, `Debt ${d}`, { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(t(x0 + gdp * sc + 14, y + 22, `Nominal GDP ${gdp}`, { size: 15, weight: 700, fill: C.tealDark }));
    o.push(t(x0 + gdp * sc + 14, y + 46, ratio, { size: 20, weight: 700 }));
  };
  o.push(t(x0, 100, 'Sorvik (billions of sors); the whole bar is nominal GDP and the shaded part is debt', { size: 15, fill: C.muted }));
  bar(150, 900, 540, 'This year', 'ratio 60%');
  bar(250, 945, 576, 'Next year: deficit of 36 adds to debt; nominal GDP grows 5%', 'ratio about 61.0%');
  o.push(card(70, 335, 780, 90, { fill: C.cream, edge: C.olive, title: 'Debt servicing at a 4% interest rate', body: '0.04 × 540 = 21.6 billion sors, or 2.4% of GDP, that cannot be spent on schools or hospitals.', chars: 100, size: 16, tsize: 18 }));
  return finish('Government debt: the debt-to-GDP ratio', o, 450, [
    'Debt-to-GDP = government debt ÷ nominal GDP × 100: 540 ÷ 900 = 60%; 576 ÷ 945 ≈ 61.0%.',
    'Costs of high debt: servicing costs, a credit rating downgrade risk, less room for fiscal policy.',
    'Debt is a stock; a deficit is a yearly flow that adds to it.',
  ]);
}

export const figures = [
  { name: '01-unemployment-rate-discouraged-workers', after: '### Why the official rate can mislead', svg: unemployment(),
    alt: 'Bar chart for Sorvik. The official unemployment rate is 1.26 million divided by a labour force of 18.0 million, 7.0%. Including 0.3 million discouraged workers the rate is about 8.5%.',
    caption: 'Counting discouraged workers raises Sorvik’s unemployment rate from 7.0% to about 8.5%.' },
  { name: '02-types-of-unemployment', after: '### Types and the natural rate', svg: types(),
    alt: 'Four boxes: frictional, seasonal, structural and cyclical (demand-deficient) unemployment. The first three together make the natural rate of unemployment. Structural unemployment calls for supply-side measures such as retraining; cyclical unemployment calls for demand-side policy.',
    caption: 'The natural rate is frictional, seasonal and structural unemployment; cyclical unemployment is extra.' },
  { name: '03-phillips-curves', after: '## Relationships between unemployment and inflation', svg: phillips(),
    alt: 'Phillips curve diagram with unemployment on the horizontal axis and inflation on the vertical axis. A downward-sloping short-run curve SRPC1 and a vertical long-run curve at the natural rate. Pushing unemployment below the natural rate moves the economy up SRPC1 to higher inflation; expectations then shift the curve up to SRPC2, and unemployment returns to the natural rate at higher inflation.',
    caption: 'There is no lasting trade-off: unemployment returns to the natural rate at higher inflation.' },
  { name: '04-debt-to-gdp-and-servicing', after: '## A sustainable level of government debt', svg: debt(),
    alt: 'Two bars for Sorvik. This year debt is 540 billion sors and nominal GDP 900 billion, a ratio of 60%. Next year debt is 576 billion and nominal GDP 945 billion, a ratio of about 61.0%. Debt servicing at 4% costs 21.6 billion sors, or 2.4% of GDP.',
    caption: 'A deficit adds to debt, but the ratio also depends on how fast nominal GDP grows.' },
];
