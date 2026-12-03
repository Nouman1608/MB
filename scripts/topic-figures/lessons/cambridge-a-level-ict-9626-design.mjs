import { svg, panel } from '../style.mjs';
import { C, W, T, card, tc, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-design';

const SW = 130, SH = 52;
function shape(kind, x, y) {
  const label = { e: 'Entity', p: 'Process', s: 'Data store' }[kind];
  let s = '';
  if (kind === 'e') s += `<rect x="${x}" y="${y}" width="${SW}" height="${SH}" fill="${C.sand}" stroke="${C.ink}" stroke-width="2.5"/>`;
  if (kind === 'p') s += `<rect x="${x}" y="${y}" width="${SW}" height="${SH}" rx="22" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  if (kind === 's') s += `<rect x="${x}" y="${y}" width="${SW}" height="${SH}" fill="${C.cream}" stroke="none"/><line x1="${x}" y1="${y}" x2="${x + SW}" y2="${y}" stroke="${C.olive}" stroke-width="3"/><line x1="${x}" y1="${y + SH}" x2="${x + SW}" y2="${y + SH}" stroke="${C.olive}" stroke-width="3"/>`;
  return s + T(x + SW / 2, y + SH / 2 + 6, label, { size: 17, weight: 700, anchor: 'middle' });
}
function row(x0, y, a, bk, ok) {
  let s = shape(a, x0, y) + shape(bk, x0 + 258, y);
  const col = ok ? C.ink : C.rust;
  s += arrow(x0 + SW + 2, y + SH / 2, x0 + 256, y + SH / 2, { color: col, marker: ok ? 'ah' : 'ahR' });
  if (!ok) {
    const cx = x0 + 194, cy = y + SH / 2;
    s += `<line x1="${cx - 11}" y1="${cy - 11}" x2="${cx + 11}" y2="${cy + 11}" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/><line x1="${cx - 11}" y1="${cy + 11}" x2="${cx + 11}" y2="${cy - 11}" stroke="${C.rust}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return s;
}
let b = panel(20, 112, 420, 372) + panel(460, 112, 420, 372);
b += T(230, 146, 'Allowed: a process is one end of every flow', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
b += T(670, 146, 'Not allowed: no process in the flow', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
[['e', 'p'], ['p', 's'], ['s', 'p'], ['p', 'e']].forEach(([a, c], i) => { b += row(36, 172 + i * 76, a, c, true); });
[['e', 'e'], ['e', 's'], ['s', 's']].forEach(([a, c], i) => { b += row(476, 172 + i * 76, a, c, false); });
b += tc(670, 438, ['Data must pass through a process'], { size: 17, fill: C.muted });
b += card(20, 504, 860, 'Also remember', 'Label every flow. No data stores on level 0. Levels must balance: the flows into and out of the system do not change when detail is added.', { h: 100, size: 17 }).svg;

export const figures = [{
  name: '01-dfd-flow-rules',
  after: '## Data flow diagrams',
  svg: svg(W, 640, 'Which flows a DFD may show', b),
  alt: 'Two panels. Allowed flows each have a process at one end: entity to process, process to data store, data store to process, and process to entity. Not allowed, shown crossed out: entity to entity, entity to data store, and data store to data store. A note says every flow must be labelled, level 0 has no data stores, and levels must balance.',
  caption: 'In a data flow diagram, data must pass through a process: no flow from entity to entity, entity to store, or store to store.',
}];
