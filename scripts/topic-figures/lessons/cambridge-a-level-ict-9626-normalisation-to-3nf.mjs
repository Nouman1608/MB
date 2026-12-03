import { svg } from '../style.mjs';
import { C, W, T, card, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-normalisation-to-3nf';

let b = '';
const stages = [
  ['UNF', 'Items form a repeating group'],
  ['1NF', 'One row per item; key InvoiceNo + ItemCode'],
  ['2NF', 'Invoice, Item and InvoiceLine'],
  ['3NF', 'ClientName depends on ClientID: add a Client table'],
];
stages.forEach(([h, body], i) => {
  const x = 20 + i * 220;
  b += card(x, 112, 200, h, body, { h: 124, size: 16, align: 'center', padTop: 10, fill: i === 3 ? C.cream : C.tealLight, edge: i === 3 ? C.olive : C.tealDark }).svg;
  if (i < 3) b += arrow(x + 202, 174, x + 218, 174, { w: 3 });
});
b += tc(450, 274, ['Final design: four tables (PK = primary key, FK = foreign key)'], { size: 18, weight: 700, fill: C.muted });
const tables = [
  ['Client', [['ClientID', 'PK'], ['ClientName', '']]],
  ['Invoice', [['InvoiceNo', 'PK'], ['Date', ''], ['ClientID', 'FK']]],
  ['InvoiceLine', [['InvoiceNo', 'PK, FK'], ['ItemCode', 'PK, FK'], ['Quantity', '']]],
  ['Item', [['ItemCode', 'PK'], ['ItemName', ''], ['Price', '']]],
];
const TW = 190, GAP = 33;
tables.forEach(([name, fields], i) => {
  const x = 20 + i * (TW + GAP), y = 300;
  b += `<rect x="${x}" y="${y}" width="${TW}" height="${40 + fields.length * 36 + 4}" rx="8" fill="${C.panel}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  b += `<rect x="${x}" y="${y}" width="${TW}" height="40" rx="8" fill="${C.tealDark}"/><rect x="${x}" y="${y + 24}" width="${TW}" height="16" fill="${C.tealDark}"/>`;
  b += T(x + TW / 2, y + 27, name, { size: 19, weight: 700, anchor: 'middle', fill: '#ffffff' });
  fields.forEach(([f, k], j) => {
    const fy = y + 40 + j * 36;
    b += `<line x1="${x}" y1="${fy}" x2="${x + TW}" y2="${fy}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
    b += T(x + 12, fy + 25, f, { size: 17, weight: k ? 700 : 400 });
    if (k) b += T(x + TW - 10, fy + 25, k, { size: 14, weight: 700, anchor: 'end', fill: k.includes('FK') ? C.rust : C.olive });
  });
  if (i < 3) b += `<line x1="${x + TW}" y1="${y + 20}" x2="${x + TW + GAP}" y2="${y + 20}" stroke="${C.ink}" stroke-width="3.5"/>`;
});
b += tc(450, 520, ['Client and Invoice share ClientID, Invoice and InvoiceLine share InvoiceNo, InvoiceLine and Item share ItemCode.'], { size: 16, fill: C.muted });

export const figures = [{
  name: '01-invoice-3nf',
  after: '## The normal forms',
  svg: svg(W, 552, 'Normalising an invoice to 3NF', b),
  alt: 'The invoice example normalised in four stages. UNF: the items form a repeating group. 1NF: one row per item with key InvoiceNo plus ItemCode. 2NF: Invoice, Item and InvoiceLine tables. 3NF: ClientName depends on ClientID, so a Client table is added. Final tables: Client(ClientID, ClientName); Invoice(InvoiceNo, Date, ClientID); InvoiceLine(InvoiceNo, ItemCode, Quantity); Item(ItemCode, ItemName, Price). Tables are linked by shared key fields.',
  caption: 'An invoice taken from unnormalised form to 3NF gives four tables: Client, Invoice, InvoiceLine and Item, linked by their keys.',
}];
