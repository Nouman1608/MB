// IB AA 5.7: concavity. Notes: f'' > 0 concave-up (tangents lie below the curve); f'' < 0 concave-down (tangents lie above). Examples e^x and ln x from the notes' table.
import { C, S, ibfig, t, halo, ck, near, ok, curve, frame, dot } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-7';
const e = Math.exp, ln = Math.log;
// second derivatives from the notes' table: (e^x)'' = e^x > 0; (ln x)'' = -1/x^2 < 0 (x > 0)
const num2 = (f, x) => (f(x + 1e-3) - 2 * f(x) + f(x - 1e-3)) / 1e-6;
for (const x of [-0.5, 0.5, 1.5]) { near(num2(e, x), e(x), 1e-3); ok(num2(e, x) > 0); }
for (const x of [0.5, 1.5, 3]) { near(num2(ln, x), -1 / (x * x), 1e-2); ok(num2(ln, x) < 0); }
// tangents: below the curve for e^x, above for ln x
const ptsE = [-0.5, 0.5, 1.5], ptsL = [0.5, 1.5, 3];
for (const a of ptsE) for (const x of [-0.9, 0, 1, 1.9]) ok(e(a) * (x - a + 1) <= e(x) + 1e-12);
for (const a of ptsL) for (const x of [0.2, 1, 2, 3.5]) ok(ln(a) + (x - a) / a >= ln(x) - 1e-12);
const yt = 185, yb = 455;
const gL = frame({ ox: 190, oy: 455, sx: 120, sy: 34, xmin: -1, xmax: 2, ymin: 0, ymax: 8, lx: 1, ly: 2, gy: 2, yl: 'y' });
const gR = frame({ ox: 500, oy: 319, sx: 120, sy: 68, xmin: 0, xmax: 3, ymin: -2, ymax: 2, lx: 1, ly: 1, yl: 'y' });
const o = [gL.base, gR.base];
const tanE = (a, c) => { const x0 = a - 0.7, x1 = a + 0.7; return `<line x1="${gL.X(x0).toFixed(1)}" y1="${gL.Y(e(a) * (x0 - a + 1)).toFixed(1)}" x2="${gL.X(x1).toFixed(1)}" y2="${gL.Y(e(a) * (x1 - a + 1)).toFixed(1)}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`; };
const tanL = (a, c) => { const x0 = a - 0.4 * a, x1 = a + 0.5 * a + 0.1; return `<line x1="${gR.X(x0).toFixed(1)}" y1="${gR.Y(ln(a) + (x0 - a) / a).toFixed(1)}" x2="${gR.X(x1).toFixed(1)}" y2="${gR.Y(ln(a) + (x1 - a) / a).toFixed(1)}" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`; };
o.push(gL.clipped(curve(e, -1, 2, gL.X, gL.Y, C.tealDark, { w: 4.5, step: 0.01 }) + ptsE.map((a) => tanE(a, C.rust)).join('')));
o.push(gR.clipped(curve(ln, 0.15, 3, gR.X, gR.Y, C.tealDark, { w: 4.5, step: 0.01 }) + ptsL.map((a) => tanL(a, C.rust)).join('')));
for (const a of ptsE) o.push(dot(gL.X(a), gL.Y(e(a)), C.mustard, 7));
for (const a of ptsL) o.push(dot(gR.X(a), gR.Y(ln(a)), C.mustard, 7));
o.push(gL.labels, gR.labels);
o.push(t(70, 130, 'f″(x) &gt; 0: concave-up', { size: 20, weight: 700, fill: C.tealDark }), t(70, 156, 'gradient increasing; tangents lie below the curve', { size: 15, fill: C.muted }));
o.push(t(500, 130, 'f″(x) &lt; 0: concave-down', { size: 20, weight: 700, fill: C.tealDark }), t(500, 156, 'gradient decreasing; tangents lie above the curve', { size: 15, fill: C.muted }));
o.push(halo(gL.X(-0.9), gL.Y(7.3), 'y = eˣ', { size: 17, weight: 700, fill: C.tealDark }));
o.push(halo(gR.X(1.7), gR.Y(-1.1), 'y = ln x', { size: 17, weight: 700, fill: C.tealDark }));
o.push(t(70, 515, 'f″ = eˣ, positive everywhere', { size: 16 }), t(500, 515, 'f″ = −1/x², negative everywhere', { size: 16 }));
export const figures = [ibfig('01-concavity', '## What the second derivative measures',
  S(540, 'Concave-up and concave-down', o.join('\n')),
  'Two graphs. On the left, y = eˣ is concave-up with three tangents that all lie below the curve. On the right, y = ln x is concave-down with three tangents that all lie above the curve.',
  'f″(x) > 0 means concave-up: the gradient increases and tangents lie below the curve (eˣ). f″(x) < 0 means concave-down: the gradient decreases and tangents lie above the curve (ln x).')];
