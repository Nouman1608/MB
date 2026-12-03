// AQA GCSE Physics 8463, Forces and motion (4.5.6). Terminal velocity graph; stopping distance.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, poly, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-forces-and-motion';

function terminal() {
  const o = [];
  const x0 = 90, y0 = 400, w = 560, h = 270;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + w, y0 + 36, 'Time', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 10, y0 - h - 14, 'Velocity', { size: 18, weight: 700 }));
  const v1 = y0 - 200, v2 = y0 - 90, tx1 = x0 + 190, tx2 = x0 + 330, tx3 = x0 + 480;
  const pts = [];
  for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([x0 + u * (tx1 - x0), y0 - (y0 - v1) * (1 - Math.exp(-u * 3.6)) / (1 - Math.exp(-3.6))]); }
  pts.push([tx2, v1]);
  for (let i = 1; i <= 30; i++) { const u = i / 30; pts.push([tx2 + u * (tx3 - tx2), v2 + (v1 - v2) * Math.exp(-u * 4.5)]); }
  pts.push([x0 + 540, v2]);
  o.push(poly(pts, C.blue, 4.5));
  o.push(`<line x1="${x0}" y1="${v1}" x2="${tx2}" y2="${v1}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="${x0}" y1="${v2}" x2="${tx3}" y2="${v2}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="${tx2}" y1="${y0}" x2="${tx2}" y2="${v1}" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="6 6"/>`);
  o.push(t(tx2 + 8, y0 - 12, 'parachute opens', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(x0 + 100, v1 - 10, 'First terminal velocity', { size: 15, weight: 700 }));
  o.push(t(x0 + 570, v2 + 28, 'Second, lower terminal velocity', { size: 15, weight: 700, anchor: 'end' }));
  o.push(panel(670, 120, 210, 320));
  o.push(t(775, 150, 'Stages', { size: 18, weight: 700, anchor: 'middle' }));
  const st = [['1', 'weight > drag', 'accelerates'], ['2', 'drag = weight', 'terminal velocity'], ['3', 'drag > weight', 'decelerates'], ['4', 'drag = weight again', 'lower terminal v']];
  st.forEach(([n, a, b], i) => {
    o.push(t(688, 195 + i * 62, n + '.', { size: 16, weight: 700, fill: C.blue }));
    o.push(t(712, 195 + i * 62, a, { size: 14 }));
    o.push(t(712, 214 + i * 62, b, { size: 14, weight: 700, fill: C.tealDark }));
  });
  return svg(900, 470, 'Velocity–time graph with terminal velocity', o.join('\n'));
}

function stopping() {
  const o = [];
  o.push(box(60, 120, 250, 70, '#efe0a8'));
  o.push(box(310, 120, 360, 70, '#e8b4a0'));
  o.push(t(185, 162, 'Thinking distance', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(490, 162, 'Braking distance', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="60" y1="215" x2="670" y2="215" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(365, 245, 'Stopping distance = thinking distance + braking distance', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(panel(60, 275, 380, 215));
  o.push(t(80, 308, 'Thinking distance', { size: 18, weight: 700, fill: '#8a6d0d' }));
  o.push(t(80, 336, 'Distance during the reaction time', { size: 15, fill: C.muted }));
  [['•  Increases with speed (∝ speed)', 80], ['•  Tiredness, drugs, alcohol and', 80], ['distractions: longer reaction time', 98]].forEach(([s, x], i) => o.push(t(x, 372 + i * 26, s, { size: 16 })));
  o.push(panel(460, 275, 380, 215));
  o.push(t(480, 308, 'Braking distance', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(480, 336, 'Distance under the braking force', { size: 15, fill: C.muted }));
  ['Increases with speed (∝ speed²)', 'Wet or icy road: less friction', 'Worn brakes or tyres'].forEach((s, i) => o.push(t(480, 372 + i * 28, '•  ' + s, { size: 16 })));
  o.push(t(480, 462, 'Double the speed: braking distance ×4', { size: 16, weight: 700, fill: C.rust }));
  return svg(900, 520, 'Stopping distance', o.join('\n'));
}

export const figures = [
  { name: '01-terminal-velocity', after: '## Describing motion', svg: terminal(),
    alt: 'A velocity–time graph for a falling object. The curve rises with falling gradient and levels off at a first terminal velocity where drag equals weight. When a parachute opens, drag is greater than weight and the object decelerates to a second, lower terminal velocity where drag again equals weight.',
    caption: 'Terminal velocity: the resultant force is zero when drag equals weight; a parachute gives a new, lower terminal velocity.' },
  { name: '02-stopping-distance', after: '## Forces and braking', svg: stopping(),
    alt: 'Stopping distance is thinking distance plus braking distance. Thinking distance increases with speed and with tiredness, drugs, alcohol and distractions. Braking distance increases with speed squared, on wet or icy roads and with worn brakes or tyres, so doubling the speed makes the braking distance four times as long.',
    caption: 'Stopping distance = thinking distance + braking distance; doubling speed gives four times the braking distance.' },
];
