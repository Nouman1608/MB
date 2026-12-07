// Figure for Cambridge A Level Chemistry 9701, Thin-layer chromatography: Rf worked example (notes: front 6.0 cm, X 1.5 cm, Y 4.2 cm).
import { C, t, tc, rect, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-thin-layer-chromatography';
function fig() {
  const o = [];
  const base = 440, k = 50; // 50 px per cm
  o.push(rect(250, base - 6.8 * k, 260, 6.8 * k + 40, '#f4f1e6', C.ink, 3, 6));
  o.push(`<line x1="250" y1="${base}" x2="510" y2="${base}" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="7 5"/>`);
  o.push(`<line x1="250" y1="${base - 6 * k}" x2="510" y2="${base - 6 * k}" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="7 5"/>`);
  o.push(t(520, base + 5, 'baseline', { size: 16, fill: C.muted })); o.push(t(520, base - 6 * k + 5, 'solvent front', { size: 16, fill: C.muted }));
  const spot = (x, d, name) => { o.push(`<ellipse cx="${x}" cy="${base - d * k}" rx="22" ry="15" fill="${C.rust}" opacity="0.85" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(tc(x, base - d * k + 5, name, { size: 16, weight: 700, fill: '#ffffff' })); };
  spot(330, 1.5, 'X'); spot(430, 4.2, 'Y');
  o.push(`<line x1="215" y1="${base}" x2="215" y2="${base - 6 * k}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(205, base - 3 * k, '6.0 cm', { size: 17, weight: 700, anchor: 'end' }));
  o.push(`<line x1="283" y1="${base}" x2="283" y2="${base - 1.5 * k}" stroke="${C.blue}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(`<line x1="383" y1="${base}" x2="383" y2="${base - 4.2 * k}" stroke="${C.blue}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(560, base - 4.2 * k + 5, 'Y: 4.2 cm, Rf = 4.2 / 6.0 = 0.70', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(560, base - 1.5 * k + 5, 'X: 1.5 cm, Rf = 1.5 / 6.0 = 0.25', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(560, base - 1.5 * k + 32, 'X is the more polar compound (held', { size: 15 })); o.push(t(560, base - 1.5 * k + 52, 'back more on polar aluminium oxide)', { size: 15 }));
  return finish(o, base + 60, 'Rf values from a TLC plate', ['Rf = distance from baseline to centre of spot ÷ distance from baseline to solvent front. No units; between 0 and 1.']);
}
export const figures = [{ name: '01-rf-plate', after: '## The Rf value', svg: fig(),
  alt: 'TLC plate with a baseline and a solvent front 6.0 cm above it. Spot X is 1.5 cm above the baseline, Rf 0.25; spot Y is 4.2 cm above, Rf 0.70.',
  caption: 'Solvent front 6.0 cm: spot X at 1.5 cm has Rf = 0.25; spot Y at 4.2 cm has Rf = 0.70.' }];
