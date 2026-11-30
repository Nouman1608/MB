// Figures for Edexcel IAL Physics YPH11, Unit 3 Implementation and Measurements (section 3.4).
// Numbers are the lesson's own: micrometer 3 + 0.5 + 0.41 = 3.91 mm; v / d^2 = 0.0120, 0.0119, 0.0128, 0.0120.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-physics-yph11-implementation-and-measurements-unit-3';
const W = 900;

// ---------- 1. Reading a micrometer: 3.91 mm ----------
function micrometer() {
  const o = [];
  const x0 = 120, mm = 80, dy = 230; // datum line y
  const X = (v) => x0 + v * mm;
  const edge = X(3.91);
  // sleeve body
  o.push(rect(x0 - 20, dy - 70, edge - x0 + 20, 140, '#dfe4e7', C.ink, 3));
  o.push(line(x0 - 20, dy, edge, dy, C.ink, 3));
  // thimble
  o.push(rect(edge, dy - 95, 330, 190, '#c3ccd1', C.ink, 3, 10));
  // mm marks above the datum line (to 3 mm)
  for (let k = 0; k <= 3; k++) {
    o.push(line(X(k), dy, X(k), dy - 34, C.ink, 3));
    o.push(t(X(k), dy - 44, String(k), { size: 18, weight: 700, anchor: 'middle' }));
  }
  // half-mm marks below the datum line (to 3.5 mm)
  for (let k = 0; k <= 3; k++) o.push(line(X(k + 0.5), dy, X(k + 0.5), dy + 24, C.ink, 3));
  // thimble scale: 39..43, 41 on the datum line
  const tx = edge + 120;
  [39, 40, 41, 42, 43].forEach((n, i) => {
    const y = dy + (i - 2) * 24;
    o.push(line(tx, y, tx + 26, y, C.ink, n === 41 ? 4 : 2));
    o.push(t(tx + 38, y + 6, String(n), { size: 16, weight: n === 41 ? 700 : 400, fill: n === 41 ? C.rust : C.ink }));
  });
  o.push(dash(edge, dy, tx + 26, dy, C.rust, 2.5));
  // callouts
  o.push(t(X(3), dy - 112, '3 mm mark', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(arrow(X(3), dy - 100, X(3), dy - 74, { color: C.tealDark, marker: 'ahT', w: 2 }));
  o.push(t(X(3.5), dy + 108, 'half-mm mark visible', { size: 16, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t(X(3.5), dy + 128, 'add 0.5 mm', { size: 16, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(arrow(X(3.5), dy + 90, X(3.5), dy + 30, { color: C.olive, marker: 'ahO', w: 2 }));
  o.push(t(edge + 165, dy + 80, 'thimble: 41 on the line = +0.41 mm', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  const n = note(60, 450, 780, [
    'Reading = 3 + 0.5 + 0.41 = 3.91 mm',
    ['Missing the half-millimetre mark gives 3.41 mm: the usual slip.', { fill: C.rust }],
    'Resolution is 0.01 mm, so always two decimal places: write 3.00 mm, never 3 mm.',
    'Close the jaws first and subtract any zero error from every reading.',
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Reading a micrometer: 3.91 mm', o.join('\n'));
}

// ---------- 2. Spotting the inconsistent reading with v / d^2 ----------
function outlier() {
  const o = [];
  const data = [[2, 0.048, 0.0120], [3, 0.107, 0.0119], [4, 0.204, 0.0128], [5, 0.300, 0.0120]];
  const base = 400, sc = 14000; // px per unit of v/d^2 (0.0120 -> 168 px)
  o.push(line(100, base, 800, base, C.ink, 3));
  const yRef = base - 0.0120 * sc;
  data.forEach(([d, , r], i) => {
    const x = 150 + i * 170, h = r * sc, bad = d === 4;
    o.push(rect(x, base - h, 110, h, bad ? C.sand : C.teal, bad ? C.rust : C.tealDark, bad ? 3.5 : 2.5, 4));
    o.push(t(x + 55, base - h - 12, r.toFixed(4), { size: 19, weight: 700, anchor: 'middle', fill: bad ? C.rust : C.ink }));
    o.push(t(x + 55, base + 30, `d = ${d} mm`, { size: 17, weight: 700, anchor: 'middle' }));
  });
  o.push(dash(110, yRef, 790, yRef, C.ink, 2.5));
  o.push(t(792, yRef + 5, '0.0120', { size: 14, fill: C.muted }));
  o.push(t(150 + 2 * 170 + 55, base - 0.0128 * sc - 44, 'about 6% above the rest', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(450, 128, 'If v ∝ d², then v ÷ d² should be constant', { size: 20, weight: 700, anchor: 'middle' }));
  const n = note(60, 470, 780, [
    'The 4 mm result is the odd one out: expected time 6.25 × (2 ÷ 4)² = 1.56 s, recorded 1.47 s.',
    'A late stopwatch start, or a ball that was not truly 4 mm, would explain it.',
    ['Repeat that measurement. Do not delete it.', { fill: C.tealDark }],
    'Also: four diameters is too few. Use six or more sizes and time each ball at least three times.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Checking each result against the expected pattern', o.join('\n'));
}

// ---------- 3. Improved falling-ball apparatus ----------
function ball() {
  const o = [];
  const tx = 360, tw = 120, top = 130, bot = 500, surf = 170;
  // tube with oil
  o.push(rect(tx, top, tw, bot - top, '#fbf5dd', C.ink, 3, 14));
  o.push(rect(tx + 1.5, surf, tw - 3, bot - surf - 1.5, '#f0dd9c', 'none', 0, 12));
  o.push(line(tx, surf, tx + tw, surf, C.olive, 3));
  o.push(t(tx - 16, surf + 5, 'oil surface', { size: 15, weight: 700, anchor: 'end', fill: C.olive }));
  // bands
  const b1 = 300, b2 = 460;
  for (const y of [b1, b2]) {
    o.push(rect(tx - 8, y - 4, tw + 16, 8, C.rust, C.ink, 2, 3));
  }
  o.push(t(tx - 16, b1 + 5, 'upper band', { size: 15, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(tx - 16, b2 + 5, 'lower band', { size: 15, weight: 700, anchor: 'end', fill: C.rust }));
  // ball path
  o.push(dot(tx + tw / 2, 215, '#7a7f86', 11));
  o.push(arrow(tx + tw / 2, 232, tx + tw / 2, 284, { color: C.ink, w: 3 }));
  o.push(arrow(tx + tw / 2, 320, tx + tw / 2, 440, { color: C.tealDark, marker: 'ahT', w: 3 }));
  // distance between bands
  o.push(arrow(tx + tw + 50, b1, tx + tw + 50, b2, { color: C.ink, w: 2.5 }));
  o.push(arrow(tx + tw + 50, b2, tx + tw + 50, b1, { color: C.ink, w: 2.5 }));
  o.push(t(tx + tw + 66, (b1 + b2) / 2 - 8, 'longer gap than', { size: 15, weight: 700 }));
  o.push(t(tx + tw + 66, (b1 + b2) / 2 + 12, '0.300 m, or use', { size: 15, weight: 700 }));
  o.push(t(tx + tw + 66, (b1 + b2) / 2 + 32, 'light gates', { size: 15, weight: 700 }));
  // gap from surface to upper band
  o.push(arrow(tx + tw + 50, surf, tx + tw + 50, b1, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(arrow(tx + tw + 50, b1, tx + tw + 50, surf, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
  o.push(t(tx + tw + 66, 232, 'at least 10 cm,', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(tx + tw + 66, 252, 'so v is terminal', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(tx + tw + 66, 272, 'before timing', { size: 15, weight: 700, fill: C.tealDark }));
  // thermometer
  o.push(rect(150, 240, 14, 200, '#ffffff', C.ink, 2.5, 7));
  o.push(`<circle cx="157" cy="452" r="14" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(rect(153, 330, 8, 110, C.rust, 'none', 0, 4));
  o.push(t(157, 226, 'Thermometer:', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(157, 244 - 2, '', {}));
  o.push(t(157, 484, 'keep oil at a', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(157, 502, 'constant temperature', { size: 14, anchor: 'middle', fill: C.muted }));
  // micrometer tag
  o.push(t(60, 140, 'Ball diameter:', { size: 16, weight: 700 }));
  o.push(t(60, 162, 'micrometer, e.g. 2.00 mm', { size: 15, fill: C.muted }));
  o.push(t(620, 470, 'View the bands at eye level,', { size: 15, weight: 700 }));
  o.push(t(620, 490, 'or film the fall against a scale', { size: 15, weight: 700 }));
  o.push(t(620, 510, '(no parallax)', { size: 15, weight: 700 }));
  const n = note(60, 560, 780, [
    'Each improvement is paired with a reason.',
    'Micrometer: a ruler’s 0.5 mm is 25% of a 2 mm ball.',
    'Longer gap or light gates: 0.15 s of reaction time on a 1.0 s interval is about 15%.',
    'Constant temperature: viscosity changes with temperature.',
  ]);
  o.push(n.svg);
  return svg(W, 560 + n.height + 40, 'Improving the falling-ball experiment', o.join('\n'));
}

export const figures = [
  { name: '01-micrometer-reading', after: '## Reading a micrometer to the correct significant figures', svg: micrometer(),
    alt: 'Diagram of a micrometer sleeve and thimble. The sleeve shows the 3 millimetre mark and the half-millimetre mark beyond it; the thimble reads 41. The reading is 3 plus 0.5 plus 0.41, which is 3.91 millimetres. Missing the half-millimetre mark would give the wrong value 3.41 millimetres.',
    caption: 'Sleeve 3 mm + half-mm 0.5 + thimble 0.41 = 3.91 mm.' },
  { name: '02-spot-the-odd-result', after: '## Worked example: a falling-ball experiment', svg: outlier(),
    alt: 'Bar chart of v divided by d squared for four steel balls of diameter 2, 3, 4 and 5 millimetres: 0.0120, 0.0119, 0.0128 and 0.0120. The 4 millimetre bar is about 6 percent above the others and is flagged as the inconsistent reading to repeat, not delete.',
    caption: 'If v ∝ d², v ÷ d² is constant: the 4 mm result stands out.' },
  { name: '03-falling-ball-improved', after: '## Improvements using additional apparatus', svg: ball(),
    alt: 'Diagram of a tall tube of oil with a ball falling between two bands. The upper band is at least 10 centimetres below the oil surface so the ball reaches terminal velocity before timing; the gap between bands is longer, with light gates as an option. A thermometer keeps the oil at constant temperature and the bands are viewed at eye level.',
    caption: 'Upper band well below the surface, a longer timed gap, and a thermometer.' },
];
