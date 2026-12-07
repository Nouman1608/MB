// Figure for Cambridge A Level Chemistry 9701 (AS), Particles in the atom and atomic radius: Period 3 atomic radii (notes data).
import { C, t, tc, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-particles-in-the-atom-and-atomic-radius';
function fig() {
  const o = [];
  const el = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'], v = [0.186, 0.160, 0.143, 0.117, 0.110, 0.104, 0.099];
  const base = 420, k = 1300, x0 = 130, step = 100;
  o.push(arrow(100, base, 840, base, { w: 3 })); o.push(arrow(100, base, 100, 130, { w: 3 }));
  o.push(`<text x="50" y="275" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 50 275)">atomic radius / nm</text>`);
  v.forEach((r, i) => {
    const x = x0 + i * step, h = r * k;
    o.push(`<rect x="${x}" y="${base - h}" width="64" height="${h}" fill="${C.tealDark}" opacity="0.85"/>`);
    o.push(tc(x + 32, base - h - 8, r.toFixed(3), { size: 15, weight: 700 }));
    o.push(tc(x + 32, base + 24, el[i], { size: 17, weight: 700 }));
  });
  o.push(t(470, 170, 'Across the period: nuclear charge increases,', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(470, 192, 'same shell, shielding roughly constant,', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(470, 214, 'so the radius decreases', { size: 16, weight: 700, fill: C.rust }));
  return finish(o, 470, 'Atomic radius across Period 3', ['Typical data values in nm. Down a group the radius increases: nuclear charge rises, but the number of shells increases by one per period and shielding increases.']);
}
export const figures = [{ name: '01-period3-radius', after: '## Atomic radius: what drives the trends', svg: fig(),
  alt: 'Bar chart of atomic radius across Period 3 in nanometres: Na 0.186, Mg 0.160, Al 0.143, Si 0.117, P 0.110, S 0.104, Cl 0.099, decreasing across the period.',
  caption: 'Atomic radius falls across Period 3 as nuclear charge rises with the same shell.' }];
