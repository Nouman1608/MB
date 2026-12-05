import { C, svg, panel, t, line, dash, rect, ray, dim, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-energy-transfer-by-conduction');
export { slug, figures };

{
  const ox = 150, len = 500;
  let b = panel(30, 100, 840, 505);
  // lagged rod
  b += rect(ox - 12, 140, len + 24, 100, C.cream, C.olive, 2.5, 6);
  b += rect(ox, 165, len, 50, C.teal, C.ink, 3);
  b += t(ox + len / 2, 156, 'lagging: no energy escapes sideways', { size: 15, weight: 700, anchor: 'middle', fill: C.olive });
  b += t(ox + len / 2, 238, '', {});
  b += ray(ox + 60, 190, ox + len - 60, 190, C.rust, 5);
  b += t(ox + len / 2, 182, 'rate of energy transfer', { size: 15, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(ox - 24, 186, 'hot', { size: 18, weight: 700, anchor: 'end' }) + t(ox + len + 24, 186, 'cold', { size: 18, weight: 700 });
  b += dim(ox, 275, ox + len, 275, 'L', { color: C.ink, size: 20, ly: 268 });
  b += t(ox + len / 2, 302, 'thickness or length L; area A at right angles to the flow', { size: 15, fill: C.muted, anchor: 'middle' });
  // graph: temperature against distance
  const gy = 540, gx = ox;
  b += baseAxes(gx, gy, len + 80, 195, 'distance along rod', 'temperature θ');
  const hot = 160, cold = 55;
  b += line(gx, gy - hot, gx + len, gy - cold, C.rust, 5);
  b += dash(gx, gy - hot, gx + len + 40, gy - hot, C.muted, 2) + dash(gx + len, gy - cold, gx + len + 40, gy - cold, C.muted, 2);
  b += dim(gx + len + 40, gy - hot, gx + len + 40, gy - cold, '', { color: C.ink });
  b += t(gx + len + 52, gy - (hot + cold) / 2 + 6, 'Δθ', { size: 22, weight: 700 });
  b += t(gx + 70, gy - 45, 'steady state: temperature falls linearly', { size: 15, weight: 700, fill: C.rust });
  b += t(gx + 70, gy - 22, 'gradient = Δθ/L', { size: 15, fill: C.muted });
  // equation
  b += t(805, 380, 'Rate of energy', { size: 16, weight: 700, anchor: 'middle' }) + t(805, 400, 'transfer', { size: 16, weight: 700, anchor: 'middle' });
  b += t(805, 446, 'kAΔθ', { size: 23, weight: 700, anchor: 'middle', fill: C.tealDark }) + line(765, 458, 845, 458, C.ink, 2.5) + t(805, 486, 'L', { size: 23, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(805, 530, 'k: material', { size: 15, anchor: 'middle', fill: C.muted }) + t(805, 550, 'property only', { size: 15, anchor: 'middle', fill: C.muted });
  add('01-conduction-lagged-rod',
    svg(900, 630, 'Conduction along a lagged rod', b),
    'A rod with lagging round its sides, hot at the left end and cold at the right end, with energy flowing along it from hot to cold at a rate kAΔθ/L, where L is the length and A is the area at right angles to the flow. Below, a graph of temperature against distance along the rod is a straight line falling from hot to cold in the steady state; the gradient is Δθ/L.',
    'In the steady state a lagged rod or uniform slab has a linear temperature profile, and the rate of conduction is kAΔθ/L.',
    '## The physical picture behind kAΔθ/L');
}
