// Figure for OCR A Level Biology A (H420) Exchange surfaces (3.1.1): reading a spirometer trace.
// The trace is a labelled schematic; the numbers are the lesson's worked example 2 (0.48 dm3, 15 breaths, 3.20 to 2.40 dm3 in 4.0 min).
import { C, svg, t, arrow, path } from '../style.mjs';
import { axes, dash, note } from '../shapes.mjs';
import { para, card } from './_ocr-bio-helpers.mjs';

export const slug = 'ocr-a-level-biology-h420-exchange-surfaces';
const W = 900;

function trace() {
  const o = [];
  const x0 = 80, y0 = 400;
  o.push(axes(x0, y0, 500, 290, 'Time', 'Volume of oxygen in chamber'));
  const step = 62, n = 7, tr = (i) => 200 + i * 9;
  let d = `M ${110} ${tr(0)}`;
  for (let i = 0; i < n; i++) {
    const xa = 110 + i * step, xp = xa + step / 2, xb = xa + step;
    d += ` C ${xa + 16} ${tr(i)} ${xa + 16} ${tr(i) - 42} ${xp} ${tr(i) - 42} C ${xb - 16} ${tr(i) - 42} ${xb - 16} ${tr(i + 1)} ${xb} ${tr(i + 1)}`;
  }
  o.push(path(d, { stroke: C.tealDark, w: 4 }));
  // tidal volume: peak to trough of breath 3
  const px = 110 + 2 * step + step / 2, ptop = tr(2) - 42;
  o.push(arrow(px, ptop + 1, px, tr(2) - 1, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(px, tr(2) - 1, px, ptop + 1, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(px, ptop - 14, 'tidal volume', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  // breathing rate
  o.push(t(300, 132, 'peaks per minute = breathing rate', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  // oxygen uptake: fall in trace
  o.push(dash(110, tr(0), 565, tr(0), C.olive, 2));
  o.push(dash(110 + n * step, tr(n), 565, tr(n), C.olive, 2));
  o.push(arrow(552, tr(0) + 2, 552, tr(n) - 2, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(300, 340, 'fall in the trace ÷ time = oxygen uptake', { size: 16, weight: 700, fill: C.olive, anchor: 'middle' }));
  // worked example panel
  card(o, 610, 110, 250, 335, C.cream, C.olive);
  o.push(t(628, 146, 'Worked example', { size: 21, weight: 700, fill: C.olive }));
  let y = 178;
  y = para(o, 628, y, '15 breaths in 1.0 min; mean peak-to-trough height 0.48 dm³.', 26, { size: 16 }, 21) + 4;
  o.push(t(628, y, 'ventilation rate', { size: 16, weight: 700 })); y += 22;
  o.push(t(628, y, '= 0.48 × 15', { size: 16 })); y += 22;
  o.push(t(628, y, '= 7.2 dm³ min⁻¹', { size: 16, weight: 700, fill: C.tealDark })); y += 36;
  y = para(o, 628, y, 'Troughs fall from 3.20 to 2.40 dm³ in 4.0 min.', 26, { size: 16 }, 21) + 4;
  o.push(t(628, y, 'oxygen uptake', { size: 16, weight: 700 })); y += 22;
  o.push(t(628, y, '= (3.20 − 2.40) ÷ 4.0', { size: 16 })); y += 22;
  o.push(t(628, y, '= 0.20 dm³ min⁻¹', { size: 16, weight: 700, fill: C.tealDark }));
  const nt = note(40, 480, 820, [
    'Soda lime absorbs the CO₂ breathed out, so the volume in the chamber falls as oxygen is used.',
    ['During exercise tidal volume and breathing rate rise, so ventilation rate and oxygen uptake rise.', { fill: C.tealDark }],
  ], { head: false });
  o.push(nt.svg);
  return svg(W, 480 + nt.height + 40, 'Reading a spirometer trace (schematic)', o.join('\n'));
}

export const figures = [
  { name: '01-spirometer-trace', after: '## Spirometry: lung volumes and oxygen uptake (e)', svg: trace(),
    alt: 'Schematic spirometer trace of repeated breaths sloping downwards over time. The height of one peak to trough is the tidal volume, the number of peaks per minute is the breathing rate, and the fall in the trace divided by time is the oxygen uptake. A worked example gives a ventilation rate of 0.48 times 15, which is 7.2 dm³ per minute, and an oxygen uptake of 3.20 minus 2.40 divided by 4.0, which is 0.20 dm³ per minute.',
    caption: 'On a spirometer trace, breath height gives tidal volume and the downward slope gives oxygen uptake.' },
];
