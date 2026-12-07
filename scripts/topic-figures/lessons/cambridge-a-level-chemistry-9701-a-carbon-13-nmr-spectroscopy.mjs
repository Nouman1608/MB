// Figure for Cambridge A Level Chemistry 9701, Carbon-13 NMR: shift regions (table in the notes).
import { C, t, tc, rect, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-carbon-13-nmr-spectroscopy';
function fig() {
  const o = [];
  const X = (ppm) => 850 - (ppm / 220) * 780; // 220 at left, 0 at right
  const lanes = [
    [0, 50, 'sp³ alkyl carbon, 0–50', C.tealDark], [30, 70, 'sp³ C bonded to halogen, next to C=O or bonded to O, 30–70', C.blue],
    [100, 125, 'nitrile carbon C≡N, 100–125', C.olive], [110, 160, 'alkene or arene carbon, 110–160', C.tealDark],
    [160, 185, 'carboxylic acid or ester C=O, 160–185', C.rust], [190, 220, 'aldehyde or ketone C=O, 190–220', C.rust],
  ];
  const y0 = 110, rh = 62;
  lanes.forEach((l, i) => {
    const y = y0 + i * rh;
    o.push(t(70, y + 18, l[2], { size: 16, weight: 700, fill: l[3] }));
    o.push(rect(X(l[1]), y + 28, X(l[0]) - X(l[1]), 20, l[3], l[3], 1, 5));
  });
  const ya = y0 + lanes.length * rh + 6;
  o.push(arrow(850, ya, 60, ya, { w: 3 }));
  [0, 50, 100, 150, 200].forEach((p) => { o.push(`<line x1="${X(p)}" y1="${ya - 6}" x2="${X(p)}" y2="${ya + 6}" stroke="#1e2a44" stroke-width="2.5"/>`); o.push(tc(X(p), ya + 28, String(p), { size: 15 })); });
  o.push(tc(450, ya + 58, 'δ / ppm (relative to TMS = 0)', { size: 16, weight: 700 }));
  return finish(o, ya + 62, 'Carbon-13 shift regions', ['Key split: aldehyde or ketone C=O is 190–220; acid or ester C=O is 160–185. Number of peaks = number of carbon environments.']);
}
export const figures = [{ name: '01-shift-regions', after: '## Using the carbon-13 shift table', svg: fig(),
  alt: 'Horizontal delta scale in ppm, 220 at the left to 0 (TMS) at the right, with bars for each region: sp3 alkyl carbon 0 to 50; sp3 carbon bonded to a halogen, next to C=O or bonded to oxygen 30 to 70; nitrile carbon 100 to 125; alkene or arene carbon 110 to 160; carboxylic acid or ester carbon 160 to 185; aldehyde or ketone carbon 190 to 220.',
  caption: 'Carbon-13 shift regions (δ/ppm): ketone and aldehyde C=O at 190–220, acid and ester C=O at 160–185.' }];
