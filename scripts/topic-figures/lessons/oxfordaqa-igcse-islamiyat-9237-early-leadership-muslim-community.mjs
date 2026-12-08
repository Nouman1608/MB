import { C, svg, panel, t, ln, stack, noteStrip, esc } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-early-leadership-muslim-community';
const x0 = 50, x1 = 850;
const X = (y) => x0 + ((y - 632) / 29) * (x1 - x0);
const cal = [
  ['Abu Bakr (RA)', 632, 634, 'Consultation at the Saqifa; public pledge', C.teal],
  ['Umar (RA)', 634, 644, 'Nominated by Abu Bakr (RA)', C.cream],
  ['Uthman (RA)', 644, 656, 'Committee of six', C.teal],
  ['Ali (RA)', 656, 661, 'Pledge by the people of Madinah', C.cream],
];
let s = '';
cal.forEach(([, a, b, , fill], i) => {
  s += `<rect x="${X(a)}" y="112" width="${X(b) - X(a)}" height="62" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += t((X(a) + X(b)) / 2, 152, String(i + 1), { size: 26, weight: 700, anchor: 'middle' });
});
[632, 634, 644, 656, 661].forEach((y) => { s += ln(X(y), 174, X(y), 182, C.ink, 3) + t(X(y), 206, String(y), { size: 19, anchor: 'middle' }); });
s += t(450, 234, 'Years CE, drawn to scale: about 29 years in all', { size: 19, anchor: 'middle', fill: C.muted });
let y = 254;
cal.forEach(([name, a, b, how, fill], i) => {
  const parts = [[`${i + 1}. ${name}, ${a}-${b} (${b - a} years)`, { bold: true, size: 21 }], [`Chosen by: ${how}`]];
  const m = stack(0, 0, 790, parts, { size: 19 });
  const h = m.h + 24;
  s += panel(30, y, 840, h, fill, C.panelEdge) + stack(52, y + 12, 790, parts, { size: 19 }).svg;
  y += h + 10;
});
const note = noteStrip(y + 4, [
  'Sunni account: these four are the Khulafa ar-Rashidun (rightly guided), chosen as shown.',
  'Shi\'a Muslims believe the Prophet (pbuh) named Ali (RA) at Ghadir Khumm, so Ali (RA) is the first Imam.',
]);
s += note.svg;
y += 4 + note.h + 6;
export const figures = [{
  name: '01-caliphs-timeline', after: '## The four Rightly Guided Caliphs', notesAfter: '## Timeline',
  svg: svg(900, y + 14, esc('The first four Caliphs, 632-661'), s),
  alt: 'Timeline to scale of the first four Caliphs, the Rashidun in the Sunni account: Abu Bakr (RA) 632-634, consultation and public pledge; Umar (RA) 634-644, nominated by Abu Bakr (RA); Uthman (RA) 644-656, committee of six; Ali (RA) 656-661, pledge by the people of Madinah. Shi\'a Muslims believe Ali (RA) was named at Ghadir Khumm as the first Imam.',
  caption: 'Length of each Caliphate to scale, with how each was chosen in the Sunni account.',
}];
