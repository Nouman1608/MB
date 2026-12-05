// Cambridge O Level Mathematics 4024 powers and roots: estimating the square root of 50 between 7 and 8 (notes table; 7.07 is quoted in the notes).
import { assert, C, svg, panel, t, cart, markPoint, curve, dash, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-powers-and-roots';
export const notesAfter = '## Estimating a root';
export const needles = ['√50', '49 < 50 < 64'];

assert.ok(49 < 50 && 50 < 64 && 7 * 7 === 49 && 8 * 8 === 64);
const r50 = Math.sqrt(50); assert.equal(+r50.toFixed(2), 7.07);
const g = cart({ ox: 110, oy: 480, sx: 150, sy: 8, xmin: 6, xmax: 9, ymin: 36, ymax: 81, xstep: 1, ystep: 9, size: 15, edge: true, grid: true });
// cart() places the axes at x = 0 / y = 0 (off the plot here), so draw the frame explicitly
const X = (x) => 110 + (x - 6) * 150, Y = (y) => 510 - (y - 36) * 8;
const o = [];
for (let v = 36; v <= 81; v += 9) { o.push(`<line x1="${X(6)}" y1="${Y(v)}" x2="${X(9)}" y2="${Y(v)}" stroke="#dbe5e3" stroke-width="1.5"/>`); o.push(t(X(6) - 10, Y(v) + 5, String(v), { size: 15, anchor: 'end', fill: C.muted })); }
for (let v = 6; v <= 9; v++) { o.push(`<line x1="${X(v)}" y1="${Y(36)}" x2="${X(v)}" y2="${Y(81)}" stroke="#dbe5e3" stroke-width="1.5"/>`); o.push(t(X(v), Y(36) + 24, String(v), { size: 15, anchor: 'middle', fill: C.muted })); }
o.push(`<line x1="${X(6)}" y1="${Y(36)}" x2="${X(9)}" y2="${Y(36)}" stroke="${C.ink}" stroke-width="2.5"/><line x1="${X(6)}" y1="${Y(36)}" x2="${X(6)}" y2="${Y(81)}" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(t(X(9), Y(36) + 52, 'x', { size: 18, weight: 700, anchor: 'end', italic: true }));
o.push(t(X(6) + 6, Y(81) - 12, 'y = x² (axes start at x = 6 and y = 36)', { size: 17, weight: 700 }));
o.push(curve((x) => x * x, 6, 9, X, Y, { stroke: C.blue, w: 4.5, ymax: 81, n: 120 }));
o.push(`<line x1="${X(6)}" y1="${Y(50)}" x2="${X(r50)}" y2="${Y(50)}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`);
o.push(`<line x1="${X(r50)}" y1="${Y(50)}" x2="${X(r50)}" y2="${Y(36)}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`);
o.push(markPoint({ X, Y }, 7, 49, '(7, 49)', { dx: 28, dy: 30 }));
o.push(markPoint({ X, Y }, 8, 64, '(8, 64)', { dx: -14, dy: -14, anchor: 'end' }));
o.push(t(X(6) + 14, Y(50) - 10, 'y = 50', { size: 18, weight: 700, fill: C.rust }));
o.push(t(X(r50) + 12, Y(40), 'x = 7.07', { size: 18, weight: 700, fill: C.rust }));
o.push(panel(600, 200, 270, 330));
const rows = [['Estimate √50', 700, 20, C.ink], ['49 < 50 < 64', 400, 19, C.ink], ['7² < 50 < 8²', 400, 19, C.ink], ['7 < √50 < 8', 700, 20, C.tealDark], ['√50 is a little over 7', 400, 17, C.ink], ['(7.07)', 400, 17, C.ink]];
const ys = [245, 292, 330, 375, 425, 450];
rows.forEach(([s, w, sz, f], i) => o.push(t(620, ys[i], s.replace(/</g, '&lt;'), { size: sz, weight: w, fill: f })));
export const figures = [fig('01-estimating-a-root', '## Estimating roots between integers',
  svg(W, 650, 'Estimating a square root', o.join('\n'), '50 lies between the squares 49 and 64'),
  'A graph of y equals x squared for x from 6 to 9 passing through (7, 49) and (8, 64). A dashed line at y equals 50 meets the curve at x about 7.07, so the square root of 50 is between 7 and 8, a little over 7.',
  'Since 49 < 50 < 64, √50 lies between 7 and 8; on the graph of y = x² the height 50 gives x = 7.07, a little over 7.')];
