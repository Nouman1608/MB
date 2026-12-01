// Figures for Cambridge O Level Physics 5054, Uses of an oscilloscope (4.6). Screen reading with symbols, no worked numbers.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-uses-of-an-oscilloscope';
const W = 900;

function screen() {
  const o = [];
  const gx = 130, gy = 130, d = 48, nx = 8, ny = 6;
  o.push(rect(gx - 14, gy - 14, nx * d + 28, ny * d + 28, '#1e2a44', C.ink, 3, 14));
  o.push(rect(gx, gy, nx * d, ny * d, '#eaf3f1', '#9fb7b2', 2));
  for (let i = 0; i <= nx; i++) o.push(line(gx + i * d, gy, gx + i * d, gy + ny * d, '#9fb7b2', i === nx / 2 ? 2.5 : 1.2));
  for (let j = 0; j <= ny; j++) o.push(line(gx, gy + j * d, gx + nx * d, gy + j * d, '#9fb7b2', j === ny / 2 ? 2.5 : 1.2));
  const cy = gy + (ny * d) / 2;
  // a.c. trace: 4 divisions per cycle, peak 2 divisions
  const pts = [];
  for (let x = 0; x <= nx * d; x += 4) pts.push([gx + x, cy - 2 * d * Math.sin((2 * Math.PI * x) / (4 * d))]);
  o.push(`<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`);
  // period: one cycle = 4 divisions
  o.push(arrow(gx + 0, gy + ny * d + 40, gx + 4 * d, gy + ny * d + 40, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(arrow(gx + 4 * d, gy + ny * d + 40, gx + 0, gy + ny * d + 40, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(t(gx + 2 * d, gy + ny * d + 68, 'one cycle: divisions × timebase = T', { size: 16, weight: 700, anchor: 'middle' }));
  // peak p.d.
  o.push(arrow(gx + nx * d + 30, cy, gx + nx * d + 30, cy - 2 * d, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(gx + nx * d + 42, cy - d + 6, 'peak', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(gx + nx * d + 42, cy - d + 26, 'divisions', { size: 15, fill: C.muted }));
  o.push(t(gx - 22, cy + 5, '0 V', { size: 15, weight: 700, anchor: 'end' }));
  // controls panel
  o.push(panel(634, 130, 232, 336));
  const L = [
    ['The two controls', { weight: 700 }],
    ['', {}],
    ['Y-gain (V/div)', { weight: 700, fill: C.tealDark }],
    ['vertical scale:', {}],
    ['p.d. = divisions × Y-gain', {}],
    ['', {}],
    ['Timebase (s/div)', { weight: 700, fill: C.blue }],
    ['horizontal scale:', {}],
    ['time = divisions × timebase', {}],
    ['', {}],
    ['f = 1 ÷ T', { weight: 700 }],
  ];
  L.forEach(([s, op], i) => o.push(t(652, 168 + i * 26, s, { size: 16, ...op })));
  const n = note(60, 520, 780, [
    'Reading method: note the settings and units; count divisions (spaces, not lines);',
    'multiply by the setting; convert units.',
    'Peak p.d. = (peak-to-peak divisions ÷ 2) × Y-gain; the settings change the picture, never the signal.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 520 + n.height + 36, 'Reading an oscilloscope trace', o.join('\n'));
}

export const figures = [
  { name: '01-oscilloscope-screen', after: '## Measuring time, period and frequency', svg: screen(),
    alt: 'An oscilloscope screen with a grid of divisions and an alternating trace either side of the zero line. One cycle spans four divisions, giving the period as divisions times the timebase. The peak is measured in divisions from the centre line. A panel explains that p.d. equals divisions times the Y-gain, time equals divisions times the timebase, and frequency equals one over the period.',
    caption: 'p.d. = divisions × Y-gain; time = divisions × timebase; f = 1 ÷ T.' },
];
