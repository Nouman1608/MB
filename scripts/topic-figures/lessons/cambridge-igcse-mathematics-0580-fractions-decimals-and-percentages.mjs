// Cambridge IGCSE Mathematics 0580 1.? fractions, decimals and percentages: the notes' recurring decimal 0.2727... = 3/11 (Extended).
import { C, S, fig, t, panel, line, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-fractions-decimals-and-percentages';
export const needles = ['0.2727', '27/99'];
near(27 / 99, 3 / 11, 1e-12); ck(99 * (3 / 11), 27); near(0.272727272727, 3 / 11, 1e-9);
const o = [];
o.push(panel(30, 100, 840, 470));
o.push(t(60, 148, 'Recurring decimal to fraction', { size: 22, weight: 700, fill: C.tealDark }));
const steps = [
  [196, 'Let x be the decimal.', 'x', '= 0.2727…'],
  [276, 'Multiply to make two numbers with the same recurring tail.', '100x', '= 27.2727…'],
];
steps.forEach(([y, cap, a, b]) => {
  o.push(t(60, y - 12, cap, { size: 17, fill: C.muted }));
  o.push(t(200, y + 26, a, { size: 28, weight: 700, anchor: 'end' }));
  o.push(t(214, y + 26, b.slice(0, 2), { size: 28, weight: 700 }));
  o.push(t(262, y + 26, b.slice(2, b.indexOf('…') - 4), { size: 28 }));
});
// show the two tails in the same colour
o.length = 2;
const row = (y, cap, a, int, tail) => {
  o.push(t(60, y - 14, cap, { size: 17, fill: C.muted }));
  o.push(t(205, y + 26, a, { size: 28, weight: 700, anchor: 'end' }));
  o.push(t(222, y + 26, '=', { size: 28, weight: 700 }));
  o.push(t(256, y + 26, int, { size: 28 }));
  o.push(t(256 + int.length * 16, y + 26, tail, { size: 28, fill: C.rust, weight: 700 }));
};
row(196, '1. Let x be the decimal.', 'x', '0.', '2727…');
row(276, '2. Multiply to make two numbers with the same recurring tail.', '100x', '27.', '2727…');
o.push(t(60, 350, '3. Subtract to remove the tail.', { size: 17, fill: C.muted }));
o.push(t(205, 392, '100x − x', { size: 28, weight: 700, anchor: 'end' }), t(222, 392, '=', { size: 28, weight: 700 }), t(256, 392, '27.2727… − 0.2727…', { size: 28 }));
o.push(t(205, 440, '99x', { size: 28, weight: 700, anchor: 'end' }), t(222, 440, '=', { size: 28, weight: 700 }), t(256, 440, '27', { size: 28, weight: 700 }));
o.push(t(60, 490, '4. Divide and simplify.', { size: 17, fill: C.muted }));
o.push(t(205, 536, 'x', { size: 28, weight: 700, anchor: 'end' }), t(222, 536, '=', { size: 28, weight: 700 }), t(256, 536, '27/99 = 3/11', { size: 30, weight: 700, fill: C.rust }));
export const figures = [fig('01-recurring-to-fraction', '## Recurring decimals (Extended only)',
  S(600, 'Converting a recurring decimal to a fraction', o.join('\n')),
  'Four steps convert the recurring decimal 0.2727… to a fraction: let x = 0.2727…; multiply by 100 to get 100x = 27.2727…, which has the same recurring tail; subtract to get 99x = 27; so x = 27/99 = 3/11.',
  'Recurring decimal to fraction: x = 0.2727…, 100x = 27.2727…, so 99x = 27 and x = 27/99 = 3/11.')];
