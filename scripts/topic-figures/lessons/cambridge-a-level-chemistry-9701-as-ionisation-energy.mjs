// Figure for Cambridge A Level Chemistry 9701 (AS), Ionisation energy: Period 3 first ionisation energies (notes data).
import { C, t, tc, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-ionisation-energy';
function fig() {
  const o = [];
  const el = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], v = [496, 738, 578, 787, 1012, 1000, 1251, 1521];
  const base = 420, k = 0.2, x0 = 120, step = 84;
  o.push(arrow(100, base, 820, base, { w: 3 })); o.push(arrow(100, base, 100, 120, { w: 3 }));
  o.push(`<text x="45" y="270" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 45 270)">first ionisation energy / kJ mol⁻¹</text>`);
  v.forEach((e, i) => {
    const x = x0 + i * step, h = e * k, dip = i === 2 || i === 5;
    o.push(`<rect x="${x}" y="${base - h}" width="56" height="${h}" fill="${dip ? C.rust : C.tealDark}" opacity="0.85"/>`);
    o.push(tc(x + 28, base - h - 8, String(e), { size: 15, weight: 700 }));
    o.push(tc(x + 28, base + 24, el[i], { size: 17, weight: 700 }));
  });
  o.push(tc(x0 + 2 * step + 28, 150, 'Mg → Al dip: 3p electron,', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(x0 + 2 * step + 28, 168, 'further out, shielded by 3s²', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(x0 + 5 * step + 28, 112, 'P → S dip: paired 3p', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(x0 + 5 * step + 28, 130, 'electron, spin-pair repulsion', { size: 15, weight: 700, fill: C.rust }));
  return finish(o, 470, 'First ionisation energies across Period 3', ['Values in kJ mol⁻¹ (rounded). Overall rise: nuclear charge increases with the same shell and roughly constant shielding. The two dips are explained by sub-shell and spin-pair repulsion.']);
}
export const figures = [{ name: '01-period3-ie', after: '## Period 3: the data explained', svg: fig(),
  alt: 'Bar chart of first ionisation energies across Period 3 in kJ per mole: Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251, Ar 1521. Dips at Al and S are highlighted and explained.',
  caption: 'Period 3 first ionisation energies, with the Mg → Al and P → S dips.' }];
