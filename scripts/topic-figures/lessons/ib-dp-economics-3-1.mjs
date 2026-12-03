// Figures for IB DP Economics 3.1 Measuring economic activity and illustrating its variations.
// Numbers are the lesson's own (Rendova): wheat 40 / flour 70 / bread 120; GDP 500, GNI 488, real GDP 518.5,
// growth 12.0% / 3.7% / about 1.2%; quarterly real GDP 200, 204, 207, 205, 202, 203, 208.
import { C, t, arrow, rect, line, dot, dash, card, wrap, finish } from './_ibdp-economics-helpers.mjs';

export const slug = 'ib-dp-economics-3-1';

// ---------- 1. Value added and double counting ----------
function doubleCounting() {
  const o = [];
  const st = [[50, 'Farm', 'sells wheat to the mill', 40, C.cream, C.olive], [335, 'Mill', 'sells flour to the bakery', 70, C.tealLight, C.tealDark], [620, 'Bakery', 'sells bread to households', 120, '#dfe9f6', C.blue]];
  st.forEach(([x, name, sub, v, fill, edge], i) => {
    o.push(card(x, 105, 230, 110, { fill, edge, title: `${name}: ${v}`, body: sub, chars: 24, size: 15, tsize: 22 }));
    if (i < 2) o.push(arrow(x + 234, 160, x + 281, 160, { color: C.ink, w: 3 }));
  });
  o.push(t(450, 244, 'All values in rends', { size: 14, anchor: 'middle', fill: C.muted }));
  const sc = 3, x0 = 80;
  o.push(t(x0, 285, 'Value added at each stage (adds up to the final sale)', { size: 17, weight: 700 }));
  [[40, C.cream, C.olive, '40'], [30, C.tealLight, C.tealDark, '70 - 40 = 30'], [50, '#dfe9f6', C.blue, '120 - 70 = 50']].reduce((acc, [v, fill, edge, lab]) => {
    o.push(rect(acc, 300, v * sc, 56, fill, edge, 3));
    o.push(t(acc + v * sc / 2, 334, lab, { size: v === 40 ? 18 : 15, weight: 700, anchor: 'middle' }));
    return acc + v * sc;
  }, x0);
  o.push(t(x0 + 120 * sc + 14, 336, '= 120', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(x0, 405, 'Adding all sales instead (counts the wheat three times)', { size: 17, weight: 700, fill: C.rust }));
  [[40, C.cream, C.olive], [70, C.tealLight, C.tealDark], [120, '#dfe9f6', C.blue]].reduce((acc, [v, fill, edge]) => {
    o.push(rect(acc, 420, v * sc, 56, fill, edge, 3));
    o.push(t(acc + v * sc / 2, 455, String(v), { size: 18, weight: 700, anchor: 'middle' }));
    return acc + v * sc;
  }, x0);
  o.push(t(x0 + 230 * sc + 14, 456, '= 230', { size: 22, weight: 700, fill: C.rust }));
  return finish('Avoiding double counting: value added', o, 510, [
    'Value added = 40 + (70 - 40) + (120 - 70) = 120 rends, equal to the final sale.',
    'Adding all sales gives 40 + 70 + 120 = 230, which overstates output.',
    'The output approach adds value added, so intermediate goods are counted once.',
  ]);
}

// ---------- 2. Nominal growth, real growth, per capita ----------
function growth() {
  const o = [];
  const steps = [
    ['Step 1: GDP, Year 1', '320 + 90 + 110 + (150 - 170) = 500'],
    ['Step 2: GNI, Year 1', '500 + (-12) = 488'],
    ['Step 3: real GDP, Year 2', '560 ÷ 108 × 100 = 518.5'],
  ];
  steps.forEach(([h, b], i) => o.push(card(50 + i * 276, 105, 262, 100, { fill: i === 2 ? C.cream : C.tealLight, edge: i === 2 ? C.olive : C.tealDark, title: h, body: b, chars: 38, size: 15, tsize: 17, lh: 22 })));
  o.push(t(50, 250, 'Growth from Year 1 to Year 2 (billions of rends; per cent)', { size: 17, weight: 700 }));
  const bars = [['Nominal GDP', '12.0%', 12, C.sand, C.olive], ['Real GDP', '3.7%', 3.7, C.teal, C.tealDark], ['Real GDP per capita', 'about 1.2%', 1.2, '#dfe9f6', C.blue]];
  bars.forEach(([lab, val, v, fill, edge], i) => {
    const y = 275 + i * 70;
    o.push(t(50, y + 36, lab, { size: 17, weight: 700 }));
    o.push(rect(260, y + 6, v * 40, 48, fill, edge, 3));
    o.push(t(260 + v * 40 + 14, y + 40, val, { size: 22, weight: 700 }));
  });
  return finish('Rendova: nominal and real growth', o, 505, [
    'Nominal growth = (560 - 500) ÷ 500 × 100 = 12.0%.',
    'Real growth = (518.5 - 500) ÷ 500 × 100 = 3.7%.',
    'Most of the nominal rise was inflation; output itself grew by 3.7%.',
    'Real GDP per capita: 25,000 rends to about 25,294, about 1.2%, as population grew 2.5%.',
  ]);
}

// ---------- 3. Business cycle from quarterly data ----------
function cycle() {
  const o = [];
  const data = [200, 204, 207, 205, 202, 203, 208];
  const x0 = 120, y0 = 450, dx = 100, k = 28, base = 198;
  const X = (q) => x0 + (q - 1) * dx, Y = (v) => y0 - (v - base) * k;
  o.push(rect(X(1), 120, X(3) - X(1), y0 - 120, '#dce9e7', 'none', 0));
  o.push(rect(X(3), 120, X(5) - X(3), y0 - 120, '#f3d9c8', 'none', 0));
  o.push(rect(X(5), 120, X(7) - X(5), y0 - 120, '#dce9e7', 'none', 0));
  o.push(t((X(1) + X(3)) / 2, 142, 'Expansion', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t((X(3) + X(5)) / 2, 142, 'Contraction', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t((X(5) + X(7)) / 2, 142, 'Recovery', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(`<line x1="${x0 - 40}" y1="${y0}" x2="${X(7) + 50}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0 - 40}" y1="${y0}" x2="${x0 - 40}" y2="110" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 - 30, 98, 'Real GDP (billions of rends)', { size: 15, weight: 700, anchor: 'start' }));
  o.push(t(X(7) + 50, y0 + 44, 'Quarter', { size: 16, weight: 700, anchor: 'end' }));
  const pts = data.map((v, i) => `${X(i + 1)},${Y(v)}`).join(' ');
  o.push(`<polyline points="${pts}" fill="none" stroke="${C.tealDark}" stroke-width="4.5" stroke-linejoin="round"/>`);
  data.forEach((v, i) => {
    const peak = i === 2, trough = i === 4;
    o.push(dot(X(i + 1), Y(v), peak ? C.mustard : trough ? C.rust : '#ffffff'));
    o.push(t(X(i + 1), Y(v) + (trough ? 34 : -16), String(v), { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(X(i + 1), y0 + 26, String(i + 1), { size: 16, anchor: 'middle' }));
  });
  o.push(t(X(3), Y(207) - 38, 'Peak', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(X(5), Y(202) + 58, 'Trough', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(x0 - 46, y0 + 4, '198', { size: 13, anchor: 'end', fill: C.muted }));
  return finish('Reading the business cycle from quarterly data', o, 525, [
    'Two consecutive quarters of falling real GDP (4 and 5) fit a widely used definition of recession.',
    'Quarter 3: the growth rate fell (+1.5% after +2.0%) but output still rose, so it is not a recession.',
    'Vertical axis starts at 198 to show the changes clearly.',
  ]);
}

// ---------- 4. Limits of GDP as a well-being measure ----------
function limits() {
  const o = [];
  const items = [
    ['Inaccurate or incomplete data', 'Surveys and estimates, revised later'],
    ['Informal and unrecorded activity', 'Cash work and home production left out'],
    ['Quality of life', 'Leisure, health, safety and stress ignored'],
    ['Composition of output', 'Prisons or disaster clear-up add to GDP'],
    ['Environmental costs', 'Pollution and depletion not subtracted'],
    ['Distribution of income', 'An average says nothing about who gets it'],
  ];
  items.forEach(([h, b], i) => {
    const x = 50 + (i % 2) * 405, y = 110 + Math.floor(i / 2) * 120;
    o.push(card(x, y, 395, 104, { fill: i % 2 ? C.cream : C.tealLight, edge: i % 2 ? C.olive : C.tealDark, title: h, body: b, chars: 46, size: 16, tsize: 19 }));
  });
  return finish('GDP and GNI as measures of well-being', o, 490, [
    'Alternatives: OECD Better Life Index, happiness measures, Happy Planet Index.',
    'Each still depends on choices about what to include and how to weight it.',
    'Use composite measures alongside GDP, not instead of it.',
  ]);
}

export const figures = [
  { name: '01-value-added-double-counting', after: '### Avoiding double counting', svg: doubleCounting(),
    alt: 'A farm sells wheat for 40 rends, a mill sells flour for 70 and a bakery sells bread for 120. Value added is 40, then 70 minus 40 equals 30, then 120 minus 70 equals 50, totalling 120, the final sale. Adding all sales gives 230, which counts the wheat three times.',
    caption: 'Value added at each stage sums to the final sale of 120 rends; adding all sales would give 230.' },
  { name: '02-nominal-real-growth', after: '## A full data set, start to finish', svg: growth(),
    alt: 'Three calculation steps for Rendova: GDP in Year 1 is 500, GNI is 488, and real GDP in Year 2 is 518.5 billion rends. A bar chart compares nominal GDP growth of 12.0%, real GDP growth of 3.7% and real GDP per capita growth of about 1.2%.',
    caption: 'Most of the 12.0% nominal rise was inflation; real GDP per capita grew by only about 1.2%.' },
  { name: '03-business-cycle-quarters', after: '## Reading the business cycle from data', svg: cycle(),
    alt: 'Line chart of Rendova’s real GDP over seven quarters: 200, 204, 207, 205, 202, 203 and 208 billion rends. Quarters 1 to 3 are an expansion ending in a peak at 207. Quarters 4 and 5 are a contraction ending in a trough at 202. Quarters 6 and 7 are a recovery and expansion.',
    caption: 'Rendova’s quarterly real GDP shows an expansion, a peak, a contraction, a trough and a recovery.' },
  { name: '04-gdp-well-being-limits', after: '## GDP and GNI as measures of well-being', svg: limits(),
    alt: 'Six boxes listing limitations of GDP and GNI as measures of well-being: inaccurate or incomplete data, informal and unrecorded activity, quality of life, composition of output, environmental costs and distribution of income.',
    caption: 'Six limitations of GDP and GNI as measures of well-being.' },
];
