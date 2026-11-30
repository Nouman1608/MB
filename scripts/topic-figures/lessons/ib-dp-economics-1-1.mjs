// Figures for IB DP Economics 1.1 What is economics?
// Numbers are the lesson's own: Marnova PPC table (A to F), points (60, 100) and (40, 180),
// and the circular flow totals S = 45, T = 120, M = 85, I = 60, G = 110, X = 95.
import { C, panel, t, arrow, rect, dot, dash, card, smooth, finish } from './_ibdp-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'ib-dp-economics-1-1';

// ---------- 1. PPC built from the data ----------
function ppc() {
  const o = [];
  const x0 = 110, y0 = 440, sx = 5.6, sy = 1.5;
  const X = (v) => x0 + v * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 640, 330, 'Solar panels (thousands)', 'Rice (thousand tonnes)'));
  for (const v of [20, 40, 60, 80, 100]) o.push(t(X(v), y0 + 22, String(v), { size: 15, anchor: 'middle', fill: C.muted }));
  for (const v of [100, 200]) o.push(t(x0 - 16, Y(v) + 5, String(v), { size: 15, anchor: 'end', fill: C.muted }));
  const pts = [[0, 200], [20, 190], [40, 165], [60, 125], [80, 70], [100, 0]];
  o.push(smooth(pts.map(([a, b]) => [X(a), Y(b)]), C.tealDark, 5));
  const lab = ['A', 'B', 'C', 'D', 'E', 'F'];
  pts.forEach(([a, b], i) => {
    o.push(dot(X(a), Y(b), C.mustard));
    o.push(t(i === 2 ? X(a) - 16 : X(a) + 14, i === 2 ? Y(b) + 28 : Y(b) - 12, `${lab[i]} (${a}, ${b})`, { size: 16, weight: 700, anchor: i === 2 ? 'end' : 'start' }));
  });
  o.push(dot(X(60), Y(100), '#ffffff'));
  o.push(t(X(60) - 16, Y(100) + 24, 'Inside: (60, 100)', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(dash(X(60), Y(100), X(60), Y(125), C.rust));
  o.push(dot(X(40), Y(180), '#ffffff'));
  o.push(t(X(40) + 14, Y(180) - 12, 'Outside: (40, 180)', { size: 16, weight: 700, fill: C.blue }));
  return finish('Marnova: the PPC built from data', o, 500, [
    'On the curve: all resources fully and efficiently used.',
    'Inside (60, 100): D shows 125 is possible, so 125 - 100 = 25 thousand tonnes wasted.',
    'Outside (40, 180): C shows only 165 is possible, so it is unattainable.',
    'C to E gains 40 thousand panels and gives up 165 - 70 = 95 thousand tonnes of rice.',
  ]);
}

// ---------- 2. Shifts, movements and pivots ----------
function mini(x, y, title, sub, build) {
  const o = [rect(x, y, 400, 250, '#ffffff', C.panelEdge, 2.5, 14)];
  o.push(t(x + 200, y + 28, title, { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(x + 200, y + 50, sub, { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(build(x + 60, y + 214));
  return o.join('');
}
function shifts() {
  const o = [];
  const base = (bx, by) => `<line x1="${bx}" y1="${by}" x2="${bx + 290}" y2="${by}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/><line x1="${bx}" y1="${by}" x2="${bx}" y2="${by - 135}" stroke="${C.ink}" stroke-width="2.5" marker-end="url(#ah)"/>` +
    t(bx + 290, by + 18, 'Solar panels', { size: 12, anchor: 'end', fill: C.muted }) + t(bx + 6, by - 140, 'Rice', { size: 12, fill: C.muted });
  const cv = (bx, by, a, b, col, w = 4, d = '') => `<path d="M${bx},${by - a} Q${bx + b * 0.7},${by - a * 0.85} ${bx + b},${by}" fill="none" stroke="${col}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
  o.push(mini(40, 90, 'Outward shift', 'More or better resources or technology in both industries', (bx, by) =>
    base(bx, by) + cv(bx, by, 80, 150, C.muted, 3.5, '7 5') + cv(bx, by, 110, 215, C.tealDark) + arrow(bx + 100, by - 55, bx + 140, by - 90, { color: C.tealDark, marker: 'ahT', w: 3 }) +
    t(bx + 160, by - 100, 'PPC2', { size: 15, weight: 700, fill: C.tealDark }) + t(bx + 25, by - 35, 'PPC1', { size: 15, weight: 700, fill: C.muted })));
  o.push(mini(460, 90, 'Pivot outwards', 'Better technology in one industry only', (bx, by) =>
    base(bx, by) + cv(bx, by, 80, 150, C.muted, 3.5, '7 5') + cv(bx, by, 80, 225, C.blue) + arrow(bx + 150, by - 8, bx + 200, by - 8, { color: C.blue, w: 3 }) +
    t(bx + 40, by - 30, 'PPC1', { size: 15, weight: 700, fill: C.muted }) + t(bx + 200, by - 26, 'PPC2', { size: 15, weight: 700, fill: C.blue })));
  o.push(mini(40, 360, 'Inward shift', 'Loss of resources, such as a cyclone destroying farmland', (bx, by) =>
    base(bx, by) + cv(bx, by, 110, 215, C.muted, 3.5, '7 5') + cv(bx, by, 75, 150, C.rust) + arrow(bx + 120, by - 74, bx + 90, by - 52, { color: C.rust, marker: 'ahR', w: 3 }) +
    t(bx + 55, by - 22, 'PPC2', { size: 15, weight: 700, fill: C.rust }) + t(bx + 160, by - 96, 'PPC1', { size: 15, weight: 700, fill: C.muted })));
  o.push(mini(460, 360, 'Movement towards the curve', 'Unemployed workers find jobs: actual growth', (bx, by) =>
    base(bx, by) + cv(bx, by, 100, 200, C.tealDark) + dot(bx + 60, by - 40, '#ffffff') + dot(bx + 112, by - 75, C.mustard) +
    arrow(bx + 70, by - 47, bx + 104, by - 70, { color: C.tealDark, marker: 'ahT', w: 3 }) + t(bx + 40, by - 52, 'inside', { size: 13, anchor: 'end', fill: C.muted })));
  return finish('Shifts, movements and pivots of the PPC', o, 640, [
    'Only a shift or pivot changes what the economy can produce.',
    'Actual growth is a movement from inside towards the curve, not a shift.',
    'Lesson example: cheaper photovoltaic cells raise only maximum panel output (pivot).',
  ]);
}

// ---------- 3. Circular flow with leakages and injections ----------
function flow() {
  const o = [];
  const box = (x, y, w, h, label, fill) => panel(x, y, w, h, fill, C.panelEdge) + t(x + w / 2, y + h / 2 + 7, label, { size: 21, weight: 700, anchor: 'middle' });
  o.push(box(90, 110, 230, 80, 'Households', C.tealLight), box(580, 110, 230, 80, 'Firms', C.cream));
  o.push(arrow(330, 135, 570, 135, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(450, 124, 'Spending on output (money)', { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(arrow(570, 175, 330, 175, { color: C.olive, marker: 'ahO' }));
  o.push(t(450, 214, 'Factor incomes: rent, wages, interest, profit', { size: 15, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(card(90, 300, 230, 110, { fill: '#f3d9c8', edge: C.rust, title: 'Leakages', body: ['Saving (S)', 'Taxes (T)', 'Imports (M)'], size: 16 }));
  o.push(arrow(205, 194, 205, 292, { color: C.rust, marker: 'ahR' }));
  o.push(card(580, 300, 230, 110, { fill: C.tealLight, edge: C.tealDark, title: 'Injections', body: ['Investment (I)', 'Government spending (G)', 'Exports (X)'], size: 16 }));
  o.push(arrow(695, 292, 695, 194, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(330, 355, 570, 355, { color: C.muted, w: 3, dash: '8 6' }));
  o.push(t(450, 335, 'Financial sector, government,', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(450, 385, 'foreign sector', { size: 14, fill: C.muted, anchor: 'middle' }));
  return finish('The circular flow with leakages and injections', o, 440, [
    'Marnova (billions of marns): S = 45, T = 120, M = 85; I = 60, G = 110, X = 95.',
    'Leakages 250, injections 265: injections exceed leakages by 15, so income tends to grow.',
    'Government spending cut to 85: injections 240, 10 below leakages, so income tends to shrink.',
    'Only the totals must match: S need not equal I, nor T equal G.',
  ]);
}

export const figures = [
  { name: '01-ppc-from-data', after: '### Building the curve from data', svg: ppc(),
    alt: 'Production possibilities curve for Marnova with solar panels in thousands on the horizontal axis and rice in thousand tonnes on the vertical axis. Points A (0, 200), B (20, 190), C (40, 165), D (60, 125), E (80, 70) and F (100, 0) lie on a curve bowed outwards. The point (60, 100) is inside the curve and (40, 180) is outside it.',
    caption: 'Marnova: a PPC bowed outwards, with an attainable point inside the curve and an unattainable point outside it.' },
  { name: '02-ppc-shifts', after: '### Shifts, movements and pivots', svg: shifts(),
    alt: 'Four small PPC diagrams. An outward shift of the whole curve from more or better resources or technology. A pivot outwards along one axis from better technology in one industry. An inward shift from a loss of resources. A movement from a point inside the curve towards the curve as unemployed workers find jobs.',
    caption: 'Shifts and pivots change what an economy can produce; actual growth is a movement towards the curve.' },
  { name: '03-circular-flow-leakages-injections', after: '## The circular flow in depth', svg: flow(),
    alt: 'Circular flow diagram. Households and firms exchange spending on output and factor incomes. Leakages of saving, taxes and imports leave the flow. Injections of investment, government spending and exports enter it. In the Marnova example leakages are 250 and injections 265, so income tends to grow.',
    caption: 'Leakages leave the circular flow and injections enter it; the totals decide whether income grows or shrinks.' },
];
