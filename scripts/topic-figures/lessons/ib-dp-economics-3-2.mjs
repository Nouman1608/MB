// Figures for IB DP Economics 3.2 Variations in economic activity: aggregate demand and aggregate supply.
// Numbers are the lesson's own (Brenmar): AD, SRAS and new AD schedules, potential output 520,
// equilibria (110, 500) and (115, 530), gaps of 20 and 10, price level rise of about 4.5%.
import { C, t, arrow, rect, line, dot, dash, card, smooth, finish } from './_ibdp-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'ib-dp-economics-3-2';
const halo = (x, y, s, { size = 16, weight = 700, fill = C.ink, anchor = 'start' } = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" stroke="#f4f6f6" stroke-width="5" paint-order="stroke">${s}</text>`;

// ---------- 1. AD: movement along and shift ----------
function ad() {
  const o = [];
  o.push(axes(70, 380, 400, 260, 'Real output', 'Price level'));
  o.push(line(110, 140, 350, 320, C.blue, 4.5), line(190, 140, 430, 320, C.tealDark, 4.5));
  o.push(t(110, 130, 'AD1', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }), t(436, 332, 'AD2', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(arrow(325, 300, 398, 300, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(t(414, 306, 'Shift right', { size: 16, weight: 700, anchor: 'start', fill: C.tealDark }));
  o.push(dot(206, 220, C.mustard), dot(278, 274, C.mustard));
  o.push(arrow(206, 226, 273, 281, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(150, 410 + 0, '', {}));
  o.push(t(262, 318, 'Movement along', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  const cs = [
    ['Wealth effect', 'Higher prices cut the real value of savings, so consumption falls.'],
    ['Interest rate effect', 'Higher prices raise interest rates, so investment falls.'],
    ['International trade effect', 'Domestic goods get dearer than foreign goods: exports fall, imports rise.'],
  ];
  cs.forEach(([h, b], i) => o.push(card(520, 110 + i * 112, 330, 100, { fill: [C.tealLight, C.cream, '#dfe9f6'][i], edge: [C.tealDark, C.olive, C.blue][i], title: h, body: b, chars: 38, size: 15, tsize: 18 })));
  return finish('Aggregate demand: why it slopes down, and what shifts it', o, 480, [
    'AD = C + I + G + (X - M).',
    'A change in the price level is a movement along AD (downward slope: three effects).',
    'Any other change in spending at a given price level is a shift of the whole curve.',
  ]);
}

// ---------- 2. Two views of long-run AS ----------
function lras() {
  const o = [];
  o.push(t(240, 112, 'Monetarist / new classical', { size: 19, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(660, 112, 'Keynesian', { size: 19, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(axes(70, 400, 340, 250, 'Real output', 'Price level'));
  o.push(line(250, 400, 250, 160, C.ink, 5));
  o.push(t(250, 148, 'LRAS', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(line(110, 170, 340, 370, C.blue, 4), line(160, 170, 390, 370, C.tealDark, 4));
  o.push(t(110, 160, 'AD1', { size: 15, weight: 700, fill: C.blue, anchor: 'middle' }), t(396, 376, 'AD2', { size: 15, weight: 700, fill: C.tealDark }));
  const e1 = [250, 170 + (140 / 230) * 200], e2 = [250, 170 + (90 / 230) * 200 - 0];
  o.push(dash(70, e1[1], 250, e1[1], C.muted), dash(70, e2[1], 250, e2[1], C.muted));
  o.push(dot(e1[0], e1[1], C.mustard, 8), dot(e2[0], e2[1], C.mustard, 8));
  o.push(t(62, e1[1] + 5, 'P1', { size: 15, weight: 700, anchor: 'end' }), t(62, e2[1] + 5, 'P2', { size: 15, weight: 700, anchor: 'end' }));
  o.push(t(250, 418, 'Yp', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(arrow(250, e1[1] - 8, 250, e2[1] + 10, { color: C.rust, marker: 'ahR', w: 2.5 }));
  // Keynesian
  o.push(axes(490, 400, 340, 250, 'Real output', 'Price level'));
  o.push(smooth([[520, 320], [600, 318], [655, 292], [700, 220], [722, 162], [722, 140]], C.olive, 5));
  o.push(dash(722, 140, 722, 400, C.muted));
  o.push(t(722, 418, 'Yf', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(565, 306, '1', { size: 17, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(672, 262, '2', { size: 17, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t(738, 200, '3', { size: 17, weight: 700, fill: C.olive }));
  return finish('Two views of long-run aggregate supply', o, 455, [
    'Monetarist/new classical: output returns to potential (Yp); AD changes only the price level.',
    'Keynesian: wages and prices are sticky downwards, so output can stay below full employment.',
    'Keynesian sections: 1 horizontal (spare capacity), 2 upward (bottlenecks), 3 vertical (full capacity).',
  ]);
}

// ---------- 3. Brenmar equilibrium ----------
function brenmar() {
  const o = [];
  const X = (v) => 110 + (v - 430) * 3.6, Y = (p) => 440 - (p - 98) * 13;
  o.push(axes(110, 440, 650, 330, 'Real output (billions of brens)', 'Price level'));
  const sch = (pts, col, w = 4.5) => `<polyline points="${pts.map(([v, p]) => `${X(v)},${Y(p)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  o.push(line(X(520), 440, X(520), 150, C.ink, 4.5));
  o.push(t(X(520) + 10, 138, 'LRAS (potential output 520)', { size: 16, weight: 700, anchor: 'start' }));
  o.push(sch([[540, 100], [460, 120]], C.blue), sch([[440, 100], [560, 120]], C.rust), sch([[590, 100], [510, 120]], C.tealDark));
  o.push(t(X(460) - 8, Y(120) + 5, 'AD1', { size: 17, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(X(560) + 8, Y(120) + 5, 'SRAS', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(510) - 10, Y(120) + 5, 'AD2', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
  [[500, 110, 'E1'], [530, 115, 'E2']].forEach(([v, p, lab]) => {
    o.push(dash(110, Y(p), X(v), Y(p), C.ink), dash(X(v), Y(p), X(v), 440, C.ink));
    o.push(dot(X(v), Y(p), C.mustard));
    o.push(t(110 - 12, Y(p) + 5, String(p), { size: 15, anchor: 'end', weight: 700 }));
  });
  o.push(t(X(500) - 8, 462, '500', { size: 15, anchor: 'end', weight: 700 }), t(X(530) + 4, 462, '530', { size: 15, anchor: 'start', weight: 700 }));
  o.push(t(X(520), 462, '520', { size: 15, anchor: 'middle', weight: 700 }));
  o.push(halo(X(500) - 26, Y(110) - 12, 'E1', { size: 17, anchor: 'end' }), halo(X(530) + 16, Y(115) - 12, 'E2', { size: 17 }));
  o.push(`<line x1="${X(500)}" y1="${Y(104)}" x2="${X(520)}" y2="${Y(104)}" stroke="${C.rust}" stroke-width="3.5"/>`);
  o.push(halo(X(510), Y(104) + 22, 'Gap 20', { size: 15, fill: C.rust, anchor: 'middle' }));
  o.push(`<line x1="${X(520)}" y1="${Y(104)}" x2="${X(530)}" y2="${Y(104)}" stroke="${C.tealDark}" stroke-width="3.5" opacity="0"/>`);
  return finish('Brenmar: solving an AD-AS equilibrium from data', o, 530, [
    'Initial equilibrium E1: price level 110, output 500, below potential 520: recessionary gap of 20.',
    'Spending rises by 50 at every price level (AD2): E2 at price level 115, output 530.',
    'Output is now 10 above potential: an inflationary gap, and prices are up about 4.5%.',
  ]);
}

// ---------- 4. Recessionary gap: two explanations ----------
function gap() {
  const o = [];
  o.push(t(250, 112, 'Monetarist / new classical: self-corrects', { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(650, 112, 'Keynesian: can persist', { size: 18, weight: 700, anchor: 'middle', fill: C.olive }));
  const L = ['Unemployment above its natural rate', 'Workers accept lower money wages; resource prices fall', 'Firms’ costs fall: SRAS shifts right', 'Price level falls and output rises back to potential'];
  const R = ['Money wages rarely fall: contracts, minimum wage laws, worker resistance', 'Equilibrium can stay on the horizontal section, below full employment', 'Without a rise in AD the gap persists', 'The case for government action'];
  [[L, 50, '#dfe9f6', C.blue, 'ahT'], [R, 455, C.cream, C.olive, 'ahO']].forEach(([arr, x, fill, edge, mk]) => {
    arr.forEach((s, i) => {
      const y = 130 + i * 112;
      o.push(card(x, y, 395, 80, { fill, edge, title: '', body: s, chars: 42, size: 17, lh: 24 }));
      if (i < 3) o.push(arrow(x + 197, y + 82, x + 197, y + 108, { color: edge, marker: mk, w: 3 }));
    });
  });
  return finish('A recessionary gap: two explanations', o, 590, [
    'Both start from unemployment above the natural rate and output below potential.',
    'They differ on whether money wages and prices fall: that decides whether AD policy is needed.',
  ]);
}

export const figures = [
  { name: '01-ad-slope-and-shift', after: '## Aggregate demand', svg: ad(),
    alt: 'Graph with price level on the vertical axis and real output on the horizontal axis. A downward-sloping AD1 curve with a movement along it caused by a change in the price level, and a parallel AD2 curve to the right showing a shift. Beside it, three reasons for the downward slope: the wealth effect, the interest rate effect and the international trade effect.',
    caption: 'A price level change moves along AD; any other change in spending shifts it.' },
  { name: '02-two-views-of-lras', after: '## Two views of long-run aggregate supply', svg: lras(),
    alt: 'Two graphs. In the monetarist and new classical view, LRAS is vertical at potential output Yp, so a rise in AD from AD1 to AD2 only raises the price level from P1 to P2. In the Keynesian view, the AS curve is horizontal, then upward sloping, then vertical at full employment output Yf.',
    caption: 'The vertical LRAS of the monetarist/new classical view and the three-section Keynesian AS curve.' },
  { name: '03-brenmar-equilibrium', after: '## Solving an AD-AS equilibrium from data', svg: brenmar(),
    alt: 'AD-AS graph for Brenmar with LRAS vertical at potential output 520. AD1 and SRAS meet at price level 110 and output 500, a recessionary gap of 20. After spending rises by 50 at every price level, AD2 and SRAS meet at price level 115 and output 530, an inflationary gap of 10.',
    caption: 'Brenmar: a rise in AD turns a recessionary gap of 20 into an inflationary gap of 10.' },
  { name: '04-recessionary-gap-two-views', after: '## Recessionary gap: two explanations', svg: gap(),
    alt: 'Two columns of linked boxes. Monetarist and new classical: unemployment above its natural rate, workers accept lower wages, costs fall and SRAS shifts right, the price level falls and output returns to potential. Keynesian: wages rarely fall, the economy can stay below full employment, the gap persists without a rise in AD, which is the case for government action.',
    caption: 'The monetarist/new classical economy self-corrects; the Keynesian economy can stay in a recessionary gap.' },
];
