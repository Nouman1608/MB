// Figure for Cambridge O Level Chemistry 5070, Corrosion of metals: the three-tube rusting investigation.
import { C, t, tc, rect, circ, line, tube, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-corrosion-of-metals';
function nail(o, x1, y1, x2, y2, rusted) {
  o.push(line(x1, y1, x2, y2, '#7d8793', 7)); o.push(circ(x1, y1, 7, '#7d8793', C.ink, 2));
  if (rusted) { o.push(line(x1 + (x2 - x1) * 0.5, y1 + (y2 - y1) * 0.5, x2, y2, '#c0622a', 9)); }
}
function fig() {
  const o = [];
  const cols = [
    { cx: 175, name: 'Tube A', set: 'Tap water, open', cond: 'Water + oxygen', res: 'Rust', rust: true },
    { cx: 450, name: 'Tube B', set: 'Boiled water + oil layer, stoppered', cond: 'Water, no oxygen', res: 'No rust' },
    { cx: 725, name: 'Tube C', set: 'Anhydrous calcium chloride, stoppered', cond: 'Oxygen, no water', res: 'No rust' },
  ];
  o.push(rect(50, 100, 800, 330, '#ffffff', C.panelEdge, 2.5, 14));
  cols.forEach((c, i) => {
    const x = c.cx - 35, y = 150, h = 210;
    o.push(tc(c.cx, 124, c.name, { size: 19, weight: 700, fill: C.tealDark }));
    if (i === 0) tube(o, x, y, 70, h, '#b9d3ea', 70);
    if (i === 1) { tube(o, x, y, 70, h, '#b9d3ea', 70); o.push(rect(x + 2, y + 70, 66, 14, '#e8c860', 'none', 0)); }
    if (i === 2) tube(o, x, y, 70, h, null, 0);
    if (i === 2) { for (let k = 0; k < 6; k++) o.push(circ(x + 12 + (k % 3) * 23, y + h - 28 - Math.floor(k / 3) * 18, 9, '#ffffff', C.muted, 1.5)); }
    if (i > 0) o.push(rect(x - 3, y - 16, 76, 24, '#c9a27a', C.ink, 2.5, 3));
    if (i === 0) nail(o, x + 16, y + 40, x + 48, y + 180, true);
    if (i === 1) nail(o, x + 16, y + 40, x + 48, y + 168, false);
    if (i === 2) nail(o, x + 14, y + 88, x + 52, y + 150, false);
    if (i === 1) o.push(t(c.cx + 48, y + 84, 'oil layer', { size: 14, weight: 700, fill: '#9a7a14' }));
    if (i === 2) { o.push(t(c.cx - 48, y + 168, 'anhydrous', { size: 14, weight: 700, anchor: 'end' })); o.push(t(c.cx - 48, y + 186, 'calcium chloride', { size: 14, weight: 700, anchor: 'end' })); }
    o.push(tc(c.cx, 392, c.cond, { size: 15, weight: 700 }));
    o.push(tc(c.cx, 416, 'Result: ' + c.res, { size: 16, weight: 700, fill: c.res === 'Rust' ? C.rust : C.tealDark }));
  });
  o.push(rect(50, 450, 800, 146, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 482, 'Purpose of each step', { size: 18, weight: 700, fill: C.tealDark }));
  lines(o, 70, 510, ['Boiling removes dissolved oxygen.', 'Oil layer stops oxygen redissolving.', 'Calcium chloride absorbs water vapour.', 'Stoppers keep out fresh air and moisture.'], 760, { size: 16, lh: 1.35 });
  return finish(o, 596, 'Rusting needs both water and oxygen', ['Tube A: tap water, open: water + oxygen: rust. Tube B: boiled water + oil layer, stoppered: water, no oxygen: no rust. Tube C: anhydrous calcium chloride, stoppered: oxygen, no water: no rust.']);
}
export const figures = [{
  name: '01-three-tube-rusting', after: '### The investigation, step by step', notesAfter: '## The three-tube investigation',
  check: ['boiled', 'oil', 'calcium chloride'], svg: fig(),
  alt: 'Three test tubes each hold an iron nail. Tube A holds tap water and is open, so the nail has water and oxygen and rusts. Tube B holds boiled water with a layer of oil on top and is stoppered, so the nail has water but no oxygen and does not rust. Tube C holds anhydrous calcium chloride and is stoppered, so the nail has oxygen but no water and does not rust. Boiling removes dissolved oxygen, the oil layer stops oxygen redissolving, calcium chloride absorbs water vapour and the stoppers keep out fresh air and moisture.',
  caption: 'Rust forms only when iron has both water and oxygen.' }];
