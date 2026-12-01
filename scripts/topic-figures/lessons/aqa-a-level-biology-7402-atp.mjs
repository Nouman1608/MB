// AQA A-level Biology 7402 3.1.6 ATP: structure and the two reactions.
import { C, svg, t, arrow, panel } from '../style.mjs';
import { card, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-atp';

function mol(x, y, label, n) {
  let s = t(x, y - 12, label, { size: 19, weight: 700 });
  s += `<rect x="${x}" y="${y}" width="96" height="40" rx="8" fill="${C.teal}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x + 48, y + 26, 'Adenine', { size: 16, anchor: 'middle' });
  s += `<rect x="${x + 100}" y="${y}" width="86" height="40" rx="8" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x + 143, y + 26, 'Ribose', { size: 16, anchor: 'middle' });
  for (let i = 0; i < n; i++) {
    const cx = x + 214 + i * 46;
    s += `<circle cx="${cx}" cy="${y + 20}" r="19" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>` + t(cx, y + 26, 'P', { size: 17, weight: 700, fill: '#fff', anchor: 'middle' });
  }
  return s;
}

function fig() {
  let b = '';
  b += panel(40, 100, 820, 350);
  b += t(60, 134, 'Phosphate groups on an adenine-ribose unit', { size: 19, weight: 700, fill: C.tealDark });
  b += mol(70, 182, 'Adenine RNA nucleotide', 1) + t(520, 208, '1 phosphate group', { size: 18, fill: C.muted });
  b += mol(70, 268, 'ADP', 2) + t(520, 294, '2 phosphate groups', { size: 18, fill: C.muted });
  b += mol(70, 354, 'ATP', 3) + t(520, 380, '3 phosphate groups', { size: 18, fill: C.muted });
  b += t(60, 432, 'ATP is a nucleotide derivative: an adenine RNA nucleotide with two more phosphates added.', { size: 16, fill: C.muted });

  const L = card(40, 480, 360, ['ATP + H₂O → ADP + Pi', 'Enzyme: ATP hydrolase', 'Type: hydrolysis', 'Energy released'], { head: 'Hydrolysis', fill: '#f3d9c8', edge: C.rust, size: 18 });
  const R = card(500, 480, 360, ['ADP + Pi → ATP + H₂O', 'Enzyme: ATP synthase', 'Type: condensation', 'Energy required'], { head: 'Resynthesis', fill: C.tealLight, edge: C.tealDark, size: 18 });
  b += L.svg + R.svg;
  b += arrow(405, 530, 495, 530, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += arrow(495, 580, 405, 580, { color: C.rust, marker: 'ahR', w: 4 });
  const f = footer(480 + L.h + 24, ['Resynthesis happens during respiration (all cells) and photosynthesis (chloroplasts).']);
  b += f.svg;
  return svg(W, Math.round(480 + L.h + 24 + f.h + 30), 'ATP: structure and the two reactions', b);
}

export const figures = [
  { name: '01-atp-structure-reactions', after: '## The two reactions', svg: fig(),
    alt: 'Three rows each showing an adenine block and a ribose block followed by phosphate groups: the adenine RNA nucleotide has 1 phosphate group, ADP has 2 and ATP has 3. Below, hydrolysis (ATP + H2O gives ADP + Pi, catalysed by ATP hydrolase, a hydrolysis reaction that releases energy) is paired with resynthesis (ADP + Pi gives ATP + H2O, catalysed by ATP synthase, a condensation reaction that requires energy). Resynthesis happens during respiration and photosynthesis.',
    caption: 'ATP has three phosphate groups; hydrolysis releases energy and resynthesis requires it.' },
];
