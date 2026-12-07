// Figure for Cambridge A Level Chemistry 9701 (AS), Relative masses: Ar of magnesium from isotope abundances (notes table).
import { C, t, tc, arrow, finish, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-relative-masses-of-atoms-and-molecules';
function fig() {
  const o = [];
  const X = (m) => 150 + (m - 23.5) * 230, base = 400, k = 2.6;
  o.push(arrow(110, base, 840, base, { w: 3 })); o.push(arrow(110, base, 110, 130, { w: 3 }));
  o.push(tc(475, base + 52, 'relative isotopic mass', { size: 17, weight: 700 }));
  o.push(`<text x="55" y="270" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 55 270)">% abundance</text>`);
  [[24, 79.0, '²⁴Mg'], [25, 10.0, '²⁵Mg'], [26, 11.0, '²⁶Mg']].forEach(([m, a, n]) => {
    o.push(`<rect x="${X(m) - 28}" y="${base - a * k}" width="56" height="${a * k}" fill="${C.tealDark}" opacity="0.85"/>`);
    o.push(tc(X(m), base - a * k - 10, a.toFixed(1) + ' %', { size: 16, weight: 700 }));
    o.push(tc(X(m), base + 24, n, { size: 17, weight: 700 }));
  });
  o.push(dline(X(24.3), base, X(24.3), 150, C.rust));
  o.push(t(X(24.3) + 14, 160, 'Ar = 24.3 (weighted mean)', { size: 17, weight: 700, fill: C.rust }));
  return finish(o, base + 72, 'Relative atomic mass of magnesium', ['Ar = Σ(relative isotopic mass × % abundance) ÷ 100 = (24 × 79.0 + 25 × 10.0 + 26 × 11.0) ÷ 100 = 24.3. The result lies between the lightest and heaviest isotope, nearer the most abundant one.']);
}
export const figures = [{ name: '01-mg-ar', after: '## Calculating relative atomic mass', svg: fig(),
  alt: 'Bar chart of magnesium isotopes: Mg-24 79.0 per cent, Mg-25 10.0 per cent, Mg-26 11.0 per cent. A dashed line at 24.3 marks the relative atomic mass, the weighted mean.',
  caption: 'Ar of magnesium as the weighted mean of its isotopes: (24 × 79.0 + 25 × 10.0 + 26 × 11.0) ÷ 100 = 24.3.' }];
