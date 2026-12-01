// Figures for Cambridge O Level Physics 5054, Sound (3.4). Longitudinal wave, qualitative.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-sound';
const W = 900;

function longitudinal() {
  const o = [];
  const X0 = 80, lam = 240, step = 12, A = 21;
  // particles
  for (let r = 0; r < 5; r++) {
    for (let b = 0; b <= 740; b += step) {
      const x = X0 + b + A * Math.sin((2 * Math.PI * b) / lam);
      o.push(`<circle cx="${x.toFixed(1)}" cy="${190 + r * 24}" r="4.2" fill="${C.blue}"/>`);
    }
  }
  // labels
  [200, 440, 680].forEach((x) => o.push(t(x, 172, 'compression', { size: 15, weight: 700, anchor: 'middle', fill: C.rust })));
  [320, 560].forEach((x) => o.push(t(x, 172, 'rarefaction', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark })));
  // wavelength between consecutive compressions
  o.push(arrow(200, 132, 440, 132, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(arrow(440, 132, 200, 132, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(dash(200, 132, 200, 160, C.muted, 1.5), dash(440, 132, 440, 160, C.muted, 1.5));
  o.push(t(320, 120, 'wavelength: compression to compression', { size: 16, weight: 700, anchor: 'middle' }));
  // direction and vibration
  o.push(arrow(230, 340, 410, 340, { color: C.ink, marker: 'ah', w: 4 }));
  o.push(t(320, 366, 'wave and energy travel', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(arrow(500, 340, 620, 340, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(620, 340, 500, 340, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(560, 366, 'particles vibrate parallel', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  // pressure graph aligned with the particles
  const yb = 470, P = 40;
  o.push(line(X0 - 20, yb, 840, yb, C.ink, 2));
  o.push(t(X0 - 20, yb - 56, 'pressure', { size: 15, weight: 700 }));
  const pts = [];
  for (let b = 0; b <= 740; b += 4) pts.push([X0 + b, yb + P * Math.cos((2 * Math.PI * b) / lam)]);
  // high pressure (compression) at b = lam/2 -> -cos; drawn upward so use minus
  const pts2 = pts.map(([x, y]) => [x, yb - (yb - y) * -1 * -1]);
  const p3 = [];
  for (let b = 0; b <= 740; b += 4) p3.push([X0 + b, yb - P * -Math.cos((2 * Math.PI * b) / lam)]);
  o.push(`<polyline points="${p3.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.rust}" stroke-width="4"/>`);
  [200, 440, 680].forEach((x) => o.push(dash(x, 275, x, yb - P - 2, C.rust, 1.5)));
  o.push(t(840, yb + 24, 'distance', { size: 15, fill: C.muted, anchor: 'end' }));
  const n = note(60, 530, 780, [
    'Sound is a longitudinal wave: compressions are high pressure, rarefactions low pressure.',
    'Energy travels along the wave; the particles stay about fixed positions.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 530 + n.height + 36, 'A sound wave in air', o.join('\n'));
}

export const figures = [
  { name: '01-longitudinal-wave', after: '## Production and the longitudinal wave', svg: longitudinal(),
    alt: 'Rows of particles showing a longitudinal sound wave, with bunched regions labelled compression and spread-out regions labelled rarefaction. The wavelength is marked from one compression to the next. A pressure curve below peaks at each compression. The particles vibrate parallel to the direction in which the wave and its energy travel.',
    caption: 'Sound is a longitudinal wave: compressions (high pressure) and rarefactions (low pressure).' },
];
