// Figure for Cambridge A Level Mathematics 9709, 6.4 Sampling and estimation: the distribution of the sample mean (the notes' "six things to recall", points 2-4).
// Both curves are normal and share the mean mu; the curve for the sample mean has standard deviation sigma/sqrt(n).
import { svg, panel, t, C } from '../style.mjs';
import { dash, line } from '../shapes.mjs';
import { W, frame, curve, area, normPdf, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-sampling-and-estimation';

function sampleMean() {
  const n = 4, sigma = 1, se = sigma / Math.sqrt(n);          // illustrative n = 4: the curve is half as wide
  near(se, 0.5);
  const fX = normPdf(0, sigma), fM = normPdf(0, se);
  const g = frame(100, 420, 700, 280, -3.5, 3.5, 0, 0.85);
  const o = [];
  o.push(area(g, fM, () => 0, -3.5, 3.5, C.teal, { opacity: 0.55 }));
  o.push(curve(g, fX, -3.5, 3.5, { stroke: C.rust, w: 5 }));
  o.push(curve(g, fM, -3.5, 3.5, { stroke: C.blue, w: 5 }));
  o.push(`<line x1="${g.X(-3.5)}" y1="${g.Y(0)}" x2="${g.X(3.5)}" y2="${g.Y(0)}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(dash(g.X(0), g.Y(0), g.X(0), g.Y(fM(0)), C.olive, 2.5));
  o.push(t(g.X(0), g.Y(0) + 28, 'μ', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  // standard deviation markers
  o.push(line(g.X(0), g.Y(fX(sigma)), g.X(sigma), g.Y(fX(sigma)), C.rust, 3));
  o.push(t(g.X(sigma / 2), g.Y(fX(sigma)) - 10, 'σ', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(line(g.X(0), g.Y(fM(se)), g.X(se), g.Y(fM(se)), C.blue, 3));
  o.push(t(g.X(se) + 16, g.Y(fM(se)) + 6, 'σ/√n', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(g.X(-3.4), g.Y(0.15), 'X ~ N(μ, σ²)', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(g.X(-3.4), g.Y(0.15) + 24, 'one observation', { size: 15, fill: C.rust }));
  o.push(t(g.X(3.4), g.Y(0.7), 'sample mean ~ N(μ, σ²/n)', { size: 19, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(g.X(3.4), g.Y(0.7) + 24, 'mean of n observations: narrower', { size: 15, fill: C.blue, anchor: 'end' }));
  o.push(panel(60, 480, 780, 190));
  const L = (y, s, o2 = {}) => t(80, y, s, { size: 17, ...o2 });
  o.push(L(514, 'The sample mean is a random variable: E = μ and variance σ²/n.', { weight: 700 }));
  o.push(L(544, 'Its standard deviation σ/√n is often called the standard error.'));
  o.push(L(574, 'If X is normal, the sample mean ~ N(μ, σ²/n) exactly, whatever n is.', { fill: C.tealDark, weight: 700 }));
  o.push(L(604, 'If X is not normal (or unknown) and n is large, the Central Limit Theorem', { fill: C.rust, weight: 700 }));
  o.push(L(630, 'gives sample mean ≈ N(μ, σ²/n).', { fill: C.rust, weight: 700 }));
  o.push(L(658, 'The curves are drawn for n = 4 only to show the narrowing.', { size: 14, fill: C.muted }));
  return svg(W, 700, 'The distribution of the sample mean', o.join('\n'));
}

export const figures = [
  { name: '01-sample-mean-distribution', after: '## The sample mean as a random variable', svg: sampleMean(),
    alt: 'Two bell curves centred on the same mean mu. The wider curve is X, normal with variance sigma squared. The narrower, taller curve is the sample mean, normal with variance sigma squared over n, so its standard deviation sigma over root n is the standard error. The curves are drawn for n equal to 4 only to show the narrowing. Text notes that the result is exact for a normal X, and approximate for large n by the Central Limit Theorem.',
    caption: 'The sample mean has the same centre as X but standard deviation σ/√n.' },
];
