// IB AA 5.6: the notes' rule-choice drill as a decision chart (last operation decides the rule).
import { C, S, ibfig, t, panel, rect, arrow, fits, ck } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-6';
// numerical spot-checks of the three rules on the drill examples (derivative by central difference)
const d = (f, x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
const x0 = 0.7;
ck(Math.round(d((x) => Math.sin(Math.exp(x)), x0) * 1e5), Math.round(Math.cos(Math.exp(x0)) * Math.exp(x0) * 1e5));            // chain
ck(Math.round(d((x) => Math.exp(x) * Math.sin(x), x0) * 1e5), Math.round((Math.exp(x0) * Math.cos(x0) + Math.sin(x0) * Math.exp(x0)) * 1e5)); // product u v' + v u'
ck(Math.round(d((x) => Math.log(x) / (x + 1), x0) * 1e5), Math.round((((x0 + 1) * (1 / x0)) - Math.log(x0) * 1) / ((x0 + 1) ** 2) * 1e5)); // quotient (v u' - u v')/v^2
ck(Math.round(d((x) => (x ** 3 - x) / x ** 2, x0) * 1e5), Math.round((1 + 1 / (x0 * x0)) * 1e5)); // x - x^-1 -> 1 + x^-2
const cols = [
  { h: 'Chain', fill: C.tealDark, last: 'a function of an inner function', rule: 'f′(g(x)) × g′(x)', ex: 'sin(eˣ)', why: 'sine of an inner function' },
  { h: 'Product', fill: C.rust, last: 'two functions multiplied', rule: 'u v′ + v u′', ex: 'eˣ sin x', why: 'two functions multiplied' },
  { h: 'Quotient', fill: C.blue, last: 'one function divided by another', rule: '(v u′ − u v′)/v²', ex: '(ln x)/(x + 1)', why: 'one function divided by another' },
  { h: 'Simplify first', fill: C.olive, last: 'division by a single power of x', rule: 'no rule needed', ex: '(x³ − x)/x²', ex2: '= x − x⁻¹', why: 'then differentiate term by term' },
];
const w = 205, gap = 14, x0p = 20, top = 160;
let o = t(450, 112, 'The last operation decides the rule', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
cols.forEach((c, i) => {
  const x = x0p + i * (w + gap);
  o += panel(x, top, w, 372, '#ffffff', C.panelEdge);
  o += `<rect x="${x}" y="${top}" width="${w}" height="50" rx="14" fill="${c.fill}"/><rect x="${x}" y="${top + 30}" width="${w}" height="20" fill="${c.fill}"/>`;
  o += t(x + w / 2, top + 34, c.h, { size: 22, weight: 700, anchor: 'middle', fill: '#ffffff' });
  o += t(x + 14, top + 82, 'Last operation', { size: 14, fill: C.muted, weight: 700 });
  const words = c.last.split(' '); let lines = [''], li = 0;
  for (const wd of words) { if ((lines[li] + ' ' + wd).trim().length > 17) { lines.push(wd); li++; } else lines[li] = (lines[li] + ' ' + wd).trim(); }
  lines.forEach((l, k) => { o += t(x + 14, top + 106 + k * 22, fits(l, 17, w - 24), { size: 17 }); });
  o += t(x + 14, top + 196, 'Result', { size: 14, fill: C.muted, weight: 700 });
  o += t(x + 14, top + 224, fits(c.rule, 18, w - 24, 700), { size: 18, weight: 700, fill: c.fill });
  o += t(x + 14, top + 264, 'Example', { size: 14, fill: C.muted, weight: 700 });
  o += t(x + 14, top + 292, fits(c.ex, 17, w - 24), { size: 17, weight: 700 });
  if (c.ex2) o += t(x + 14, top + 316, c.ex2, { size: 17, weight: 700 });
  if (c.h === 'Simplify first') o += t(x + 14, top + 344, fits('then differentiate', 15, w - 24), { size: 15, fill: C.muted });
});
export const figures = [ibfig('01-rule-choice', '## Choosing the rule',
  S(560, 'Choosing the differentiation rule', o),
  'Four panels. Chain rule for a function of an inner function, such as sin(eˣ), with result f′(g(x)) × g′(x). Product rule for two functions multiplied, such as eˣ sin x, with result u v′ + v u′. Quotient rule for one function divided by another, such as (ln x)/(x + 1), with result (v u′ − u v′)/v². Simplify first when dividing by a single power of x, such as (x³ − x)/x² = x − x⁻¹.',
  'The last operation decides the rule: chain, product or quotient, or simplify first when dividing by a single power of x.')];
