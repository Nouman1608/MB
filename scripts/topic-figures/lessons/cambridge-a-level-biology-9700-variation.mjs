// Cambridge 9700 17.1: additive model, AaBbCc x AaBbCc (from the revision notes' table).
import { C, svg, t, W, fig } from '../cambridge-a-bio-helpers.mjs';
import { barPanel } from '../cambridge-a-bio-charts.mjs';
export const slug = 'cambridge-a-level-biology-9700-variation';
function f() {
  const vals = [1, 6, 15, 20, 15, 6, 1];
  let b = barPanel(40, 110, 820, 470, 'Offspring of AaBbCc × AaBbCc', 'Proportion (out of 64)', vals.map((v, i) => ({ label: String(i), value: v, fill: C.tealDark })), 24, [0, 5, 10, 15, 20], (v) => String(v), 'Number of contributing alleles');
  return svg(W, 610, 'Polygenes: an additive model', b);
}
export const figures = [
  fig('01-additive-polygenes', '## The genetic basis explained', f(),
    'Bar chart of the proportion, out of 64, of offspring from a cross of AaBbCc with AaBbCc, by number of contributing alleles. With 0 to 6 contributing alleles the proportions are 1, 6, 15, 20, 15, 6 and 1, forming a symmetrical bell shape with the highest bar at 3 contributing alleles.',
    'Many genes with small additive effects give a bell-shaped spread of phenotypes.'),
];
