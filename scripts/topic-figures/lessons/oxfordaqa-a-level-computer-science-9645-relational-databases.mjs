// Bike hire ER model: Hire is the link entity (notes: "ER models").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-relational-databases';

const ents = [
  { x: 20, name: 'Customer', rows: [['CustomerID', 'PK'], ['Name', ''], ['Phone', '']] },
  { x: 335, name: 'Hire (link entity)', rows: [['HireID', 'PK'], ['CustomerID', 'FK'], ['BikeID', 'FK'], ['StartDate', ''], ['Days', '']] },
  { x: 650, name: 'Bike', rows: [['BikeID', 'PK'], ['BikeType', ''], ['DailyRate', '']] },
];
const bw = 230, rh = 38, top = 150, hh = 44;
let b = '';
const midY = top + hh + (5 * rh) / 2; // centre of the tallest entity
ents.forEach((e) => {
  const h = hh + e.rows.length * rh;
  const y = midY - h / 2;
  b += cell(e.x, y, bw, hh, e.name, { size: 19, weight: 700, rx: 0, fill: C.tealDark, edge: C.tealDark, color: '#ffffff' });
  e.rows.forEach(([a, k], i) => {
    const fill = k === 'PK' ? C.cream : k === 'FK' ? C.sand : '#ffffff';
    b += cell(e.x, y + hh + i * rh, bw, rh, '', { rx: 0, fill, edge: C.tealDark, sw: 2 });
    b += t(e.x + 14, y + hh + i * rh + 26, a, { size: 18, weight: k ? 700 : 400 });
    if (k) b += t(e.x + bw - 14, y + hh + i * rh + 26, k, { size: 16, weight: 700, fill: C.olive, anchor: 'end' });
  });
});
// relationship lines at the centre height
b += ln(250, midY, 335, midY, C.ink, 3) + ln(565, midY, 650, midY, C.ink, 3);
const lab = (x, s, a) => t(x, midY - 10, s, { size: 16, weight: 700, anchor: a, fill: C.rust });
b += lab(256, '1', 'start') + lab(331, 'many', 'end') + lab(574, 'many', 'start') + lab(646, '1', 'end');
b += ctext(450, 98 + 12, 'Customer to Bike is many-to-many; Hire links them as two one-to-many relationships', { size: 18, weight: 700 });
b += cell(20, 420, 26, 22, '', { rx: 0, fill: C.cream, edge: C.tealDark, sw: 2 }) + t(54, 438, 'PK = primary key', { size: 16 });
b += cell(260, 420, 26, 22, '', { rx: 0, fill: C.sand, edge: C.tealDark, sw: 2 }) + t(294, 438, 'FK = foreign key, on the many side', { size: 16 });

export const figures = [{
  name: '01-bike-hire-er-model',
  after: '## 3.15.1.1 Entity relationship modelling',
  svg: svg(W, 466, 'Bike hire: an entity relationship model', b),
  alt: 'Three entities. Customer (CustomerID primary key, Name, Phone) has a one-to-many relationship with Hire (HireID primary key, CustomerID foreign key, BikeID foreign key, StartDate, Days). Bike (BikeID primary key, BikeType, DailyRate) also has a one-to-many relationship with Hire. Hire is the link entity that resolves the many-to-many relationship between Customer and Bike.',
  caption: 'Bike hire ER model: Hire is the link entity turning the many-to-many Customer-Bike relationship into two one-to-many relationships; foreign keys sit on the many side.',
}];
