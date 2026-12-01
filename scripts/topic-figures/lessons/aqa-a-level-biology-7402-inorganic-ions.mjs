// AQA A-level Biology 7402 3.1.8: the four ions and their roles (from the notes' table).
import { C, svg, t } from '../style.mjs';
import { card, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-inorganic-ions';

function fig() {
  const ions = [
    ['H⁺', 'Hydrogen ions', ['Determine pH and affect protein shape', 'Lower pH = higher [H⁺]'], C.rust, '#f3d9c8'],
    ['Fe²⁺', 'Iron ions', ['Part of the haem group of haemoglobin', 'Each haem binds one O₂'], C.blue, '#dfe9f6'],
    ['Na⁺', 'Sodium ions', ['The concentration gradient drives co-transport of glucose and amino acids'], C.tealDark, C.tealLight],
    ['PO₄³⁻', 'Phosphate ions', ['Component of nucleotides (DNA and RNA) and of ATP', 'Phospholipids have a phosphate-containing head'], C.olive, C.cream],
  ];
  let b = '';
  ions.forEach(([sym, name, lines, edge, fill], i) => {
    const x = 40 + (i % 2) * 420, y = 100 + Math.floor(i / 2) * 282;
    b += `<rect x="${x}" y="${y}" width="400" height="262" rx="14" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
    b += t(x + 200, y + 66, sym, { size: 44, weight: 700, anchor: 'middle', fill: edge });
    b += t(x + 200, y + 100, name, { size: 20, weight: 700, anchor: 'middle' });
    let yy = y + 138;
    lines.forEach((l) => {
      const c = card(x + 20, yy - 20, 360, l, { size: 17, fill: '#ffffff', edge: C.panelEdge, pad: 8, sw: 1.5 });
      b += c.svg; yy += c.h + 6;
    });
  });
  const f = footer(674, ['Each type of ion has a specific role, depending on its properties.']);
  b += f.svg;
  return svg(W, Math.round(674 + f.h + 30), 'The four inorganic ions and their roles', b);
}

export const figures = [
  { name: '01-four-ions', after: '## Why the role depends on the properties', svg: fig(),
    alt: 'Four panels. Hydrogen ions determine pH and affect protein shape, with lower pH meaning higher hydrogen ion concentration. Iron ions are part of the haem group of haemoglobin and each haem binds one oxygen molecule. Sodium ions have a concentration gradient that drives co-transport of glucose and amino acids. Phosphate ions are a component of nucleotides and ATP, and phospholipids have a phosphate-containing head.',
    caption: 'Four ions, four roles: pH, oxygen binding in haemoglobin, co-transport and phosphate in nucleotides and ATP.' },
];
