// Cambridge O Level Mathematics 4024 statistical charts: stacked bar with boundaries 18, 30, 42 (notes example).
import { assert, C, svg, panel, t, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-statistical-charts-and-diagrams';
export const notesAfter = '## Bar charts checklist';
export const needles = ['18, 30 and 42'];

const bounds = [0, 18, 30, 42];
const secs = bounds.slice(1).map((b, i) => b - bounds[i]); assert.deepEqual(secs, [18, 12, 12]); assert.equal(secs.reduce((a, b) => a + b, 0), 42);
const y0 = 520, k = 8, bx = 150, bw = 150, cols = [C.blue, C.rust, C.tealDark];
const Y = (v) => y0 - v * k;
const o = [];
for (let v = 0; v <= 42; v += 6) {
  o.push(`<line x1="${bx - 40}" y1="${Y(v)}" x2="${bx + bw + 40}" y2="${Y(v)}" stroke="#dbe5e3" stroke-width="1.5"/>`);
  o.push(t(bx - 50, Y(v) + 5, v, { size: 15, anchor: 'end', fill: C.muted }));
}
o.push(`<line x1="${bx - 40}" y1="${y0}" x2="${bx + bw + 40}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(`<line x1="${bx - 40}" y1="${Y(42) - 10}" x2="${bx - 40}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5"/>`);
secs.forEach((s, i) => {
  o.push(`<rect x="${bx}" y="${Y(bounds[i + 1])}" width="${bw}" height="${s * k}" fill="${cols[i]}" fill-opacity="0.25" stroke="${cols[i]}" stroke-width="3"/>`);
  o.push(t(bx + bw / 2, Y((bounds[i] + bounds[i + 1]) / 2) + 8, s, { size: 26, weight: 700, anchor: 'middle', fill: cols[i] }));
  o.push(t(bx + bw + 60, Y((bounds[i] + bounds[i + 1]) / 2) + 6, `${bounds[i + 1]} − ${bounds[i]} = ${s}`, { size: 20, weight: 700, fill: cols[i] }));
});
o.push(t(bx + bw / 2, y0 + 32, 'one stacked bar', { size: 16, anchor: 'middle', fill: C.muted }));
o.push(t(bx - 50, Y(42) - 24, 'Frequency', { size: 17, weight: 700, italic: true, anchor: 'end' }));
o.push(panel(560, 170, 310, 270));
const rows = [['Composite (stacked) bar', 700, 20, C.ink], ['Boundaries at 18, 30 and 42', 400, 17, C.ink], ['Section = reading at its top', 400, 17, C.ink], ['− reading at its bottom', 400, 17, C.ink], ['Sections: 18, 12 and 12', 700, 19, C.tealDark], ['Total = 42', 700, 19, C.tealDark]];
const ys = [215, 258, 294, 320, 372, 412];
rows.forEach(([s, w, sz, f], i) => o.push(t(580, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-stacked-bar', '## Bar charts',
  svg(W, 580, 'Reading a composite (stacked) bar', o.join('\n'), 'A stacked bar with boundaries at 18, 30 and 42'),
  'A single stacked bar on a frequency scale starting at zero, with three coloured sections whose boundaries are at 18, 30 and 42. The sections are 18, 30 minus 18 which is 12, and 42 minus 30 which is 12, and the total is 42.',
  'In a stacked bar with boundaries at 18, 30 and 42 the sections are 18, 30 − 18 = 12 and 42 − 30 = 12, so the total is 42.')];
