// Cambridge IGCSE Mathematics 0580 8.4 conditional probability: the notes' breakfast table (64 people).
import { C, S, fig, t, rect, line, ck, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-conditional-probability';
export const needles = ['64 people', '9 ÷ (9 + 18)'];
const tab = { u18: { cereal: 15, toast: 9, total: 24 }, o18: { cereal: 22, toast: 18, total: 40 } };
ck(tab.u18.cereal + tab.u18.toast, 24); ck(tab.o18.cereal + tab.o18.toast, 40); ck(24 + 40, 64);
const toastTotal = tab.u18.toast + tab.o18.toast; ck(toastTotal, 27);
ck(tab.u18.toast / toastTotal, 1 / 3);
const o = [];
const gx = 190, y0 = 190, cw = 130, rh = 70;
['Cereal', 'Toast', 'Total'].forEach((c, j) => o.push(t(gx + j * cw + cw / 2, y0 - 16, c, { size: 21, weight: 700, anchor: 'middle' })));
[['Under 18', 15, 9, 24], ['18 and over', 22, 18, 40]].forEach(([lab, a, b, c], i) => {
  o.push(t(gx - 14, y0 + i * rh + rh / 2 + 8, lab, { size: 20, weight: 700, anchor: 'end' }));
  [a, b, c].forEach((v, j) => {
    const hi = j === 1;
    o.push(rect(gx + j * cw, y0 + i * rh, cw, rh, hi ? C.cream : '#ffffff', hi ? C.olive : C.ink, hi ? 4 : 2.5));
    o.push(t(gx + j * cw + cw / 2, y0 + i * rh + rh / 2 + 10, String(v), { size: 30, weight: 700, anchor: 'middle', fill: hi && i === 0 ? C.rust : C.ink }));
  });
});
const bx = gx + cw + 8, by = y0 + 2 * rh + 12;
o.push(`<path d="M${bx},${by} L${bx},${by + 14} L${bx + cw - 16},${by + 14} L${bx + cw - 16},${by}" fill="none" stroke="${C.olive}" stroke-width="3.5" stroke-linejoin="round"/>`);
o.push(t(bx + (cw - 16) / 2, by + 44, 'toast total = 9 + 18 = 27', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(steps(40, 400, 820, 'Given that a person chose toast', [
  ['P(under 18) = 9 ÷ (9 + 18) = 9/27 = 1/3', { weight: 700, fill: C.rust }],
  ['The toast total, 27, is not printed in the table, so add it before dividing.', { size: 17, fill: C.muted }],
], { size: 21 }).svg);
o.push(t(40, 120, '64 people were asked about breakfast.', { size: 18, fill: C.muted }));
export const figures = [fig('01-conditional-from-table', '## Conditional probability from a table',
  S(560, 'Conditional probability from a table', o.join('\n')),
  'A two-way table of 64 people: under 18 chose 15 cereal and 9 toast, 18 and over chose 22 cereal and 18 toast. The toast column is highlighted. Given that a person chose toast, the toast total is 9 plus 18 equals 27, so the probability of under 18 is 9 over 27, which is one third.',
  'Given that a person chose toast, P(under 18) = 9 ÷ (9 + 18) = 1/3: the toast total, 27, becomes the new denominator.')];
