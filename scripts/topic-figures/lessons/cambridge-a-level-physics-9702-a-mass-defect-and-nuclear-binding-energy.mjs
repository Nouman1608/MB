import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-mass-defect-and-nuclear-binding-energy');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'Binding energy per nucleon against nucleon number', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 110, oy = 480, sx = 2.9, sy = 30;
  const m = (A, e) => [ox + A * sx, oy - e * sy];
  b += `<line x1="${ox}" y1="${oy}" x2="${ox + 700}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 300}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += t(ox + 700, oy + 52, 'nucleon number A', { size: 18, weight: 700, anchor: 'end' }) + t(ox + 12, oy - 306, 'binding energy per nucleon / MeV', { size: 17, weight: 700 });
  const raw = [[2, 1.1], [4, 7.1], [7, 5.6], [12, 7.6], [20, 8.0], [30, 8.5], [56, 8.8], [100, 8.5], [150, 8.1], [235, 7.6]].map(([A, e]) => m(A, e));
  const cr = (p0, p1, p2, p3, u) => p1.map((_, k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u * u * u));
  const pts = [raw[0]];
  for (let i = 0; i < raw.length - 1; i++) for (let j = 1; j <= 12; j++) pts.push(cr(raw[Math.max(i - 1, 0)], raw[i], raw[i + 1], raw[Math.min(i + 2, raw.length - 1)], j / 12));
  b += poly(pts, C.rust, 4.5);
  for (const [A, e, lab, dx, dy, an] of [[2, 1.1, 'hydrogen-2, about 1', 18, 6, 'start'], [4, 7.1, 'helium-4, about 7', 24, 78, 'start'], [56, 8.8, 'iron, about 8.8 (most stable)', 0, -22, 'middle'], [235, 7.6, 'uranium, about 7.6', 0, 30, 'end']]) {
    const [x, y] = m(A, e);
    b += dot(x, y, C.mustard, 8) + t(x + dx, y + dy, lab, { size: 15, weight: 700, anchor: an });
  }
  b += dash(m(4, 7.1)[0] + 4, m(4, 7.1)[1] + 12, m(4, 7.1)[0] + 40, m(4, 7.1)[1] + 52, C.muted, 2);
  for (const v of [0, 50, 100, 150, 200]) { const [x] = m(v, 0); b += line(x, oy - 6, x, oy + 6, C.ink, 2.5) + t(x, oy + 28, String(v), { size: 15, weight: 700, anchor: 'middle' }); }
  b += ray(m(14, 3)[0], m(14, 3)[1], m(40, 3)[0], m(40, 3)[1], C.blue, 4.5) + t(m(27, 3)[0], m(27, 3)[1] + 24, 'fusion', { size: 17, weight: 700, fill: C.blue, anchor: 'middle' });
  b += ray(m(210, 3)[0], m(210, 3)[1], m(160, 3)[0], m(160, 3)[1], C.blue, 4.5) + t(m(185, 3)[0], m(185, 3)[1] + 24, 'fission', { size: 17, weight: 700, fill: C.blue, anchor: 'middle' });
  b += t(450, 562, 'schematic; both fusion and fission move towards the peak', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-binding-energy-per-nucleon-curve',
    svg(900, 600, 'Binding energy per nucleon', b),
    'Schematic graph of binding energy per nucleon in megaelectronvolts against nucleon number A, rising steeply from about 1 for hydrogen-2, with a high point of about 7 for helium-4, a broad maximum of about 8.8 near iron at A of about 56, and a gentle fall to about 7.6 for uranium. An arrow labelled fusion points right on the left side of the curve and an arrow labelled fission points left on the right side, both towards the peak.',
    'Binding energy per nucleon peaks at about 8.8 MeV near iron (A ≈ 56). Fusion of light nuclei and fission of heavy nuclei both move towards the peak, so energy is released.',
    '## The binding energy per nucleon curve');
}
