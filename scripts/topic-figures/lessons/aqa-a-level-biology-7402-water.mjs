// AQA A-level Biology 7402 3.1.7: hydrogen bonding between polar water molecules and the five properties (from the notes).
import { C, svg, t, panel } from '../style.mjs';
import { card, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-water';

function water(cx, cy, flip = 1) {
  // oxygen at (cx,cy); hydrogens below-left and below-right (schematic)
  const hx = 46 * flip, hy = 34;
  let s = `<line x1="${cx}" y1="${cy}" x2="${cx - hx}" y2="${cy + hy}" stroke="${C.ink}" stroke-width="4"/><line x1="${cx}" y1="${cy}" x2="${cx + hx}" y2="${cy + hy}" stroke="${C.ink}" stroke-width="4"/>`;
  s += `<circle cx="${cx - hx}" cy="${cy + hy}" r="16" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${cx + hx}" cy="${cy + hy}" r="16" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="26" fill="#dfe9f6" stroke="${C.ink}" stroke-width="3"/>`;
  s += t(cx, cy + 7, 'O', { size: 22, weight: 700, anchor: 'middle' });
  s += t(cx - hx, cy + hy + 6, 'H', { size: 16, weight: 700, anchor: 'middle' }) + t(cx + hx, cy + hy + 6, 'H', { size: 16, weight: 700, anchor: 'middle' });
  return s;
}

function fig() {
  let b = panel(40, 100, 820, 230);
  b += t(60, 134, 'Water is polar', { size: 19, weight: 700, fill: C.tealDark });
  b += water(360, 165) + water(660, 199);
  b += `<line x1="${406 + 18}" y1="199" x2="${660 - 30}" y2="199" stroke="${C.rust}" stroke-width="4" stroke-dasharray="8 7"/>`;
  b += t(520, 186, 'hydrogen bond', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(360, 122, 'O δ−', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }) + t(660, 156, 'O δ−', { size: 17, weight: 700, anchor: 'middle', fill: C.blue });
  b += t(314, 242, 'H δ+', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }) + t(406, 242, 'H δ+', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(614, 276, 'H δ+', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }) + t(706, 276, 'H δ+', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(450, 314, 'Each hydrogen bond is weak, but there are many, constantly breaking and re-forming.', { size: 17, anchor: 'middle', fill: C.muted });
  const rows = [
    ['Metabolite', 'Takes part in reactions', 'Used in hydrolysis; produced in condensation'],
    ['Solvent', 'Polarity', 'Reactions occur in solution; dissolved substances are transported'],
    ['High heat capacity', 'Energy breaks hydrogen bonds before temperature rises', 'Buffers temperature changes'],
    ['Large latent heat of vaporisation', 'Many hydrogen bonds broken per molecule evaporated', 'Cooling (sweat, transpiration) with little water loss'],
    ['Strong cohesion', 'Hydrogen bonds between water molecules', 'Supports water columns in xylem; surface tension'],
  ];
  let y = 354;
  b += t(130, y + 14, 'Property', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }) + t(410, y + 14, 'Cause', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }) + t(700, y + 14, 'Biological importance', { size: 17, weight: 700, anchor: 'middle', fill: C.muted });
  y += 26;
  rows.forEach((r) => {
    const a = card(40, y, 180, r[0], { size: 16, pad: 8, fill: C.tealLight, edge: C.tealDark, sw: 2, head: null });
    const bb = card(228, y, 300, r[1], { size: 16, pad: 8, sw: 2 });
    const cc = card(536, y, 324, r[2], { size: 16, pad: 8, sw: 2 });
    const h = Math.max(a.h, bb.h, cc.h, 44);
    b += card(40, y, 180, r[0], { size: 16, pad: 8, fill: C.tealLight, edge: C.tealDark, sw: 2, minH: h }).svg + card(228, y, 300, r[1], { size: 16, pad: 8, sw: 2, minH: h }).svg + card(536, y, 324, r[2], { size: 16, pad: 8, sw: 2, minH: h }).svg;
    y += h + 8;
  });
  return svg(W, Math.round(y + 24), 'Water: polarity and its five properties', b);
}

export const figures = [
  { name: '01-water-hydrogen-bonds', after: '## One cause: polarity and hydrogen bonds', svg: fig(),
    alt: 'Two water molecules, each with an oxygen carrying a slight negative charge and two hydrogens carrying slight positive charges. A dashed hydrogen bond joins a hydrogen of one molecule to the oxygen of the other; each hydrogen bond is weak but there are many, constantly breaking and re-forming. A table lists the five properties with cause and importance: metabolite, solvent, relatively high heat capacity, relatively large latent heat of vaporisation and strong cohesion.',
    caption: 'Polar water molecules form many weak hydrogen bonds, which explains its five properties.' },
];
