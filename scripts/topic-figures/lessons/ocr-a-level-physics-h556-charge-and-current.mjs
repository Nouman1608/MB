// Figures for OCR A Level Physics A (H556) 4.1 Charge and current.
// Numbers are the lesson's own: worked example 1 (0 to 0.40 A in 5.0 s, then 10.0 s at 0.40 A: 1.0 C + 4.0 C = 5.0 C),
// worked example 3 (5.0 A, 2.2 A, 2.8 A, 1.9 A, I1 = -0.9 A), and the I = Anev derivation steps in Exam technique.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-physics-h556-charge-and-current';
const W = 900;

// ---------- 1. Charge = area under an I-t graph ----------
function itGraph() {
  const o = [];
  const x0 = 130, y0 = 400, h = 290;
  const X = (s) => x0 + s * 40, Y = (a) => y0 - a * 500;
  o.push(`<polygon points="${X(0)},${Y(0)} ${X(5)},${Y(0)} ${X(5)},${Y(0.4)}" fill="${C.teal}"/>`);
  o.push(`<rect x="${X(5)}" y="${Y(0.4)}" width="400" height="200" fill="${C.sand}"/>`);
  o.push(axes(x0, y0, 660, h, '', 'current I / A') + t(x0 + 656, y0 + 62, 'time t / s', { size: 18, weight: 700, anchor: 'end' }));
  o.push(path(`M${X(0)} ${Y(0)} L${X(5)} ${Y(0.4)} L${X(15)} ${Y(0.4)}`, { stroke: C.blue, w: 5 }));
  o.push(dash(X(5), Y(0.4), X(5), y0, C.muted, 2));
  o.push(dash(x0, Y(0.4), X(5), Y(0.4), C.muted, 2));
  o.push(dash(X(15), Y(0.4), X(15), y0, C.muted, 2));
  o.push(t(x0 - 12, Y(0.4) + 6, '0.40', { size: 17, anchor: 'end' }));
  o.push(t(x0 - 12, y0 + 6, '0', { size: 17, anchor: 'end' }));
  o.push(t(X(5), y0 + 26, '5.0', { size: 17, anchor: 'middle' }));
  o.push(t(X(15), y0 + 26, '15.0', { size: 17, anchor: 'middle' }));
  o.push(t(X(3.6), y0 - 28, '1.0 C', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(5), y0 - 70, '', {}));
  o.push(t(X(10), Y(0.2) + 4, '4.0 C', { size: 24, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(X(10), Y(0.2) + 32, 'rectangle: 10.0 × 0.40', { size: 16, anchor: 'middle' }));
  o.push(t(X(2.4), Y(0.4) - 14, 'triangle: ½ × 5.0 × 0.40', { size: 16, anchor: 'middle', fill: C.tealDark }));
  const n = note(60, 490, 780, [
    'Charge is the area under a current-time graph: each strip has area I × Δt.',
    'Total Q = 1.0 C + 4.0 C = 5.0 C.',
    ['Electrons passing = Q ÷ e = 5.0 ÷ (1.6 × 10⁻¹⁹) = 3.1 × 10¹⁹.', { fill: C.tealDark }],
    'Common error: reading charge from the height of the graph instead of its area.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(490 + n.height + 40), 'Charge from a current-time graph', o.join('\n'));
}

// ---------- 2. Charge carriers: metal and electrolyte ----------
function carriers() {
  const o = [];
  const minus = (x, y) => dot(x, y, C.tealLight, 11) + t(x, y + 6, '−', { size: 20, weight: 700, anchor: 'middle' });
  const plus = (x, y) => dot(x, y, C.cream, 11) + t(x, y + 6, '+', { size: 20, weight: 700, anchor: 'middle' });
  // metal
  o.push(t(225, 112, 'Metal wire', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(rect(50, 150, 350, 110, '#e9edf0', C.ink, 3, 10));
  [[100, 185], [180, 225], [260, 190], [340, 230], [140, 170], [300, 245]].forEach(([x, y]) => o.push(minus(x, y)));
  o.push(t(70, 285, '−  terminal', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(380, 285, '+  terminal', { size: 16, weight: 700, fill: C.muted, anchor: 'end' }));
  o.push(arrow(90, 318, 360, 318, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(225, 348, 'delocalised electrons drift towards +', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(arrow(360, 384, 90, 384, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(225, 414, 'conventional current: + to −', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  // electrolyte
  o.push(t(675, 112, 'Electrolyte', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(rect(470, 150, 380, 110, '#dce9e7', C.ink, 3, 10));
  o.push(rect(470, 140, 14, 130, C.rockDark, C.ink, 2.5));
  o.push(rect(836, 140, 14, 130, C.rockDark, C.ink, 2.5));
  [[540, 180], [610, 230], [560, 235]].forEach(([x, y]) => o.push(plus(x, y)));
  [[760, 180], [700, 235], [790, 232]].forEach(([x, y]) => o.push(minus(x, y)));
  o.push(t(477, 292, 'cathode (−)', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(843, 292, 'anode (+)', { size: 16, weight: 700, fill: C.muted, anchor: 'end' }));
  o.push(arrow(620, 318, 505, 318, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(560, 348, 'positive ions', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(arrow(730, 318, 815, 318, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(775, 348, 'negative ions', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(675, 414, 'both kinds of ion contribute, and they add', { size: 16, weight: 700, anchor: 'middle' }));
  const n = note(60, 450, 780, [
    'Metals: the carriers are delocalised electrons. Electrolytes: positive and negative ions.',
    'Conventional current was fixed before the electron was known.',
    ['Same circuit results either way: use conventional current unless asked.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(450 + n.height + 40), 'Charge carriers and the direction of current', o.join('\n'));
}

// ---------- 3. Kirchhoff's first law at two junctions ----------
function kirchhoff() {
  const o = [];
  const Px = 300, Qx = 600, y = 250;
  o.push(line(100, y, Qx + 190, y, C.ink, 5));
  o.push(line(Px, y, Px, 130, C.ink, 5));
  o.push(line(Qx, y, Qx, 370, C.ink, 5));
  o.push(arrow(140, y - 22, 220, y - 22, { color: C.blue, w: 4 }));
  o.push(t(180, y - 38, '5.0 A in', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(arrow(Px - 22, 220, Px - 22, 150, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(Px - 36, 190, '2.2 A out', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(arrow(Px + 50, y - 22, Px + 170, y - 22, { color: C.blue, w: 4 }));
  o.push(t(Px + 110, y - 38, '2.8 A, P to Q', { size: 18, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(arrow(Qx + 26, 290, Qx + 26, 360, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(Qx + 42, 330, '0.9 A out', { size: 18, weight: 700, fill: C.rust }));
  o.push(arrow(Qx + 60, y - 22, Qx + 160, y - 22, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(Qx + 110, y - 38, '1.9 A out', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(dot(Px, y, C.mustard, 15));
  o.push(dot(Qx, y, C.mustard, 15));
  o.push(t(Px, y + 46, 'P', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(Qx - 34, y + 46, 'Q', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(Qx + 26, 412, 'assumed I₁ in: answer −0.9 A', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const n = note(60, 440, 780, [
    'Sum of currents entering a point = sum of currents leaving it (charge is conserved).',
    'At P: 5.0 = 2.2 + I(PQ), so I(PQ) = 2.8 A from P to Q.',
    'At Q: 2.8 + I₁ = 1.9, so I₁ = −0.9 A.',
    ['The minus sign means the branch at Q carries 0.9 A out of Q, not in.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(440 + n.height + 40), 'Kirchhoff’s first law at junctions P and Q', o.join('\n'));
}

// ---------- 4. I = Anev ----------
function drift() {
  const o = [];
  const x0 = 100, x1 = 800, y0 = 150, hgt = 110;
  o.push(rect(x0, y0, x1 - x0, hgt, '#e9edf0', C.ink, 3, 12));
  o.push(`<rect x="290" y="${y0}" width="320" height="${hgt}" fill="${C.teal}" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="7 6"/>`);
  const es = [[140, 180], [200, 235], [250, 190], [330, 175], [380, 235], [430, 195], [500, 230], [560, 180], [650, 225], [720, 185], [760, 240]];
  es.forEach(([x, y]) => o.push(dot(x, y, C.tealLight, 9) + t(x, y + 5, '−', { size: 15, weight: 700, anchor: 'middle' })));
  o.push(arrow(300, 300, 600, 300, { color: C.ink, w: 3.5 }));
  o.push(arrow(600, 300, 300, 300, { color: C.ink, w: 3.5 }));
  o.push(t(450, 330, 'length of wire passed in time t = vt', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(arrow(x1 - 20, 120, x1 + 60, 120, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(x1 + 20, 102, 'drift v', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(450, y0 - 14, 'cross-sectional area A', { size: 17, weight: 700, anchor: 'middle' }));
  const n = note(60, 360, 780, [
    'Show that I = Anev: every carrier in the shaded length crosses a plane in time t.',
    'Volume = Avt;  number of carriers = nAvt;  charge Q = nAvte.',
    ['I = Q ÷ t = Anev, with n the number density of carriers (per m³) and e the charge on each.', { fill: C.tealDark }],
    'Copper: n = 8.5 × 10²⁸ m⁻³, so 2.0 A in 1.0 mm² gives v = 1.5 × 10⁻⁴ m s⁻¹.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(360 + n.height + 40), 'Mean drift velocity and I = Anev', o.join('\n'));
}

export const figures = [
  { name: '01-charge-from-it-graph', after: '## Current and charge (4.1.1(a)-(b))', svg: itGraph(),
    alt: 'Graph of current against time. Current rises uniformly from 0 to 0.40 amperes in 5.0 seconds, then stays at 0.40 amperes until 15.0 seconds. The triangle under the rising part has area 1.0 coulomb and the rectangle has area 4.0 coulombs, so the total charge is 5.0 coulombs.',
    caption: 'Charge is the area under a current-time graph: 1.0 C + 4.0 C = 5.0 C.' },
  { name: '02-charge-carriers', after: '## Charge carriers and the direction of current (4.1.1(e)-(f))', svg: carriers(),
    alt: 'Two panels. In a metal wire, delocalised electrons drift towards the positive terminal while conventional current is drawn from positive to negative. In an electrolyte, positive ions move to the cathode and negative ions move to the anode, and both contribute to the current.',
    caption: 'Metals carry current with electrons; electrolytes with positive and negative ions.' },
  { name: '03-kirchhoff-junctions', after: '## Kirchhoff\'s first law (4.1.1(g))', svg: kirchhoff(),
    alt: 'Circuit diagram with two junctions. At P a current of 5.0 amperes arrives and splits into 2.2 amperes leaving and 2.8 amperes going to Q. At Q a current of 1.9 amperes leaves, so the assumed branch current I1 works out as minus 0.9 amperes, meaning 0.9 amperes flows out of Q.',
    caption: 'Apply Kirchhoff\'s first law at one junction at a time; a negative answer means the other direction.' },
  { name: '04-drift-velocity-anev', after: '## Mean drift velocity (4.1.2(a)-(b))', svg: drift(),
    alt: 'A wire of cross-sectional area A with charge carriers drifting at speed v. The shaded length vt is the part of the wire whose carriers all cross a plane in time t. Its volume Avt contains nAvt carriers, a charge nAvte, giving I = Anev.',
    caption: 'In time t every carrier in a length vt of wire crosses a plane, giving I = Anev.' },
];
