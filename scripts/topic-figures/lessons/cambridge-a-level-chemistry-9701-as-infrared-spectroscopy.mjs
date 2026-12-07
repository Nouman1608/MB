// Figure for Cambridge A Level Chemistry 9701 (AS), Infrared spectroscopy: absorption ranges on a wavenumber axis (notes table).
import { C, t, tc, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-infrared-spectroscopy';
function fig() {
  const o = [];
  const X = (w) => 850 - (w - 500) * (590 / 3500);
  const rows = [['O–H alcohol 3200–3600', 3200, 3600, 'broad'], ['N–H amine/amide 3300–3500', 3300, 3500, 'medium'], ['C–H alkane 2850–2950', 2850, 2950, 'sharp'], ['O–H acid 2500–3000', 2500, 3000, 'very broad'], ['C≡N nitrile 2200–2250', 2200, 2250, 'sharp'], ['C=O ester 1710–1750', 1710, 1750, 'strong'], ['C=O ald./ketone/acid 1670–1740', 1670, 1740, 'strong'], ['C=O amide 1640–1690', 1640, 1690, 'strong'], ['C–O 1040–1300', 1040, 1300, 'strong']];
  rows.forEach(([lab, a, b, sh], i) => {
    const y = 110 + i * 38;
    o.push(t(50, y + 18, lab, { size: 13.5, weight: 700, fill: C.ink }));
    const x1 = X(b), w = Math.max(X(a) - X(b), 8);
    o.push(`<rect x="${x1}" y="${y}" width="${w}" height="26" rx="4" fill="${i < 5 ? C.rust : C.tealDark}" opacity="0.8"/>`);
  });
  const ya = 110 + rows.length * 38 + 4;
  o.push(arrow(X(4000), ya, X(500) + 4, ya, { w: 3 }));
  [4000, 3000, 2000, 1500, 1000, 500].forEach((w) => { o.push(`<line x1="${X(w)}" y1="${ya - 5}" x2="${X(w)}" y2="${ya + 5}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(tc(X(w), ya + 26, String(w), { size: 14 })); });
  o.push(tc(X(2250), ya + 52, 'wavenumber / cm⁻¹ (high on the left)', { size: 16, weight: 700 }));
  return finish(o, ya + 72, 'Where the key IR absorptions fall', ['Bonds absorb at characteristic wavenumbers. O–H is broad because of hydrogen bonding; the carboxylic acid O–H (2500–3000) is very broad. Spectra plot transmittance, so absorptions point downwards.']);
}
export const figures = [{ name: '01-ranges', after: '## The Data section, arranged by region', svg: fig(),
  alt: 'Bar chart of IR absorption ranges against wavenumber, high on the left: O-H alcohol 3200-3600, N-H 3300-3500, C-H 2850-2950, O-H carboxylic acid 2500-3000, C triple bond N 2200-2250, C=O ester 1710-1750, C=O aldehyde ketone acid 1670-1740, C=O amide 1640-1690 and C-O 1040-1300 per centimetre.',
  caption: 'Characteristic IR absorption ranges (cm⁻¹), plotted with wavenumber decreasing to the right.' }];
