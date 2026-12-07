// IB AA 1.4: the notes' worked reminder, 4000 at 5% for 3 years: yearly, half-yearly and simple interest.
import { C, S, ibfig, t, line, rect, halo, ck, near, ok, sp1 } from './_ib-aa-s18.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-4';
const PV = 4000;
const yearly = PV * 1.05 ** 3, half = PV * 1.025 ** 6, simple = PV + 3 * 0.05 * PV;
near(yearly, 4630.5, 1e-9); near(half, 4638.77, 0.005); ck(simple, 4600);
const rows = [
  ['Simple interest', simple, '4000 + 3 × 200', C.sand],
  ['Compound, yearly', yearly, `4000 × 1.05${sp1('3')}`, C.teal],
  ['Compound, half-yearly', half, `4000 × 1.025${sp1('6')}`, C.tealDark],
];
const x0 = 270, sc = 0.6, y0 = 360;
const o = [];
for (let v = 0; v <= 700; v += 100) o.push(`<line x1="${x0 + v * sc}" y1="130" x2="${x0 + v * sc}" y2="${y0}" stroke="#d9e2e1" stroke-width="1.5"/>`, t(x0 + v * sc, y0 + 24, String(v), { size: 16, anchor: 'middle' }));
o.push(line(x0, 130, x0, y0, C.ink, 3), line(x0, y0, x0 + 700 * sc, y0, C.ink, 3));
o.push(t(x0 + 350 * sc, y0 + 52, 'Interest earned (£)', { size: 18, weight: 700, anchor: 'middle' }));
rows.forEach(([name, bal, how, col], i) => {
  const gain = bal - PV, y = 150 + i * 70;
  o.push(rect(x0, y, gain * sc, 46, col, C.ink, 2.5, 3));
  o.push(t(x0 - 14, y + 20, name, { size: 18, weight: 700, anchor: 'end' }), t(x0 - 14, y + 40, how, { size: 16, anchor: 'end', fill: C.muted }));
  o.push(halo(x0 + gain * sc + 12, y + 20, `interest £${gain.toFixed(2)}`, { size: 17, weight: 700 }), halo(x0 + gain * sc + 12, y + 41, `total £${bal.toFixed(2)}`, { size: 16, fill: C.muted }));
});
export const figures = [ibfig('01-compound-vs-simple', '## Question type 1: find the future value',
  S(430, '£4000 at 5% for 3 years', o.join('\n')),
  'Three bars of interest earned on £4000 over three years at 5%: simple interest £600 giving £4600.00, yearly compounding giving £4630.50 and half-yearly compounding giving £4638.77.',
  '£4000 at 5% for 3 years ends at £4600.00 with simple interest, £4630.50 compounded yearly and £4638.77 compounded half-yearly.')];
