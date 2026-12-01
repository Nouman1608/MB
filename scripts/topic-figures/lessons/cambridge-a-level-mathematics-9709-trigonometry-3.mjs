// Figure for Cambridge A Level Mathematics 9709, 3.3 Trigonometry: graphs of sec and cosec (reciprocal graphs at a glance, from the notes).
import { svg, panel, t, C } from '../style.mjs';
import { dash, dot } from '../shapes.mjs';
import { W, frame, axesAt, curve, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-trigonometry-3';

const rad = (d) => (d * Math.PI) / 180;
const sec = (d) => 1 / Math.cos(rad(d));
const cosec = (d) => 1 / Math.sin(rad(d));

function recips() {
  // turning points stated in the notes
  near(sec(0), 1); near(sec(180), -1); near(cosec(90), 1); near(cosec(270), -1);
  const o = [];
  const panelFor = (x0, label, fn, base, asym, turns, color, sub) => {
    const g = frame(x0, 430, 340, 270, 0, 360, -4, 4);
    o.push(panel(x0 - 30, 112, 400, 372, '#ffffff'));
    o.push(t(x0 + 170, 166, sub, { size: 15, anchor: 'middle', weight: 700 }));
    o.push(t(x0 + 170, 142, label, { size: 22, weight: 700, anchor: 'middle', fill: color }));
    // vertical guides: asymptotes (rust) and labelled angles along the bottom
    [90, 180, 270, 360].forEach((a) => {
      const isAsym = asym.includes(a);
      o.push(dash(g.X(a), g.Y(3.5), g.X(a), g.Y(-3.8), isAsym ? C.rust : '#c9d6d4', isAsym ? 2.5 : 1.5));
      o.push(t(g.X(a), g.Y(-4) + 26, `${a}°`, { size: 14, anchor: 'middle', fill: C.muted }));
    });
    if (asym.includes(0)) o.push(dash(g.X(0) + 1, g.Y(3.5), g.X(0) + 1, g.Y(-3.8), C.rust, 2.5));
    o.push(t(g.X(0), g.Y(-4) + 26, '0°', { size: 14, anchor: 'middle', fill: C.muted }));
    o.push(axesAt(g, { xl: 'θ', yl: '', xlOff: [0, 34], ylOff: [0, 0] }));
    o.push(curve(g, base, 0, 360, { stroke: C.panelEdge, w: 3, ymin: -4, ymax: 4 }).replace(/stroke="#c9d6d4"/, 'stroke="#9fb5b0" stroke-dasharray="7 6"'));
    o.push(curve(g, fn, 0, 360, { n: 720, stroke: color, w: 4.5, ymin: -3.4, ymax: 3.4 }));
    turns.forEach(([a, v]) => o.push(dot(g.X(a), g.Y(v), C.mustard, 8)));
    return g;
  };
  const g1 = panelFor(60, 'y = sec θ', sec, (d) => Math.cos(rad(d)), [90, 270], [[0, 1], [180, -1], [360, 1]], C.blue, 'turning points (0°, 1), (180°, −1), (360°, 1)');
  const g2 = panelFor(480, 'y = cosec θ', cosec, (d) => Math.sin(rad(d)), [0, 180, 360], [[90, 1], [270, -1]], C.rust, 'turning points (90°, 1), (270°, −1)');
  o.push(panel(60, 506, 780, 150));
  const L = (y, s, o2 = {}) => t(80, y, s, { size: 17, ...o2 });
  o.push(L(540, 'sec θ:  undefined where cos θ = 0;  range ≤ −1 or ≥ 1;  period 360° (2π)', { fill: C.blue, weight: 700 }));
  o.push(L(574, 'cosec θ:  undefined where sin θ = 0;  range ≤ −1 or ≥ 1;  period 360° (2π)', { fill: C.rust, weight: 700 }));
  o.push(L(608, 'cot θ:  undefined where sin θ = 0;  range all real;  period 180° (π);  no turning points', { fill: C.tealDark, weight: 700 }));
  o.push(L(640, 'Rust dashed lines are asymptotes; dots are turning points; grey dashed curves are cos θ and sin θ.', { size: 15, fill: C.muted }));
  return svg(W, 690, 'The reciprocal graphs at a glance', o.join('\n'));
}

export const figures = [
  { name: '01-sec-and-cosec-graphs', after: '## The three reciprocal functions', svg: recips(),
    alt: 'Two graphs from 0 to 360 degrees. y equals sec theta has asymptotes at 90 and 270 degrees and turning points at (0, 1), (180, -1) and (360, 1). y equals cosec theta has an asymptote at 180 degrees and turning points at (90, 1) and (270, -1). A note lists where sec, cosec and cot are undefined, their ranges and their periods.',
    caption: 'sec θ and cosec θ have period 360° and ranges ≤ −1 or ≥ 1; cot θ has period 180° and no turning points.' },
];
