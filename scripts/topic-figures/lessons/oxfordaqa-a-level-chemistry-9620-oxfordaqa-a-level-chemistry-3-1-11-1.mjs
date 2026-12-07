// Figure for OxfordAQA A-level Chemistry 9620 3.1.11.1 Rate equations: Arrhenius plot of ln k against 1/T (notes' Arrhenius toolkit).
import { C, t, tc, rect, finish, arrow, line, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-11-1';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 540, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 170, y0 = 560, W = 560, H = 360;
  o.push(arrow(x0, y0, x0 + W + 40, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - H - 30, { w: 3 }));
  o.push(tc(x0 + W / 2, y0 + 56, '1/T  (T in K)', { size: 18, weight: 700 }));
  o.push(`<text x="${x0 - 60}" y="${y0 - H / 2}" font-size="18" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 60} ${y0 - H / 2})">ln k</text>`);
  const ya = y0 - 330, yb = y0 - 70; // line from intercept (x0, ya) down to right
  const xb = x0 + 520, slope = (yb - ya) / (xb - x0);
  o.push(`<line x1="${x0}" y1="${ya}" x2="${x0 + 150}" y2="${ya + slope * 150}" stroke="${C.muted}" stroke-width="3" stroke-dasharray="8 7"/>`);
  o.push(`<line x1="${x0 + 150}" y1="${ya + slope * 150}" x2="${xb}" y2="${yb}" stroke="${C.ink}" stroke-width="4.5"/>`);
  [0.3, 0.45, 0.6, 0.75, 0.9].forEach((f) => { const x = x0 + 150 + f * (xb - x0 - 150); const y = ya + slope * (x - x0); o.push(`<circle cx="${x}" cy="${y}" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`); });
  o.push(`<circle cx="${x0}" cy="${ya}" r="8" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(x0 + 16, ya - 16, 'intercept = ln A', { size: 18, weight: 700, fill: C.rust }));
  // gradient triangle
  const tx1 = x0 + 280, ty1 = ya + slope * (tx1 - x0), tx2 = x0 + 460, ty2 = ya + slope * (tx2 - x0);
  o.push(dash(tx1, ty1, tx2, ty1, C.tealDark, 2.5)); o.push(dash(tx2, ty1, tx2, ty2, C.tealDark, 2.5));
  o.push(tc((tx1 + tx2) / 2, ty1 - 12, 'Δ(1/T)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(tx2 + 12, (ty1 + ty2) / 2 + 6, 'Δ ln k', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 330, y0 - 330, 'gradient = −Eₐ / R', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 330, y0 - 302, 'ln k = −Eₐ/RT + ln A', { size: 17 }));
  o.push(t(x0 + 330, y0 - 278, 'Eₐ in J mol^−1^, R = 8.31 J K^−1^ mol^−1^', { size: 15, fill: C.muted }));
  o.push(t(x0 + 170, y0 - 28, 'measured points: line of best fit', { size: 15, fill: C.muted }));
  return finish(o, 670, 'The Arrhenius plot', ['Plot ln k against 1/T: a straight line with gradient −Eₐ/R and intercept ln A. Use a line of best fit, not the two end points, and do not read the gradient as +Eₐ/R.']);
}
export const figures = [{ name: '01-arrhenius-plot', after: '## Using the straight-line form', svg: fig(),
  alt: 'Graph of ln k against 1 over T with a straight line sloping downwards. The gradient is minus Ea over R and the intercept on the ln k axis is ln A. Measured points lie on the line.',
  caption: 'Arrhenius plot: ln k against 1/T is a straight line with gradient −Eₐ/R and intercept ln A.' }];
