// Figure for Cambridge O Level Chemistry 5070, Rate of reaction: sketching new gas-volume curves (acid limiting).
import { C, t, tc, rect, line, dash, path, axes2, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-rate-of-reaction';
function curve(tau, final, x0, y0, sx, sy) {
  const pts = [];
  for (let k = 0; k <= 40; k++) { const tt = (k / 40) * 4; pts.push([x0 + tt * sx, y0 - final * (1 - Math.exp(-tt / tau)) * sy]); }
  return 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L');
}
function fig() {
  const o = [];
  o.push(rect(50, 100, 470, 480, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 120, y0 = 520, sx = 90, sy = 0.5;
  axes2(o, x0, y0, 380, 360, 'Time', 'Volume of CO₂ / cm^3^', 52);
  [0, 300, 600].forEach((v) => { o.push(line(x0 - 6, y0 - v * sy, x0, y0 - v * sy, C.ink, 2)); o.push(t(x0 - 12, y0 - v * sy + 5, String(v), { size: 14, anchor: 'end' })); });
  o.push(dash(x0, y0 - 300, x0 + 360, y0 - 300, C.muted, 1.5)); o.push(dash(x0, y0 - 150, x0 + 360, y0 - 150, C.muted, 1.5));
  o.push(path(curve(0.5, 600, x0, y0, sx, sy), { w: 4, stroke: C.rust }));
  o.push(path(curve(0.75, 600, x0, y0, sx, sy), { w: 4, stroke: C.tealDark }));
  o.push(path(curve(0.75, 300, x0, y0, sx, sy), { w: 4, stroke: C.blue }));
  o.push(rect(540, 100, 310, 480, C.tealLight, C.tealDark, 3, 14));
  lines(o, 558, 134, [['Excess marble chips, 50 cm^3^ of 1.0 mol/dm^3^ HCl', { weight: 700, fill: C.tealDark }]], 270, { size: 15.5 });
  [[C.tealDark, 'original: 600 cm^3^ CO₂'], [C.rust, 'powdered marble: steeper, still 600 cm^3^'], [C.blue, '50 cm^3^ of 0.50 mol/dm^3^ acid: shallower, 300 cm^3^']].forEach(([col, s], i) => {
    o.push(line(558, 176 + i * 52, 592, 176 + i * 52, col, 5)); lines(o, 604, 181 + i * 52, [s], 235, { size: 15 });
  });
  let y = lines(o, 558, 346, [['Decide two things', { weight: 700, fill: C.tealDark }], '1. Starting gradient: steeper if faster, shallower if slower.', '2. Final level: set only by the amount of limiting reactant.'], 275, { size: 15.5 }) + 10;
  lines(o, 558, y, [['Mean rate = change ÷ time. 36 cm^3^ between 20 s and 50 s: 36 ÷ 30 = 1.2 cm^3^/s', { weight: 700 }]], 275, { size: 15 });
  return finish(o, 580, 'Gas-volume curves for a limiting acid', ['The original and the powdered-marble curves both level off at 600 cm^3^: the acid is the limiting reactant, so a faster rate does not raise the final level. Half the amount of acid gives half the final volume.']);
}
export const figures = [{
  name: '01-gas-volume-curves', after: '## Worked example 2: predicting a new curve', notesAfter: '## Sketching a new curve: decide two things',
  check: ['600', '300', 'powder'], svg: fig(),
  alt: 'A graph of volume of CO₂ in cm³ against time with three curves, all rising and levelling off. The original reaction, excess marble chips with 50 cm³ of 1.0 mol/dm³ HCl, levels off at 600 cm³. Powdered marble gives a steeper curve that still levels off at 600 cm³. 50 cm³ of 0.50 mol/dm³ acid gives a curve that levels off at 300 cm³. The starting gradient shows the rate and the final level is set only by the amount of limiting reactant. Mean rate is change divided by time: 36 cm³ between 20 s and 50 s gives 1.2 cm³/s.',
  caption: 'Faster reaction, steeper start; the final level depends only on the amount of limiting reactant.' }];
