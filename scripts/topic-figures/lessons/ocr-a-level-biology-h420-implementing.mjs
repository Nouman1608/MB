// Figure for OCR A Level Biology A (H420) Implementing (1.1.2): converting units and working out a rate.
// Conversion factors and the rate example (28 cm3 in 4.0 min) are the lesson's own.
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-biology-h420-implementing';
const W = 900;

function units() {
  const o = [];
  const rows = [
    ['mm', 'μm', '× 1000'], ['cm³', 'mm³', '× 1000'], ['dm³', 'cm³', '× 1000'], ['g', 'mg', '× 1000'], ['min', 's', '× 60'],
  ];
  o.push(t(450, 118, 'Large unit to smaller unit: multiply', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  rows.forEach(([a, b, op], i) => {
    const y = 140 + i * 62;
    o.push(rect(130, y, 160, 46, C.tealLight, C.tealDark, 3, 12));
    o.push(t(210, y + 31, a, { size: 22, weight: 700, anchor: 'middle' }));
    o.push(arrow(300, y + 23, 540, y + 23, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
    o.push(t(420, y + 14, op, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(rect(550, y, 160, 46, C.cream, C.olive, 3, 12));
    o.push(t(630, y + 31, b, { size: 22, weight: 700, anchor: 'middle' }));
  });
  o.push(t(450, 470, 'Small unit to larger unit: divide by the same factor', { size: 17, anchor: 'middle', fill: C.muted }));
  const n = note(40, 500, 820, [
    'A smaller unit gives a bigger number: 0.25 mm × 1000 = 250 μm.',
    ['Rate = change in quantity ÷ time. 28 cm³ in 4.0 min is 7.0 cm³ min⁻¹.', { fill: C.tealDark }],
    'Always write the unit: a number without a unit scores no marks in most calculation questions.',
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Converting units', o.join('\n'));
}

export const figures = [
  { name: '01-unit-conversions', after: '## Units (b)', svg: units(),
    alt: 'Five conversion arrows: millimetres to micrometres multiply by 1000, cubic centimetres to cubic millimetres multiply by 1000, cubic decimetres to cubic centimetres multiply by 1000, grams to milligrams multiply by 1000, and minutes to seconds multiply by 60. A panel notes that a smaller unit gives a bigger number, that a rate is the change in quantity divided by time, and that a unit must always be written.',
    caption: 'Going to a smaller unit multiplies; a smaller unit always gives a bigger number.' },
];
