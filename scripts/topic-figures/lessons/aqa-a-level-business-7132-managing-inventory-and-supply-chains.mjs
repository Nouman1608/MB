// Figures for AQA A-level Business 7132, 3.4.5 Managing inventory and supply chains (usage 100 kg a day, lead time 4 days, buffer 200 kg, re-order quantity 800 kg).
import { C, svg, t, line, dot, dash, axes, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-managing-inventory-and-supply-chains';

function chart() {
  const o = [];
  const x0 = 120, y0 = 450, pw = 680, ph = 330;
  const X = (d) => x0 + (d / 16) * pw;
  const Y = (v) => y0 - (v / 1100) * ph;
  o.push(axes(x0, y0, pw + 40, ph + 20, '', 'Inventory (kg)'));
  [0, 4, 8, 12, 16].forEach((d) => o.push(t(X(d), y0 + 24, String(d), { size: 14, anchor: 'middle', fill: C.muted })));
  [0, 200, 600, 1000].forEach((v) => o.push(t(x0 - 12, Y(v) + 5, v.toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted })));
  [1000, 600, 200].forEach((v) => o.push(dash(x0, Y(v), X(16), Y(v), C.muted, 1.8)));
  const pts = [[0, 1000], [8, 200], [8, 1000], [16, 200]];
  o.push(`<polyline points="${pts.map(([d, v]) => `${X(d)},${Y(v)}`).join(' ')}" fill="none" stroke="${C.tealDark}" stroke-width="4.5" stroke-linejoin="round"/>`);
  o.push(t(X(16) + 34, y0 + 24, 'Days', { size: 18, weight: 700 }));
  o.push(dot(X(4), Y(600), C.mustard, 9));
  o.push(dot(X(12), Y(600), C.mustard, 9));
  o.push(t(X(0) + 14, Y(1000) - 12, 'Maximum 1,000 kg', { size: 15, weight: 700 }));
  o.push(t(X(0) + 14, Y(600) + 28, 'Re-order level 600 kg', { size: 15, weight: 700 }));
  o.push(t(X(0) + 14, Y(200) + 28, 'Buffer 200 kg', { size: 15, weight: 700 }));
  o.push(t(X(4), y0 + 46, 'order placed', { size: 14, anchor: 'middle', fill: C.olive, weight: 700 }));
  o.push(t(X(12), y0 + 46, 'order placed', { size: 14, anchor: 'middle', fill: C.olive, weight: 700 }));
  o.push(t(X(8), y0 + 46, 'delivery', { size: 14, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(t(X(16), y0 + 46, 'delivery', { size: 14, anchor: 'middle', fill: C.tealDark, weight: 700 }));
  o.push(`<path d="M${X(4)} ${y0 + 58} V${y0 + 68} H${X(8)} V${y0 + 58}" fill="none" stroke="${C.blue}" stroke-width="3"/>`);
  o.push(t((X(4) + X(8)) / 2, y0 + 92, 'Lead time 4 days', { size: 15, weight: 700, anchor: 'middle', fill: C.blue }));
  return fin('Inventory control chart', o, y0 + 115, [
    'Usage 100 kg a day; lead time 4 days; buffer 200 kg; re-order quantity 800 kg.',
    'Re-order level = (100 × 4) + 200 = 600 kg. Maximum = 200 + 800 = 1,000 kg.',
    'Stock falls from 1,000 kg to 200 kg over 8 days, then jumps up on delivery.',
  ]);
}

export const figures = [
  { name: '01-inventory-control-chart', after: '### Inventory control charts', svg: chart(),
    alt: 'Inventory control chart. Stock falls steadily from 1,000 kg. An order is placed at the re-order level of 600 kg on day 4. After the 4-day lead time the delivery arrives on day 8 when stock has fallen to the buffer of 200 kg, and stock jumps back to 1,000 kg. The cycle repeats.',
    caption: 'Inventory control chart: maximum 1,000 kg, re-order level 600 kg, buffer 200 kg.' },
];
