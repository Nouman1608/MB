import { C, svg, T, code, lbox, box, plainline, circ } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-structured-query-language-sql';
export const figures = [];

// 01 Anatomy of a two-table query
{
  let b = '';
  const lines = [
    ['SELECT Product.ProductName, Supplier.SupplierName', 'fields to show', C.mustard],
    ['FROM Product, Supplier', 'the two tables', C.teal],
    ['WHERE Product.SupplierID = Supplier.SupplierID', 'matching condition', C.rust],
    ["AND Supplier.Town = 'Leeds';", 'filters the records', C.blue],
  ];
  b += `<rect x="30" y="118" width="840" height="190" rx="14" fill="${C.ink}"/>`;
  lines.forEach(([l, note, col], i) => {
    const y = 160 + i * 44;
    b += code(56, y, l, { size: 19, weight: 700, fill: '#f2f4f6' });
    b += `<rect x="640" y="${y - 24}" width="212" height="34" rx="17" fill="${col}"/>`;
    b += T(746, y - 1, note, { size: 15.5, weight: 700, anchor: 'middle', fill: col === C.mustard || col === C.teal ? C.ink : '#ffffff' });
  });
  // table link diagram
  const prod = ['ProductID', 'ProductName', 'Price', 'Stock', 'SupplierID'];
  const sup = ['SupplierID', 'SupplierName', 'Town'];
  b += T(140, 352, 'Product', { size: 20, weight: 700, anchor: 'middle' });
  b += T(710, 352, 'Supplier', { size: 20, weight: 700, anchor: 'middle' });
  const pw = 130, ph = 44, px0 = 30;
  prod.forEach((f, i) => {
    const x = px0 + i * pw * 0.0 , y = 372 + i * ph; // vertical list
    b += `<rect x="40" y="${372 + i * 40}" width="200" height="40" fill="${f === 'SupplierID' ? C.cream : '#ffffff'}" stroke="${C.ink}" stroke-width="2"/>`;
    b += T(140, 399 + i * 40, f + (f === 'SupplierID' ? '  (foreign key)' : f === 'ProductID' ? '  (primary key)' : ''), { size: f === 'SupplierID' ? 14.5 : 16, weight: f === 'SupplierID' || f === 'ProductID' ? 700 : 400, anchor: 'middle' });
  });
  sup.forEach((f, i) => {
    b += `<rect x="610" y="${372 + i * 40}" width="200" height="40" fill="${f === 'SupplierID' ? C.cream : '#ffffff'}" stroke="${C.ink}" stroke-width="2"/>`;
    b += T(710, 399 + i * 40, f + (f === 'SupplierID' ? '  (primary key)' : ''), { size: f === 'SupplierID' ? 14.5 : 16, weight: f === 'SupplierID' ? 700 : 400, anchor: 'middle' });
  });
  const yFK = 372 + 4 * 40 + 20, ySK = 372 + 20;
  b += plainline(240, yFK, 610, ySK, C.rust, 4);
  b += circ(240, yFK, 6, C.rust, C.rust) + circ(610, ySK, 6, C.rust, C.rust);
  b += T(500, 548, 'matching condition', { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
  b += T(500, 570, 'foreign key = primary key', { size: 15, anchor: 'middle', fill: C.rust });
  b += lbox(30, 590, 840, 100, [
    ['SELECT chooses the fields. WHERE chooses the records.', { weight: 700 }],
    ['Without the matching condition, every product is paired with every supplier,', { fill: C.muted }],
    ['and the result is not the products that come from Leeds suppliers.', { fill: C.muted }],
  ], { size: 17, lh: 29 });
  figures.push({
    name: '01-two-table-query',
    svg: svg(900, 720, 'A two-table SQL query', b),
    alt: 'The query SELECT Product.ProductName, Supplier.SupplierName FROM Product, Supplier WHERE Product.SupplierID = Supplier.SupplierID AND Supplier.Town = \'Leeds\'; with each line labelled: SELECT gives the fields to show, FROM names the two tables, the first WHERE condition is the matching condition and the AND condition filters the records. Below, the Product table with ProductID, ProductName, Price, Stock and SupplierID (foreign key) is joined by a line to the Supplier table with SupplierID (primary key), SupplierName and Town. Without the matching condition every product is paired with every supplier.',
    caption: 'The matching condition links the foreign key to the primary key; the second condition filters the records.',
    after: '## Querying two tables',
  });
}
