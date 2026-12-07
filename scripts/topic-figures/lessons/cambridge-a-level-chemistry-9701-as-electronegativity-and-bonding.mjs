// Figure for Cambridge A Level Chemistry 9701 (AS), Electronegativity: bond type against electronegativity difference (notes values).
import { C, t, tc, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-electronegativity-and-bonding';
function fig() {
  const o = [];
  const X = (d) => 80 + d * 205, y = 230;
  o.push(`<rect x="${X(0)}" y="${y}" width="${X(2) - X(0)}" height="44" fill="#d9e4f3" stroke="${C.blue}" stroke-width="2.5"/>`);
  o.push(`<rect x="${X(2)}" y="${y}" width="${X(3.5) - X(2)}" height="44" fill="#f6dccc" stroke="${C.rust}" stroke-width="2.5"/>`);
  o.push(tc(X(1.0), y + 118, 'covalent (polar)', { size: 17, weight: 700, fill: C.blue }));
  o.push(tc(X(2.75), y + 118, 'ionic', { size: 17, weight: 700, fill: C.rust }));
  o.push(`<line x1="${X(2)}" y1="${y - 10}" x2="${X(2)}" y2="${y + 54}" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="6 5"/>`);
  o.push(tc(X(2), 168, 'roughly 2: no sharp cut-off', { size: 15.5, fill: C.muted }));
  const pts = [[0, 'Cl–Cl, H–H', 0, 'up'], [1.0, 'H–Cl', 1.0, 'up'], [1.2, 'O–H', 1.2, 'dn'], [2.1, 'MgO', 2.1, 'up'], [2.3, 'NaCl', 2.3, 'dn'], [3.2, 'KF', 3.2, 'up']];
  pts.forEach(([d, lab, v, side]) => {
    const up = side === 'up', cy = up ? y - 2 : y + 46;
    o.push(`<circle cx="${X(d)}" cy="${y + 22}" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`);
    o.push(`<line x1="${X(d)}" y1="${y + 22}" x2="${X(d)}" y2="${up ? y - 22 : y + 66}" stroke="${C.muted}" stroke-width="1.5"/>`);
    o.push(tc(Math.max(X(d), 150), up ? y - 30 : y + 86, `${lab} (${v === 0 ? '0' : v.toFixed(1)})`, { size: 15.5, weight: 700, fill: C.ink }));
  });
  o.push(tc(X(1.75), y + 170, 'electronegativity difference (Pauling units)', { size: 17, weight: 700 }));
  o.push(arrow(X(0), y + 190, X(3.5), y + 190, { w: 3 }));
  return finish(o, 470, 'Bond type from electronegativity difference', ['Subtract the smaller value from the larger. Zero is non-polar covalent; a small difference is polar covalent, with the more electronegative atom δ−; a large difference is ionic. H 2.2, Na 0.9, Mg 1.3, O 3.4, Cl 3.2, F 4.0.']);
}
export const figures = [{ name: '01-difference-scale', after: '## Predicting bond type from electronegativity difference', svg: fig(),
  alt: 'Number line of electronegativity difference. Cl-Cl and H-H have difference 0 (non-polar covalent); H-Cl 1.0 and O-H 1.2 are polar covalent; MgO 2.1, NaCl 2.3 and KF 3.2 are ionic, with the boundary at roughly 2 and no sharp cut-off.',
  caption: 'Electronegativity difference and bond type, with the worked values from the notes.' }];
