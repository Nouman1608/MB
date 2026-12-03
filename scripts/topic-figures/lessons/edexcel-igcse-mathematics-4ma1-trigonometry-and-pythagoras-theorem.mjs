// Edexcel IGCSE Mathematics A (4MA1) 4.8: hypotenuse, opposite and adjacent, with the ratios the notes say to learn.
import { assert, C, svg, t, line, poly, wedge, rightMark, note, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-trigonometry-and-pythagoras-theorem';

const th = 35; // illustrative angle; its size is not printed
const A = [110, 470], len = 330;
const B = [A[0] + len, A[1]];
const Cc = [B[0], A[1] - len * Math.tan((th * Math.PI) / 180)];
// right angle at B: BA . BC = 0
assert.ok(Math.abs((A[0] - B[0]) * (Cc[0] - B[0]) + (A[1] - B[1]) * (Cc[1] - B[1])) < 1e-9);
const o = [];
o.push(poly([A, B, Cc], C.tealLight, C.ink, 4));
o.push(rightMark(B, [-1, 0], [0, -1], 22));
o.push(wedge(A[0], A[1], 70, 0, th, C.cream, C.olive));
o.push(t(A[0] + 90, A[1] - 12, 'θ', { size: 24, weight: 700, fill: C.olive }));
o.push(t((A[0] + B[0]) / 2, A[1] + 36, 'adjacent', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(B[0] + 16, (B[1] + Cc[1]) / 2 + 6, 'opposite', { size: 20, weight: 700, fill: C.rust }));
const mx = (A[0] + Cc[0]) / 2, my = (A[1] + Cc[1]) / 2;
o.push(`<text x="${mx - 14}" y="${my - 14}" font-size="20" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(${-th} ${mx - 14} ${my - 14})">hypotenuse</text>`);
const n = note(600, 160, 280, [
  'Learn these (not on the sheet)',
  ['sin θ = opp / hyp', { weight: 700 }],
  ['cos θ = adj / hyp', { weight: 700 }],
  ['tan θ = opp / adj', { weight: 700 }],
  ['a² + b² = c²  (c = hypotenuse)', { fill: C.rust, weight: 700 }],
]);
o.push(n.svg);
['Opposite faces the angle θ.', 'Adjacent is next to θ and is', 'not the hypotenuse.', 'The hypotenuse is opposite the', 'right angle and is the longest side.'].forEach((s, i) => o.push(t(600, 160 + n.height + 34 + i * 24, s, { size: 16, fill: C.muted })));
export const figures = [fig('01-opp-adj-hyp', '## Right-angled trigonometry (both tiers)',
  svg(W, 560, 'Labelling a right-angled triangle', o.join('\n')),
  'A right-angled triangle with angle θ at the bottom left. The side facing θ is labelled opposite, the base next to θ is adjacent and the longest side is the hypotenuse. The ratios sin θ = opp/hyp, cos θ = adj/hyp and tan θ = opp/adj are listed.',
  'Label the hypotenuse, opposite and adjacent sides from the angle θ, then use sin θ = opp/hyp, cos θ = adj/hyp or tan θ = opp/adj.')];
