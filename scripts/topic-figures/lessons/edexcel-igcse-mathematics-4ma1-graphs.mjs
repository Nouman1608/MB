// Edexcel IGCSE Mathematics A (4MA1) 3.3 (Higher): y = sin x and y = cos x on 0 to 360 degrees, with the maxima and minima printed in the notes.
import { assert, C, svg, t, line, polyline, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-graphs';

const rad = (d) => (d * Math.PI) / 180;
const near = (a, b) => Math.abs(a - b) < 1e-9;
assert.ok(near(Math.sin(rad(90)), 1) && near(Math.sin(rad(270)), -1));
assert.ok(near(Math.cos(rad(0)), 1) && near(Math.cos(rad(360)), 1) && near(Math.cos(rad(180)), -1));
assert.ok(near(Math.sin(rad(360)), 0) && near(Math.sin(rad(0)), 0)); // period 360
const x0 = 120, y0 = 300, sx = 650 / 360, sy = 125;
const X = (d) => x0 + d * sx, Y = (v) => y0 - v * sy;
const o = [], late = [];
o.push(panel(20, 105, 860, 455, '#ffffff'));
for (const v of [-1, 1]) o.push(line(x0, Y(v), X(360), Y(v), '#d5dedc', 1.5));
o.push(line(x0 - 14, Y(0), X(360) + 20, Y(0), C.ink, 2.5), line(x0, Y(1) - 12, x0, Y(-1) + 28, C.ink, 2.5));
for (const d of [0, 90, 180, 270, 360]) { o.push(line(X(d), Y(0) - 6, X(d), Y(0) + 6, C.ink, 2.5)); if (d) { late.push(`<text x="${X(d)}" y="${Y(-1) + 38}" font-size="16" font-weight="700" fill="${C.muted}" text-anchor="middle">${d}°</text>`); late.push(line(X(d), Y(-1) + 4, X(d), Y(-1) + 14, C.muted, 2)); o.push(`<line x1="${X(d)}" y1="${Y(1)}" x2="${X(d)}" y2="${Y(-1) + 14}" stroke="#e3eae9" stroke-width="1.5" stroke-dasharray="5 5"/>`); } }
o.push(t(x0 - 12, Y(1) + 6, '1', { size: 16, anchor: 'end', fill: C.muted }), t(x0 - 12, Y(-1) + 6, '−1', { size: 16, anchor: 'end', fill: C.muted }));
const curve = (f, col) => { const p = []; for (let d = 0; d <= 360; d += 3) p.push([X(d), Y(f(rad(d)))]); return polyline(p, col, 4.5); };
o.push(curve(Math.sin, C.tealDark), curve(Math.cos, C.rust));
const dotAt = (d, v, col) => `<circle cx="${X(d)}" cy="${Y(v)}" r="7" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`;
o.push(dotAt(90, 1, C.tealDark), dotAt(270, -1, C.tealDark), dotAt(0, 1, C.rust), dotAt(180, -1, C.rust), dotAt(360, 1, C.rust));
o.push(...late);
o.push(line(150, 130, 190, 130, C.tealDark, 5), t(198, 136, 'y = sin x', { size: 18, weight: 700, fill: C.tealDark }));
o.push(line(330, 130, 370, 130, C.rust, 5), t(378, 136, 'y = cos x', { size: 18, weight: 700, fill: C.rust }));
o.push(t(600, 162, 'dots: max and min of that curve', { size: 14, fill: C.muted }));
o.push(t(560, 136, 'Higher tier only', { size: 17, weight: 700, fill: C.olive }));
o.push(t(70, 500, 'sin x: max 1 at 90°, min −1 at 270°, period 360°', { size: 18, weight: 700, fill: C.tealDark }));
o.push(t(70, 530, 'cos x: max 1 at 0° and 360°, min −1 at 180°', { size: 18, weight: 700, fill: C.rust }));
export const figures = [fig('01-sine-and-cosine-graphs', '## Higher tier only',
  svg(W, 585, 'Sine and cosine graphs (Higher)', o.join('\n')),
  'The graphs of y = sin x and y = cos x for x from 0 to 360 degrees. Sine has a maximum of 1 at 90 degrees and a minimum of −1 at 270 degrees. Cosine has maxima of 1 at 0 and 360 degrees and a minimum of −1 at 180 degrees.',
  'Higher tier only: y = sin x has its maximum 1 at 90° and minimum −1 at 270°; y = cos x has maximum 1 at 0° and 360° and minimum −1 at 180°; both repeat every 360°.')];
