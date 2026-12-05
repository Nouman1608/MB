// Figure for AQA A-level Chemistry 7405, pH curves, titrations and indicators: two titration curves and indicator ranges.
import { C, t, tc, rect, arrow, line, finish, path } from './_aqa-chem-helpers.mjs';
import { spline, splineTail } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-ph-curves-titrations-and-indicators';
const X0 = 110, XW = 600, Y0 = 480, YH = 300; // 0-50 cm3, pH 0-14
const X = (v) => X0 + (v / 50) * XW, Y = (p) => Y0 - (p / 14) * YH;
const P = (a) => a.map(([v, p]) => [X(v), Y(p)]);
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Schematic sketch: 25.0 cm³ of 0.100 mol dm⁻³ acid, 0.100 mol dm⁻³ base added', { size: 18, weight: 700, fill: C.tealDark }));
  // indicator bands
  o.push(`<rect x="${X0}" y="${Y(4.4)}" width="${XW}" height="${Y(3.1) - Y(4.4)}" fill="#e8c9b0" opacity="0.65"/>`);
  o.push(`<rect x="${X0}" y="${Y(10)}" width="${XW}" height="${Y(8.3) - Y(10)}" fill="#e6bcd0" opacity="0.65"/>`);
  o.push(t(X0 + XW + 12, Y(3.75) - 2, 'Methyl orange', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X0 + XW + 12, Y(3.75) + 16, 'pH 3.1 to 4.4', { size: 15, fill: C.rust }));
  o.push(t(X0 + XW + 12, Y(9.15) - 2, 'Phenolphthalein', { size: 15, weight: 700, fill: '#8a3b64' }));
  o.push(t(X0 + XW + 12, Y(9.15) + 16, 'pH 8.3 to 10.0', { size: 15, fill: '#8a3b64' }));
  // axes
  o.push(arrow(X0, Y0, X0 + XW + 6, Y0, { w: 3 })); o.push(arrow(X0, Y0, X0, Y0 - YH - 14, { w: 3 }));
  [0, 7, 14].forEach((p) => o.push(tc(X0 - 18, Y(p) + 6, String(p), { size: 16 })));
  [0, 12.5, 25, 50].forEach((v) => o.push(tc(X(v), Y0 + 24, String(v), { size: 16 })));
  o.push(tc(X0 + XW / 2, Y0 + 52, 'Volume of base added / cm³', { size: 16, weight: 700 }));
  o.push(`<text x="64" y="${Y0 - YH / 2}" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 64 ${Y0 - YH / 2})">pH</text>`);
  // strong acid + strong base
  o.push(path(spline(P([[0, 1], [10, 1.4], [20, 2.0], [24.9, 3.7]])) + ` L${X(25.1)},${Y(10.3)} ` + splineTail(P([[25.1, 10.3], [27, 11.6], [32, 12.4], [50, 13]])), { stroke: C.tealDark, w: 4 }));
  o.push(`<circle cx="${X(25)}" cy="${Y(7)}" r="7" fill="${C.tealDark}" stroke="${C.ink}" stroke-width="2"/>`);
  o.push(t(X(25) + 16, Y(7) + 6, 'equivalence pH 7', { size: 15, weight: 700, fill: C.tealDark }));
  // weak acid + strong base
  o.push(path(spline(P([[0, 2.9], [3, 3.9], [12.5, 4.8], [22, 5.8], [24.7, 7]])) + ` L${X(25)},${Y(8.7)} L${X(25.3)},${Y(10)} ` + splineTail(P([[25.3, 10], [27, 11.4], [32, 12.3], [50, 12.9]])), { stroke: C.rust, w: 4 }));
  o.push(`<circle cx="${X(25)}" cy="${Y(8.7)}" r="7" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>`);
  o.push(t(X(25) - 16, Y(8.7) + 6, 'equivalence pH about 8.7', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(`<circle cx="${X(12.5)}" cy="${Y(4.8)}" r="6" fill="#ffffff" stroke="${C.rust}" stroke-width="3"/>`);
  o.push(line(X(12.5), Y(4.8) - 8, X(12.5), Y(4.8) - 40, C.rust, 2));
  o.push(tc(X(12.5), Y(4.8) - 50, 'half-equivalence: pH = pKa', { size: 15, weight: 700, fill: C.rust }));
  // legend
  o.push(line(440, 436, 480, 436, C.tealDark, 5)); o.push(t(490, 442, 'Strong acid + strong base: starts at pH 1', { size: 14 }));
  o.push(line(440, 462, 480, 462, C.rust, 5)); o.push(t(490, 468, 'Weak acid + strong base: starts at about pH 2.9', { size: 14 }));
  return finish(o, 580, 'Titration curves and indicator ranges', ['The indicator range must fall inside the vertical section. Strong acid + strong base: vertical section about 3.7 to 10.3. Weak acid + strong base: about 7 to 10, so phenolphthalein suits it and methyl orange does not.']);
}
export const figures = [{ name: '01-curves-and-indicators', after: '## The four curves', svg: fig(),
  alt: 'Schematic pH against volume of base added for 25.0 cm3 of 0.100 mol per dm3 acid. The strong acid with strong base curve starts at pH 1, has a vertical section from about 3.7 to 10.3 and equivalence at pH 7. The weak acid with strong base curve starts at about pH 2.9, has a buffer region where half-equivalence is pH = pKa, a vertical section from about 7 to 10, and equivalence at about pH 8.7. Shaded bands mark the indicator ranges: methyl orange pH 3.1 to 4.4 and phenolphthalein pH 8.3 to 10.0.',
  caption: 'Titration curves for a strong and a weak acid with a strong base, with the methyl orange and phenolphthalein ranges.' }];
