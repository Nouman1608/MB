import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, fcurve, tag, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-gravitational-potential');
export { slug, figures };
{
  let b = panel(30, 100, 480, 470) + panel(530, 100, 340, 470);
  b += t(270, 138, 'Potential against distance', { size: 19, weight: 700, anchor: 'middle' });
  // r axis along phi = 0 (top); phi plotted downwards
  const ox = 90, oy = 200, m = (r, p) => [ox + (r - 0.6) * 100, oy + p * 250];
  b += `<line x1="${ox}" y1="${oy}" x2="${ox + 390}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${ox}" y1="${oy - 22}" x2="${ox}" y2="${oy + 295}" stroke="${C.ink}" stroke-width="3"/>`;
  b += t(ox + 390, oy - 12, 'r', { size: 20, weight: 700, anchor: 'end' });
  b += t(ox - 10, oy + 6, '0', { size: 17, weight: 700, anchor: 'end' });
  b += t(ox + 10, oy + 318, 'ϕ', { size: 20, weight: 700 });
  // phi = -1/r (units of GM/R): at r=1 -> -1
  const pts = []; for (let i = 0; i <= 160; i++) { const r = 1 + (3.1 * i) / 160; pts.push(m(r, 1 / r)); }
  const ph = (r) => m(r, 1 / r);
  const pp = []; for (let i = 0; i <= 160; i++) { const r = 1 + (3.1 * i) / 160; pp.push(ph(r)); }
  b += poly(pp, C.rust, 4.5);
  for (const [r, lab, xl] of [[1, '–6.25 × 10⁷', 'R'], [2, '–3.13 × 10⁷', '2R']]) {
    const [x, y] = ph(r);
    b += dash(x, oy, x, y, C.muted, 2) + dot(x, y, C.mustard, 8);
    b += t(x, oy - 12, xl, { size: 18, weight: 700, anchor: 'middle' });
    b += tag(x + 16, y + 30, lab, { size: 16, anchor: 'start' });
  }
  b += t(ox + 300, oy + 110, 'ϕ → 0 as r → ∞', { size: 16, weight: 700, fill: C.muted, anchor: 'middle' });
  b += t(270, 548, 'ϕ = –GM/r, in J kg⁻¹; r from the centre', { size: 15, fill: C.muted, anchor: 'middle' });
  // right: satellite energies as bars (units GMm/2r)
  b += t(700, 138, 'Circular orbit energies', { size: 19, weight: 700, anchor: 'middle' });
  const zy = 290, u = 60;
  b += `<line x1="570" y1="${zy}" x2="830" y2="${zy}" stroke="${C.ink}" stroke-width="3"/>`;
  b += rect(620, zy - u, 60, u, C.blue, C.ink, 2.5) + rect(720, zy, 60, 2 * u, C.rust, C.ink, 2.5);
  b += rt(650, zy - u - 12, 'E_{K}', { size: 20, weight: 700, anchor: 'middle' });
  b += rt(750, zy + 2 * u + 28, 'E_{P}', { size: 20, weight: 700, anchor: 'middle' });
  b += t(650, zy + 28, 'GMm/2r', { size: 15, weight: 700, anchor: 'middle' });
  b += t(750, zy - 12, '–GMm/r', { size: 15, weight: 700, anchor: 'middle' });
  b += rt(700, 482, 'E_{K} = –½E_{P}', { size: 20, weight: 700, anchor: 'middle' });
  b += rt(700, 518, 'E_{K} is half the size of E_{P},', { size: 15, fill: C.muted, anchor: 'middle' }) + t(700, 540, 'with the opposite sign', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-potential-graph-and-orbit-energies',
    svg(900, 600, 'Gravitational potential', b),
    'Left: graph of gravitational potential against distance r from the centre, plotted below a horizontal axis at zero. The curve starts at minus 6.25 times ten to the 7 joules per kilogram at r equals R, reaches minus 3.13 times ten to the 7 at 2R, and rises towards zero at large r. Right: bar chart for a circular orbit with kinetic energy GMm over 2r as a positive bar and potential energy minus GMm over r as a negative bar twice as long.',
    'Potential is negative everywhere and rises towards zero at infinity, following ϕ = –GM/r. In a circular orbit E_K = GMm/2r and E_P = –GMm/r, so E_K = –½E_P.',
    '## The shape of the ϕ–r graph');
}
