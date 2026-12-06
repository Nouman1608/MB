// IB AA 5.1: the notes' chord table for y = sqrt(x) at (4, 2).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, lineXY, rect } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-1';
const f = (x) => Math.sqrt(x);
const chord = (h) => (f(4 + h) - 2) / h;
const hs = [0.5, 0.1, 0.01], printed = [0.2426, 0.2485, 0.2498];
hs.forEach((h, i) => near(chord(h), printed[i], 5e-5, 'chord ' + h));
ck(f(4), 2);
const lim = 1 / (2 * Math.sqrt(4)); ck(lim, 0.25); // gradient of tangent at x = 4
for (const h of [-0.01, -0.1, -0.5]) near(chord(h), 0.25, 0.03); // left side agrees
const g = frame({ ox: 80, oy: 400, sx: 50, sy: 50, xmin: 0, xmax: 8, ymin: 0, ymax: 3.5, lx: 1, ly: 1 });
const { X, Y } = g;
const o = [g.base];
o.push(g.clipped(curve(f, 0, 8, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) + lineXY(g, lim, 2 - lim * 4, C.rust, 3.5, 1.5, 7.5)));
// chord to Q at h = 0.5 and its horizontal/vertical steps
const Q = [4.5, f(4.5)];
o.push(line(X(4), Y(2), X(Q[0]), Y(Q[1]), C.blue, 3.5));
o.push(dash(X(4), Y(2), X(4), Y(0), C.muted, 2), dash(X(Q[0]), Y(Q[1]), X(Q[0]), Y(0), C.muted, 2));
o.push(dot(X(4), Y(2), C.mustard, 8), dot(X(Q[0]), Y(Q[1]), C.cream, 7));
o.push(g.labels);
o.push(halo(X(3.8), Y(1.2), 'P(4, 2)', { size: 17, weight: 700, anchor: 'end' }));
o.push(halo(X(4.5) + 12, Y(Q[1]) + 22, 'Q (h = 0.5)', { size: 16, weight: 700, fill: C.blue }));
o.push(halo(X(7.9), Y(f(7.9)) - 14, 'y = √x', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(X(1.2), Y(2.3), 'tangent at P', { size: 16, weight: 700, fill: C.rust }));
// table panel
const px = 520, py = 120, pw = 360;
let tb = `<rect x="${px}" y="${py}" width="${pw}" height="250" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
tb += t(px + 20, py + 36, 'Chord gradient (√(4 + h) − 2)/h', { size: 18, weight: 700, fill: C.tealDark });
tb += t(px + 20, py + 74, 'h', { size: 18, weight: 700 }) + t(px + 130, py + 74, 'gradient of PQ', { size: 18, weight: 700 });
hs.forEach((h, i) => { const y = py + 114 + i * 40; tb += `<line x1="${px + 16}" y1="${y - 28}" x2="${px + pw - 16}" y2="${y - 28}" stroke="${C.panelEdge}" stroke-width="1.5"/>` + t(px + 20, y, String(h), { size: 19 }) + t(px + 130, y, printed[i].toFixed(4), { size: 19 }); });
tb += `<line x1="${px + 16}" y1="${py + 206}" x2="${px + pw - 16}" y2="${py + 206}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
tb += t(px + 20, py + 234, 'The gradients approach 0.25', { size: 19, weight: 700, fill: C.rust });
o.push(tb);
export const figures = [ibfig('01-chord-to-tangent', '## The gradient of a curve as a limit',
  S(470, 'Chord gradients approach the tangent gradient', o.join('\n')),
  'Graph of y = √x with the point P(4, 2), a chord to Q with h = 0.5 and the tangent at P with gradient 0.25. A table shows chord gradients 0.2426, 0.2485 and 0.2498 for h = 0.5, 0.1 and 0.01, approaching 0.25.',
  'The chord from P(4, 2) to (4 + h, √(4 + h)) has gradient 0.2426, 0.2485 and 0.2498 for h = 0.5, 0.1, 0.01, so the gradient at P is about 0.25.')];
