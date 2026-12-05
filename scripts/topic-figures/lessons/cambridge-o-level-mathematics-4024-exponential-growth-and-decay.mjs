// Cambridge O Level Mathematics 4024 linear versus exponential change: $1 200, +$120 a year against +10% a year (notes table).
import { assert, C, svg, panel, t, polyline, cross, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-exponential-growth-and-decay';
export const notesAfter = '## Linear versus exponential';
export const needles = ['1 200', '1 597.20'];

const lin = (n) => 1200 + 120 * n, exp = (n) => 1200 * 1.1 ** n;
assert.deepEqual([0, 1, 2, 3].map(lin), [1200, 1320, 1440, 1560]);
assert.deepEqual([0, 1, 2, 3].map((n) => +exp(n).toFixed(2)), [1200, 1320, 1452, 1597.2]);
// the value axis starts at 1 000; x is the year
const X = (x) => 130 + x * 190, Y = (v) => 520 - (v - 1000) * 0.55;
const o = [];
const fmt = (v) => String(v).replace(/(\d)(\d{3})$/, '$1 $2');
for (let v = 1000; v <= 1600; v += 100) { o.push(`<line x1="${X(0)}" y1="${Y(v)}" x2="${X(3.4)}" y2="${Y(v)}" stroke="#dbe5e3" stroke-width="1.5"/>`); o.push(t(X(0) - 10, Y(v) + 5, fmt(v), { size: 15, anchor: 'end', fill: C.muted })); }
for (let n = 0; n <= 3; n++) { o.push(`<line x1="${X(n)}" y1="${Y(1000)}" x2="${X(n)}" y2="${Y(1650)}" stroke="#dbe5e3" stroke-width="1.5"/>`); o.push(t(X(n), Y(1000) + 24, String(n), { size: 15, anchor: 'middle', fill: C.muted })); }
o.push(`<line x1="${X(0)}" y1="${Y(1000)}" x2="${X(3.4)}" y2="${Y(1000)}" stroke="${C.ink}" stroke-width="2.5"/><line x1="${X(0)}" y1="${Y(1000)}" x2="${X(0)}" y2="${Y(1650)}" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(t(X(3.4), Y(1000) + 50, 'Year', { size: 17, weight: 700, anchor: 'end' }));
o.push(t(X(0), Y(1650) - 14, 'Value ($); the axis starts at 1 000', { size: 17, weight: 700 }));
const pl = []; for (let n = 0; n <= 3; n += 0.05) pl.push([X(n), Y(exp(n))]);
o.push(polyline([[X(0), Y(lin(0))], [X(3), Y(lin(3))]], C.blue, 4));
o.push(polyline(pl, C.rust, 4));
for (let n = 0; n <= 3; n++) { o.push(cross(X(n), Y(lin(n)), 8, C.blue, 3.5)); o.push(`<circle cx="${X(n)}" cy="${Y(exp(n))}" r="6" fill="none" stroke="${C.rust}" stroke-width="3"/>`); }
o.push(t(X(3) + 16, Y(exp(3)) - 6, '$1 597.20', { size: 18, weight: 700, fill: C.rust }));
o.push(t(X(3) + 16, Y(lin(3)) + 24, '$1 560', { size: 18, weight: 700, fill: C.blue }));
o.push(panel(40, 590, 820, 170));
o.push(`<line x1="62" y1="630" x2="110" y2="630" stroke="${C.blue}" stroke-width="4"/>` + t(122, 636, 'Linear: +$120 per year', { size: 19, weight: 700, fill: C.blue }));
o.push(`<line x1="462" y1="630" x2="510" y2="630" stroke="${C.rust}" stroke-width="4"/>` + t(522, 636, 'Exponential: +10% per year', { size: 19, weight: 700, fill: C.rust }));
o.push(t(62, 686, 'Linear, years 0 to 3:  $1 200, $1 320, $1 440, $1 560', { size: 18 }));
o.push(t(62, 722, 'Exponential, years 0 to 3:  $1 200, $1 320, $1 452, $1 597.20', { size: 18 }));
export const figures = [fig('01-linear-v-exponential', '### How it differs from linear change',
  svg(W, 790, 'Linear and exponential growth compared', o.join('\n'), 'Start at $1 200: add $120 a year, or add 10% a year'),
  'A graph of value in dollars against year for 0 to 3. The linear line rises from 1 200 to 1 560 in equal steps of 120. The exponential curve rises from 1 200 to 1 597.20 and is steeper each year. The two are equal at year 1 (1 320) and the exponential is higher after that.',
  'Starting from $1 200, adding $120 a year gives $1 560 after 3 years, while adding 10% a year gives $1 597.20. Exponential growth adds a bigger amount each period.')];
