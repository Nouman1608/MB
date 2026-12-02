// Cambridge 9700 4.1: fluid mosaic membrane, positions of components (from the revision notes).
import { C, svg, t, panel, W, fig } from '../cambridge-a-bio-helpers.mjs';
import { badge } from '../style.mjs';
export const slug = 'cambridge-a-level-biology-9700-fluid-mosaic-membranes';
const HEAD = '#f2e7b8';
function f() {
  let b = panel(40, 100, 820, 340);
  b += t(840, 132, 'Outside the cell (tissue fluid)', { size: 17, weight: 700, fill: C.muted, anchor: 'end' });
  b += t(840, 424, 'Cytoplasm', { size: 17, weight: 700, fill: C.muted, anchor: 'end' });
  b += '<g transform="translate(84,0)">';
  const outerY = 200, innerY = 332;
  const skip = [[245, 315], [415, 485]];
  for (let i = 0; i < 20; i++) {
    const x = 100 + 28 * i;
    if (skip.some(([a, c]) => x > a && x < c)) continue;
    b += `<line x1="${x - 5}" y1="${outerY + 8}" x2="${x - 5}" y2="262" stroke="${C.ink}" stroke-width="3"/><line x1="${x + 5}" y1="${outerY + 8}" x2="${x + 5}" y2="262" stroke="${C.ink}" stroke-width="3"/>`;
    b += `<line x1="${x - 5}" y1="${innerY - 8}" x2="${x - 5}" y2="270" stroke="${C.ink}" stroke-width="3"/><line x1="${x + 5}" y1="${innerY - 8}" x2="${x + 5}" y2="270" stroke="${C.ink}" stroke-width="3"/>`;
    b += `<circle cx="${x}" cy="${outerY}" r="11" fill="${HEAD}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${x}" cy="${innerY}" r="11" fill="${HEAD}" stroke="${C.ink}" stroke-width="2.5"/>`;
  }
  // transmembrane protein and glycoprotein (span both layers)
  b += `<rect x="252" y="186" width="56" height="160" rx="14" fill="#cfdcee" stroke="${C.blue}" stroke-width="3"/>`;
  b += `<rect x="422" y="186" width="56" height="160" rx="14" fill="#cfdcee" stroke="${C.blue}" stroke-width="3"/>`;
  // extrinsic protein on the inner surface only
  b += `<ellipse cx="560" cy="372" rx="50" ry="24" fill="#e1e8c9" stroke="${C.tealDark}" stroke-width="3"/>`;
  // cholesterol in both layers (between phospholipids)
  b += `<rect x="361" y="218" width="10" height="44" rx="5" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="366" cy="220" r="4" fill="${C.rust}"/>`;
  b += `<rect x="389" y="270" width="10" height="46" rx="5" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="394" cy="314" r="4" fill="${C.rust}"/>`;
  // carbohydrate chains on the outer surface only
  const chain = (x, yBase) => `<line x1="${x}" y1="${yBase}" x2="${x}" y2="${yBase - 34}" stroke="${C.tealDark}" stroke-width="3"/><circle cx="${x}" cy="${yBase - 38}" r="6" fill="${C.tealDark}"/><line x1="${x}" y1="${yBase - 18}" x2="${x + 16}" y2="${yBase - 34}" stroke="${C.tealDark}" stroke-width="3"/><circle cx="${x + 18}" cy="${yBase - 38}" r="6" fill="${C.tealDark}"/>`;
  b += chain(156, 189) + chain(450, 186);
  // badges
  b += badge(100, 164, 14, '1');
  b += `<line x1="100" y1="178" x2="100" y2="187" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += badge(64, 236, 14, '2');
  b += badge(280, 266, 14, '3');
  b += badge(560, 372, 14, '4');
  b += badge(366, 160, 14, '5');
  b += `<line x1="366" y1="174" x2="366" y2="216" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += badge(450, 122, 14, '6');
  b += badge(156, 122, 14, '7');
  b += '</g>';
  // key
  const key = [
    ['1', 'Phospholipid heads: hydrophilic, facing the watery surroundings'],
    ['2', 'Phospholipid tails: hydrophobic core'],
    ['3', 'Transmembrane (intrinsic) protein: spans the bilayer'],
    ['4', 'Extrinsic (peripheral) protein: on one surface'],
    ['5', 'Cholesterol: between phospholipids in both layers'],
    ['6', 'Glycoprotein: carbohydrate chain on the outer surface only'],
    ['7', 'Glycolipid: outer layer only, carbohydrate chain outside'],
  ];
  key.forEach(([n, s], i) => {
    const y = 478 + i * 32;
    b += badge(64, y - 5, 12, n) + t(86, y, s, { size: 17 });
  });
  return svg(W, 478 + 7 * 32 + 10, 'Fluid mosaic model: where each component sits', b);
}
export const figures = [
  fig('01-fluid-mosaic-positions', '## 4.1.2 Where cholesterol, glycolipids and glycoproteins sit', f(),
    'Schematic of a cell surface membrane with the outside of the cell at the top and cytoplasm below. Two rows of phospholipids have hydrophilic heads facing outwards on both surfaces and hydrophobic tails forming the core. Numbered labels mark: 1 phospholipid heads, 2 phospholipid tails, 3 a transmembrane protein spanning the bilayer, 4 an extrinsic protein on one surface, 5 cholesterol between phospholipids in both layers, 6 a glycoprotein with its carbohydrate chain on the outer surface only, and 7 a glycolipid in the outer layer only with its carbohydrate chain outside.',
    'Cholesterol lies in both layers; glycolipids and glycoprotein carbohydrate chains are on the outer surface only.'),
];
