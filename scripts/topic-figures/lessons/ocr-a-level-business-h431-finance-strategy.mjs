// Figure for OCR A Level Business H431: finance strategy (Stanton Leisure funding comparison).
import { C, svg, t, rect, lines, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-finance-strategy';

// Independent recomputation of both strategies.
function strat(newLoan, newShares) {
  const intr = 48000 + 0.07 * newLoan;
  const pat = (660000 - intr) * 0.8;
  const shares = 400000 + newShares;
  const ncl = 800000 + newLoan, eqy = 2000000 + newShares * 5;
  return { eps: pat / shares * 100, gear: ncl / (ncl + eqy) * 100, cover: 660000 / intr };
}
const A = strat(900000, 0), B = strat(500000, 80000);
eq(Math.round(A.eps * 10) / 10, 109.8, 'epsA'); eq(Math.round(B.eps * 10) / 10, 96.2, 'epsB');
eq(Math.round(A.gear * 10) / 10, 45.9, 'gearA'); eq(Math.round(B.gear * 10) / 10, 35.1, 'gearB');
eq(Math.round(A.cover * 10) / 10, 5.9, 'coverA'); eq(Math.round(B.cover * 10) / 10, 8.0, 'coverB');

function fig() {
  const o = [];
  // key
  o.push(rect(60, 96, 26, 26, '#f3d9c8', C.rust, 3, 5), t(96, 116, 'Strategy A: borrow £900,000 at 7%', { size: 16, weight: 700 }));
  o.push(rect(60, 132, 26, 26, C.teal, C.tealDark, 3, 5), t(96, 152, 'Strategy B: borrow £500,000 at 7% and issue 80,000 shares at £5', { size: 16, weight: 700 }));
  const panels = [
    { x: 20, w: 330, title: 'Gearing (%)', a: A.gear, b: B.gear, max: 60, fa: '45.9%', fb: '35.1%', line: 40 },
    { x: 365, w: 255, title: 'Earnings per share (p)', a: A.eps, b: B.eps, max: 120, fa: '109.8p', fb: '96.2p' },
    { x: 635, w: 245, title: 'Interest cover (times)', a: A.cover, b: B.cover, max: 10, fa: '5.9', fb: '8.0' },
  ];
  const top = 185, base = 455, H = 235;
  panels.forEach((p) => {
    o.push(rect(p.x, top, p.w, 310, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(p.x + p.w / 2, top + 32, p.title, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
    const bw = 70, xa = p.x + 30, xb = p.x + 30 + bw + 40;
    const ha = p.a / p.max * H, hb = p.b / p.max * H;
    o.push(`<line x1="${p.x + 15}" y1="${base}" x2="${p.x + p.w - 15}" y2="${base}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(rect(xa, base - ha, bw, ha, '#f3d9c8', C.rust, 3, 5), rect(xb, base - hb, bw, hb, C.teal, C.tealDark, 3, 5));
    o.push(t(xa + bw / 2, base - 18, p.fa, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(xb + bw / 2, base - 18, p.fb, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(xa + bw / 2, base + 26, 'A', { size: 18, weight: 700, anchor: 'middle' }), t(xb + bw / 2, base + 26, 'B', { size: 18, weight: 700, anchor: 'middle' }));
    if (p.line) {
      const ly = base - p.line / p.max * H;
      o.push(`<line x1="${p.x + 15}" y1="${ly}" x2="${p.x + p.w - 15}" y2="${ly}" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="7 6"/>`);
      o.push(t(xb + bw + 8, ly - 8, 'Covenant', { size: 14, weight: 700 }), t(xb + bw + 8, ly + 18, 'limit 40%', { size: 14, weight: 700 }));
    }
  });
  o.push(t(450, 530, 'If a covenant limits gearing to 40%, A (45.9%) breaks it and B (35.1%) meets it. A has the higher EPS.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 560, 'Funding three new gyms: strategy A against B', o.join(''));
}

export const figures = [
  { name: '01-funding-ab', after: '## Worked example 1: comparing two funding strategies', svg: fig(),
    alt: 'Three bar charts comparing Stanton Leisure funding strategies. Strategy A borrows 900,000 pounds at 7 percent; strategy B borrows 500,000 pounds and issues 80,000 shares at 5 pounds. Gearing: A 45.9 percent, B 35.1 percent, with a dashed covenant limit at 40 percent. Earnings per share: A 109.8 pence, B 96.2 pence. Interest cover: A 5.9 times, B 8.0 times.',
    caption: 'Stanton Leisure: A earns more per share, but if a covenant limits gearing to 40% only B meets it.' },
];
