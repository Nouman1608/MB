import { C, svg, T, lbox, box, plainline, circ } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-database-design';
export const figures = [];

// 01 Bike hire design: three tables, keys and links
{
  const tables = [
    { name: 'Bike', x: 30, w: 230, fields: [['BikeID', 'pk'], ['Type'], ['DailyPrice']] },
    { name: 'Hire', x: 335, w: 230, fields: [['HireID', 'pk'], ['BikeID', 'fk'], ['CustomerID', 'fk'], ['HireDate'], ['NumberOfDays']] },
    { name: 'Customer', x: 640, w: 230, fields: [['CustomerID', 'pk'], ['Forename'], ['Surname'], ['Telephone']] },
  ];
  const y0 = 140, hh = 46, rh = 38;
  const rowY = (t, name) => y0 + hh + t.fields.findIndex((f) => f[0] === name) * rh + rh / 2;
  let b = '';
  const T0 = Object.fromEntries(tables.map((t) => [t.name, t]));
  // links first (behind boxes)
  const link = (from, to, field, side) => {
    const a = T0[from], z = T0[to];
    const x1 = side === 'left' ? a.x : a.x + a.w, x2 = side === 'left' ? z.x + z.w : z.x;
    const y1 = rowY(a, field), y2 = rowY(z, field);
    return plainline(x1, y1, x2, y2, C.tealDark, 3.5) + circ(x1, y1, 6, C.tealDark, C.tealDark) + circ(x2, y2, 6, C.tealDark, C.tealDark);
  };
  b += link('Hire', 'Bike', 'BikeID', 'left');
  b += link('Hire', 'Customer', 'CustomerID', 'right');
  tables.forEach((t) => {
    const h = hh + t.fields.length * rh;
    b += box(t.x, y0, t.w, h, { fill: '#ffffff', edge: C.ink, rx: 10, sw: 2.5 });
    b += `<rect x="${t.x}" y="${y0}" width="${t.w}" height="${hh}" rx="10" fill="${C.ink}"/><rect x="${t.x}" y="${y0 + hh - 10}" width="${t.w}" height="10" fill="${C.ink}"/>`;
    b += T(t.x + t.w / 2, y0 + 31, t.name, { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' });
    t.fields.forEach(([f, kind], i) => {
      const y = y0 + hh + i * rh;
      if (kind === 'fk') b += `<rect x="${t.x + 3}" y="${y + 3}" width="${t.w - 6}" height="${rh - 6}" rx="6" fill="${C.cream}"/>`;
      if (i > 0) b += `<line x1="${t.x}" y1="${y}" x2="${t.x + t.w}" y2="${y}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
      const tx = t.x + 18;
      b += T(tx, y + rh / 2 + 6, f, { size: 19, weight: kind ? 700 : 400 });
      if (kind === 'pk') b += `<line x1="${tx}" y1="${y + rh / 2 + 11}" x2="${tx + f.length * 9.7}" y2="${y + rh / 2 + 11}" stroke="${C.ink}" stroke-width="2.2"/>`;
    });
  });
  b += T(450, 112, 'Bike hire shop: three tables, written TableName (Field1, Field2, ...)', { size: 17, anchor: 'middle', fill: C.muted });
  b += lbox(30, 420, 840, 142, [
    ['Underlined = primary key.   Shaded = foreign key, with the same name as the key it links to.', { weight: 700, size: 17 }],
    ['Hire links the other two tables: BikeID and CustomerID in Hire are foreign keys.', { fill: C.muted, size: 17 }],
    ['Each fact is stored once, so no table repeats data.', { fill: C.muted, size: 17 }],
  ], { size: 17, lh: 32 });
  figures.push({
    name: '01-bike-hire-design',
    svg: svg(900, 592, 'A relational design: bike hire', b),
    alt: 'Three tables. Bike has BikeID (primary key, underlined), Type and DailyPrice. Customer has CustomerID (primary key), Forename, Surname and Telephone. Hire has HireID (primary key), BikeID and CustomerID (both foreign keys, shaded), HireDate and NumberOfDays. Lines join Hire.BikeID to Bike.BikeID and Hire.CustomerID to Customer.CustomerID, so Hire links bikes to customers.',
    caption: 'A link table (Hire) holds a foreign key for each of the two tables it connects.',
    after: '## Worked example 1: a bike hire shop',
  });
}
