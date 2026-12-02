import { C, svg, panel, t, line, dash, dot, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-cosmology');
export { slug, figures };

// 01 Hubble's law graph
{
  const ox = 130, oy = 440, k = 0.42;
  let s = panel(30, 110, 840, 400);
  s += baseAxes(ox, oy, 680, 300, 'd / Mpc', 'v / km s⁻¹');
  const pts = [[90, 8], [170, -10], [250, 6], [330, -8], [420, 10], [500, -6], [580, 9], [650, -5]];
  s += line(ox, oy, ox + 660, oy - 660 * k, C.rust, 3.5).replace('stroke-linecap="round"', 'stroke-linecap="round" stroke-dasharray="9 6"');
  for (const [d, e] of pts) s += dot(ox + d, oy - d * k - e, C.mustard, 8);
  // gradient triangle
  const a = 330, b = 560, ya = oy - a * k, yb = oy - b * k;
  s += line(ox + a, ya, ox + b, ya, C.tealDark, 3) + line(ox + b, ya, ox + b, yb, C.tealDark, 3);
  s += t(ox + (a + b) / 2, ya + 28, 'Δd', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' });
  s += t(ox + b + 14, (ya + yb) / 2 + 6, 'Δv', { size: 18, weight: 700, fill: C.tealDark });
  s += t(ox + 150, oy - 250, 'gradient = H = Δv/Δd', { size: 19, weight: 700, fill: C.rust });
  s += t(ox + 150, oy - 224, 'v ∝ d: the Universe is expanding', { size: 16, fill: C.muted });
  s += box(30, 525, 840, 100, ['Age of the Universe ≈ 1/H if the expansion rate has been constant.', 'H ≈ 65–75 km s⁻¹ Mpc⁻¹ gives about 1.3–1.5 × 10¹⁰ years.'], { size: 17, weight: 600, lh: 28 });
  add('01-hubble-graph',
    svg(900, 650, "Hubble's law", s),
    'Graph of recession speed v in km per second against distance d in megaparsecs for distant galaxies. The points lie close to a straight dashed line through the origin, so v is proportional to d. The gradient of the line, marked as Δv over Δd, is the Hubble constant H.',
    "A graph of v against d for distant galaxies is a straight line through the origin; its gradient is Hubble's constant H.",
    "## Hubble's law and the age of the Universe");
}
