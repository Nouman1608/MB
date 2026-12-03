// Figure for AQA GCSE Chemistry 8462, Using the Earth's resources and obtaining potable water: treating fresh water.
import { C, t, tc, rect, arrow, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-using-the-earths-resources-and-obtaining-potable-water';
function fig() {
  const o = []; const y0 = 110, w = 180, h = 245, gap = 27, x0 = 50;
  const st = [
    ['Choose a fresh water source', 'Low in dissolved salts, for example a reservoir, river or aquifer', C.tealLight, C.tealDark],
    ['Filter beds', 'Remove insoluble solids', C.cream, C.olive],
    ['Sterilise', 'Chlorine, ozone or ultraviolet light kill microbes', '#dfe9f6', C.blue],
    ['Potable water', 'Safe to drink: low dissolved salts and microbes. It is not pure water.', '#f3d9c8', C.rust],
  ];
  st.forEach(([hd, tx, fill, edge], i) => {
    const x = x0 + i * (w + gap);
    o.push(rect(x, y0, w, h, fill, edge, 3, 14));
    o.push(tc(x + 24, y0 + 40, String(i + 1), { size: 22, weight: 700, fill: edge }));
    const y = lines(o, x + 16, y0 + 74, [[hd, { weight: 700, fill: edge }]], w - 32, { size: 17, lh: 1.3 });
    lines(o, x + 16, y + 8, [tx], w - 32, { size: 15, lh: 1.35 });
    if (i < 3) o.push(arrow(x + w + 3, y0 + h / 2, x + w + gap - 3, y0 + h / 2, { w: 3.5 }));
  });
  const y1 = y0 + h + 30;
  o.push(rect(x0, y1, 4 * w + 3 * gap, 96, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(x0 + 20, y1 + 36, 'Salty water: desalination is needed when fresh water is limited', { size: 18, weight: 700 }));
  o.push(t(x0 + 20, y1 + 68, 'Methods: distillation or reverse osmosis. Both need large amounts of energy.', { size: 17 }));
  return finish(o, y1 + 96, 'Producing potable water in the UK', ['Ground water is the easiest source of potable water to obtain, then waste water; salt water is the hardest because of the energy needed.']);
}
export const figures = [{
  name: '01-potable-water-steps', after: '### Treating fresh water in the UK', svg: fig(),
  alt: 'Four steps to produce potable water in the UK. 1: choose a fresh water source with low levels of dissolved salts, such as a reservoir, river or aquifer. 2: filter beds remove insoluble solids. 3: sterilise with chlorine, ozone or ultraviolet light to kill microbes. 4: potable water, safe to drink, with low dissolved salts and microbes; it is not pure water. A box below says that salty water needs desalination when fresh water is limited, using distillation or reverse osmosis, both needing large amounts of energy.',
  caption: 'Potable water from fresh water: choose a source, filter, sterilise. Salty water needs desalination.' }];

