// Figure for AQA GCSE Chemistry 8462, Life cycle assessment and recycling: the four LCA stages.
import { C, t, tc, rect, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-life-cycle-assessment-and-recycling';
function fig() {
  const o = []; const y0 = 110, w = 180, h = 250, gap = 27, x0 = 50;
  const st = [
    ['Extracting and processing raw materials', ['Mining, quarrying', 'Energy, water', 'Habitat loss'], C.tealLight, C.tealDark],
    ['Manufacturing and packaging', ['Energy', 'Waste', 'Pollution', 'Packaging materials'], C.cream, C.olive],
    ['Use and operation during its lifetime', ['Energy or water used during life', 'Number of uses'], '#dfe9f6', C.blue],
    ['Disposal at the end of its life', ['How long it lasts in the environment', 'Recycling'], '#f3d9c8', C.rust],
  ];
  st.forEach(([hd, ex, fill, edge], i) => {
    const x = x0 + i * (w + gap);
    o.push(rect(x, y0, w, h, fill, edge, 3, 14));
    o.push(tc(x + 24, y0 + 40, String(i + 1), { size: 22, weight: 700, fill: edge }));
    let y = lines(o, x + 16, y0 + 74, [[hd, { weight: 700, fill: edge }]], w - 32, { size: 16, lh: 1.3 }) + 6;
    lines(o, x + 16, y + 6, ex.map((s) => '• ' + s), w - 32, { size: 15, lh: 1.3 });
    if (i < 3) o.push(arrow(x + w + 3, y0 + h / 2, x + w + gap - 3, y0 + h / 2, { w: 3.5 }));
  });
  o.push(rect(x0, y0 + h + 24, 4 * w + 3 * gap, 54, '#ffffff', C.panelEdge, 2.5, 12));
  o.push(t(x0 + 20, y0 + h + 58, 'Transport and distribution at every stage: fuel used and emissions', { size: 17, weight: 700 }));
  return finish(o, y0 + h + 78, 'The four stages of a life cycle assessment', ['An LCA is not purely objective: water, resources and energy are easy to measure, but the effects of pollutants need value judgements.']);
}
export const figures = [{
  name: '01-lca-stages', after: '### What can be measured', svg: fig(),
  alt: 'Four stages of a life cycle assessment in a row, joined by arrows. 1: extracting and processing raw materials, with mining, quarrying, energy, water and habitat loss. 2: manufacturing and packaging, with energy, waste, pollution and packaging materials. 3: use and operation during its lifetime, with energy or water used and the number of uses. 4: disposal at the end of its life, with how long it lasts in the environment and recycling. A bar below says transport and distribution happen at every stage, using fuel and giving emissions.',
  caption: 'A life cycle assessment looks at raw materials, manufacture, use and disposal, with transport at every stage.' }];
