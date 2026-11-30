// Figures for Edexcel IAL Physics YPH11, Unit 3 Planning (section 3.3).
// Numbers are the lesson's own: marble ~16 mm (3.1%, 0.31%, 0.031%); wire plan with bridges 0.600 m apart.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-physics-yph11-planning-unit-3';
const W = 900;

// ---------- 1. Choosing an instrument by percentage uncertainty ----------
function instruments() {
  const o = [];
  const rows = [['30 cm ruler', 'resolution 1 mm', 3.1, '3.1%', C.sand, C.olive],
                ['Vernier calipers', 'resolution 0.1 mm', 0.31, '0.31%', C.teal, C.tealDark],
                ['Micrometer', 'resolution 0.01 mm', 0.031, '0.031%', C.sand, C.olive]];
  o.push(t(60, 140, 'Diameter of a glass marble, about 16 mm', { size: 19, weight: 700 }));
  rows.forEach(([name, res, p, lab, fill, edge], i) => {
    const y = 175 + i * 90, w = (Math.log10(p) + 2) * 150;
    o.push(t(60, y + 22, name, { size: 19, weight: 700 }));
    o.push(t(60, y + 46, res, { size: 15, fill: C.muted }));
    o.push(rect(300, y, w, 54, fill, edge, 2.5, 6));
    o.push(t(300 + w + 14, y + 35, lab, { size: 22, weight: 700, fill: i === 1 ? C.tealDark : C.ink }));
  });
  o.push(t(300, 455, 'Bar length is drawn on a log scale. Uncertainty = half the resolution.', { size: 15, fill: C.muted, italic: true }));
  o.push(t(640, 300, '← chosen', { size: 17, weight: 700, fill: C.tealDark }));
  const n = note(60, 490, 780, [
    'Most appropriate = smallest percentage uncertainty that also fits the object.',
    ['Vernier calipers: under 1%, and they grip a sphere across its widest point.', { fill: C.tealDark }],
    'A micrometer (range 0–25 mm) would suit a 0.30 mm wire, where calipers give about 17%.',
    'Always check the range as well as the resolution.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 50, 'Choosing an instrument by its resolution', o.join('\n'));
}

// ---------- 2. Systematic and random error ----------
function errors() {
  const o = [];
  const row = (y, title, sub, dots, col, truex = 450) => {
    o.push(t(60, y - 54, title, { size: 20, weight: 700, fill: col }));
    o.push(t(60, y - 28, sub, { size: 16, fill: C.muted }));
    o.push(line(60, y + 40, 840, y + 40, C.ink, 3));
    o.push(dash(truex, y - 6, truex, y + 66, C.ink, 3));
    o.push(t(truex, y + 112, 'true value', { size: 16, weight: 700, anchor: 'middle' }));
    dots.forEach((x, i) => o.push(dot(x, y + 40 + (i % 2 ? -20 : 0), C.mustard, 10)));
  };
  row(190, 'Systematic error', 'Every reading is shifted the same way: repeating does not help.', [545, 575, 605, 560, 590, 620], C.rust);
  o.push(arrow(450, 258, 545, 258, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t(500, 286, 'zero error', { size: 15, weight: 700, fill: C.rust, anchor: 'middle' }));
  row(400, 'Random error', 'Readings scatter either side of the true value: repeats and a graph reduce it.', [385, 420, 448, 475, 500, 440], C.blue);
  const n = note(60, 540, 780, [
    'Calibration in 3.3 removes systematic errors.',
    'Micrometer or Vernier: close the jaws, read any zero error, subtract it from every reading.',
    'Newton-meter: check against a known mass (W = mg).   Thermometer: check in melting ice (0 °C).',
    'Signal generator: check the frequency on an oscilloscope, f = 1 ÷ T.',
  ]);
  o.push(n.svg);
  return svg(W, 540 + n.height + 40, 'Calibration and systematic error', o.join('\n'));
}

// ---------- 3. Vibrating wire apparatus ----------
function wire() {
  const o = [];
  const by = 420; // bench top
  o.push(rect(60, by, 740, 18, C.rock, C.rockDark, 2.5));
  // clamp and stand at left
  o.push(rect(88, 250, 14, 170, '#9aa6ad', C.ink, 2.5));
  o.push(rect(88, 296, 46, 12, '#9aa6ad', C.ink, 2.5));
  // pulley at right
  o.push(rect(762, 340, 12, 80, '#9aa6ad', C.ink, 2.5));
  o.push(`<circle cx="768" cy="321" r="19" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  // wire: clamp (134,298) to top of pulley, then down to hanger
  o.push(line(134, 302, 768, 302, C.blue, 3.5));
  o.push(`<path d="M768 302 Q790 305 787 330 L787 372" fill="none" stroke="${C.blue}" stroke-width="3.5"/>`);
  // bridges
  for (const x of [300, 560]) o.push(`<polygon points="${x - 22},${by} ${x + 22},${by} ${x + 6},${by - 118} ${x - 6},${by - 118}" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`);
  // standing-wave loop between bridges (first harmonic)
  o.push(`<path d="M300 ${by - 118 + 6} Q430 ${by - 118 - 62 - 6} 560 ${by - 118 + 6}" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`);
  o.push(`<path d="M300 ${by - 118 + 6} Q430 ${by - 118 + 74} 560 ${by - 118 + 6}" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`);
  // vibration generator
  o.push(rect(365, by - 54, 130, 54, C.tealLight, C.tealDark, 3, 6));
  o.push(t(430, by - 32, 'Vibration', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(430, by - 13, 'generator', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(line(430, by - 54, 430, 302, C.ink, 3));
  // signal generator below bench with lead
  o.push(rect(340, 500, 180, 58, C.cream, C.olive, 3, 8));
  o.push(t(430, 536, 'Signal generator', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(`<path d="M430 ${by} L430 500" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="4 4"/>`);
  // hanger and masses
  o.push(rect(770, 372, 34, 12, '#9aa6ad', C.ink, 2));
  for (let i = 0; i < 3; i++) o.push(rect(766, 386 + i * 16, 42, 14, '#c3ccd1', C.ink, 2));
  o.push(rect(742, 470, 90, 12, C.sand, C.olive, 2.5));
  o.push(t(787, 500, 'Sand tray', { size: 15, weight: 700, anchor: 'middle' }));
  // dimension
  o.push(arrow(430, 150, 302, 150, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(arrow(430, 150, 558, 150, { color: C.ink, marker: 'ah', w: 2.5 }));
  o.push(dash(300, 150, 300, by - 128, C.muted, 1.5));
  o.push(dash(560, 150, 560, by - 128, C.muted, 1.5));
  o.push(t(430, 138, 'l = 0.600 m, bridge centre to bridge centre', { size: 17, weight: 700, anchor: 'middle' }));
  // labels
  o.push(t(116, 238, 'Clamp', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(300, by + 42, 'Bridge', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(560, by + 42, 'Bridge', { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(220, 334, 'Steel wire', { size: 16, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(768, 280, 'Pulley', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(745, 392, 'Hanger with slotted', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(745, 413, 'masses: T = mg', { size: 16, weight: 700, anchor: 'end' }));
  const n = note(60, 600, 780, [
    'Raise the signal frequency until the wire vibrates in one large loop (first harmonic).',
    'f = (1 ÷ 2l) √(T ÷ μ), so with l and μ fixed, f is proportional to √T.',
    ['Plot f against √T: a straight line through the origin confirms the relationship.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 600 + n.height + 40, 'Planning: frequency of a vibrating wire against tension', o.join('\n'));
}

export const figures = [
  { name: '01-choose-instrument', after: '## Choosing an instrument by its resolution', svg: instruments(),
    alt: 'Bar chart on a log scale of the percentage uncertainty when measuring a 16 mm glass marble: ruler 3.1 percent, Vernier calipers 0.31 percent (chosen), micrometer 0.031 percent. The Vernier calipers are chosen because they are under 1 percent and grip a sphere across its widest point.',
    caption: 'The best instrument gives the smallest percentage uncertainty that still fits the object.' },
  { name: '02-systematic-random-error', after: '## Calibration and systematic error', svg: errors(),
    alt: 'Two number lines with a dashed true value. In the first, all readings sit to the right of the true value, a systematic zero error that repeating cannot remove. In the second, readings scatter on both sides of the true value, a random error reduced by repeats. A panel lists calibration checks for a micrometer, newton-meter, thermometer and signal generator.',
    caption: 'Calibration removes a systematic error; repeats reduce a random one.' },
  { name: '03-vibrating-wire-setup', after: '## A full plan: frequency of a vibrating wire against tension', svg: wire(),
    alt: 'Apparatus diagram: a steel wire clamped at the left, passing over two bridges 0.600 metres apart and over a pulley to a hanger with slotted masses above a sand tray. A vibration generator under the wire is driven by a signal generator, and the wire vibrates in one loop between the bridges.',
    caption: 'Vibrating-wire set-up: one loop between the bridges, tension set by the masses.' },
];
