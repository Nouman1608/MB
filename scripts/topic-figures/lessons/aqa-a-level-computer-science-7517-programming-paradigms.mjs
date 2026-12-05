// Class diagram notation (revision notes 4.1.2.3): class box, inheritance, composition, aggregation. Only generic names are used.
import { C, svg, t, panel, ctext, W, box } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-programming-paradigms';
export const keys = ['hollow triangle', 'black diamond', 'white diamond', 'GetPrice'];
const MONO = "'DejaVu Sans Mono', 'Courier New', monospace";
const mono = (x, y, s, size = 17) => `<text x="${x}" y="${y}" font-family="${MONO}" font-size="${size}" fill="${C.ink}">${s}</text>`;
const ln = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.ink}" stroke-width="3"/>`;
let b = panel(30, 108, 400, 330);
b += t(56, 146, 'A class box has three compartments', { size: 19, weight: 700 });
b += `<rect x="56" y="170" width="230" height="150" fill="#ffffff" stroke="${C.ink}" stroke-width="2.5"/>`;
b += `<line x1="56" y1="220" x2="286" y2="220" stroke="${C.ink}" stroke-width="2.5"/><line x1="56" y1="270" x2="286" y2="270" stroke="${C.ink}" stroke-width="2.5"/>`;
b += ctext(171, 202, 'Class name', { size: 18, weight: 700 });
b += mono(70, 252, '− price : Real');
b += mono(70, 302, '+ GetPrice() : Real');
b += t(298, 202, 'name', { size: 17, fill: C.muted }) + t(298, 252, 'attributes', { size: 17, fill: C.muted }) + t(298, 302, 'methods', { size: 17, fill: C.muted });
b += ctext(230, 372, '+ public   − private   # protected', { size: 16, fill: C.muted });
b += panel(450, 108, 420, 330);
b += t(476, 146, 'Relationships', { size: 19, weight: 700 });
const small = (x, y, w, label) => box(x, y, w, 40, label, [], { size: 15 });
// inheritance
b += small(470, 166, 110, 'Subclass') + small(745, 166, 110, 'Superclass');
b += ln(580, 186, 721, 186) + `<polygon points="745,186 721,174 721,198" fill="#ffffff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
b += ctext(660, 232, 'Inheritance: hollow triangle at the superclass', { size: 15, fill: C.muted });
// composition
b += small(470, 256, 150, 'Containing class') + small(745, 256, 110, 'Part');
b += `<polygon points="620,276 636,266 652,276 636,286" fill="${C.ink}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>` + ln(652, 276, 745, 276);
b += ctext(660, 322, 'Composition: black diamond at the containing class', { size: 15, fill: C.muted });
// aggregation
b += small(470, 346, 150, 'Containing class') + small(745, 346, 110, 'Part');
b += `<polygon points="620,366 636,356 652,366 636,376" fill="#ffffff" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>` + ln(652, 366, 745, 366);
b += ctext(660, 412, 'Aggregation: white diamond at the containing class', { size: 15, fill: C.muted });
b += ctext(W / 2, 472, 'Composition: the part is created and destroyed with the whole. Aggregation: the part can exist independently of the whole.', { size: 15, fill: C.muted });
b += ctext(W / 2, 498, 'Only single inheritance is required.', { size: 15, fill: C.muted });
export const figures = [{
  name: '01-class-diagram-notation',
  after: '## Class diagram for the scenario',
  svg: svg(W, 525, 'Class diagram notation', b),
  alt: 'A class box has three compartments: name, attributes and methods, with members such as minus price colon Real and plus GetPrice() colon Real. Plus means public, minus private, hash protected. Inheritance is a line with a hollow triangle at the superclass. Composition is a line with a black diamond at the containing class: the part is created and destroyed with the whole. Aggregation is a line with a white diamond at the containing class: the part can exist independently of the whole.',
  caption: 'Class diagram notation: the three compartments, and the symbols for inheritance, composition and aggregation.',
}];
