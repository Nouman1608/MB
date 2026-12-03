// Figures for AQA AS Economics 7135, 3.2.3 Economic performance.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
const tx = (x, y, s, col = C.ink, size = 16, anchor = 'start', weight = 700) => t(x, y, s, { size, weight, fill: col, anchor });
const finish = (title, y, o, ls, sub) => {
  const n = note(50, y, 800, ls);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 40), title, o.join('\n'), sub);
};
export const slug = 'aqa-as-level-economics-7135-economic-performance';
const TEAL = { fill: C.tealDark };

// ---------- 1. Output gaps ----------
function gaps() {
  const o = [];
  const Yv = (v) => 440 - (v - 1900) * 1.7;
  o.push(`<line x1="60" y1="440" x2="840" y2="440" stroke="${C.ink}" stroke-width="3"/>`);
  const bar = (x, v, fill, edge, d) => o.push(`<rect x="${x}" y="${Yv(v)}" width="110" height="${440 - Yv(v)}" fill="${fill}" stroke="${edge}" stroke-width="3"${d ? ' stroke-dasharray="8 6"' : ''}/>`);
  const grp = (x, pot, act, label, calc, col) => {
    bar(x, pot, '#ffffff', C.ink, true); bar(x + 150, act, col, C.ink, false);
    o.push(tx(x + 55, Yv(pot) - 10, 'Potential ' + pot.toLocaleString('en-GB'), C.ink, 16, 'middle'));
    o.push(tx(x + 205, Yv(act) - 10, 'Actual ' + act.toLocaleString('en-GB'), C.ink, 16, 'middle'));
    o.push(tx(x + 130, 470, label, C.ink, 18, 'middle'));
    o.push(tx(x + 130, 496, calc, C.muted, 16, 'middle', 400));
  };
  grp(110, 2000, 1940, 'Negative output gap', '−60 ÷ 2,000 = −3%', C.rust);
  grp(510, 2000, 2050, 'Positive output gap', '+50 ÷ 2,000 = +2.5%', C.tealDark);
  o.push(tx(450, 135, 'Vertical axis starts at 1,900 so the gaps can be seen', C.muted, 15, 'middle', 400));
  return finish('Output gaps: actual against potential real GDP', 530, o, [
    'Output gap (%) = (actual real GDP − potential real GDP) ÷ potential × 100.',
    'A negative gap means output is below potential, not that output is falling.',
    ['A positive gap means real GDP is above the economy’s productive potential.', TEAL],
  ], 'Invented figures from the lesson');
}

// ---------- 2. Types of unemployment ----------
function types() {
  const o = [];
  const cards = [
    ['Seasonal', C.tealLight, C.teal, [['Cause', 'Jobs that exist only at certain times of year'], ['Side', ['Regular seasonal pattern in', 'demand for labour']], ['Remedy', 'Diversifying local industries']]],
    ['Frictional', C.cream, C.mustard, [['Cause', 'Time spent moving between jobs'], ['Side', 'Supply side'], ['Remedy', 'Better job information']]],
    ['Structural', C.cream, C.mustard, [['Cause', ['Decline of an industry; skills', 'or location mismatch']], ['Side', 'Supply side'], ['Remedy', 'Retraining, help with moving']]],
    ['Cyclical', C.tealLight, C.teal, [['Cause', 'Too little AD in a downturn'], ['Side', 'Demand side'], ['Remedy', 'Raising AD']]],
  ];
  cards.forEach(([h, fill, edge, rows], i) => {
    const x = 40 + (i % 2) * 420, y = 100 + Math.floor(i / 2) * 215;
    o.push(rect(x, y, 400, 195, '#ffffff', edge, 2.5, 14));
    o.push(rect(x, y, 400, 46, fill, edge, 2.5, 14));
    o.push(tx(x + 200, y + 32, h, C.ink, 21, 'middle'));
    let yy = y + 80;
    rows.forEach(([k, v]) => {
      const ls = Array.isArray(v) ? v : [v];
      o.push(tx(x + 18, yy, k, C.muted, 14, 'start', 700));
      ls.forEach((l, j) => o.push(tx(x + 88, yy + j * 20, l, C.ink, 15, 'start', 400)));
      yy += 36 + (ls.length - 1) * 20;
    });
  });
  return finish('Types of unemployment and their remedies', 535, o, [
    'The right policy depends on the cause, so decide the type from the data first.',
    'Example: 1.6 million unemployed in a labour force of 34 million gives a rate of 4.7%.',
    ['Unemployment rate = number unemployed ÷ labour force × 100.', TEAL],
  ]);
}

// ---------- 3. Current account ----------
function current() {
  const o = [];
  const Yv = (v) => 170 - v * 3;
  o.push(`<line x1="50" y1="${Yv(0)}" x2="850" y2="${Yv(0)}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(tx(48, Yv(0) - 8, '0', C.muted, 14, 'start', 400));
  const items = [['Trade in goods', 0, -60, C.rust, '−60'], ['Trade in services', -60, -15, C.tealDark, '+45'], ['Primary income', -15, -25, C.rust, '−10'], ['Secondary income', -25, -40, C.rust, '−15'], ['Current account balance', 0, -40, C.mustard, '−40']];
  items.forEach(([name, a, b, fill, lab], i) => {
    const x = 70 + i * 156, top = Math.min(Yv(a), Yv(b)), h = Math.abs(Yv(a) - Yv(b));
    o.push(rect(x, top, 110, h, fill, C.ink, 2.5, 0));
    const below = b < a;
    o.push(tx(x + 55, below ? top + h + 24 : top - 10, lab + ' bn', C.ink, 18, 'middle'));
    if (i < 4) o.push(`<line x1="${x + 110}" y1="${Yv(b)}" x2="${x + 156}" y2="${Yv(b)}" stroke="${C.muted}" stroke-width="1.5" stroke-dasharray="5 5"/>`);
    const parts = name.split(' ');
    const l1 = i === 4 ? 'Current account' : parts.slice(0, 2).join(' '), l2 = i === 4 ? 'balance' : parts.slice(2).join(' ');
    o.push(tx(x + 55, 415, l1, C.ink, 15, 'middle')); if (l2) o.push(tx(x + 55, 435, l2, C.ink, 15, 'middle'));
  });
  return finish('The four parts of the current account', 460, o, [
    'Goods −60, services +45, primary −10, secondary −15 give −40 bn: a deficit.',
    'With GDP of 2,000 bn: −40 ÷ 2,000 = −2.0% of GDP.',
    ['Influences: productivity, inflation, the exchange rate and economic activity in other countries.', TEAL],
  ], 'Invented figures, billions');
}

// ---------- 4. Output gaps link the objectives ----------
function link() {
  const o = [];
  const col = (x, head, fill, edge, lines) => {
    o.push(rect(x, 100, 400, 230, '#ffffff', edge, 2.5, 14));
    o.push(rect(x, 100, 400, 50, fill, edge, 2.5, 14));
    o.push(tx(x + 200, 134, head, C.ink, 21, 'middle'));
    lines.forEach((l, i) => o.push(tx(x + 22, 190 + i * 34, l, C.ink, 17, 'start', 400)));
  };
  col(40, 'Negative output gap', C.cream, C.mustard, ['Spare capacity', 'Unemployment above its normal level', 'Inflationary pressure is weak']);
  col(460, 'Positive output gap', C.tealLight, C.teal, ['Resources are stretched', 'Unemployment is low', 'Wages and prices are pushed up', 'Strong demand draws in imports']);
  o.push(arrow(240, 345, 660, 345, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(tx(450, 378, 'Expanding AD closes the gap: unemployment falls, inflation and imports rise', C.rust, 17, 'middle'));
  return finish('Output gaps link unemployment and inflation', 405, o, [
    'Closing a negative gap cuts unemployment but raises inflation and imports (short run).',
    'Reconcile them by timing demand-side policy so the gap closes gradually.',
    ['Supply-side policies raise potential output; rising productivity lets objectives coexist.', TEAL],
  ]);
}

export const figures = [
  { name: '01-output-gaps', after: '## 3.2.3.1 Growth, the cycle and output gaps', svg: gaps(),
    alt: 'Two groups of bars comparing potential and actual real GDP, with the vertical axis starting at 1,900. First group: potential 2,000 and actual 1,940, a negative output gap of minus 3 percent. Second group: potential 2,000 and actual 2,050, a positive output gap of plus 2.5 percent.',
    caption: 'A negative gap of −3% and a positive gap of +2.5% around potential output of 2,000.' },
  { name: '02-types-of-unemployment', after: '## 3.2.3.2 Employment and unemployment', svg: types(),
    alt: 'Four cards for types of unemployment. Seasonal: jobs that exist only at certain times of year, remedy diversifying local industries. Frictional: time spent moving between jobs, supply side, remedy better job information. Structural: decline of an industry or a skills or location mismatch, supply side, remedy retraining and help with moving. Cyclical: too little aggregate demand in a downturn, demand side, remedy raising aggregate demand.',
    caption: 'Each type of unemployment has its own cause and remedy.' },
  { name: '03-current-account', after: '## 3.2.3.4 The current account', svg: current(),
    alt: 'A waterfall chart of the current account in billions. Trade in goods is minus 60, trade in services is plus 45, primary income is minus 10 and secondary income is minus 15. The balance is minus 40 billion, a deficit.',
    caption: 'The four parts of the current account add up to a deficit of 40 bn.' },
  { name: '04-output-gaps-and-conflicts', after: '## 3.2.3.5 Conflicts and output gaps', svg: link(),
    alt: 'Two columns comparing output gaps. A negative output gap means spare capacity, unemployment above its normal level and weak inflationary pressure. A positive output gap means stretched resources, low unemployment, wages and prices pushed up and strong demand drawing in imports. An arrow shows that expanding aggregate demand closes the gap, lowering unemployment but raising inflation and imports.',
    caption: 'Closing a negative gap with higher demand helps unemployment but raises inflation and imports.' },
];
