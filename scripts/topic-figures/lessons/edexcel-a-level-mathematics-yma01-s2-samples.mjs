// Figure for Edexcel IAL Maths YMA01 S2, Samples: the notes' sampling distribution of the largest value L in samples of size 3 from {1, 2, 3}.
import { C, W, fig, eq, t, line, rect, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s2-samples';

function maxOfThree() {
  const cdf = (m) => (m / 3) ** 3;
  const pr = [cdf(1), cdf(2) - cdf(1), cdf(3) - cdf(2)];
  eq(+(pr[0] * 27).toFixed(9), 1); eq(+(pr[1] * 27).toFixed(9), 7); eq(+(pr[2] * 27).toFixed(9), 19);
  eq(+(pr[0] + pr[1] + pr[2]).toFixed(9), 1);
  const x0 = 130, y0 = 500, bw = 120, gap = 60, H = 330;
  const X = (i) => x0 + i * (bw + gap);
  const o = [];
  o.push(line(x0 - 24, y0, X(2) + bw + 40, y0, C.ink, 3));
  o.push(line(x0 - 24, y0, x0 - 24, y0 - H - 20, C.ink, 3));
  o.push(t(x0 - 36, y0 - H - 36, 'probability', { size: 19, weight: 700 }));
  const labels = ['1/27', '7/27', '19/27'];
  pr.forEach((p, i) => {
    const h = p * H / (19 / 27);
    o.push(rect(X(i), y0 - h, bw, h, C.cream, C.ink, 2.5, 0));
    o.push(t(X(i) + bw / 2, y0 - h - 14, labels[i], { size: 24, weight: 700, anchor: 'middle' }));
    o.push(t(X(i) + bw / 2, y0 + 32, String(i + 1), { size: 22, weight: 700, anchor: 'middle' }));
  });
  o.push(t(X(2) + bw + 34, y0 + 32, 'L', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(60, 580, 'Large population of 1, 2, 3, equally likely; samples of size 3.', { size: 19 }));
  o.push(t(60, 614, pw('L is the largest value, and P(L ≤ m) = (m/3)^3.'), { size: 19 }));
  o.push(t(60, 652, 'P(L = 1) = 1/27,   P(L = 2) = 8/27 − 1/27 = 7/27,', { size: 19, weight: 700 }));
  o.push(t(60, 686, 'P(L = 3) = 1 − 8/27 = 19/27.', { size: 19, weight: 700 }));
  return fig(730, 'Sampling distribution of the largest value', o.join('\n'));
}

export const figures = [
  { name: '01-largest-of-three', after: '## Statistics and sampling distributions', svg: maxOfThree(),
    alt: 'A bar chart of the sampling distribution of the largest value L in a sample of three from a population of 1, 2 and 3, equally likely: P(L = 1) = 1/27, P(L = 2) = 7/27 and P(L = 3) = 19/27, using P(L ≤ m) = (m/3)³.',
    caption: 'Largest value L in samples of size 3 from 1, 2, 3 (equally likely): P(L = 1) = 1/27, P(L = 2) = 7/27, P(L = 3) = 19/27.' },
];
