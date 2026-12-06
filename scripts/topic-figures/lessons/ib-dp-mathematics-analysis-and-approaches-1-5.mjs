// IB AA 1.5: the notes' estimating examples, log 450 = 2.65 and log 0.03 = -1.52, placed between powers of 10.
import { C, S, ibfig, t, line, dot, halo, ck, near, ok, sp1 } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-5';
const l450 = Math.log10(450), l003 = Math.log10(0.03);
near(l450, 2.65, 0.005); near(l003, -1.52, 0.005);
ok(l450 > 2 && l450 < 3 && l003 > -2 && l003 < -1);
ck(Math.log10(1), 0); near(Math.log10(10), 1, 1e-12);
const x0 = 80, x1 = 820, y = 250, X = (l) => x0 + ((l + 2) / 5) * (x1 - x0);
const num = ['0.01', '0.1', '1', '10', '100', '1000'];
const o = [];
o.push(line(x0 - 30, y, x1 + 30, y, C.ink, 3));
for (let k = -2; k <= 3; k++) {
  o.push(line(X(k), y - 9, X(k), y + 9, C.ink, 2.5));
  o.push(t(X(k), y + 38, `10${sp1(String(k).replace('-', '−'))}`, { size: 21, anchor: 'middle' }));
  o.push(t(X(k), y + 66, num[k + 2], { size: 16, anchor: 'middle', fill: C.muted }));
}
o.push(t(x1 + 30, y + 112, 'log x: the power of 10', { size: 18, weight: 700, anchor: 'end', fill: C.tealDark }));
for (const [v, l, lab] of [[0.03, l003, 'log 0.03 = −1.52'], [450, l450, 'log 450 = 2.65']]) {
  o.push(`<line x1="${X(l)}" y1="${y - 14}" x2="${X(l)}" y2="${y - 62}" stroke="${C.rust}" stroke-width="2.5"/>`);
  o.push(dot(X(l), y, C.rust, 10));
  o.push(halo(X(l), y - 74, String(v), { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(halo(X(l), y - 106, lab, { size: 19, weight: 700, anchor: 'middle' }));
}
o.push(t(450, 392, `450 lies between 10${sp1('2')} and 10${sp1('3')}, so 2 &lt; log 450 &lt; 3.`, { size: 20, anchor: 'middle' }));
o.push(t(450, 426, `0.03 lies between 10${sp1('−2')} and 10${sp1('−1')}, so −2 &lt; log 0.03 &lt; −1.`, { size: 20, anchor: 'middle' }));
export const figures = [ibfig('01-log-estimate', '## Logarithms: asking "what power?"',
  S(460, 'Estimating a logarithm between powers of 10', o.join('\n')),
  'A line of powers of 10 from 10⁻² to 10³. The number 0.03 sits between 10⁻² and 10⁻¹, where log 0.03 = −1.52, and the number 450 sits between 10² and 10³, where log 450 = 2.65.',
  'log 0.03 lies between −2 and −1 (it is −1.52); log 450 lies between 2 and 3 (it is 2.65).')];
