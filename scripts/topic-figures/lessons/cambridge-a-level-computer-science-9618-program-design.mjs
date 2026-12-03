// The Checkout structure chart from the revision notes, "Chart to code: a quick example".
import { C, svg, t, panel, path } from '../style.mjs';
import { W, cell, arr, ln, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-program-design';

const children = [
  { name: 'ScanItems', cx: 125, down: [], up: [['Total', false], ['ItemCount', false]], note: ['two values up:', 'BYREF parameters'] },
  { name: 'CheckVoucher', cx: 335, down: [['Total', false]], up: [['Valid', true]], note: ['one flag up:', 'BOOLEAN function'] },
  { name: 'ApplyVoucher', cx: 545, down: [['Total', false]], up: [['Total', false]], diamond: true, note: ['down and back up:', 'BYREF, inside an IF'] },
  { name: 'PrintReceipt', cx: 775, down: [['Total', false], ['ItemCount', false]], up: [], note: ['nothing up:', 'procedure, by value'] },
];
const busY = 232, childY = 392, bw = 170, bh = 52;
let body = '';
body += cell(350, 128, 200, 52, 'Checkout', { size: 22, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
body += ln(450, 180, 450, busY, C.ink, 3) + ln(children[0].cx, busY, children[3].cx, busY, C.ink, 3);
const dot = (x, y, filled) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${filled ? C.ink : '#ffffff'}" stroke="${C.ink}" stroke-width="2.5"/>`;
children.forEach((c) => {
  body += ln(c.cx, busY, c.cx, childY, C.ink, 3);
  body += cell(c.cx - bw / 2, childY, bw, bh, c.name, { size: 19, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
  const off = c.diamond ? 36 : 0;
  if (c.diamond) body += path(`M${c.cx} ${busY + 18} L${c.cx + 15} ${busY + 34} L${c.cx} ${busY + 50} L${c.cx - 15} ${busY + 34} Z`, { fill: '#ffffff', stroke: C.ink });
  c.down.forEach(([label, flag], k) => {
    const y1 = busY + 28 + off + k * 44, y2 = y1 + 32, x = c.cx - 16;
    body += arr(x, y1, x, y2, { w: 3 }) + dot(x, y1, flag);
    body += t(c.cx - 30, y1 + 22, label, { size: 16, weight: 700, anchor: 'end' });
  });
  c.up.forEach(([label, flag], k) => {
    const y1 = busY + 28 + off + k * 44, y2 = y1 + 32, x = c.cx + 16;
    body += arr(x, y2, x, y1, { w: 3 }) + dot(x, y2, flag);
    body += t(c.cx + 30, y1 + 22, label, { size: 16, weight: 700, anchor: 'start' });
  });
  body += ctext(c.cx, childY + bh + 28, c.note, { size: 15, fill: C.muted, lh: 1.25 });
});
// key
body += panel(30, 510, 840, 172, '#ffffff', C.panelEdge);
body += t(54, 538, 'Key', { size: 17, weight: 700, fill: C.muted });
body += arr(66, 552, 66, 576, { w: 3 }) + dot(66, 552, false);
body += t(92, 572, 'Data parameter (open circle): arrow down = passed in, arrow up = passed out', { size: 16 });
body += arr(66, 592, 66, 616, { w: 3 }) + dot(66, 592, true);
body += t(92, 612, 'Flag (filled circle): a BOOLEAN control value, here Valid', { size: 16 });
body += path('M66 628 L80 642 L66 656 L52 642 Z', { fill: '#ffffff', stroke: C.ink });
body += t(92, 648, 'Diamond on a connection: selection, the module is called only if a condition is met', { size: 16 });

export const figures = [{
  name: '01-checkout-structure-chart',
  after: '## Worked example 1: constructing a chart and deriving pseudocode',
  svg: svg(W, 716, 'Structure chart for Checkout', body),
  alt: 'A structure chart. The top module Checkout calls four modules from left to right. ScanItems passes Total and ItemCount up. CheckVoucher receives Total and passes a Valid flag up. ApplyVoucher is under a diamond, so it is called only if a condition is met; it receives Total and passes it back changed. PrintReceipt receives Total and ItemCount. Two values up gives BYREF parameters, one flag up gives a BOOLEAN function, a value down and back up gives a BYREF parameter, and the diamond gives an IF.',
  caption: 'The Checkout structure chart: parameters passed between modules decide procedures, functions, BYREF and BYVAL.',
}];
