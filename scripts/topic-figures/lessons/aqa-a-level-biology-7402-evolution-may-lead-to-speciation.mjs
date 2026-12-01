// AQA A-level Biology 7402 3.7.3: stabilising, directional and disruptive selection (from the notes' table).
import { C, svg, t, panel } from '../style.mjs';
import { axes } from '../shapes.mjs';
import { footer, wrap, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-evolution-may-lead-to-speciation';

// bell curve centred at cx with peak height ph and width sd, drawn within x0..x0+w on baseline y0
const bell = (x0, w, y0, cx, ph, sd) => {
  const pts = [];
  for (let x = 0; x <= w; x += 4) {
    const z = (x - cx) / sd;
    pts.push(`${x0 + x},${(y0 - ph * Math.exp(-0.5 * z * z)).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
};
const sum = (x0, w, y0, comps) => {
  const pts = [];
  for (let x = 0; x <= w; x += 4) {
    let v = 0;
    comps.forEach(([cx, ph, sd]) => { const z = (x - cx) / sd; v += ph * Math.exp(-0.5 * z * z); });
    pts.push(`${x0 + x},${(y0 - v).toFixed(1)}`);
  }
  return 'M' + pts.join(' L');
};

function panelFig(i, x, name, env, effect, kind) {
  let s = panel(x, 100, 270, 400);
  s += t(x + 135, 136, name, { size: 22, weight: 700, anchor: 'middle' });
  const x0 = x + 30, w = 220, y0 = 330;
  s += axes(x0, y0, w, 130, 'Phenotype', 'Number');
  const orig = bell(x0, w, y0, 110, 100, 34);
  s += `<path d="${orig}" fill="none" stroke="${C.muted}" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  let nw;
  if (kind === 'stab') nw = bell(x0, w, y0, 110, 120, 22);
  else if (kind === 'dir') nw = bell(x0, w, y0, 150, 100, 34);
  else nw = sum(x0, w, y0, [[60, 80, 22], [165, 80, 22]]);
  s += `<path d="${nw}" fill="none" stroke="${C.rust}" stroke-width="4"/>`;
  wrap(env, 240, 16).forEach((l, k) => { s += t(x + 135, 392 + k * 22, l, { size: 16, anchor: 'middle', fill: C.muted }); });
  wrap(effect, 240, 17).forEach((l, k) => { s += t(x + 135, 450 + k * 23, l, { size: 17, anchor: 'middle', weight: 700, fill: C.tealDark }); });
  return s;
}

function fig() {
  let b = '';
  b += panelFig(0, 40, 'Stabilising', 'Stable environment', 'Extremes selected against; mean unchanged', 'stab');
  b += panelFig(1, 315, 'Directional', 'Changing environment', 'One extreme favoured: peak shifts sideways', 'dir');
  b += panelFig(2, 590, 'Disruptive', 'Two or more niches', 'Both extremes favoured: two peaks', 'dis');
  b += t(450, 532, 'Dashed line: before selection.  Solid line: after selection.', { size: 17, anchor: 'middle', fill: C.muted });
  const f = footer(552, ['Classic stabilising example: human birth mass. Evolution is a change in allele frequencies in a population.']);
  b += f.svg;
  return svg(W, Math.round(552 + f.h + 30), 'Three types of selection', b);
}

export const figures = [
  { name: '01-types-of-selection', after: '## Reading selection from graphs', svg: fig(),
    alt: 'Three small graphs of number of individuals against phenotype, each with a dashed curve before selection and a solid curve after. Stabilising selection, in a stable environment, selects against the extremes and gives a narrower peak with the same centre. Directional selection, in a changing environment, favours one extreme and the peak shifts sideways. Disruptive selection, with two or more niches, favours both extremes and gives two peaks.',
    caption: 'Stabilising: narrower peak, same centre. Directional: peak shifts. Disruptive: two peaks.' },
];
