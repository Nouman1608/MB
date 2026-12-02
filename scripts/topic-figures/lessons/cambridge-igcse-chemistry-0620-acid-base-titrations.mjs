// Titration set-up and end-point colours (0620 12.2). Facts from the revision notes.
import { C, t, rect, panel, line, band, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-acid-base-titrations';
const COL = { blue: '#5b8fd6', none: '#ffffff', yellow: '#f2d84a', orange: '#e8923a', red: '#d9453a' };
function fig() {
  const o = [];
  o.push(panel(40, 100, 400, 490));
  o.push(t(240, 136, 'Titration set-up', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const bx = 100;
  // burette
  o.push(rect(bx - 15, 160, 30, 190, '#dce9e7', C.ink, 3, 3));
  o.push(rect(bx - 22, 350, 44, 12, C.mustard, C.ink, 2.5, 3));
  o.push(line(bx, 362, bx, 390, C.ink, 3));
  o.push(`<circle cx="${bx}" cy="404" r="6" fill="#dce9e7" stroke="${C.ink}" stroke-width="2"/>`);
  // flask (liquid drawn inside the walls)
  o.push(`<path d="M${bx - 30},472 L${bx + 30},472 L${bx + 62},520 L${bx - 62},520 Z" fill="#e6efee"/>`);
  o.push(`<path d="M${bx - 14},430 L${bx - 14},458 L${bx - 62},520 L${bx + 62},520 L${bx + 14},458 L${bx + 14},430" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(rect(bx - 85, 520, 170, 14, '#ffffff', C.ink, 2.5, 3));
  // labels
  const lx = 200, mw = 235;
  o.push(t(lx, 176, 'Burette (50 cm³)', { size: 18, weight: 700 }));
  wtext(o, lx, 198, 'adds the acid; the titre is final reading − initial reading', mw, { size: 16, fill: C.muted });
  o.push(line(lx - 6, 172, bx + 18, 176, C.tealDark, 2));
  o.push(t(lx, 424, 'Conical flask', { size: 18, weight: 700 }));
  wtext(o, lx, 446, 'exact volume of alkali from the volumetric pipette, plus indicator', mw, { size: 16, fill: C.muted });
  o.push(line(lx - 6, 420, bx + 36, 482, C.tealDark, 2));
  o.push(t(lx, 540, 'White tile', { size: 18, weight: 700 }));
  wtext(o, lx, 562, 'makes the colour change easy to see', mw, { size: 16, fill: C.muted });
  o.push(line(lx - 6, 536, bx + 86, 528, C.tealDark, 2));
  // right panel
  o.push(panel(470, 100, 390, 490));
  o.push(t(665, 136, 'End-point colour changes', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const card = (y, head, rows) => {
    band(o, 490, y, 350, head, C.tealDark, { size: 17, h: 34 });
    rows.forEach(([ind, a, af, b, bf], i) => {
      const yy = y + 66 + i * 64;
      o.push(t(500, yy, ind, { size: 17, weight: 700 }));
      o.push(rect(500, yy + 10, 24, 24, af, C.ink, 2, 4)); o.push(t(532, yy + 29, a, { size: 17 }));
      o.push(t(640, yy + 29, '→', { size: 22, weight: 700 }));
      o.push(rect(675, yy + 10, 24, 24, bf, C.ink, 2, 4)); o.push(t(707, yy + 29, b, { size: 17 }));
    });
  };
  card(156, 'Acid added to alkali in the flask', [['Thymolphthalein', 'blue', COL.blue, 'colourless', COL.none], ['Methyl orange', 'yellow', COL.yellow, 'orange', COL.orange]]);
  card(336, 'Alkali added to acid in the flask', [['Thymolphthalein', 'colourless', COL.none, 'blue', COL.blue], ['Methyl orange', 'red', COL.red, 'orange', COL.orange]]);
  o.push(t(665, 566, 'Always give both colours.', { size: 17, weight: 700, anchor: 'middle' }));
  return done(o, 620, 'A titration and its end-point colours');
}
export const figures = [{
  name: '01-titration-and-end-point', after: '## Identifying the end-point', svg: fig(),
  alt: 'Left: a burette above a conical flask standing on a white tile. The burette adds the acid and the flask holds an exact volume of alkali from the volumetric pipette plus indicator. Right: end-point colour changes. Acid added to alkali: thymolphthalein blue to colourless, methyl orange yellow to orange. Alkali added to acid: thymolphthalein colourless to blue, methyl orange red to orange.',
  caption: 'Titration apparatus and the end-point colour changes of thymolphthalein and methyl orange; always give both colours.' }];
