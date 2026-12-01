// Figure for Edexcel IGCSE Chemistry 4CH1, Elements, compounds and mixtures: choosing a separation method.
import { C, t, arrow, rect, box, wrap, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-elements-compounds-and-mixtures';
function fig() {
  const o = []; let y = 100; const h = 70;
  const rows = [
    ['Solid and liquid; the solid is insoluble', 'Filtration', 'Residue stays on the paper; filtrate passes through'],
    ['Want the dissolved solid', 'Crystallisation', 'Do not evaporate to dryness'],
    ['Want the liquid from a solution', 'Simple distillation', 'The solute stays in the flask'],
    ['Two liquids that mix', 'Fractional distillation', 'Lowest boiling point liquid is collected first'],
    ['Identify dyes in a mixture', 'Paper chromatography', 'Pencil baseline; mark the solvent front'],
  ];
  rows.forEach(([q, m, k], i) => {
    box(o, 50, y, 330, h, wrap(q, 17, 300), { fill: C.cream, edge: C.olive, head: false, size: 17 });
    o.push(arrow(384, y + h / 2, 436, y + h / 2));
    o.push(rect(440, y, 410, h, C.tealLight, C.tealDark, 3, 12));
    o.push(t(458, y + 29, m, { size: 18, weight: 700, fill: C.tealDark }));
    o.push(t(458, y + 54, k, { size: 15.5, fill: C.muted }));
    y += h + 14;
  });
  return finish(o, y - 14, 'Choosing a separation method', ['For an insoluble and a soluble solid mixed together: dissolve, filter, then crystallise the filtrate.']);
}
export const figures = [{
  name: '01-choosing-a-separation-method', after: '## Choosing a separation method (1.10)', svg: fig(),
  alt: 'Five situations lead to five separation methods. A solid and liquid where the solid is insoluble: filtration, the residue stays on the paper and the filtrate passes through. Want the dissolved solid: crystallisation, do not evaporate to dryness. Want the liquid from a solution: simple distillation, the solute stays in the flask. Two liquids that mix: fractional distillation, the lowest boiling point liquid is collected first. Identify dyes in a mixture: paper chromatography, with a pencil baseline and the solvent front marked. For an insoluble and a soluble solid together, dissolve, filter, then crystallise the filtrate.',
  caption: 'Match each mixture to its separation method.' }];
