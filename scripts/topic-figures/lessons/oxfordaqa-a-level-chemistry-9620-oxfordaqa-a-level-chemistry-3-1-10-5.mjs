// Figure for OxfordAQA A-level Chemistry 9620 3.1.10.5 pH curves: strong acid and weak acid titrated with a strong base (equal concentrations).
import { C, t, tc, rect, finish, arrow, line, dash, circ } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-10-5';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 560, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 150, y0 = 600, W = 560, H = 380; // pH 0..14, v 0..2
  const X = (v) => x0 + (v / 2) * W, Y = (p) => y0 - (p / 14) * H;
  // curves
  const strong = (v) => { if (Math.abs(v - 1) < 1e-9) return 7; if (v < 1) return -Math.log10(0.1 * (1 - v) / (1 + v)); const oh = 0.1 * (v - 1) / (1 + v); return 14 + Math.log10(oh); };
  const Ka = 1e-5;
  const weak = (v) => {
    if (v < 1 - 1e-9) { const ha = 0.1 * (1 - v) / (1 + v), a = 0.1 * v / (1 + v); const b = Ka + a; const h = (-b + Math.sqrt(b * b + 4 * Ka * ha)) / 2; return -Math.log10(h); }
    if (Math.abs(v - 1) < 1e-9) return 8.85;
    return strong(v);
  };
  const vs = []; for (let v = 0.001; v <= 2.0001; v += 0.005) vs.push(+v.toFixed(3));
  const dense = [0.9, 0.95, 0.98, 0.99, 0.995, 1, 1.005, 1.01, 1.02, 1.05, 1.1];
  const all = [...new Set([...vs, ...dense])].sort((a, b) => a - b);
  const pth = (f) => all.map((v, i) => `${i ? 'L' : 'M'}${X(v).toFixed(1)},${Y(f(v)).toFixed(1)}`).join(' ');
  o.push(arrow(x0, y0, x0 + W + 40, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - H - 20, { w: 3 }));
  o.push(tc(x0 + W / 2, y0 + 56, 'Volume of strong base added', { size: 17, weight: 700 }));
  o.push(`<text x="${x0 - 70}" y="${y0 - H / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 70} ${y0 - H / 2})">pH</text>`);
  [3, 7, 11].forEach((p) => { o.push(line(x0 - 8, Y(p), x0, Y(p), C.ink, 2.5)); o.push(t(x0 - 40, Y(p) + 6, String(p), { size: 16, weight: 700 })); });
  o.push(dash(x0, Y(7), X(1), Y(7), C.panelEdge, 2));
  o.push(dash(X(1), y0, X(1), Y(11.5), C.muted, 2.5)); o.push(tc(X(1), y0 + 26, 'equivalence volume', { size: 15, weight: 700 }));
  o.push(`<path d="${pth(weak)}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`);
  o.push(`<path d="${pth(strong)}" fill="none" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round" stroke-dasharray="14 7"/>`);
  // half-equivalence on weak curve
  o.push(dash(X(0.5), y0, X(0.5), Y(weak(0.5)), C.rust, 2)); o.push(dash(x0, Y(weak(0.5)), X(0.5), Y(weak(0.5)), C.rust, 2));
  o.push(circ(X(0.5), Y(weak(0.5)), 7, C.rust, C.ink, 2));
  o.push(tc(X(0.5), y0 + 26, 'half-equivalence', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X(0.5) + 14, Y(weak(0.5)) + 28, 'pH = pKa', { size: 16, weight: 700, fill: C.rust }));
  // equivalence dots
  o.push(circ(X(1), Y(7), 7, C.ink, C.ink, 2)); o.push(circ(X(1), Y(8.85), 7, C.rust, C.ink, 2));
  o.push(t(X(1) + 16, Y(7) + 22, 'strong + strong: equivalence pH 7', { size: 15, weight: 700 }));
  o.push(t(X(1) + 16, Y(8.85) + 22, 'weak + strong: above 7', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X(1.3), Y(13.4) + 8, 'after equivalence the two curves coincide', { size: 15, fill: C.muted }));
  // key
  o.push(`<line x1="170" y1="160" x2="220" y2="160" stroke="${C.ink}" stroke-width="4.5" stroke-dasharray="14 7"/>`); o.push(t(232, 166, 'strong acid + strong base', { size: 16 }));
  o.push(`<line x1="170" y1="190" x2="220" y2="190" stroke="${C.rust}" stroke-width="4.5"/>`); o.push(t(232, 196, 'weak acid + strong base', { size: 16 }));
  return finish(o, 690, 'Titration curves with a strong base', ['Equal concentrations of the two acids need the same volume of base. The weak acid starts at a higher pH, has a buffer region, and its vertical section runs from about 7 to 11 (strong acid: about 3 to 11). The shape is illustrative.']);
}
export const figures = [{ name: '01-ph-curves', after: '## Explaining the four shapes', svg: fig(),
  alt: 'pH against volume of strong base added for a strong acid and a weak acid of equal concentration. Both reach equivalence at the same volume. The strong acid curve starts low, has a vertical section from about 3 to 11 and an equivalence pH of 7. The weak acid curve starts higher, has a buffer region where pH equals pKa at half-equivalence, a vertical section from about 7 to 11 and an equivalence pH above 7. After equivalence the curves coincide.',
  caption: 'Strong v weak acid titrated with a strong base: same equivalence volume; equivalence pH 7 for strong + strong, above 7 for weak + strong; pH = pKa at half-equivalence.' }];
