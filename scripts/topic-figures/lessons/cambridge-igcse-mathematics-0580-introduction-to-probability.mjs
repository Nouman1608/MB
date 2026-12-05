// Cambridge IGCSE Mathematics 0580 introduction to probability: the notes' missing-probability reminder (coin 0.58 / 0.42; spinner 0.25, 0.4, 0.35).
import { C, S, fig, t, rect, line, ck, near, fits } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-introduction-to-probability';
export const needles = ['0.58', '0.42', '0.35'];
near(1 - 0.58, 0.42, 1e-9); near(1 - 0.25 - 0.4, 0.35, 1e-9); near(0.25 + 0.4, 0.65, 1e-9); near(1 - 0.65, 0.35, 1e-9);
const x0 = 80, W = 740;
const o = [];
const bar = (y, segs, cap) => {
  let s = t(450, y - 22, fits(cap, 20, 840, 700), { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  let acc = 0;
  for (const [name, p, fill] of segs) {
    const xa = x0 + acc * W, w = p * W;
    s += rect(xa, y, w, 64, fill, C.ink, 2.5);
    s += t(xa + w / 2, y + 28, name, { size: 19, weight: 700, anchor: 'middle' }) + t(xa + w / 2, y + 52, String(p), { size: 19, anchor: 'middle' });
    acc += p;
  }
  ck(+acc.toFixed(9), 1);
  return s;
};
o.push(bar(150, [['heads', 0.58, '#f3d2c0'], ['tails (1 − 0.58)', 0.42, '#dce9e7']], 'Biased coin: P(tails) = 1 − 0.58 = 0.42'));
o.push(bar(300, [['red', 0.25, '#f3d2c0'], ['blue', 0.4, '#c9d9ee'], ['green', 0.35, '#d5e6c3']], 'Three-colour spinner: P(green) = 1 − 0.65 = 0.35'));
// scale under the spinner bar: 0, 0.25, 0.65, 1
for (const v of [0, 0.25, 0.65, 1]) o.push(line(x0 + v * W, 364, x0 + v * W, 376, C.ink, 2.5) + t(x0 + v * W, 400, String(v), { size: 18, anchor: 'middle' }));
o.push(t(450, 446, 'All the probabilities of one trial add up to 1.', { size: 18, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-missing-probability', '## The complement: not A',
  S(480, 'Finding a missing probability', o.join('\n')),
  'Two bars, each of length 1. The first bar splits a biased coin into heads 0.58 and tails 1 − 0.58 = 0.42. The second splits a three-colour spinner into red 0.25, blue 0.4 and green 0.35, where 0.25 + 0.4 = 0.65 and 1 − 0.65 = 0.35.',
  'P(tails) = 1 − 0.58 = 0.42; P(green) = 1 − 0.65 = 0.35 when P(red) = 0.25 and P(blue) = 0.4.')];
