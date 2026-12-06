// Figure for Cambridge A Level Chemistry 9701, Partition coefficients: one extraction against two portions (worked numbers from the notes).
import { C, t, tc, rect, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-partition-coefficients';
function fig() {
  const o = [];
  const x0 = 70, k = 780 / 1.5; // 1.50 g spans 780 px
  const bar = (y, segs, label) => {
    o.push(tc(450, y - 14, label, { size: 18, weight: 700 }));
    let x = x0;
    segs.forEach(([v, fill, txt]) => { const w = v * k; o.push(rect(x, y, w, 64, fill, C.ink, 2.5, 4)); o.push(tc(x + w / 2, y + 40, txt, { size: 16, weight: 700 })); x += w; });
  };
  bar(170, [[1.125, '#d9e4f3', '1.125 g extracted'], [0.375, '#fbf1d2', '0.375 g left']], 'One extraction with 50.0 cm³: 75% extracted');
  bar(310, [[0.90, '#d9e4f3', '0.90 g'], [0.36, '#bcd0ea', '0.36 g'], [0.24, '#fbf1d2', '0.24 g']], 'Two portions of 25.0 cm³: 0.90 + 0.36 = 1.26 g, 84% extracted');
  o.push(rect(70, 392, 20, 20, '#d9e4f3', C.ink, 2, 3)); o.push(t(98, 408, 'first extraction', { size: 15 }));
  o.push(rect(350, 392, 20, 20, '#bcd0ea', C.ink, 2, 3)); o.push(t(378, 408, 'second extraction', { size: 15 }));
  o.push(rect(560, 392, 20, 20, '#fbf1d2', C.ink, 2, 3)); o.push(t(588, 408, 'still in the water', { size: 15 }));
  o.push(t(70, 120, 'Starting amount in water: 1.50 g in 50.0 cm³; Kpc(org/water) = 3.0', { size: 16.5, fill: C.muted }));
  return finish(o, 420, 'One large portion or several small ones', ['Several small portions extract more than one large portion of the same total volume (Kpc(org/water) = 3.0).']);
}
export const figures = [{ name: '01-extraction-portions', after: '## Calculation 3: two smaller portions', svg: fig(),
  alt: 'Two bars for 1.50 g of solute in 50.0 cm3 of water with Kpc 3.0. One extraction with 50.0 cm3 organic solvent extracts 1.125 g (75 per cent) and leaves 0.375 g. Two portions of 25.0 cm3 extract 0.90 g then 0.36 g, 1.26 g in total (84 per cent), leaving 0.24 g.',
  caption: 'Two 25.0 cm³ extractions remove 1.26 g (84%) of the 1.50 g; one 50.0 cm³ extraction removes only 1.125 g (75%).' }];
