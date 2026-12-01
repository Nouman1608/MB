// AQA A-level Biology 7402 3.2.1: the secretion chain and membrane count (from the notes).
import { C, svg, t, arrow, panel } from '../style.mjs';
import { card, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-structure-of-eukaryotic-cells';

function fig() {
  let b = t(450, 120, 'Secretion of a protein', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
  const r1 = ['Nucleus', 'Ribosomes on rough ER', 'Endoplasmic reticulum', 'Vesicle'];
  const r2 = ['Golgi apparatus', 'Golgi vesicle', 'Cell-surface membrane'];
  r1.forEach((s, i) => { b += card(40 + i * 215, 140, 185, s, { size: 18, minH: 70, fill: i === 0 ? C.tealLight : '#ffffff', edge: i === 0 ? C.tealDark : C.panelEdge }).svg; if (i < 3) b += arrow(228 + i * 215, 175, 252 + i * 215, 175, { w: 3.5 }); });
  // second row runs right to left, starting under Vesicle
  r2.forEach((s, i) => { const x = 685 - i * 215; b += card(x - 645 + 645 - 0 + 0, 260, 185, s, { size: 18, minH: 70, fill: i === 2 ? '#f3d9c8' : '#ffffff', edge: i === 2 ? C.rust : C.panelEdge }).svg; });
  b += arrow(777, 212, 777, 256, { w: 3.5 });
  b += arrow(682, 295, 658, 295, { w: 3.5 }) + arrow(467, 295, 443, 295, { w: 3.5 });
  b += t(450, 392, 'Number of membranes around each structure', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
  const cols = [
    ['Two', 'Nucleus, mitochondrion, chloroplast', C.blue, '#dfe9f6'],
    ['One', 'Golgi apparatus, Golgi vesicles, lysosomes, rough ER, smooth ER, vacuole', C.tealDark, C.tealLight],
    ['None', 'Ribosomes (the cell wall is outside the membrane)', C.rust, '#f3d9c8'],
  ];
  let hh = 0;
  const cs = cols.map(([h, tx, e, f2], i) => card(40 + i * 282, 412, 258, tx, { head: h, size: 17, fill: f2, edge: e, minH: 130 }));
  hh = Math.max(...cs.map((c) => c.h));
  cols.forEach(([h, tx, e, f2], i) => { b += card(40 + i * 282, 412, 258, tx, { head: h, size: 17, fill: f2, edge: e, minH: hh }).svg; });
  const f = footer(412 + hh + 22, ['Destroying a pathogen: engulfed in a vesicle, lysosomes fuse, hydrolytic enzymes digest it.']);
  b += f.svg;
  return svg(W, Math.round(412 + hh + 22 + f.h + 30), 'How eukaryotic organelles work together', b);
}

export const figures = [
  { name: '01-organelle-chains', after: '## How organelles work together', svg: fig(),
    alt: 'A secretion chain: nucleus, ribosomes on rough ER, endoplasmic reticulum, vesicle, Golgi apparatus, Golgi vesicle, cell-surface membrane. Below, three boxes count membranes: two for the nucleus, mitochondrion and chloroplast; one for the Golgi apparatus, Golgi vesicles, lysosomes, rough ER, smooth ER and vacuole; none for ribosomes. A note says a pathogen engulfed in a vesicle is digested by hydrolytic enzymes when lysosomes fuse with it.',
    caption: 'Secretion runs nucleus to cell-surface membrane; structures have two, one or no membranes.' },
];
