import { svg } from '../style.mjs';
import { C, W, T, arrow, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-flowcharts';

const CX = 300;
const term = (cx, y, label) => `<rect x="${cx - 70}" y="${y}" width="140" height="44" rx="22" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>` + T(cx, y + 29, label, { size: 18, weight: 700, anchor: 'middle' });
const proc = (cx, y, w, label) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="44" fill="${C.panel}" stroke="${C.tealDark}" stroke-width="2.5"/>` + T(cx, y + 29, label, { size: 18, anchor: 'middle' });
const io = (cx, y, label) => `<polygon points="${cx - 84},${y} ${cx + 100},${y} ${cx + 84},${y + 44} ${cx - 100},${y + 44}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>` + T(cx, y + 29, label, { size: 18, anchor: 'middle' });
const dec = (cx, cy, label) => `<polygon points="${cx},${cy - 60} ${cx + 120},${cy} ${cx},${cy + 60} ${cx - 120},${cy}" fill="${C.sand}" stroke="${C.ink}" stroke-width="2.5"/>` + T(cx, cy + 6, label, { size: 18, anchor: 'middle' });

let b = term(CX, 112, 'START');
b += arrow(CX, 156, CX, 178, { w: 3 });
b += proc(CX, 180, 200, 'total ← 0');
b += arrow(CX, 224, CX, 246, { w: 3 });
b += io(CX, 248, 'INPUT number');
b += arrow(CX, 292, CX, 308, { w: 3 });
b += dec(CX, 368, 'number = 0?');
// No branch
b += arrow(CX, 428, CX, 462, { w: 3 });
b += T(CX + 12, 452, 'No', { size: 17, weight: 700 });
b += proc(CX, 464, 290, 'total ← total + number');
b += `<path d="M155 486 H100 V270 H207" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round" marker-end="url(#ah)"/>`;
// Yes branch
b += arrow(CX + 122, 368, 548, 368, { w: 3 });
b += T(CX + 132, 358, 'Yes', { size: 17, weight: 700 });
b += io(660, 346, 'OUTPUT total');
b += arrow(660, 392, 660, 436, { w: 3 });
b += term(660, 438, 'STOP');
// trace
const tbl = table(500, 118, [110, 270], ['Input', 'total afterwards'], [['4', '4'], ['9', '13'], ['2', '15'], ['0', 'not added, so output 15']], { size: 17, firstBold: false });
b += tbl.svg;

export const figures = [{
  name: '01-total-until-zero',
  after: '## Iteration: a loop',
  svg: svg(W, 560, 'Flowchart: totalling until zero', b),
  alt: 'A flowchart. START, then total set to 0, then INPUT number. A decision asks whether number equals 0. If No, total becomes total plus number and the flow returns to INPUT number. If Yes, OUTPUT total and STOP. A trace table shows inputs 4, 9, 2 and 0 giving totals 4, 13 and 15, and the output is 15 because the 0 is not added.',
  caption: 'Totalling until zero: inputs 4, 9, 2 and 0 give totals 4, 13 and 15. The decision sends the 0 out of the loop, so the output is 15.',
}];
