// Figures for IB DP Economics 4.10 Economic growth and/or economic development strategies.
// Numbers are the lesson's own (Sundrel): FDI plant (wages 9, local inputs 12, retained profit 8, tax holiday 5,
// net gain about 24 million sunds); microfinance (500 at 18%, extra income 720, left over 130);
// SDG indicators 78 to 92, 81 to 85, 40 to 64 and 62 to 70 per cent, rates 1.4 / 0.4 / 2.4 / 0.8 points a year.
import { C, t, arrow, rect, line, dot, dash, card, wrap, finish } from './_ibdp-economics-helpers.mjs';

export const slug = 'ib-dp-economics-4-10';

// ---------- 1. Match the strategy to the barrier ----------
function match() {
  const o = [];
  const rows = [
    ['Dependence on primary production', 'Diversification; export promotion of manufactures; import substitution (with care)'],
    ['Low human capital', 'Merit goods: education and health programmes; development aid for schools and clinics'],
    ['Lack of infrastructure', 'Public infrastructure investment; World Bank project lending; FDI in power or telecoms'],
    ['Indebtedness', 'Debt relief; IMF support; export growth to raise earnings'],
    ['Weak banking and property rights', 'Microfinance; mobile banking; land titling'],
    ['Lack of access to international markets', 'Economic integration; trade agreements; infrastructure to the border'],
    ['Corruption and weak governance', 'Institutional change: transparency, independent courts'],
    ['Gender inequality', 'Women’s empowerment: education for girls, equal property and credit rights'],
  ];
  o.push(t(50, 106, 'Barrier (from 4.9)', { size: 15, weight: 700, fill: C.muted }), t(405, 106, 'Strategies that target it', { size: 15, weight: 700, fill: C.muted }));
  rows.forEach(([b, s], i) => {
    const y = 116 + i * 62;
    o.push(rect(50, y, 300, 52, '#f3d9c8', C.rust, 2.5, 10));
    wrap(b, 34).forEach((l, j, arr) => o.push(t(200, y + (arr.length === 1 ? 32 : 23 + j * 20), l, { size: 15, weight: 700, anchor: 'middle', fill: C.rust })));
    o.push(arrow(354, y + 26, 396, y + 26, { color: C.ink, w: 3 }));
    o.push(rect(400, y, 450, 52, C.tealLight, C.tealDark, 2.5, 10));
    wrap(s, 58).forEach((l, j, arr) => o.push(t(414, y + (arr.length === 1 ? 32 : 23 + j * 20), l, { size: 15 })));
  });
  return finish('Step one: match the strategy to the barrier', o, 630, [
    'No strategy is good or bad in the abstract: first ask which barrier it removes.',
    'Matching first avoids praising a strategy that does not fit the country’s problem.',
  ]);
}

// ---------- 2. Inward FDI net gain ----------
function fdi() {
  const o = [];
  const y0 = 420, sc = 9, bw = 110;
  o.push(line(60, y0, 800, y0, C.ink, 3));
  o.push(t(60, 104, 'Million sunds a year', { size: 15, weight: 700, fill: C.muted }));
  const bars = [
    ['Wages', 0, 9, C.tealLight, C.tealDark, '9'],
    ['Local inputs', 9, 21, C.teal, C.tealDark, '12'],
    ['Retained profit', 21, 29, C.cream, C.olive, '8'],
    ['Tax holiday', 24, 29, '#f3d9c8', C.rust, '-5'],
    ['Net gain', 0, 24, '#dfe9f6', C.blue, 'about 24'],
  ];
  bars.forEach(([lab, a, b, fill, edge, txt], i) => {
    const x = 80 + i * 145;
    o.push(rect(x, y0 - b * sc, bw, (b - a) * sc, fill, edge, 3));
    o.push(t(x + bw / 2, y0 - b * sc - 10, txt, { size: 20, weight: 700, anchor: 'middle', fill: edge === C.rust ? C.rust : C.ink }));
    o.push(t(x + bw / 2, y0 + 26, lab, { size: 16, weight: 700, anchor: 'middle' }));
    if (i < 3) o.push(dash(x + bw, y0 - b * sc, x + 145, y0 - b * sc, C.muted));
  });
  o.push(dash(80 + 3 * 145 + bw, y0 - 24 * sc, 80 + 4 * 145, y0 - 24 * sc, C.muted));
  o.push(t(80, 200, 'Money retained: 9 + 12 + 8 = 29', { size: 15, weight: 700, anchor: 'start', fill: C.tealDark }));
  return finish('Inward FDI in Sundrel: the net gain', o, 470, [
    'Profit 40: 80% (32) goes to the parent company abroad; 20% (8) stays in Sundrel.',
    'Net gain = 9 + 12 + 8 - 5 = about 24 million sunds a year.',
    'Local purchases of 12 are worth more to Sundrel than retained profit: linkages matter.',
  ]);
}

// ---------- 3. Microfinance ----------
function micro() {
  const o = [];
  const y0 = 420, sc = 0.36, bw = 130;
  o.push(line(60, y0, 810, y0, C.ink, 3));
  o.push(t(60, 104, 'Sunds over the year', { size: 15, weight: 700, fill: C.muted }));
  const bars = [
    ['Extra income', 0, 720, C.teal, C.tealDark, '60 × 12 = 720'],
    ['Interest', 630, 720, '#f3d9c8', C.rust, '500 × 0.18 = 90'],
    ['Repay the loan', 130, 630, C.sand, C.olive, '500'],
    ['Left over', 0, 130, '#dfe9f6', C.blue, '130'],
  ];
  bars.forEach(([lab, a, b, fill, edge, txt], i) => {
    const x = 90 + i * 180;
    o.push(rect(x, y0 - b * sc, bw, (b - a) * sc, fill, edge, 3));
    o.push(t(x + bw / 2, y0 - b * sc - 10, txt, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, y0 + 26, lab, { size: 16, weight: 700, anchor: 'middle' }));
  });
  return finish('Microfinance in Sundrel: a market trader’s loan', o, 470, [
    'Loan 500 at 18% a year buys a refrigerated display: extra income 60 a month.',
    'Left after interest and repaying the 500 = 720 - 90 - 500 = 130 sunds.',
    'Limits: small loans, high interest rates, repayments may start before income rises.',
  ]);
}

// ---------- 4. SDG progress ----------
function sdg() {
  const o = [];
  const x0 = 210, sc = 4.4; // 0..100 -> 440 px
  const panelAt = (y, title, rows) => {
    o.push(t(50, y, title, { size: 17, weight: 700 }));
    o.push(line(x0, y + 124, x0 + 100 * sc, y + 124, C.ink, 2.5));
    [0, 25, 50, 75, 100].forEach((v) => o.push(t(x0 + v * sc, y + 146, `${v}%`, { size: 13, anchor: 'middle', fill: C.muted })));
    rows.forEach(([name, a, b, rate, edge], i) => {
      const yy = y + 36 + i * 46;
      o.push(t(x0 - 14, yy + 6, name, { size: 16, weight: 700, anchor: 'end' }));
      o.push(arrow(x0 + a * sc + 8, yy, x0 + b * sc - 10, yy, { color: edge, w: 4, marker: edge === C.blue ? 'ah' : 'ahR' }));
      o.push(dot(x0 + a * sc, yy, '#ffffff', 8), dot(x0 + b * sc, yy, edge, 8));
      o.push(t(x0 + a * sc - 14, yy - 14, String(a), { size: 14, anchor: 'end', fill: C.muted }));
      o.push(t(x0 + b * sc + 14, yy - 14, String(b), { size: 15, weight: 700, anchor: 'start' }));
      o.push(t(x0 + 100 * sc + 22, yy + 5, `${rate} points a year`, { size: 14, weight: 700, fill: edge === C.blue ? C.blue : C.rust }));
    });
  };
  o.push(t(450, 100, 'Open dot: 10 years ago. Filled dot: now.', { size: 14, anchor: 'middle', fill: C.muted }));
  panelAt(135, 'Primary school completion (Goal 4, quality education)', [['Sundrel', 78, 92, '1.4', C.blue], ['Varkos', 81, 85, '0.4', C.rust]]);
  panelAt(330, 'Population with safely managed drinking water (Goal 6)', [['Sundrel', 40, 64, '2.4', C.blue], ['Varkos', 62, 70, '0.8', C.rust]]);
  return finish('Progress towards the Sustainable Development Goals', o, 520, [
    'Compare change per year and allow for starting points, not just levels.',
    'Sundrel started lower, has overtaken Varkos on schooling, but remains behind on water.',
    'Indicators say nothing about the quality of schooling.',
  ]);
}

export const figures = [
  { name: '01-match-strategy-to-barrier', after: '## Step one: match the strategy to the barrier', svg: match(),
    alt: 'Eight rows linking a barrier to the strategies that target it: primary dependence to diversification and export promotion; low human capital to merit goods and development aid; lack of infrastructure to public investment, World Bank lending and FDI; indebtedness to debt relief and IMF support; weak banking and property rights to microfinance and land titling; lack of market access to integration and trade agreements; corruption to institutional change; gender inequality to women’s empowerment.',
    caption: 'Choose the strategy by asking which barrier it removes.' },
  { name: '02-fdi-net-gain', after: '## Inward FDI: measuring the net gain', svg: fdi(),
    alt: 'Waterfall chart of a foreign electronics plant in Sundrel, in million sunds a year. Wages 9, local inputs 12 and retained profit 8 add to 29. The tax holiday costs 5. The net gain is about 24.',
    caption: 'Net gain from FDI: money retained in Sundrel, less the tax holiday, is about 24 million sunds a year.' },
  { name: '03-microfinance-loan', after: '## Institutional change: microfinance in numbers', svg: micro(),
    alt: 'Waterfall chart of a market trader’s loan in Sundrel. Extra income over the year is 720 sunds. Interest of 90 and repaying the 500 loan leave 130 sunds.',
    caption: 'The 500-sund microloan pays for itself within a year and leaves 130 sunds.' },
  { name: '04-sdg-progress-rates', after: '## Judging progress towards the Sustainable Development Goals', svg: sdg(),
    alt: 'Two dumbbell charts comparing Sundrel and Varkos. Primary school completion: Sundrel 78% to 92%, 1.4 points a year; Varkos 81% to 85%, 0.4 points a year. Safely managed drinking water: Sundrel 40% to 64%, 2.4 points a year; Varkos 62% to 70%, 0.8 points a year.',
    caption: 'Sundrel is improving faster than Varkos on both indicators, from lower starting points.' },
];
