// IB AA 1.10 extended binomial theorem: (1 + x)^(1/2) and its first terms, valid for |x| < 1 (notes' standard expansions).
import { C, S, ibfig, t, line, dash, halo, panel, ck, near, ok, frame, curve, rect, sp } from './_ib-aa-c1.mjs';
import { keyLine } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-10';
const f = (x) => Math.sqrt(1 + x);
const S1 = () => 1, S2 = (x) => 1 + x / 2, S3 = (x) => 1 + x / 2 - x * x / 8, S4 = (x) => 1 + x / 2 - x * x / 8 + x ** 3 / 16;
// the series really approximates the function: error shrinks as terms are added near x = 0.5
for (const x of [0.2, 0.5, -0.5]) { ok(Math.abs(f(x) - S4(x)) < Math.abs(f(x) - S3(x))); ok(Math.abs(f(x) - S3(x)) < Math.abs(f(x) - S2(x))); }
// notes' coefficients: (1/2)(-1/2)/2! = -1/8 and (1/2)(-1/2)(-3/2)/3! = 1/16
ck((0.5 * -0.5) / 2, -1 / 8); ck((0.5 * -0.5 * -1.5) / 6, 1 / 16);
near(S3(0.02), 1.00995, 1e-9); // notes' self-test 12
const g = frame({ ox: 295, oy: 440, sx: 150, sy: 150, xmin: -1.5, xmax: 1.6, ymin: 0, ymax: 2, lx: 0.5, ly: 0.5, gx: 0.5, gy: 0.5 });
const { X, Y } = g;
const o = [g.base];
// validity band |x| < 1 (closed rectangle) and its dashed edges
o.push(`<path d="M${X(-1)},${Y(2)}L${X(1)},${Y(2)}L${X(1)},${Y(0)}L${X(-1)},${Y(0)}Z" fill="${C.tealLight}" opacity="0.7"/>`);
o.push(dash(X(-1), Y(2), X(-1), Y(0), C.tealDark, 2.5), dash(X(1), Y(2), X(1), Y(0), C.tealDark, 2.5));
const cols = { S1: C.muted, S2: C.mustard, S3: C.rust, S4: C.blue };
o.push(g.clipped(
  curve(S1, -1, 1, X, Y, cols.S1, { w: 3 }) + curve(S2, -1, 1, X, Y, cols.S2, { w: 3.5 }) + curve(S3, -1, 1, X, Y, cols.S3, { w: 3.5 }) + curve(S4, -1, 1, X, Y, cols.S4, { w: 3.5 }) +
  curve(f, -1, 1.6, X, Y, C.ink, { w: 5, step: 0.005 })));
o.push(g.labels);
o.push(t(X(-0.5), Y(2) + 26, '|x| &lt; 1:', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }), t(X(-0.5), Y(2) + 46, 'series valid', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
const px = 560; let y = 130;
o.push(panel(px, y - 10, 320, 300, '#ffffff'));
o.push(t(px + 20, y + 22, 'Terms of (1 + x)' + sp('^(1/2)'), { size: 19, weight: 700, fill: C.tealDark }));
const items = [[C.ink, 5, 'exact: √(1 + x)'], [cols.S1, 3, '1'], [cols.S2, 3.5, '1 + x/2'], [cols.S3, 3.5, '1 + x/2 − x²/8'], [cols.S4, 3.5, '1 + x/2 − x²/8 + x³/16']];
items.forEach(([c, w, lab], i) => { o.push(keyLine(px + 20, y + 62 + i * 38, c, w), t(px + 66, y + 68 + i * 38, lab, { size: 17 })); });
o.push(t(px + 20, y + 270, 'The series is valid for |x| &lt; 1.', { size: 17, weight: 700 }));
export const figures = [ibfig('01-binomial-series', '## Extending the binomial theorem to n ∈ ℚ',
  S(530, 'The series for √(1 + x) and where it is valid', o.join('\n')),
  'Graph of y = √(1 + x) with the partial sums 1, 1 + x/2, 1 + x/2 − x²/8 and 1 + x/2 − x²/8 + x³/16 drawn on the interval −1 < x < 1, shaded as the interval of validity. Each extra term follows the curve more closely.',
  'The binomial series for (1 + x)^(1/2): 1 + x/2 − x²/8 + x³/16 − …, valid for |x| < 1; more terms hug the curve √(1 + x).')];
