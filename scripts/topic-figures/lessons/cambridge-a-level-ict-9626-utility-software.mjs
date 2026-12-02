import { svg } from '../style.mjs';
import { C, W, wrap, T, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-utility-software';

const rows = [
  ['Full', 'A copy of all selected data', 'Slowest', 'Most', 'Fastest: one set'],
  ['Incremental', 'Data changed since the last back-up of any kind', 'Fastest', 'Least', 'Slowest: full + every incremental'],
  ['Differential', 'Data changed since the last full back-up', 'Middle, grows through the week', 'Middle', 'Full + latest differential'],
];
const t = table(20, 112, [130, 250, 170, 100, 210], ['Back-up type', 'Copies', 'Speed of back-up', 'Storage', 'Restore'], rows, { size: 17 });
const ey = 112 + t.h + 40;
const ex = wrap('Weekly storage example: full back-up of 120 GB on Sunday, 4 GB changed each day, incrementals Monday to Saturday: 120 + 6 × 4 = 144 GB.', 820, 17);
let b = t.svg;
b += `<rect x="20" y="${ey - 28}" width="860" height="${ex.length * 24 + 24}" rx="12" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
ex.forEach((l, i) => { b += T(36, ey + i * 24, l, { size: 17 }); });

export const figures = [{
  name: '01-backup-types',
  after: '## Back-up',
  svg: svg(W, ey + ex.length * 24 + 40, 'Full, incremental and differential back-ups', b),
  alt: 'A table comparing three back-up types. Full: a copy of all selected data; slowest to back up, most storage, fastest restore from one set. Incremental: data changed since the last back-up of any kind; fastest, least storage, slowest restore needing the full back-up and every incremental. Differential: data changed since the last full back-up; middle speed that grows through the week, middle storage, restore needs the full back-up and the latest differential. Example: 120 GB full plus 6 days of 4 GB incrementals is 144 GB.',
  caption: 'Full, incremental and differential back-ups compared on what they copy, speed, storage and restore.',
}];
