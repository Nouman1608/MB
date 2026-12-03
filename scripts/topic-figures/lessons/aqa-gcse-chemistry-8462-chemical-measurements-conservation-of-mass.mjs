// Figure for AQA GCSE Chemistry 8462, Chemical measurements and conservation of mass: why mass seems to change.
import { C, t, tc, rect, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-chemical-measurements-conservation-of-mass';
const crucible = (cx, cy, fill) => `<path d="M${cx - 50},${cy} L${cx - 38},${cy + 44} L${cx + 38},${cy + 44} L${cx + 50},${cy} Z" fill="#ffffff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="${cx}" cy="${cy + 38}" rx="30" ry="9" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>`;
function fig() {
  const o = []; const y0 = 100, w = 255, h = 400, xs = [50, 322, 595];
  const heads = [['Metal burns in air', '#f3d9c8', C.rust], ['Metal carbonate heated', C.cream, C.olive], ['Closed flask', C.tealLight, C.tealDark]];
  heads.forEach(([hd, fill, edge], i) => card(o, xs[i], y0, w, h, hd, fill, edge));
  let cx = xs[0] + w / 2; o.push(crucible(cx, y0 + 170, C.rockDark));
  o.push(arrow(cx, y0 + 95, cx, y0 + 160, { color: C.blue, marker: 'ah', w: 4 })); o.push(tc(cx, y0 + 80, 'oxygen from air', { size: 16, weight: 700, fill: C.blue }));
  cx = xs[1] + w / 2; o.push(crucible(cx, y0 + 170, C.rock));
  o.push(arrow(cx, y0 + 160, cx, y0 + 95, { color: C.rust, marker: 'ahR', w: 4 })); o.push(tc(cx, y0 + 80, 'carbon dioxide gas', { size: 16, weight: 700, fill: C.rust }));
  cx = xs[2] + w / 2;
  o.push(`<path d="M${cx - 16},${y0 + 110} L${cx - 16},${y0 + 150} L${cx - 58},${y0 + 214} L${cx + 58},${y0 + 214} L${cx + 16},${y0 + 150} L${cx + 16},${y0 + 110}" fill="#ffffff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(rect(cx - 22, y0 + 98, 44, 14, C.rockDark, C.ink, 2.5, 3));
  o.push(tc(cx, y0 + 80, 'nothing can escape', { size: 16, weight: 700, fill: C.tealDark }));
  const res = [['Mass goes up', 'Oxygen from the air joins the metal to make the oxide.'], ['Mass goes down', 'Carbon dioxide gas escapes into the air.'], ['Mass stays the same', 'No gas can escape.']];
  res.forEach(([a, b], i) => {
    o.push(tc(xs[i] + w / 2, y0 + 270, a, { size: 21, weight: 700, fill: heads[i][2] }));
    lines(o, xs[i] + 20, y0 + 306, [b], w - 40, { size: 16, lh: 1.4 });
  });
  return finish(o, y0 + h, 'Why the mass seems to change', ['No atoms are lost or made. A change in mass in an open container is a gas being added or escaping.']);
}
export const figures = [{
  name: '01-mass-changes-open-closed', after: '## Mass changes when a gas is involved', svg: fig(),
  alt: 'Three panels. Metal burns in air: oxygen from the air enters an open crucible, so the mass goes up as the oxide forms. Metal carbonate heated: carbon dioxide gas leaves the open crucible, so the mass goes down. Closed flask: nothing can escape, so the mass stays the same.',
  caption: 'Mass changes in open containers are a gas joining or leaving; a closed flask keeps the same mass.' }];
