// The three-tube rusting investigation (0620 9.5).
import { C, t, rect, panel, tube, circ, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-corrosion-of-metals';
const nail = (o, x, y, rusty) => {
  o.push(`<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 62}" stroke="${rusty ? '#a8501f' : '#6b7280'}" stroke-width="7" stroke-linecap="round"/>`);
  o.push(`<rect x="${x - 11}" y="${y - 6}" width="22" height="8" rx="3" fill="${rusty ? '#a8501f' : '#6b7280'}"/>`);
};
function fig() {
  const o = [];
  const cols = [
    { x: 40, key: 'A', head: 'Tap water, open', res: 'rusts', has: 'water + oxygen', ok: true },
    { x: 335, key: 'B', head: 'Boiled water + oil', res: 'no rust', has: 'water only', ok: false },
    { x: 630, key: 'C', head: 'Anhydrous calcium chloride, stoppered', res: 'no rust', has: 'oxygen only (dry air)', ok: false },
  ];
  cols.forEach((c, i) => {
    o.push(panel(c.x, 100, 230, 560));
    o.push(t(c.x + 115, 134, `Tube ${c.key}`, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
    wtext(o, c.x + 115, 166, c.head, 200, { size: 16, anchor: 'middle', weight: 700 });
    const tx = c.x + 80, ty = 220;
    if (i === 0) {
      o.push(tube(tx, ty, 70, 190, '#cfe3ef', 70));
      nail(o, tx + 35, ty + 90, true);
    } else if (i === 1) {
      o.push(tube(tx, ty, 70, 190, '#cfe3ef', 70));
      o.push(`<rect x="${tx + 2}" y="${ty + 70}" width="66" height="22" fill="#e9d36a"/>`);
      o.push(tube(tx, ty, 70, 190, null, 70));
      nail(o, tx + 35, ty + 108, false);
      o.push(t(tx + 78, ty + 86, 'oil', { size: 15, fill: C.muted }));
    } else {
      o.push(tube(tx, ty, 70, 190, null, 70));
      for (let k = 0; k < 9; k++) o.push(circ(tx + 18 + (k % 3) * 17, ty + 118 + Math.floor(k / 3) * 15, 5.5, '#ffffff', C.ink, 1.5));
      nail(o, tx + 35, ty + 44, false);
      o.push(rect(tx - 6, ty - 14, 82, 22, C.rockDark, C.ink, 2.5, 4));
    }
    o.push(t(c.x + 115, 450, c.has, { size: 16, anchor: 'middle', fill: C.muted }));
    o.push(rect(c.x + 40, 468, 150, 40, c.ok ? '#f3d9c8' : C.tealLight, c.ok ? C.rust : C.tealDark, 2.5, 10));
    o.push(t(c.x + 115, 494, c.res, { size: 19, weight: 700, anchor: 'middle', fill: c.ok ? C.rust : C.tealDark }));
  });
  wtext(o, 155, 556, 'Rust needs both water and oxygen.', 200, { size: 16, anchor: 'middle', fill: C.muted });
  wtext(o, 450, 556, 'Boiling removes dissolved air; the oil layer stops it dissolving back in.', 200, { size: 16, anchor: 'middle', fill: C.muted });
  wtext(o, 745, 556, 'Calcium chloride absorbs water vapour; the stopper keeps moist air out.', 200, { size: 16, anchor: 'middle', fill: C.muted });
  return done(o, 690, 'The three-tube rusting investigation');
}
export const figures = [{
  name: '01-three-tube-rusting', after: '## Showing that both conditions are needed', svg: fig(),
  alt: 'Three test tubes each holding an iron nail. Tube A: nail in tap water, open, so water and oxygen are present and the nail rusts. Tube B: nail in boiled water with a layer of oil, so only water is present and there is no rust. Tube C: nail with anhydrous calcium chloride, stoppered, so only oxygen in dry air is present and there is no rust.',
  caption: 'Only tube A has both water and oxygen, and only its nail rusts.' }];
