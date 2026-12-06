// IB AA 3.10 compound angles: the notes' exact-value table (15, 75, 105 degrees) on the unit circle.
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, arrow, pol, arc, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-3-10';
const r2 = Math.sqrt(2), r3 = Math.sqrt(3), r6 = Math.sqrt(6), d2r = Math.PI / 180;
const rows = [
  { a: 15, sin: (r6 - r2) / 4, cos: (r6 + r2) / 4, tan: 2 - r3, col: C.rust, s: ['(√6 − √2)/4', '(√6 + √2)/4', '2 − √3'], split: '45° − 30°' },
  { a: 75, sin: (r6 + r2) / 4, cos: (r6 - r2) / 4, tan: 2 + r3, col: C.tealDark, s: ['(√6 + √2)/4', '(√6 − √2)/4', '2 + √3'], split: '45° + 30°' },
  { a: 105, sin: (r6 + r2) / 4, cos: (r2 - r6) / 4, tan: -2 - r3, col: C.blue, s: ['(√6 + √2)/4', '(√2 − √6)/4', '−2 − √3'], split: '60° + 45°' },
];
for (const r of rows) {
  near(Math.sin(r.a * d2r), r.sin, 1e-12); near(Math.cos(r.a * d2r), r.cos, 1e-12); near(Math.tan(r.a * d2r), r.tan, 1e-12);
  near(r.sin * r.sin + r.cos * r.cos, 1, 1e-12);
}
// consistency check printed in the notes: sin 75 = cos 15
near(rows[1].sin, rows[0].cos, 1e-12);
// compound-angle derivations recomputed
near(Math.sin(45 * d2r) * Math.cos(30 * d2r) - Math.cos(45 * d2r) * Math.sin(30 * d2r), rows[0].sin, 1e-12);
near(Math.cos(60 * d2r) * Math.cos(45 * d2r) - Math.sin(60 * d2r) * Math.sin(45 * d2r), rows[2].cos, 1e-12);
const cx = 270, cy = 420, R = 215;
const o = [];
// upper half of the unit circle (0 to 180 degrees), closed half-disc
const a0 = pol(cx, cy, R, 0), a1 = pol(cx, cy, R, 180);
o.push(`<path d="M${a0[0]},${a0[1]} A${R},${R} 0 0 0 ${a1[0]},${a1[1]} Z" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2"/>`);
o.push(arrow(cx - R - 24, cy, cx + R + 34, cy, { w: 2.5 }), arrow(cx, cy, cx, cy - R - 26, { w: 2.5 }));
o.push(`<path d="M${a0[0]},${a0[1]} A${R},${R} 0 0 0 ${a1[0]},${a1[1]}" fill="none" stroke="${C.muted}" stroke-width="2.5"/>`);
o.push(t(cx + R, cy + 26, '1', { size: 16, anchor: 'middle' }), t(cx - R, cy + 26, '−1', { size: 16, anchor: 'middle' }), t(cx, cy + 26, 'O', { size: 16, anchor: 'middle' }));
o.push(t(cx + R + 40, cy + 24, 'cos', { size: 17, weight: 700, italic: true, anchor: 'end' }), t(cx - 12, cy - R - 32, 'sin', { size: 17, weight: 700, italic: true, anchor: 'end' }));
for (const r of rows) {
  const p = pol(cx, cy, R, r.a);
  o.push(line(cx, cy, p[0], p[1], r.col, 4), dot(p[0], p[1], r.col, 8));
  const q = pol(cx, cy, R + 34, r.a);
  o.push(halo(q[0], q[1] + 6, r.a + '°', { size: 18, weight: 700, fill: r.col, anchor: 'middle' }));
}
o.push(t(cx, 150, 'Unit circle: point at angle θ is (cos θ, sin θ)', { size: 17, anchor: 'middle', fill: C.muted }));
const lines = [];
const px = 560, pw = 320;
let y = 112;
for (const r of rows) {
  const body = [[`sin ${r.a}° = ${r.s[0]}`, { size: 16 }], [`cos ${r.a}° = ${r.s[1]}`, { size: 16 }], [`tan ${r.a}° = ${r.s[2]}`, { size: 16 }]];
  const st = steps(px, y, pw, `${r.a}° = ${r.split}`, body, { size: 17, headFill: r.col });
  o.push(st.svg); y += st.h + 14;
}
export const figures = [ibfig('01-exact-values', '## Worked examples',
  S(Math.ceil(Math.max(y + 14, cy + 60)), 'Exact values from compound angles: 15°, 75° and 105°', o.join('\n')),
  'The upper half of the unit circle with rays at 15, 75 and 105 degrees, each drawn in its own colour, next to the exact sine, cosine and tangent of each angle: for 15 degrees sin is (√6 − √2)/4, for 75 degrees sin is (√6 + √2)/4, for 105 degrees cos is (√2 − √6)/4.',
  'Exact values built from 45° − 30°, 45° + 30° and 60° + 45°; each coloured ray matches the box of the same colour.')];
