// Cambridge O Level Mathematics 4024 1.2 Fractions, decimals and percentages: 0.35 (5 recurring) = 16/45 (notes table).
import { assert, C, svg, panel, t, row, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-fractions-decimals-and-percentages';
export const notesAfter = '## Recurring decimal to fraction: method';
export const needles = ['0.35', '16/45', '90x = 32'];

// 0.3555... = 16/45 ; 100x - 10x = 35.555... - 3.555... = 32
const x = 0.3 + 0.05 / (1 - 0.1) * 1; // 0.3 + 0.05 + 0.005 + ... = 0.3 + 0.05/0.9
assert.ok(near(x, 16 / 45, 1e-12));
assert.ok(near(100 * x - 10 * x, 32, 1e-9));
assert.ok(near(32 / 90, 16 / 45)); assert.equal(32 / 2, 16); assert.equal(90 / 2, 45);
const o = [];
o.push(panel(60, 130, 780, 520));
const col = { lab: 330, int: 520 };
const num = (label, intp, rep, y, o2 = {}) => {
  o.push(t(col.lab, y, label, { size: 28, weight: 700, anchor: 'end', ...o2 }));
  o.push(t(col.lab + 20, y, '=', { size: 28, ...o2 }));
  o.push(t(col.int, y, intp, { size: 30, anchor: 'end', ...o2 }));
  o.push(t(col.int, y, '.', { size: 30, ...o2 }));
  // the digits after the point: fixed part in ink, repeating 5s in rust
  const [fixed, reps] = rep;
  o.push(`<text x="${col.int + 10}" y="${y}" font-size="30" fill="${C.ink}">${fixed}<tspan fill="${C.rust}" font-weight="700">${reps}</tspan><tspan fill="${C.muted}">…</tspan></text>`);
};
o.push(t(90, 185, 'Turn 0.3555… (the 5 repeats) into a fraction', { size: 22, weight: 700, fill: C.tealDark }));
num('x', '0', ['3', '555555'], 255);
num('100x', '35', ['', '555555'], 320);
num('10x', '3', ['', '555555'], 385);
o.push(t(160, 385, '−', { size: 34, weight: 700 }));
o.push(`<line x1="150" y1="410" x2="720" y2="410" stroke="${C.ink}" stroke-width="2.5"/>`);
o.push(t(col.lab, 465, '90x', { size: 28, weight: 700, anchor: 'end' }));
o.push(t(col.lab + 20, 465, '=', { size: 28 }));
o.push(t(col.lab + 60, 465, '32', { size: 30, weight: 700 }));
let r = row(250, 560, ['x  =  ', { n: '32', d: '90' }, '  =  ', { n: '16', d: '45' }], { size: 32, weight: 700, fill: C.tealDark });
o.push(r.svg);
o.push(t(90, 620, 'Red digits repeat. Subtracting makes the repeating tails cancel.', { size: 17, fill: C.muted }));
export const figures = [fig('01-recurring-to-fraction', '## Recurring decimals to fractions',
  svg(W, 690, 'Recurring decimal to fraction', o.join('\n'), '0.3555… with the 5 repeating'),
  'Working to convert the recurring decimal 0.3555 with a repeating 5 into a fraction: x equals 0.3555, 100x equals 35.5555, 10x equals 3.5555. Subtracting gives 90x equals 32, so x equals 32 over 90, which simplifies to 16 over 45.',
  'The recurring decimal 0.35̇ (0.3555…) as a fraction: 100x − 10x = 35.555… − 3.555… = 32, so 90x = 32 and x = 32/90 = 16/45.')];
