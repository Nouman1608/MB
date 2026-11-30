// Figures for Edexcel IAL Physics YPH11, Unit 6 Implementation and Measurements (section 6.4).
// Numbers are the lesson's own: ln V readings at 0-60 s with the 20 s point faulty (1.297, should be 1.392),
// set squares at 112.0 and 187.5 mm (d = 75.5 mm), 5 vs 20 oscillations (5% vs 1.25%).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-physics-yph11-implementation-and-measurements-unit-6';
const W = 900;

// ---------- 1. ln V against t with the faulty 20 s point ----------
function discharge() {
  const o = [];
  const x0 = 130, y0 = 480, sx = 10, sy = 190;
  const X = (tt) => x0 + tt * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 690, 380, 't / s', 'ln (V / V)'));
  for (const tt of [0, 10, 20, 30, 40, 50, 60]) o.push(t(X(tt), y0 + 26, String(tt), { size: 15, anchor: 'middle' }));
  for (const v of [0.5, 1.0, 1.5]) o.push(t(x0 - 12, Y(v) + 5, v.toFixed(1), { size: 15, anchor: 'end' }));
  o.push(line(X(0), Y(1.792), X(60), Y(0.593), C.blue, 3.5));
  const pts = [[0, 1.792], [10, 1.589], [30, 1.191], [40, 0.992], [50, 0.793], [60, 0.593]];
  pts.forEach(([tt, v]) => o.push(dot(X(tt), Y(v), C.mustard, 8)));
  // faulty point and the value it should have
  o.push(dot(X(20), Y(1.297), C.rust, 9));
  o.push(`<circle cx="${X(20)}" cy="${Y(1.392)}" r="9" fill="#ffffff" stroke="${C.tealDark}" stroke-width="3"/>`);
  o.push(arrow(X(20), Y(1.297) - 12, X(20), Y(1.392) + 14, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(t(X(20) - 18, Y(1.297) + 34, 'recorded 1.297', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(20) + 20, Y(1.392) - 14, 'expected 1.392 (V = 4.02 V, not 3.66 V)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(X(60) - 6, Y(0.593) + 46, 'gradient −0.0200 s⁻¹', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }));
  const n = note(60, 570, 780, [
    'ln V should fall by about 0.200 every 10 s. The steps either side of 20 s are 0.292 and 0.106.',
    ['The 20 s reading was probably taken about 5 s late: repeat it, do not delete it.', { fill: C.tealDark }],
    'With 20 s corrected, RC = 1 ÷ 0.0200 = 50.0 s. Units: V / V, ln (V / V), time constant in s.',
    'A data logger removes the delay between calling a time and reading the meter.',
  ]);
  o.push(n.svg);
  return svg(W, 570 + n.height + 40, 'Capacitor discharge: finding the faulty reading', o.join('\n'));
}

// ---------- 2. Set squares measuring a cylinder's diameter ----------
function setSquares() {
  const o = [];
  const X = (m) => 250 + (m - 100) * 4, ry = 470;
  const L = X(112), R = X(187.5), r = (R - L) / 2, cx = (L + R) / 2, cy = ry - r;
  // metre rule
  o.push(rect(250, ry, 400, 36, '#f3ecc8', C.olive, 2.5));
  for (let m = 100; m <= 200; m += 10) {
    o.push(line(X(m), ry, X(m), ry + 16, C.ink, 2));
    o.push(t(X(m), ry + 54, String(m), { size: 14, anchor: 'middle', fill: C.muted }));
  }
  o.push(t(672, ry + 24, 'metre rule, mm', { size: 15, fill: C.muted }));
  // cylinder (end view)
  o.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="4"/>`);
  o.push(t(cx, cy + 40, 'cylinder', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // set squares, vertical edges touching the widest points
  o.push(`<polygon points="${L},${ry} ${L},${ry - 130} ${L - 90},${ry}" fill="#c3ccd1" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<polygon points="${R},${ry} ${R},${ry - 130} ${R + 90},${ry}" fill="#c3ccd1" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(L - 100, ry - 60, 'set square', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(R + 100, ry - 60, 'set square', { size: 16, weight: 700, anchor: 'start' }));
  // readings
  o.push(t(L - 10, ry - 142, '112.0 mm', { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(R + 10, ry - 142, '187.5 mm', { size: 19, weight: 700, fill: C.rust, anchor: 'start' }));
  o.push(arrow(cx, cy - 20, L + 4, cy - 20, { color: C.ink, w: 2.5 }));
  o.push(arrow(cx, cy - 20, R - 4, cy - 20, { color: C.ink, w: 2.5 }));
  o.push(t(cx, cy - 34, 'd = 187.5 − 112.0 = 75.5 mm', { size: 18, weight: 700, anchor: 'middle' }));
  const n = note(60, 560, 780, [
    'A can too wide for Vernier calipers: lay it on its side against a metre rule fixed to the bench.',
    'Each set square’s vertical edge touches the widest point and drops it onto the scale.',
    ['No parallax, and the reading is the true diameter, not a chord.', { fill: C.tealDark }],
    'Rotate and repeat at least twice; take the mean. Differences show if it is not circular.',
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 40, 'Using set squares to measure a cylinder', o.join('\n'));
}

// ---------- 3. Fiducial marker and timing many oscillations ----------
function timing() {
  const o = [];
  const cy = 300, amp = 80, per = 300, x0 = 100;
  let d = '';
  for (let i = 0; i <= 700; i += 5) d += `${i ? 'L' : 'M'}${x0 + i} ${cy - amp * Math.sin((2 * Math.PI * i) / per)} `;
  o.push(path(d, { stroke: C.blue, w: 4 }));
  o.push(line(x0, cy, x0 + 720, cy, C.ink, 2));
  o.push(t(x0 + 724, cy + 5, 'equilibrium', { size: 14, fill: C.muted }));
  // turning point (crest) and zero crossing
  const crest = x0 + per / 4, zero = x0 + per / 2;
  o.push(`<ellipse cx="${crest}" cy="${cy - amp}" rx="46" ry="22" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 5"/>`);
  o.push(t(crest, cy - amp - 40, 'top of swing: nearly still,', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(crest, cy - amp - 22, 'the start instant is vague', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(dot(zero, cy, C.mustard, 11));
  o.push(t(zero - 18, cy + 48, 'equilibrium: fastest,', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(zero - 18, cy + 68, 'a sharp instant: marker here', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(450, 128, 'Time from the marker at the equilibrium position', { size: 20, weight: 700, anchor: 'middle' }));
  // uncertainty bars
  const by = 470;
  o.push(t(60, by - 14, 'Reaction-time uncertainty of 0.2 s as a share of the total time', { size: 17, weight: 700 }));
  [[5, '5 oscillations (4.0 s)', '5%', C.sand, C.olive, 400], [20, '20 oscillations (16.0 s)', '1.25%', C.teal, C.tealDark, 100]].forEach(([, lab, p, f, e, w], i) => {
    const y = by + 16 + i * 66;
    o.push(t(60, y + 30, lab, { size: 17, weight: 700 }));
    o.push(rect(330, y, w, 44, f, e, 2.5, 6));
    o.push(t(330 + w + 14, y + 31, p, { size: 21, weight: 700, fill: e }));
  });
  const n = note(60, 650, 780, [
    'Period 0.80 s. Timing more oscillations cuts the share taken by reaction time.',
    'Count “zero” as the timer starts, so 20 is counted at the end of the 20th oscillation.',
    ['Also: a longer time constant (bigger resistor) shrinks timing delay as a fraction of each interval.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 650 + n.height + 40, 'Using a marker for timing oscillations', o.join('\n'));
}

export const figures = [
  { name: '01-discharge-faulty-reading', after: '## Worked example: a capacitor discharge with several faults', svg: discharge(),
    alt: 'Graph of ln (V / V) against time for a capacitor discharge from 0 to 60 seconds. Six points lie on a straight line with gradient minus 0.0200 per second. The 20 second point was recorded as 1.297 but should be 1.392, so the reading was probably taken about 5 seconds late and should be repeated.',
    caption: 'The 20 s point is off the line: repeat it, do not delete it.' },
  { name: '02-set-squares-diameter', after: '### Using set squares to measure the diameter of a cylinder', svg: setSquares(),
    alt: 'End view of a cylinder lying against a metre rule. Two set squares touch its widest points and drop the edges onto the scale at 112.0 and 187.5 millimetres, giving a diameter of 75.5 millimetres without parallax.',
    caption: 'Set squares carry each edge straight down to the scale: d = 75.5 mm.' },
  { name: '03-fiducial-marker-timing', after: '### Using a marker for timing oscillations', svg: timing(),
    alt: 'Displacement-time curve of an oscillating mass. At the top of the swing the mass is nearly still, so the start instant is vague; at the equilibrium position it moves fastest, so a fiducial marker there gives a sharp instant. Bars show that timing 20 oscillations cuts the reaction-time uncertainty from 5 percent to 1.25 percent.',
    caption: 'Time from the equilibrium position, and time many oscillations.' },
];
