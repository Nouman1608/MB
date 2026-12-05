// Load/store register trace and interrupt execution order (notes: "Worked reminder: a load and a store", "Tracing the order of execution").
import assert from 'node:assert/strict';
import { C, svg, t } from '../style.mjs';
import { W, table, cell, arr, ctext } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-fetch-execute-cycle-interrupts';

// recompute the load/store trace: LDR R3,120 at 300 (mem[120]=58); STR R3,121 at 301
const mem = { 120: 58 }; let pc = 300, mar, mbr, r3;
const rows = [['After', 'PC', 'MAR', 'MBR', 'R3']];
mar = pc; pc += 1; mbr = 'LDR R3, 120'; rows.push(['Fetch 300', pc, mar, mbr, '']);
mar = 120; mbr = mem[120]; r3 = mbr; rows.push(['Execute LDR', pc, mar, mbr, r3]);
mar = pc; pc += 1; mbr = 'STR R3, 121'; rows.push(['Fetch 301', pc, mar, mbr, r3]);
mar = 121; mbr = r3; mem[121] = r3; rows.push(['Execute STR', pc, mar, mbr, r3]);
assert.equal(mem[121], 58); assert.deepEqual(rows[1].slice(1, 3), [301, 300]); assert.equal(rows[4][1], 302);
let b = table(90, 130, [190, 90, 90, 200, 140], rows.map((r) => r.map(String)), { rh: 54, size: 20, bold: (r, c) => c === 0 });
b += ctext(450, 130 + 5 * 54 + 44, 'LDR R3, 120 is at address 300 (location 120 holds 58); STR R3, 121 is at address 301.', { size: 18, fill: C.muted });
b += ctext(450, 130 + 5 * 54 + 78, 'Memory location 121 now holds 58.', { size: 20, weight: 700 });
export const figures = [{
  name: '01-load-store-trace',
  after: '### Worked example: three instructions',
  svg: svg(W, 130 + 5 * 54 + 110, 'Registers during a load and a store', b),
  alt: 'Register trace. After fetch 300: PC 301, MAR 300, MBR LDR R3, 120. After execute LDR: PC 301, MAR 120, MBR 58, R3 58. After fetch 301: PC 302, MAR 301, MBR STR R3, 121, R3 58. After execute STR: PC 302, MAR 121, MBR 58, R3 58. Location 121 now holds 58.',
  caption: 'LDR R3, 120 loads 58 into R3; STR R3, 121 then stores it, so location 121 holds 58. The PC is already one ahead after each fetch.',
}];

// interrupt order
const order = [500, 501, 502, 900, 901, 902, 503, 504];
assert.equal(order.length, 8);
const isr = new Set([900, 901, 902]);
let b2 = ctext(450, 122, 'Program at 500 to 504; interrupt noticed after 502; ISR at 900 to 902', { size: 19, fill: C.muted });
order.forEach((v, i) => {
  const x = 50 + i * 100;
  b2 += ctext(x + 35, 196, String(i + 1), { size: 16, fill: C.muted });
  b2 += cell(x, 210, 70, 60, String(v), { size: 22, weight: 700, fill: isr.has(v) ? C.cream : C.tealLight, edge: isr.has(v) ? C.olive : C.tealDark });
  if (i < 7) {
    const jump = i === 2 || i === 5;
    b2 += arr(x + 70, 240, x + 100, 240, { color: jump ? C.rust : C.ink, marker: jump ? 'ahR' : 'ah' });
  }
});
b2 += t(50, 310, 'Numbers above the boxes show the order executed.', { size: 16, fill: C.muted });
b2 += `<rect x="50" y="340" width="24" height="24" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2"/>` + t(84, 359, 'interrupted program', { size: 17 });
b2 += `<rect x="290" y="340" width="24" height="24" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>` + t(324, 359, 'ISR', { size: 17 });
b2 += `<line x1="400" y1="352" x2="440" y2="352" stroke="${C.rust}" stroke-width="3.5" marker-end="url(#ahR)"/>` + t(452, 359, 'jump to the ISR, then back', { size: 17 });
b2 += ctext(450, 420, 'Order executed: 500, 501, 502, 900, 901, 902, 503, 504', { size: 20, weight: 700 });
b2 += ctext(450, 456, 'The saved PC value was 503, because the PC already pointed at the next instruction.', { size: 18, fill: C.muted });
figures.push({
  name: '02-interrupt-order',
  after: '### Worked example: tracing the PC through an interrupt',
  svg: svg(W, 500, 'Order of execution with an interrupt', b2),
  alt: 'Eight boxes in order: 500, 501, 502, then the ISR at 900, 901, 902, then 503 and 504. The saved PC value was 503.',
  caption: 'The interrupt is noticed after 502; the ISR at 900 to 902 runs, then the program resumes at the saved PC value, 503.',
});
