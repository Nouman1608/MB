// Figures for Edexcel IAL Physics YPH11, Unit 6 Planning (section 6.3).
// Numbers are the lesson's own: k = 25 N/m, gradient 1.58 s2/kg, unknown 0.337 kg (T2 = 0.533 s2);
// gamma absorption with a fixed 5.0 cm source-to-tube distance.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-physics-yph11-planning-unit-6';
const W = 900;

// ---------- 1. Spring and mass with a fiducial marker ----------
function spring() {
  const o = [];
  const by = 470;
  o.push(rect(60, by, 780, 18, C.rock, C.rockDark, 2.5));
  // stand and arm
  o.push(rect(184, 150, 14, by - 150, '#9aa6ad', C.ink, 2.5));
  o.push(rect(184, 150, 250, 14, '#9aa6ad', C.ink, 2.5));
  o.push(rect(130, by - 20, 120, 20, '#c3ccd1', C.ink, 2.5, 4));
  o.push(t(190, by + 42, 'Stand held by a G-clamp', { size: 15, weight: 700, anchor: 'middle' }));
  // spring (zigzag) from arm to hanger
  const sx = 400, sy0 = 164, sy1 = 290;
  let d = `M${sx} ${sy0} L${sx} ${sy0 + 10}`;
  const n = 9;
  for (let i = 0; i < n; i++) {
    const y = sy0 + 10 + ((sy1 - sy0 - 20) / n) * (i + 0.5);
    d += ` L${sx + (i % 2 ? -22 : 22)} ${y}`;
  }
  d += ` L${sx} ${sy1 - 10} L${sx} ${sy1}`;
  o.push(path(d, { stroke: C.blue, w: 4 }));
  // hanger and masses
  o.push(line(sx, sy1, sx, sy1 + 18, C.ink, 3));
  o.push(rect(sx - 38, sy1 + 18, 76, 14, '#9aa6ad', C.ink, 2.5));
  for (let i = 0; i < 3; i++) o.push(rect(sx - 34, sy1 + 32 + i * 18, 68, 16, '#c3ccd1', C.ink, 2.5));
  const eq = sy1 + 32 + 3 * 18; // bottom of hanger masses
  // equilibrium line and marker stand
  o.push(dash(sx + 40, eq, 650, eq, C.rust, 2.5));
  o.push(rect(694, 250, 12, by - 250, '#9aa6ad', C.ink, 2.5));
  o.push(`<rect x="678" y="${eq - 7}" width="44" height="14" rx="4" fill="${C.sand}" stroke="${C.olive}" stroke-width="2.5"/>`);
  o.push(line(678, eq, 642, eq, C.rust, 4));
  o.push(t(700, 190, 'Fiducial marker', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(700, 211, '(pin in a cork, level with', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(700, 229, 'the equilibrium position)', { size: 14, fill: C.muted, anchor: 'middle' }));
  // amplitude arrow
  o.push(arrow(300, eq, 300, eq + 46, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(arrow(300, eq, 300, eq - 46, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(t(286, eq + 6, 'about 2 cm', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(450, 215, 'Steel spring', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(450, 322, '100 g hanger + 100 g', { size: 16, weight: 700 }));
  o.push(t(450, 343, 'slotted masses', { size: 16, weight: 700 }));
  o.push(t(450, 266, 'Pull down about 2 cm,', { size: 15, fill: C.muted }));
  o.push(t(450, 285, 'release; oscillates vertically', { size: 15, fill: C.muted }));
  const nn = note(60, 560, 780, [
    'Start and stop the stopwatch as the hanger passes the marker; count "zero" at the start.',
    'T² = (4π² ÷ k) m, so T² against m is a straight line.',
    ['20 oscillations of 0.100 kg (k = 25 N m⁻¹) take about 7.9 s: 0.2 s of reaction time is 2.5%.', { fill: C.tealDark }],
    'Repeat each timing three times and take the mean; check the masses on a balance.',
  ]);
  o.push(nn.svg);
  return svg(W, 560 + nn.height + 40, 'Planning: oscillating mass on a spring', o.join('\n'));
}

// ---------- 2. T squared against m, reading off the unknown mass (to scale) ----------
function graph() {
  const o = [];
  const x0 = 130, y0 = 520, sx = 800, sy = 380;
  const X = (m) => x0 + m * sx, Y = (v) => y0 - v * sy;
  o.push(axes(x0, y0, 640, 400, 'm / kg', 'T² / s²'));
  for (const m of [0.1, 0.2, 0.3, 0.4, 0.5, 0.6]) o.push(t(X(m), y0 + 26, m.toFixed(1), { size: 15, anchor: 'middle' }));
  for (const v of [0.2, 0.4, 0.6, 0.8]) o.push(t(x0 - 12, Y(v) + 5, v.toFixed(1), { size: 15, anchor: 'end' }));
  o.push(line(X(0), Y(0), X(0.64), Y(0.64 * 1.58), C.blue, 4.5));
  for (const m of [0.1, 0.2, 0.3, 0.4, 0.5, 0.6]) o.push(dot(X(m), Y(m * 1.58), C.mustard, 8));
  const m1 = 0.337, v1 = 0.533;
  o.push(dash(x0, Y(v1), X(m1), Y(v1), C.rust, 2.5));
  o.push(dash(X(m1), Y(v1), X(m1), y0, C.rust, 2.5));
  o.push(dot(X(m1), Y(v1), C.rust, 8));
  o.push(t(X(m1) + 14, Y(v1) + 40, 'unknown mass', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(m1) + 14, Y(v1) + 62, '0.337 kg', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(0.64) + 8, Y(0.64 * 1.58) + 4, 'best fit', { size: 16, weight: 700, fill: C.blue }));
  const nn = note(60, 600, 780, [
    'Plot T² against m for the known masses, then read the unknown from its own T².',
    'Gradient = 4π² ÷ k = 1.58 s² kg⁻¹, so k = 25.0 N m⁻¹.',
    ['Unknown: 20 oscillations in 14.6 s gives T² = 0.533 s², so m = 0.533 ÷ 1.58 = 0.337 kg.', { fill: C.tealDark }],
    'The spring has mass, so the line may miss the origin; reading from the graph allows for this.',
  ]);
  o.push(nn.svg);
  return svg(W, 600 + nn.height + 40, 'Using the graph to find an unknown mass', o.join('\n'));
}

// ---------- 3. Gamma absorption by lead ----------
function gamma() {
  const o = [];
  const by = 340;
  o.push(rect(60, by, 780, 18, C.rock, C.rockDark, 2.5));
  const cy = 250;
  // source in holder
  o.push(rect(110, cy - 40, 90, 80, '#9aa6ad', C.ink, 3, 8));
  o.push(t(155, cy + 6, 'Gamma', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(155, cy + 24, 'source', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(rect(130, cy + 40, 50, by - cy - 40, '#c3ccd1', C.ink, 2.5));
  // lead sheets (absorber)
  for (let i = 0; i < 4; i++) o.push(rect(350 + i * 12, cy - 70, 10, 140, '#7a7f86', C.ink, 2));
  o.push(rect(362, cy + 70, 24, by - cy - 70, '#c3ccd1', C.ink, 2.5));
  o.push(t(375, cy - 86, 'Lead sheets, total thickness x', { size: 16, weight: 700, anchor: 'middle' }));
  // GM tube and counter
  o.push(rect(560, cy - 24, 140, 48, C.tealLight, C.tealDark, 3, 24));
  o.push(t(630, cy + 6, 'GM tube', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(rect(590, cy + 24, 50, by - cy - 24, '#c3ccd1', C.ink, 2.5));
  o.push(rect(740, cy - 36, 100, 72, C.cream, C.olive, 3, 8));
  o.push(t(790, cy - 4, 'Counter', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(790, cy + 18, '100 s', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(line(700, cy, 740, cy, C.ink, 3));
  // rays
  for (const dy of [-18, 0, 18]) o.push(arrow(204, cy + dy, 546, cy + dy, { color: C.rust, marker: 'ahR', w: 2.5, dash: '10 7' }));
  // distance
  o.push(arrow(155, 130, 560, 130, { color: C.ink, w: 2.5 }));
  o.push(arrow(560, 130, 155, 130, { color: C.ink, w: 2.5 }));
  o.push(dash(155, 130, 155, cy - 44, C.muted, 1.5));
  o.push(dash(560, 130, 560, cy - 28, C.muted, 1.5));
  o.push(t(358, 118, 'fixed distance, e.g. 5.0 cm (metre rule)', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(60, by + 52, 'Handle the source only with long tongs; return it to its lead-lined box after use.', { size: 15, fill: C.rust, weight: 700 }));
  const nn = note(60, 440, 780, [
    'Measure each sheet’s thickness with a micrometer (check its zero error).',
    'Record background with the source locked away (10 min or more); subtract it from every reading.',
    'Count 100 s per thickness, repeat each, and use six or more thicknesses up to about 20 mm.',
    ['C = C₀e^(−μx), so plot ln C against x: a straight line, with gradient −μ.', { fill: C.tealDark }],
  ]);
  o.push(nn.svg);
  return svg(W, 440 + nn.height + 40, 'Planning: absorption of gamma radiation by lead', o.join('\n'));
}

export const figures = [
  { name: '01-spring-oscillation-setup', after: '## Full plan 1: finding an unknown mass from oscillations', svg: spring(),
    alt: 'Apparatus diagram: a steel spring hangs from a clamp-stand arm, with a hanger and slotted masses. A fiducial marker on a separate stand sits level with the equilibrium position. The mass is pulled down about 2 centimetres and released, and 20 oscillations are timed from the marker.',
    caption: 'Time 20 oscillations, starting and stopping at the fiducial marker.' },
  { name: '02-t-squared-graph', after: '## Full plan 1: finding an unknown mass from oscillations', svg: graph(),
    alt: 'Graph of T squared against mass m for six known masses from 0.1 to 0.6 kilograms, lying on a straight best-fit line with gradient 1.58 seconds squared per kilogram. Dashed lines read off an unknown mass of 0.337 kilograms from a T squared of 0.533.',
    caption: 'Read the unknown mass from its T² on the line: 0.337 kg.' },
  { name: '03-gamma-absorption-setup', after: '## Full plan 2: absorption of gamma radiation by lead', svg: gamma(),
    alt: 'Apparatus diagram: a gamma source in a holder, a stack of lead sheets of total thickness x, and a Geiger-Muller tube connected to a counter, all on a bench with the source-to-tube distance fixed at 5.0 centimetres. Notes list the background count, repeats and the plot of ln C against x.',
    caption: 'Fix the distance, add lead, subtract background, and plot ln C against x.' },
];
